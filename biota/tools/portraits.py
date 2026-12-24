"""Optional arguments are site indexes (default: every site). Run from biota/ with the parent served on localhost:8080. Requires Chromium and Playwright."""
from base64 import b64decode
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(ignore_https_errors=True)
    page.on('pageerror',lambda e:print(e,flush=True))
    page.on('console',lambda m:print(m.text[:700],flush=True) if m.type=='error' else None)
    def studio(route):
        response=route.fetch()
        src=response.text().replace('requestAnimationFrame(animate);','')
        src=src.replace('new THREE.WebGLRenderer({ canvas,','new THREE.WebGLRenderer({ canvas, alpha:true,preserveDrawingBuffer:true,')
        route.fulfill(response=response,body=src+'\nwindow.studio={sites:DIVE_SITES,d:diveScene,r:renderer,T:THREE};')
    page.route('**/app.js*',studio)
    page.goto('http://localhost:8080/biota/',wait_until='domcontentloaded')
    page.evaluate("""()=>{
      const {r,d,T}=studio;
      r.setPixelRatio(1); r.setClearColor(0,0);
      d.resize(640,360);
      const scene=new T.Scene();
      scene.add(new T.HemisphereLight(0xfffaff,0xffead5,1.68));
      for(const [x,y,z,power,color] of [[4,6,4,2.1,0xfff6ed],[-3,3,-3,1.3,0xc7eaff],[-4,0,3,.56,0xfffcfa]]){
        const light=new T.DirectionalLight(color,power);
        light.position.set(x,y,z);scene.add(light);
      }
      // Animal materials white-balance the blue reef light, so tint the studio to match.
      scene.traverse(o=>{if(o.isLight){o.color.multiply(new T.Color(.69,1.18,1.43));o.groundColor?.multiply(new T.Color(.69,1.18,1.43))}});
      Object.assign(studio,{seen:new Set(),scene,cam:new T.OrthographicCamera(-1,1,1,-1,.01,10)});
    }""")
    order=[int(a) for a in sys.argv[1:]] or [0,12,4,10,5,11,13,2,3,1,6,7,8,9]
    for i in order:
        images=page.evaluate("""async i=>{
          const {sites,d,r,T,seen,scene,cam}=studio;
          const site=sites[i];await d.load(site);d.update(.016);
          const out={},gl=r.getContext(),width=480,height=336;
          function shot(){return r.domElement.toDataURL('image/webp',.945).split(',')[1]}
          function bounds(){
            const buf=new Uint8Array(width*height*4);
            gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,buf);
            let l=width,b=height,t=0,h=0;
            for(let y=0;y<height;y++)for(let x=0;x<width;x++){
              if(buf[(y*width+x)*4+3]<10)continue;
              l=Math.min(l,x);h=Math.max(h,x);b=Math.min(b,y);t=Math.max(t,y);
            }
            return [l,b,h,t];
          }
          r.setSize(width,height);
          for(const a of d.actors){
            if(!a.ready)throw Error('actor missing');
            const id=a.sp.id;
            if(seen.has(id))continue;
            // Coverage writes partial alpha, which a transparent canvas would keep. Blend fins here instead.
            a.wrapper.traverse(o=>{const m=o.material;if(m?.alphaToCoverage){m.alphaToCoverage=false;m.transparent=true;m.needsUpdate=true}});
            const w=a.wrapper, q=w.quaternion.clone(), pos=w.position.clone(),scale=w.scale.clone();
            scene.add(w); w.position.set(0,0,0);w.scale.setScalar(1/a.length);
            const pitch=({ray:1.22,turtle:.66,octopus:.68})[a.sp.archetype]??.065;
            w.rotation.set(pitch,-.22,.028);
            let x=0,y=0,span=3.5;
            for(let pass=0;pass<4;pass++){
              cam.position.set(x,y,1.7);cam.zoom=2/span;cam.top=.7;cam.bottom=-.7;cam.updateProjectionMatrix();
              r.render(scene,cam);
              const [l,b,h,t]=bounds();
              if(h<=l || t<=b)throw Error('empty '+id);
              if(l<2||b<2||h>=width-2||t>=height-2){span*=1.65;continue}
              if(pass && Math.max((h-l)/width,(t-b)/height)>.84){
                out['fish/'+id]=shot();seen.add(id);break;
              }
              x+=((l+h+1)/2-width/2)*span/width;
              y+=((t+b+1)/2-height/2)*span/width;
              span*=Math.max((h-l+1)/width,(t-b+1)/height)/.907;
            }
            if(!seen.has(id))throw Error('failed framing '+id);
            d.actorRoot.add(w);w.position.copy(pos);w.quaternion.copy(q);w.scale.copy(scale);
          }
          if(i===0){r.setSize(960,540);d.render(r);out['sites/'+site.id]=shot()}
          return out;
        }""",i)
        for key,data in images.items():
            Path('guide/'+key+'.webp').write_bytes(b64decode(data))
        print(i,list(images),flush=True)
    if len(order)==14: assert page.evaluate('studio.seen.size')==64
