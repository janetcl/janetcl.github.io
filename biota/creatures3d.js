import * as THREE from "./three.js";
import { pileSand } from "./sandDrifts.js?v=3";
import { buildDayOctopus } from "./octopus.js?v=3";
import { buildPhotoRay, hasRaySkin } from "./rays.js?v=1";
import { buildToadfish } from "./toadfish.js?v=1";
import {
  oceanDomeVertex,
  oceanDomeFragment,
  waterSurfaceVertex,
  waterSurfaceFragment,
  seabedVertex,
  seabedFragment,
} from "./shaders.js?v=28";
import { renderOcean, warmOcean } from "./oceanPass.js?v=6";

// Shared terrain for navigation, reef placement and rendered sand
// so bottom-dwellers (octopuses, morays) and coral colonies sit on the true sand surface with zero clipping.
function _fract(v) { return v - Math.floor(v); }
function _hash2(px, pz) {
  return _fract(Math.sin(px * 127.1 + pz * 311.7) * 43758.5453);
}
function _noise2(px, pz) {
  const ix = Math.floor(px), iz = Math.floor(pz);
  let fx = px - ix, fz = pz - iz;
  fx = fx * fx * (3.0 - 2.0 * fx);
  fz = fz * fz * (3.0 - 2.0 * fz);
  const a = _hash2(ix, iz);
  const b = _hash2(ix + 1, iz);
  const c = _hash2(ix, iz + 1);
  const d = _hash2(ix + 1, iz + 1);
  return (a + (b - a) * fx) * (1 - fz) + (c + (d - c) * fx) * fz;
}
function _smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}
let drifts = null; // sand banked against the current reef
let edge = null; // where the shelf breaks: { x, drop, run }

// How far across the drop a point is: 0 on the shelf, 1 at the foot of the wall.
export const rimAt = (z) => edge.x + 0.75 * Math.sin(z * 0.34 + 0.6) + 0.32 * Math.sin(z * 0.93);

export function seabedHeightAt(x, z) {
  const dune = _noise2(x * 0.14, z * 0.14) * 0.85 + _noise2(x * 0.34, z * 0.34) * 0.32;
  const ripple = Math.sin(x * 2.4 + _noise2(x * 0.45, z * 0.45) * 3.0) * 0.055;
  const bowl = _smoothstep(5.5, 16.0, Math.hypot(x, z)) * 1.45;
  if (edge) {
    const over = _smoothstep(0, edge.run, x - rimAt(z));
    // Past the rim the floor keeps falling away instead of rising to a horizon.
    return -2.85 + (dune + ripple + bowl) * (1 - over) - edge.drop * over + (drifts ? drifts.heightAt(x, z) : 0);
  }
  return -2.85 + dune + ripple + bowl + (drifts ? drifts.heightAt(x, z) : 0);
}

export function seabedNormalAt(x, z, out = new THREE.Vector3()) {
  const e = 0.18;
  const h = seabedHeightAt(x, z);
  const hx = seabedHeightAt(x + e, z) - h;
  const hz = seabedHeightAt(x, z + e) - h;
  return out.set(-hx, e, -hz).normalize();
}

// ============================================================================
// Procedural High-Resolution Skin & Fin CanvasTexture Generators
// ============================================================================

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext("2d") };
}

function addScalesOverlay(ctx, w, h, alpha = 0.14, scaleSize = 18) {
  ctx.save();
  ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
  ctx.lineWidth = 1.2;
  for (let y = 0; y < h + scaleSize; y += scaleSize * 0.62) {
    const row = Math.floor(y / (scaleSize * 0.62));
    const offset = (row % 2) * (scaleSize * 0.5);
    for (let x = -scaleSize; x < w + scaleSize; x += scaleSize) {
      ctx.beginPath();
      ctx.arc(x + offset, y, scaleSize * 0.52, -0.45 * Math.PI, 0.45 * Math.PI);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function makeScaleBumpTexture() {
  const { c, ctx } = makeCanvas(512, 256);
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 512, 256);
  const s = 14;
  for (let y = 0; y < 270; y += s * 0.62) {
    const row = Math.floor(y / (s * 0.62));
    const off = (row % 2) * (s * 0.5);
    for (let x = -s; x < 528; x += s) {
      const g = ctx.createRadialGradient(x + off - 2, y, 1, x + off, y, s * 0.55);
      g.addColorStop(0, "#b8b8b8");
      g.addColorStop(0.75, "#828282");
      g.addColorStop(1, "#4e4e4e");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x + off, y, s * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

const SHARED_SCALE_BUMP = makeScaleBumpTexture();

function makeFinTexture(colorA, colorB, pattern = "rays", alpha = 0.86) {
  const { c, ctx } = makeCanvas(256, 256);
  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, colorA);
  grad.addColorStop(0.75, colorB || colorA);
  grad.addColorStop(1, "rgba(255,255,255,0.22)");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Delicate translucent fin rays
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    const y = (i / 23) * 256;
    ctx.beginPath();
    ctx.moveTo(0, 128 + (y - 128) * 0.35);
    ctx.quadraticCurveTo(164,128+(y-128)*.69,256,y);
    ctx.stroke();
  }
  if (pattern === "banded") {
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = colorB;
    for (let x = 22; x < 256; x += 44) {
      ctx.fillRect(x, 0, 18, 256);
    }
  } else if (pattern === "edged") {
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = colorB;
    ctx.fillRect(222, 0, 34, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Paint species-specific fish skin texture
// UV convention: x = 0 (nose) -> 1 (tail), y = 0 (dorsal) -> 0.5 (flank/belly) -> 1 (dorsal)
// Actually we map flank nicely: y=0.5 is dorsal, y=0 & y=1 is ventral, or let's map:
// angle theta from 0 (top dorsal) -> pi (bottom ventral) -> 2pi (top dorsal)
// So v = 0..1 means: v=0 top dorsal, v=0.25 right flank, v=0.5 bottom ventral, v=0.75 left flank, v=1 top dorsal.
function makeFishSkinTexture(sp) {
  const { c, ctx } = makeCanvas(1024, 512);
  const W = 1024, H = 512;
  const v = sp.visual;

  // Helper to paint symmetrically on both flanks (v=0..0.5 and mirrored v=1..0.5)
  const paintSymmetric = (drawFn) => {
    ctx.save();
    drawFn(ctx, false);
    ctx.restore();
    ctx.save();
    ctx.translate(0, H);
    ctx.scale(1, -1);
    drawFn(ctx, true);
    ctx.restore();
  };

  // Base gradient (subtle countershading from dorsal to ventral)
  paintSymmetric((g) => {
    const bg = g.createLinearGradient(0, 0, 0, H * 0.5);
    bg.addColorStop(0, v.baseColor);
    bg.addColorStop(0.7, v.baseColor);
    bg.addColorStop(1, lighten(v.baseColor, 0.22));
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H * 0.52);
  });

  const pat = v.pattern;

  if (pat === "regional") {
    paintSymmetric(g => {
      const mark=v.mark;
      const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();};
      const bar=(x,w,c)=>{g.fillStyle=c;g.fillRect(x,0,w,256);};
      if (mark==="two") {bar(198,78,"#eeeedd");bar(614,80,"#eeeedd");}
      if(sp.id==="regalAngel"){
        for(let x=235;x<950;x+=105){
          for(const [width,color] of [[66,"#122951"],[45,"#cdf6ff"]]){
            g.strokeStyle=color;g.lineWidth=width;g.beginPath();
            g.moveTo(x,0);g.quadraticCurveTo(x-65,110,x+22,256);g.stroke();
          }
        }
      } else if(sp.id==="hawaiianSergeant"){
        const back=g.createLinearGradient(0,0,0,256);
        back.addColorStop(0,"#87905d");back.addColorStop(.41,"#bcbb92");back.addColorStop(1,"#e1eee7");
        g.fillStyle=back;g.fillRect(0,0,W,256);
        for(let i=0;i<5;i++){
          const x=262+i*167;
          const band=g.createLinearGradient(0,0,0,242);
          band.addColorStop(.4,"#172832");band.addColorStop(1,"#20314025");
          g.lineWidth=58;g.strokeStyle=band;g.beginPath();g.moveTo(x,0);
          g.quadraticCurveTo(x-42,113,x-18,234);g.stroke();
        }
      } else if (mark==="bars") {
        g.fillStyle="#f1cf44";g.fillRect(0,0,W,92);
        for(let i=0;i<5;i++) bar(150+i*167,58,"#142433");
      }
      if(mark==="saddle"){
        bar(0,278,"#226f77");
        const saddle=g.createLinearGradient(0,0,0,202);
        saddle.addColorStop(.1,"#cb4f19");saddle.addColorStop(.55,"#ff8b2d");saddle.addColorStop(1,"#c9471400");
        g.fillStyle=saddle;g.beginPath();g.moveTo(218,0);g.lineTo(437,0);g.lineTo(373,203);g.lineTo(297,200);g.fill();
        for(let i=0;i<5;i++){
          g.strokeStyle="#30bba1";g.lineWidth=5;g.beginPath();
          g.moveTo(27,52+i*32);g.quadraticCurveTo(120,16+i*34,260,64+i*31);g.stroke();
        }
        for(let i=0;i<22;i++)for(let j=0;j<10;j++) dot(420+i*27,12+j*23+(i%2)*10,5,"#91402e80");
      }
      if(mark==="four"){
        bar(0,298,"#f4f3de");
        g.fillStyle="#2e2c29";g.fillRect(264,0,W,138);bar(188,55,"#221f1b");bar(0,103,"#f3c147");
        for(let i=0;i<20;i++)for(let j=0;j<5;j++){
          dot(318+i*27,137+10*j+Math.sin(i*.23)*6,4.5-j*.72,"#3927159e");
        }
        for(const x of [440,712]){g.fillStyle="#fffce6";g.beginPath();g.ellipse(x,80,60,23,-.13,0,Math.PI*2);g.fill();}
      }
      if (mark==="king") {bar(280,80,"#fff6de");bar(875,150,"#f2ca23");}
      if (mark==="yellow") {bar(182,62,"#303336");bar(875,150,"#ffd21c");}
      if(sp.id==="goatfish"){
        const silver=g.createLinearGradient(0,0,0,256);
        silver.addColorStop(0,"#a58a65");silver.addColorStop(.6,"#f7e7d4");silver.addColorStop(1,"#e3dac9");
        g.fillStyle=silver;g.fillRect(0,0,W,256);
        for(const y of [92,143,158,172]){g.fillStyle="#c8834c65";g.fillRect(98,y,900,3);}
        g.strokeStyle="#e8ae21";g.lineWidth=21;g.beginPath();g.moveTo(130,116);
        g.quadraticCurveTo(627,128,1024,119);g.stroke();
      } else if (mark==="stripe") {g.fillStyle="#f5ae24";g.fillRect(0,112,W,30);}
      if (mark==="tail") dot(917,124,53,"#171d28");
      if (mark==="cheek") {g.fillStyle="#bd3572";g.fillRect(110,124,205,15);}
      if (mark==="edge" && sp.id!=="durgon") {g.fillStyle="#b6eaef";g.fillRect(320,10,580,12);g.fillRect(320,234,580,12);}
      if (mark==="blue") dot(884,122,16,"#dee098");
      if (mark==="opal" && sp.id!=="chromis") {dot(403,57,14,"#faf2dd");dot(532,62,12,"#faf2dd");}
      if (mark==="silver") for(let i=0;i<10;i++)dot(290+i*58,90,7,"#34414c");
      if(sp.id==="emperor"){
        for(let j=0;j<12;j++){
          g.strokeStyle="#ffe550";g.lineWidth=9;g.beginPath();
          g.moveTo(280,j*22+10);g.quadraticCurveTo(430,j*22+27,1024,j*22-22);g.stroke();
        }
        bar(132,116,"#131d35");bar(121,11,"#85dfff");bar(248,15,"#85dfff");
      }else if (["lines","gold"].includes(mark)) for(let i=0;i<(sp.id==="snapper"?4:6);i++){
        g.fillStyle=mark==="gold"?"#f2bc34":"#baf0ff";g.fillRect(95,25+i*38,840,10);
      }
      if(sp.id==="millet"){
        // The vertical texture axis is angular, so space rows in flank
        // height first, then map back onto the curved body.
        const lemon=g.createLinearGradient(0,0,0,256);
        for(const [stop,color] of [[0,"#f4c92b"],[.29,"#f7df79"],[.59,"#fff1b4"],[.86,"#f6e9cf"],[1,"#edce61"]])lemon.addColorStop(stop,color);
        g.fillStyle=lemon;g.fillRect(0,0,W,256);
        const face=g.createLinearGradient(0,0,350,0);
        face.addColorStop(0,"#fff1c5");face.addColorStop(.5,"#e2decd");face.addColorStop(1,"#f6e6c500");
        g.fillStyle=face;g.fillRect(0,0,350,256);
        g.beginPath();g.moveTo(166,0);g.lineTo(108,150);g.lineTo(140,227);g.lineTo(193,100);g.lineTo(238,0);
        g.fillStyle="#5b474686";g.fill();
        for(let i=0;i<16;i++){
          for(let j=0;j<17;j++){
            const h=(j-8)/9;
            const y=Math.acos(-h)*256/Math.PI;
            const x=293+i*36+48*h+15*Math.sin(y*.018+i*.13);
            const fade=Math.min(1,(16-i)*.25)*Math.min(1,(17-j)*.19);
            const radius=(5.9+1.45*Math.sin(i*2.13+j*4.8))*fade;
            g.beginPath();
            g.ellipse(x,y,radius,radius*.49,-.15,0,Math.PI*2);
            g.fillStyle="rgba(44,29,23,"+(.5+.42*fade)+")";g.fill();
          }
        }
        const blotch=g.createRadialGradient(1017,125,25,1017,125,109);
        blotch.addColorStop(0,"#170f10");blotch.addColorStop(.74,"#2b1716");blotch.addColorStop(1,"#75431b00");
        g.fillStyle=blotch;g.fillRect(894,0,130,256);
      } else if (mark==="dots") {
        bar(139,52,"#27241b");bar(860,68,"#27241b");
        for(let i=0;i<11;i++)for(let j=0;j<8;j++){
          g.fillStyle="#372c23";g.beginPath();g.ellipse(264+i*54,17+j*30+Math.sin(i*.53)*6,9,4,0,0,Math.PI*2);g.fill();
        }
      }
      if(mark==="mask"){
        g.strokeStyle="#585341";g.lineWidth=6;
        for(let x=260;x<790;x+=43){
          g.beginPath();g.moveTo(x,0);g.lineTo(x-90,120);g.lineTo(x+10,250);g.stroke();
        }
        bar(748,285,"#ffcc18");dot(803,39,35,"#13141c");
        g.lineWidth=69;g.strokeStyle="#15181b";g.beginPath();g.moveTo(365,0);g.lineTo(178,250);g.stroke();
      }
      if(sp.id==="chromis"){
        const dusk=g.createLinearGradient(0,0,0,256);
        dusk.addColorStop(0,"#564444");dusk.addColorStop(.6,"#866c69");dusk.addColorStop(1,"#b79b82");
        g.fillStyle=dusk;g.fillRect(0,0,W,256);
        for(const x of [530,728,903])dot(x,49,15,"#f9efdb");
        for(let i=0;i<8;i++)for(let j=0;j<20;j++)dot(265+j*32,50+i*17+(j%2)*7,4,"#6acbef74");
      }
      if(sp.id==="durgon"){
        for(let i=0;i<25;i++)for(let j=0;j<16;j++)
          dot(270+i*28+(j%2)*14,30+j*13,4,"#67889540");
        for(const y of [22,228]){
          g.strokeStyle="#b3e4dc";g.lineWidth=8;g.beginPath();g.moveTo(450,y);
          g.quadraticCurveTo(740,y+(y<80?9:-9),905,y);g.stroke();
        }
        for(let i=0;i<6;i++){
          g.beginPath();g.strokeStyle="#468caa";g.lineWidth=3;
          g.moveTo(8,125+i*6);g.quadraticCurveTo(125,120-i*13,290,35+i*10);g.stroke();
        }
      }
      if(sp.id==="clownTrigger"){
        for(let j=0;j<2;j++)for(let i=0;i<5;i++)dot(250+i*142+j*48,162+j*56,29,"#fffbea");
        bar(0,70,"#ffc937");return;
      }
      if (["flecks","marble","speckle"].includes(mark))for(let i=0;i<150;i++){
        dot(80+(i*139)%900,16+(i*53)%215,mark==="marble"?11+i%23:6,
          mark==="speckle"?"#eeeada":i%3?"#121d3055":"#c5dcd954");
      }
    });
  } else if (pat === "humuhumu") {
    // Iconic cubist Hawaiian Reef Triggerfish geometry!
    paintSymmetric((g) => {
      // Warm olive-tan back, bright cream belly
      g.fillStyle = "#b89f72";
      g.fillRect(0, 0, W, H * 0.25);
      g.fillStyle = "#f2eee2";
      g.fillRect(0, H * 0.25, W, H * 0.27);

      // Huge diagonal jet-black saddle wedge across lower flank
      g.fillStyle = "#121620";
      g.beginPath();
      g.moveTo(W * 0.24, H * 0.14);
      g.lineTo(W * 0.56, H * 0.19);
      g.lineTo(W * 0.80, H * 0.49);
      g.lineTo(W * 0.44, H * 0.49);
      g.closePath();
      g.fill();

      // Glowing golden-yellow V-chevron trim bordering the black wedge
      g.strokeStyle = "#ffd036";
      g.lineWidth = 14;
      g.beginPath();
      g.moveTo(W * 0.25, H * 0.14);
      g.lineTo(W * 0.57, H * 0.19);
      g.lineTo(W * 0.81, H * 0.48);
      g.stroke();

      // Black tail-base triangle wedge (rectangulus!)
      g.fillStyle = "#121620";
      g.beginPath();
      g.moveTo(W * 0.77, H * 0.24);
      g.lineTo(W * 0.99, H * 0.11);
      g.lineTo(W * 0.99, H * 0.39);
      g.closePath();
      g.fill();
      g.strokeStyle = "#ffd036";
      g.lineWidth = 10;
      g.stroke();

      // Electric sky-blue & black eye mask bar
      g.fillStyle = "#48b6ff";
      g.fillRect(W * 0.17, H * 0.04, W * 0.10, H * 0.22);
      g.fillStyle = "#141822";
      g.fillRect(W * 0.20, H * 0.05, W * 0.05, H * 0.21);

      // Yellow lip band near mouth
      g.fillStyle = "#ffca2c";
      g.fillRect(0, H * 0.20, W * 0.09, H * 0.10);
    });
  } else if (pat === "yellowTang") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, W, H * 0.5);
      grad.addColorStop(0, "#ffe824");
      grad.addColorStop(0.55, "#ffd400");
      grad.addColorStop(1, "#ffbe00");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);
      // Soft luminous mid-flank sheen
      g.fillStyle = "rgba(255,255,210,0.28)";
      g.beginPath();
      g.ellipse(W * 0.52, H * 0.25, W * 0.28, H * 0.07, 0, 0, Math.PI * 2);
      g.fill();
      // Razor-sharp white scalpel spine at tail peduncle!
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.ellipse(W * 0.87, H * 0.25, 28, 8, 0, 0, Math.PI * 2);
      g.fill();
    });
  } else if (pat === "convict") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, 0, H * 0.5);
      grad.addColorStop(0, "#777e51");
      grad.addColorStop(0.45, "#c9cdb4");
      grad.addColorStop(1, "#f7f9f5");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);
      // Bands taper around the belly and bend with the flank.
      g.fillStyle = "#181d26";
      const xs = [0.16, 0.30, 0.45, 0.60, 0.74, 0.87];
      xs.forEach((xf, idx) => {
        const bw = idx === 5 ? 20 : 36;
        const h = H * (idx === 0 ? .34 : .45);
        const x = W*xf;
        g.beginPath();
        g.moveTo(x,0);
        g.bezierCurveTo(x-12,h*.4,x+5,h*.72,x+16,h);
        g.bezierCurveTo(x+bw+6,h*.68,x+bw-8,h*.42,x+bw,0);
        g.fill();
      });
    });
  } else if (pat === "achilles") {
    paintSymmetric((g) => {
      g.fillStyle = "#141219";
      g.fillRect(0, 0, W, H * 0.52);
      // Blazing tangerine Achilles teardrop near tail!
      const tg = g.createRadialGradient(W * 0.78, H * 0.25, 10, W * 0.77, H * 0.25, 115);
      tg.addColorStop(0, "#ff7b1c");
      tg.addColorStop(0.75, "#ff4800");
      tg.addColorStop(1, "rgba(255,72,0,0)");
      g.fillStyle = tg;
      g.beginPath();
      g.moveTo(W * 0.64, H * 0.25);
      g.quadraticCurveTo(W * 0.76, H * 0.10, W * 0.89, H * 0.25);
      g.quadraticCurveTo(W * 0.76, H * 0.40, W * 0.64, H * 0.25);
      g.fill();
      // Electric pale-blue dorsal & ventral trim lines
      g.fillStyle = "#7fe6ff";
      g.fillRect(W * 0.22, 0, W * 0.65, 10);
      g.fillStyle = "#ff5c1a";
      g.fillRect(W * 0.25, 10, W * 0.60, 8);
      // Crisp white chin/gill highlight
      g.fillStyle = "#e8f6ff";
      g.fillRect(W * 0.16, H * 0.30, 12, H * 0.12);
    });
  } else if (pat === "parrotfish") {
    // Iridescent turquoise, emerald & magenta Spectacled Parrotfish!
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, W, H * 0.5);
      grad.addColorStop(0, "#10b8a8");
      grad.addColorStop(0.45, "#199ec7");
      grad.addColorStop(0.85, "#26d4a4");
      grad.addColorStop(1, "#16808a");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);

      // Luminous rose-magenta mid-body saddle & scale rims
      g.fillStyle = "rgba(242, 92, 162, 0.38)";
      g.beginPath();
      g.ellipse(W * 0.50, H * 0.26, W * 0.28, H * 0.14, 0, 0, Math.PI * 2);
      g.fill();

      // Signature 'spectacled' pale turquoise band across the snout & eyes
      g.strokeStyle = "#ff78b8";
      g.lineWidth = 10;
      g.beginPath();
      g.moveTo(W * 0.05, H * 0.22);
      g.quadraticCurveTo(W * 0.16, H * 0.12, W * 0.27, H * 0.22);
      g.stroke();

      // Turquoise-jade parrot beak tint
      g.fillStyle = "#6efce0";
      g.fillRect(0, H * 0.18, W * 0.07, H * 0.14);

      // Bold coral-pink scale lattice
      g.strokeStyle = "rgba(255, 128, 185, 0.45)";
      g.lineWidth = 2.2;
      for (let y = 18; y < H * 0.48; y += 22) {
        for (let x = W * 0.22; x < W * 0.92; x += 28) {
          g.beginPath();
          g.arc(x + ((y / 22) % 2) * 14, y, 12, -1.1, 1.1);
          g.stroke();
        }
      }
    });
  } else if (pat === "moorish") {
    paintSymmetric((g) => {
      // Ivory white base with rich golden rear saddle
      g.fillStyle = "#faf6e8";
      g.fillRect(0, 0, W, H * 0.52);
      g.fillStyle = "#f7c42c";
      g.fillRect(W * 0.44, H * 0.02, W * 0.30, H * 0.48);

      // Two sweeping midnight-black vertical bands
      g.fillStyle = "#10131a";
      g.fillRect(W * 0.18, 0, W * 0.21, H * 0.52);
      g.fillRect(W * 0.68, 0, W * 0.24, H * 0.52);

      // Bright orange snout saddle (distinguishes Moorish Idol from Bannerfish!)
      g.fillStyle = "#ff7b1c";
      g.beginPath();
      g.ellipse(W * 0.09, H * 0.19, 44, 18, 0.15, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#10131a";
      g.fillRect(0, H * 0.20, W * 0.05, H * 0.12);
    });
  } else if (pat === "longnose") {
    paintSymmetric((g) => {
      // Bright canary yellow body
      g.fillStyle = "#ffe01c";
      g.fillRect(0, 0, W, H * 0.52);
      // Jet-black upper head triangle + snowy-white lower cheek/snout!
      g.fillStyle = "#12151e";
      g.beginPath();
      g.moveTo(0, H * 0.23);
      g.lineTo(W * 0.34, 0);
      g.lineTo(W * 0.36, H * 0.24);
      g.closePath();
      g.fill();
      g.fillStyle = "#f7f8fa";
      g.beginPath();
      g.moveTo(0, H * 0.23);
      g.lineTo(W * 0.36, H * 0.24);
      g.lineTo(W * 0.32, H * 0.49);
      g.lineTo(0, H * 0.35);
      g.closePath();
      g.fill();
      // Fake predator-confusing black eyespot near rear anal edge
      g.fillStyle = "#111318";
      g.beginPath();
      g.arc(W * 0.80, H * 0.41, 22, 0, Math.PI * 2);
      g.fill();
    });
  } else if (pat === "trevally") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, 0, H * 0.5);
      grad.addColorStop(0, "#3a5778");
      grad.addColorStop(0.28, "#8fb0cf");
      grad.addColorStop(0.55, "#dbe8f2");
      grad.addColorStop(1, "#f2f7fc");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);
      // Subtle metallic lateral line & scutes near tail
      g.strokeStyle = "rgba(255,255,255,0.55)";
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(W * 0.22, H * 0.18);
      g.quadraticCurveTo(W * 0.44, H * 0.13, W * 0.56, H * 0.25);
      g.lineTo(W * 0.95, H * 0.25);
      g.stroke();
    });
  } else if (pat === "clownfish") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, 0, H * 0.5);
      grad.addColorStop(0, "#f54905");
      grad.addColorStop(0.6, "#ff6814");
      grad.addColorStop(1, "#ff8b38");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);

      // Three crisp black-rimmed pearl-white bands
      const drawBand = (cx, width, bulge = 0) => {
        g.fillStyle = "#0e1017";
        g.beginPath();
        g.moveTo(cx - width * 0.62, 0);
        g.quadraticCurveTo(cx - width * 0.62 - bulge, H * 0.25, cx - width * 0.55, H * 0.52);
        g.lineTo(cx + width * 0.55, H * 0.52);
        g.quadraticCurveTo(cx + width * 0.62 - bulge * 0.3, H * 0.25, cx + width * 0.62, 0);
        g.closePath();
        g.fill();

        g.fillStyle = "#ffffff";
        g.beginPath();
        g.moveTo(cx - width * 0.44, 0);
        g.quadraticCurveTo(cx - width * 0.44 - bulge, H * 0.25, cx - width * 0.38, H * 0.52);
        g.lineTo(cx + width * 0.38, H * 0.52);
        g.quadraticCurveTo(cx + width * 0.44 - bulge * 0.3, H * 0.25, cx + width * 0.44, 0);
        g.closePath();
        g.fill();
      };
      drawBand(W * 0.25, 68, 0);
      drawBand(W * 0.56, 82, 34);
      drawBand(W * 0.87, 44, 0);
    });
  } else if (pat === "regalTang") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, W, H * 0.5);
      grad.addColorStop(0, "#104ce0");
      grad.addColorStop(0.6, "#1b6bff");
      grad.addColorStop(1, "#0d3ec2");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);

      // Calligraphic black painter's palette loop
      g.fillStyle = "#0d1018";
      g.beginPath();
      g.moveTo(W * 0.18, H * 0.16);
      g.bezierCurveTo(W * 0.38, H * 0.02, W * 0.72, H * 0.04, W * 0.90, H * 0.16);
      g.lineTo(W * 0.90, H * 0.35);
      g.bezierCurveTo(W * 0.70, H * 0.30, W * 0.45, H * 0.18, W * 0.20, H * 0.24);
      g.closePath();
      g.fill();

      // Blue oval window inside palette
      g.fillStyle = "#1b6bff";
      g.beginPath();
      g.ellipse(W * 0.56, H * 0.16, W * 0.14, H * 0.065, -0.05, 0, Math.PI * 2);
      g.fill();

      // Bright yellow wedge into the tail
      g.fillStyle = "#ffe524";
      g.beginPath();
      g.moveTo(W * 0.80, H * 0.25);
      g.lineTo(W * 1.0, H * 0.12);
      g.lineTo(W * 1.0, H * 0.39);
      g.closePath();
      g.fill();
    });
  } else if (pat === "lionfish") {
    paintSymmetric((g) => {
      g.fillStyle = "#f7ede0";
      g.fillRect(0, 0, W, H * 0.52);
      for (let i = 0; i < 14; i++) {
        const x = (i / 14) * W;
        g.fillStyle = i % 2 === 0 ? "#8f1f18" : "#c7422a";
        g.fillRect(x, 0, i % 2 === 0 ? 34 : 14, H * 0.52);
      }
    });
  } else if (pat === "napoleon") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, W, H * 0.5);
      grad.addColorStop(0, "#1c8f87");
      grad.addColorStop(0.5, "#25b09c");
      grad.addColorStop(1, "#145773");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);

      // Maori facial filigree & vertical scale stripes
      g.strokeStyle = "#88ffe0";
      g.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        g.beginPath();
        g.moveTo(W * 0.04, H * (0.08 + i * 0.05));
        g.bezierCurveTo(W * 0.14, H * (0.04 + i * 0.05), W * 0.20, H * (0.14 + i * 0.04), W * 0.30, H * (0.09 + i * 0.05));
        g.stroke();
      }
      g.fillStyle = "rgba(12, 48, 72, 0.38)";
      for (let x = W * 0.32; x < W * 0.92; x += 30) {
        g.fillRect(x, H * 0.04, 12, H * 0.44);
      }
      // Signature double black lines behind eye
      g.strokeStyle = "#0e1d29";
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(W * 0.20, H * 0.18);
      g.lineTo(W * 0.31, H * 0.14);
      g.moveTo(W * 0.20, H * 0.23);
      g.lineTo(W * 0.31, H * 0.21);
      g.stroke();
    });
  } else if (pat === "mandarin") {
    paintSymmetric((g) => {
      // Vibrant psychedelic tangerine base
      g.fillStyle = "#ff5e14";
      g.fillRect(0, 0, W, H * 0.52);

      // Swirled cyanophore blue & neon emerald arabesque stripes rimmed in deep indigo
      const curves = [
        [0.10, 0.12, 0.26, 0.38, 0.44, 0.10],
        [0.24, 0.04, 0.42, 0.44, 0.62, 0.16],
        [0.44, 0.06, 0.60, 0.44, 0.80, 0.14],
        [0.64, 0.06, 0.78, 0.40, 0.94, 0.22],
        [0.15, 0.34, 0.36, 0.22, 0.54, 0.42],
      ];
      curves.forEach(([x1, y1, cx, cy, x2, y2], idx) => {
        g.lineCap = "round";
        g.strokeStyle = "#0b1a3b";
        g.lineWidth = 34;
        g.beginPath();
        g.moveTo(W * x1, H * y1);
        g.quadraticCurveTo(W * cx, H * cy, W * x2, H * y2);
        g.stroke();

        g.strokeStyle = idx % 2 === 0 ? "#00d4ff" : "#18f085";
        g.lineWidth = 18;
        g.stroke();
      });
    });
  } else if (pat === "garibaldi") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, 0, H * 0.5);
      grad.addColorStop(0, "#ff4800");
      grad.addColorStop(0.5, "#ff6b0a");
      grad.addColorStop(1, "#ff8b24");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);
      // Warm golden shimmer highlight along cheek & flank
      g.fillStyle = "rgba(255, 220, 120, 0.26)";
      g.beginPath();
      g.ellipse(W * 0.45, H * 0.24, W * 0.28, H * 0.12, 0, 0, Math.PI * 2);
      g.fill();
    });
  } else if (pat === "frenchAngel") {
    paintSymmetric((g) => {
      g.fillStyle = "#171c26";
      g.fillRect(0, 0, W, H * 0.52);
      // Shimmering 24k gold scale crescents across every flank scale!
      g.strokeStyle = "#f7c948";
      g.lineWidth = 3.2;
      for (let y = 24; y < H * 0.47; y += 22) {
        const row = Math.floor(y / 22);
        for (let x = W * 0.24; x < W * 0.90; x += 26) {
          g.beginPath();
          g.arc(x + (row % 2) * 13, y, 10, -1.05, 1.05);
          g.stroke();
        }
      }
      // Subtle pale-cream snout & golden eye ring
      g.fillStyle = "#c9d2de";
      g.fillRect(0, H * 0.19, W * 0.08, H * 0.13);
    });
  } else if (pat === "toadfish") {
    paintSymmetric((g) => {
      g.fillStyle = "#364054";
      g.fillRect(0, 0, W, H * 0.52);
      // Bold zebra-striped face & mottled slate body with canary yellow trim
      for (let i = 0; i < 10; i++) {
        g.fillStyle = i % 2 === 0 ? "#f2f4f8" : "#1c2230";
        g.fillRect(W * 0.02 + i * 24, 0, 13, H * 0.52);
      }
      g.fillStyle = "rgba(220,230,245,0.22)";
      for (let i = 0; i < 42; i++) {
        g.beginPath();
        g.arc(W * (0.28 + ((i * 73) % 68) / 100), H * (0.06 + ((i * 37) % 40) / 100), 10 + (i % 9), 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = "#ffe433";
      g.fillRect(W * 0.25, 0, W * 0.72, 12);
    });
  }

  if (pat === "regional") {
    paintSymmetric(g=>{
      const shade=g.createLinearGradient(0,0,0,H/2);
      shade.addColorStop(0,"rgba(4,20,26,.52)");
      shade.addColorStop(.38,"rgba(4,20,26,.08)");
      shade.addColorStop(.56,"rgba(252,244,202,.10)");
      shade.addColorStop(1,"rgba(226,236,216,.48)");
      g.fillStyle=shade;
      g.fillRect(0,0,W,H/2);
      g.lineWidth=3;
      g.strokeStyle="rgba(243,230,185,.43)";
      g.beginPath();g.moveTo(265,98);g.quadraticCurveTo(504,72,945,116);g.stroke();
      g.lineWidth=6;
      g.strokeStyle="rgba(22,31,31,.68)";
      g.beginPath();g.moveTo(0,136);g.quadraticCurveTo(45,146,108,142);g.stroke();
      for(let y=25;y<225;y+=11)for(let x=310;x<920;x+=17){
        g.fillStyle="rgba(255,255,230,"+(.05+.11*Math.abs(Math.sin(x*2+y*1.31)))+")";
        g.fillRect(x+(y%2)*8,y,7,3);
      }
    });
  }
  // Countershade the finished pigment, including the patterned regions.
  paintSymmetric(g=>{
    const shade=g.createLinearGradient(0,0,0,256);
    shade.addColorStop(0,sp.id==="millet"?"#b19b2733":"#091b2da6");shade.addColorStop(.38,"#10212110");
    shade.addColorStop(.53,"#c9f5ff0c");shade.addColorStop(1,"#fff3db70");
    g.fillStyle=shade;g.fillRect(0,0,W,256);
    for(let i=0;i<2400;i++){
      const x=(i*317.331)%W,y=(i*i*1.787)%256;
      g.fillStyle=i%2?"#ebfff821":"#08172618";
      g.fillRect(x,y,1.7,1.1);
    }
    for(const [offset,c] of [[5,"#ffffff65"],[0,"#161517a0"]]){
      g.strokeStyle=c;g.lineWidth=2;g.globalAlpha=sp.id==="millet"?.31:.64;g.beginPath();g.moveTo(231+offset,70);
      g.bezierCurveTo(310+offset,88,323+offset,153,203+offset,183);g.stroke();
      g.beginPath();g.moveTo(0,138+offset);g.quadraticCurveTo(33,138+offset,sp.id==="millet"?46:96,135+offset);g.stroke();
    }
    g.lineWidth=1.8;g.strokeStyle="#261f253e";g.beginPath();
    g.moveTo(305,93);g.bezierCurveTo(540,75,704,115,1006,124);g.stroke();
  });
  addScalesOverlay(ctx, W, H, pat === "frenchAngel" ? 0.04 : 0.11, 18);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function lighten(hex, amount) {
  const col = new THREE.Color(hex);
  col.lerp(new THREE.Color(0xffffff), amount);
  return `#${col.getHexString()}`;
}

// ============================================================================
// Reusable Multi-Layer Glossy Marine Eye
// ============================================================================
function createEye(radius, irisColor = "#f0c858", horizontalSlit = false) {
  const g = new THREE.Group();
  const sclera = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 18, 14),
    new THREE.MeshPhysicalMaterial({
      color: irisColor,
      roughness: 0.15,
      metalness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    })
  );
  g.add(sclera);

  const pupilGeo = horizontalSlit
    ? new THREE.SphereGeometry(radius, 20, 10).scale(.76, .18, .23)
    : new THREE.SphereGeometry(radius * 0.58, 14, 12);
  const pupil = new THREE.Mesh(
    pupilGeo,
    new THREE.MeshBasicMaterial({ color: 0x05070c })
  );
  pupil.position.z = radius * (horizontalSlit ? .86 : .62);
  g.add(pupil);

  // Specular catchlight glint
  const glint = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.18, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  glint.position.set(radius * 0.24, radius * 0.28, radius * 0.92);
  g.add(glint);

  return g;
}

// ============================================================================
// 1. Parametric Sculpted 3D Reef Fish Builder
// ============================================================================
function getFishProfile(shape, u) {
  // u in [0..1] from nose tip (0) to caudal peduncle (1)
  // Returns { top, bot, halfW } normalized to height/width multipliers
  const s = Math.sin(Math.PI * Math.pow(u, 0.85));
  if (shape === "trigger") {
    // Angular kite-shaped Humuhumu silhouette
    const env = u < 0.45 ? Math.pow(u / 0.45, 0.72) : Math.pow((1 - u) / 0.55, 0.82);
    const tailPed = 0.18 + 0.82 * env;
    return { top: tailPed * 0.56, bot: -tailPed * 0.52, halfW: 0.14 + 0.86 * Math.sin(Math.PI * Math.pow(u, 0.75)) };
  }
  if(shape==="millet"){
    const disc=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.53);
    const rise=THREE.MathUtils.smoothstep(u,.038,.28);
    const tail=1-THREE.MathUtils.smoothstep(u,.89,1);
    return {top:.05+.47*disc*(.16+.84*rise)*tail-.14*(1-rise),
      bot:-.045-.398*disc*tail-.144*(1-rise),halfW:.1+.9*disc*(.46+.54*rise)};
  }
  if (shape === "butterfly") {
    // Short projecting jaws with a high forehead, broad caudal peduncle and deep belly.
    const disc=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(u,.9))),.74);
    const jaw=1-Math.exp(-Math.pow(u/.184,2));
    const fill=disc*(.42+.58*jaw);
    return {top:.063+.47*fill-.085*(1-jaw),bot:-.063-.387*fill-.085*(1-jaw),
      halfW:.09+.86*disc};
  }
  if (shape === "wrasse") {
    const belly=Math.pow(Math.sin(Math.PI*Math.pow(u,.8)),.87);
    const stalk=.14+.86*belly;
    return {top:stalk*.53,bot:-stalk*.48,halfW:.15+.83*belly};
  }
  if (shape === "tang" || shape === "moorish") {
    // Protruding snout + tall compressed reef disc!
    const snoutEnd = shape === "moorish" ? 0.24 : 0.18;
    let bodyEnv;
    if (u < snoutEnd) {
      const k = u / snoutEnd;
      bodyEnv = 0.11 + 0.24 * Math.pow(k, 1.5);
    } else {
      const k = (u - snoutEnd) / (1 - snoutEnd);
      bodyEnv = 0.35 + 0.65 * Math.sin(Math.PI * Math.pow(k, 0.78));
      bodyEnv *= 1 - 0.80 * Math.pow(k, 2.2);
    }
    const topBoost = shape === "moorish" ? 1.18 : 1.04;
    const ped = Math.max(0.12, bodyEnv);
    return {
      top: ped * 0.55 * topBoost,
      bot: -ped * 0.50,
      halfW: 0.12 + 0.88 * Math.sin(Math.PI * Math.pow(u, 0.72)),
    };
  }
  if (shape === "angel") {
    // Tall graceful diamond
    const env = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.82)), 0.75);
    return { top: (0.14 + 0.86 * env) * 0.58, bot: -(0.14 + 0.86 * env) * 0.56, halfW: 0.12 + 0.88 * s };
  }
  if (shape === "napoleon") {
    // Prominent bulbous forehead hump + thick tapering body
    const hump = 0.22 * Math.exp(-Math.pow((u - 0.18) / 0.11, 2));
    const env = Math.sin(Math.PI * Math.pow(u, 0.72));
    return {
      top: (0.18 + 0.78 * env) * 0.52 + hump,
      bot: -(0.16 + 0.78 * env) * 0.48,
      halfW: 0.16 + 0.84 * env,
    };
  }
  if (shape === "trevally") {
    // Steep muscular brow + fast streamlined tail taper
    const env = Math.sin(Math.PI * Math.pow(u, 0.64));
    const ped = 0.10 + 0.90 * env;
    return { top: ped * 0.55, bot: -ped * 0.48, halfW: 0.14 + 0.86 * env };
  }
  if (shape === "parrot" || shape === "clown" || shape === "garibaldi") {
    const env = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.74)), 0.82);
    const ped = 0.18 + 0.82 * env;
    return { top: ped * 0.54, bot: -ped * 0.48, halfW: 0.16 + 0.84 * env };
  }
  if (shape === "toadfish" || shape === "mandarin") {
    // Broad chunky head tapering gracefully back
    const env = Math.sin(Math.PI * Math.pow(u, 0.62));
    const headWide = 0.22 * Math.exp(-Math.pow((u - 0.2) / 0.18, 2));
    return { top: (0.16 + 0.76 * env) * 0.48, bot: -(0.16 + 0.76 * env) * 0.44, halfW: 0.18 + 0.75 * env + headWide };
  }
  if (shape === "disc") {
    const env = Math.pow(Math.sin(Math.PI * Math.pow(u,.81)),1.04);
    const cheek = Math.exp(-Math.pow((u-.2)/.14,2));
    return { top: .06+.43*env+.06*cheek, bot: -.065-.33*env-.06*cheek, halfW: .12+.91*env };
  }
  // Default fusiform
  const ped = 0.15 + 0.85 * s;
  return { top: ped * 0.54, bot: -ped * 0.48, halfW: 0.14 + 0.86 * s };
}

function createLoftedFishBody(sp) {
  const v = sp.visual;
  const segU = 48;
  const segV = 32;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    const x = (0.5 - u) * v.length; // +X is forward nose, -X is tail
    const prof = getFishProfile(v.shape, u);
    const topY = prof.top * v.height;
    const botY = prof.bot * v.height;
    const cy = (topY + botY) * 0.5;
    const ry = Math.max(0.004, (topY - botY) * 0.5);
    const rz = Math.max(0.004, prof.halfW * v.width * 0.5);

    // Taper smoothly to a clean rounded snout tip at u=0
    const nosePinch = u === 0 ? 0.001 : Math.min(1, Math.pow(u * 14, 0.45));

    for (let j = 0; j <= segV; j++) {
      const vf = j / segV;
      const theta = vf * Math.PI * 2; // 0 = top dorsal, pi/2 = +Z flank, pi = ventral, 3pi/2 = -Z flank
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      // Slight dorsal/ventral keel sharpness for natural fish silhouette
      const z = sinT * rz * nosePinch * (0.92 + 0.08 * Math.abs(sinT));
      const y = cy + cosT * ry * nosePinch;
      positions.push(x, y, z);
      uvs.push(u, vf);
    }
  }

  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j;
      const b = a + (segV + 1);
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  // Store rest positions for real-time sinusoidal swimming deformation!
  geo.userData.restPos = new Float32Array(positions);
  return geo;
}

function createTailFinGeo(style, height, length) {
  const shape = new THREE.Shape();
  const h = height * 0.5;
  const L = length;
  shape.moveTo(0, h * 0.24);
  if (style === "lunate" || style === "deepFork") {
    const sweep = style === "deepFork" ? 1.25 : 1.0;
    shape.quadraticCurveTo(-L * 0.45, h * 0.85 * sweep, -L * 1.08, h * 1.15 * sweep);
    shape.quadraticCurveTo(-L * 0.55, 0, -L * 1.08, -h * 1.15 * sweep);
    shape.quadraticCurveTo(-L * 0.45, -h * 0.85 * sweep, 0, -h * 0.24);
  } else if (style === "forked") {
    shape.quadraticCurveTo(-L*.42,h*.48,-L*.95,h*.95);
    shape.quadraticCurveTo(-L * 0.27, 0, -L * 0.95, -h * 0.95);
    shape.lineTo(0, -h * 0.24);
  } else if (style === "heart") {
    shape.bezierCurveTo(-L * 0.5, h * 1.1, -L * 1.05, h * 0.9, -L * 0.72, 0);
    shape.bezierCurveTo(-L * 1.05, -h * 0.9, -L * 0.5, -h * 1.1, 0, -h * 0.24);
  } else if (style === "rounded" || style === "fan") {
    shape.bezierCurveTo(-L * 0.45, h * 0.85, -L * 1.05, h * 0.65, -L * 0.98, 0);
    shape.bezierCurveTo(-L * 1.05, -h * 0.65, -L * 0.45, -h * 0.85, 0, -h * 0.24);
  } else {
    // truncate
    shape.lineTo(-L * 0.88, h * 0.82);
    shape.quadraticCurveTo(-L * 0.96, 0, -L * 0.88, -h * 0.82);
    shape.lineTo(0, -h * 0.24);
  }
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 14);
  // Normalize UVs cleanly across the tail so ray textures flow outward
  const pos = geo.attributes.position;
  const uvs = [];
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uvs.push(Math.min(1, Math.max(0, -px / (L * 1.1))), Math.min(1, Math.max(0, py / (h * 2.2) + 0.5)));
  }
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.userData.restPos = new Float32Array(pos.array);
  return geo;
}

function createRibbonFinGeo(sp, isDorsal) {
  const v = sp.visual;
  const shape = new THREE.Shape();
  const uStart = v.shape === "trigger" ? 0.44 : v.shape==="wrasse"?.19 : v.shape === "moorish" ? 0.28 : 0.24;
  const uEnd = 0.88;
  const steps = 16;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = uStart + (uEnd - uStart) * t;
    const x = (0.5 - u) * v.length;
    const prof = getFishProfile(v.shape, u);
    const yBase = (isDorsal ? prof.top : prof.bot) * v.height * 0.92;
    pts.push({ x, y: yBase, t });
  }
  shape.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i].x, pts[i].y);

  // Outer sweeping fin edge
  const finScale = v.pattern==="regional" ? (v.shape==="millet"?.105:v.shape==="trigger"?.22:v.shape==="butterfly"?.13:.16) :
    v.shape === "disc" ? .18 : v.shape === "angel" ? 0.55 : v.shape === "moorish" ? 0.42 : v.shape === "lionfish" ? 0.46 : 0.30;
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    const sweep = Math.sin(Math.PI * Math.pow(p.t, 0.72));
    const trail = v.shape === "angel" ? Math.pow(p.t, 2.0) * 0.36 : 0;
    const offset = (isDorsal ? 1 : -1) * v.height * (finScale * sweep + trail * 0.55);
    shape.lineTo(p.x - trail * 0.38, p.y + offset);
  }
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 10);
  const pos = geo.attributes.position;
  // Map fin rays from the attachment line to the outer margin.
  const uv=geo.attributes.uv;
  for(let i=0;i<pos.count;i++){
    const u=THREE.MathUtils.clamp(.5-pos.getX(i)/v.length,0,1);
    const profile=getFishProfile(v.shape,u);
    const base=(isDorsal?profile.top:profile.bot)*v.height*.92;
    const reach=Math.abs(pos.getY(i)-base)/(v.height*finScale);
    uv.setXY(i,Math.min(reach,.99),THREE.MathUtils.clamp((u-uStart)/(uEnd-uStart),0,1));
  }
  geo.userData.restPos = new Float32Array(pos.array);
  return geo;
}

function buildReefFish(sp) {
  const root = new THREE.Group();
  const v = sp.visual;

  if (!SKIN_CACHE.has(sp.id)) SKIN_CACHE.set(sp.id, makeFishSkinTexture(sp));
  const skinTex = SKIN_CACHE.get(sp.id);
  const bodyGeo = createLoftedFishBody(sp);

  // Per-species physically distinct surface response (metallic/iridescent scales vs velvety matte vs glossy)
  const pat = v.pattern;
  const isChrome = pat === "trevally";
  const isIridescent =
    pat === "parrotfish" || pat === "napoleon" || pat === "yellowTang" || pat === "regalTang" || pat === "longnose";
  const isVelvet =
    pat === "achilles" || pat === "humuhumu" || pat === "lionfish" || pat === "mandarin" || pat === "toadfish";

  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: skinTex,
    bumpMap: SHARED_SCALE_BUMP,
    bumpScale: isVelvet ? 0.012 : 0.018,
    roughness: isChrome ? 0.28 : isIridescent ? 0.42 : isVelvet ? 0.58 : 0.53,
    metalness: isChrome ? 0.64 : isIridescent ? 0.26 : isVelvet ? 0.05 : 0.15,
    iridescence: isChrome ? 0.85 : isIridescent ? 0.42 : isVelvet ? 0.09 : 0.18,
    iridescenceIOR: 1.38,
    clearcoat: isVelvet ? 0.06 : 0.09,
    clearcoatRoughness: isChrome ? 0.10 : 0.18,
    envMapIntensity: isChrome ? 1.3 : isVelvet ? .68 : .94,
    // Subtle sunlit underwater bounce so vivid tropical markings POP with high contrast!
    emissive: new THREE.Color(isVelvet ? 0x101820 : 0x0e242c),
    emissiveIntensity: 0.18,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  root.add(bodyMesh);

  // Tail fin
  const tailColorA = sp.id==="goatfish"?"#ffc019":sp.id==="millet"?"#392218":v.pattern === "regalTang" ? "#ffe324" : v.pattern === "moorish" ? "#11141c" : v.finColor;
  const tailColorB = v.pattern==="regional"?lighten(v.finColor,.075):v.pattern === "clownfish" ? "#101218" : v.pattern === "lionfish" ? "#9e241c" : v.accent2;
  const tailTex = makeFinTexture(
    tailColorA,
    tailColorB,
    v.pattern === "clownfish" || v.pattern === "toadfish" ? "edged" : v.pattern === "lionfish" ? "banded" : "rays",
    0.88
  );
  const finMat = new THREE.MeshPhysicalMaterial({
    map: tailTex,
    alphaToCoverage: true,
    opacity: 0.92,
    roughness: 0.24,
    clearcoat: 0.5,
    side: THREE.DoubleSide,
  });

  const tailGeo = sp.id==="millet"?createTailFinGeo("truncate",v.height*.44,v.length*.22):createTailFinGeo(v.tailStyle, v.height * 0.68, v.length * 0.31);
  const tailMesh = new THREE.Mesh(tailGeo, finMat);
  tailMesh.position.set(-v.length * 0.48, 0, 0);
  root.add(tailMesh);

  // Dorsal & Anal ribbon fins
  const dorsalTex = makeFinTexture(v.finColor, v.pattern==="regional"?v.baseColor:v.accentColor, v.pattern === "toadfish" ? "edged" : "rays", 0.85);
  const ribbonMat = new THREE.MeshPhysicalMaterial({
    map: dorsalTex,
    alphaToCoverage: true,
    opacity: 0.88,
    roughness: 0.25,
    clearcoat: 0.45,
    side: THREE.DoubleSide,
  });
  const dorsalGeo = createRibbonFinGeo(sp, true);
  const dorsalMesh = new THREE.Mesh(dorsalGeo, ribbonMat);
  root.add(dorsalMesh);

  const analGeo = createRibbonFinGeo(sp, false);
  const analMesh = new THREE.Mesh(analGeo, ribbonMat);
  root.add(analMesh);

  // Moorish Idol's iconic flowing dorsal pennant streamer!
  let streamerMesh = null;
  if (v.hasStreamer) {
    const sPts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      sPts.push(new THREE.Vector3(0.08 - t * 1.45, 0.50 + Math.sin(t * 2.5) * 0.26 - t * 0.14, 0));
    }
    const curve = new THREE.CatmullRomCurve3(sPts);
    const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.016, 8, false);
    // Taper streamer smoothly to a hair-fine whip tip
    const pos = tubeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const frac = Math.floor(i / 9) / 32;
      const cPt = curve.getPoint(Math.min(1, frac));
      const taper = 1 - frac * 0.88;
      pos.setXYZ(
        i,
        cPt.x + (pos.getX(i) - cPt.x) * taper,
        cPt.y + (pos.getY(i) - cPt.y) * taper,
        cPt.z + (pos.getZ(i) - cPt.z) * taper
      );
    }
    tubeGeo.computeVertexNormals();
    tubeGeo.userData.restPos = new Float32Array(pos.array);
    streamerMesh = new THREE.Mesh(
      tubeGeo,
      new THREE.MeshPhysicalMaterial({ color: 0xfbf8ef, roughness: 0.22, clearcoat: 0.5 })
    );
    root.add(streamerMesh);
  }

  // Red Lionfish's dramatic feathered venomous plumes!
  const plumes = [];
  if (v.hasPlumes) {
    const plumeMat = new THREE.MeshPhysicalMaterial({
      map: makeFinTexture("#f7ece0", "#9e2018", "banded", 0.9),
      alphaToCoverage: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      roughness: 0.3,
    });
    // Dorsal fan spines
    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const u = 0.22 + t * 0.56;
      const prof = getFishProfile(v.shape, u);
      const len = 0.52 + Math.sin(t * Math.PI) * 0.24;
      const pGeo = new THREE.PlaneGeometry(0.055, len, 1, 6);
      pGeo.translate(0, len * 0.5, 0);
      const m = new THREE.Mesh(pGeo, plumeMat);
      m.position.set((0.5 - u) * v.length, prof.top * v.height * 0.85, (i % 2 === 0 ? 1 : -1) * 0.015);
      m.rotation.z = 0.28 + t * 0.52;
      m.userData.baseRotZ = m.rotation.z;
      m.userData.phase = i * 0.45;
      root.add(m);
      plumes.push(m);
    }
    // Sweeping wing-like pectoral plumes on both sides
    for (const side of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const len = 0.68 - i * 0.06;
        const pGeo = new THREE.PlaneGeometry(0.065, len, 1, 6);
        pGeo.translate(0, len * 0.5, 0);
        const m = new THREE.Mesh(pGeo, plumeMat);
        m.position.set(v.length * 0.16 - i * 0.04, -0.04 - i * 0.03, side * v.width * 0.44);
        m.rotation.x = side * (1.15 - i * 0.08);
        m.rotation.z = 0.45 + i * 0.14;
        m.userData.baseRotZ = m.rotation.z;
        m.userData.phase = i * 0.6 + side;
        root.add(m);
        plumes.push(m);
      }
    }
  }

  // Paired Pectoral Fins (articulated rowing!)
  const pecShape = new THREE.Shape();
  pecShape.moveTo(0, 0);
  pecShape.quadraticCurveTo(-0.18, 0.16, -0.34, 0.08);
  pecShape.quadraticCurveTo(-0.30, -0.10, -0.06, -0.08);
  pecShape.closePath();
  const pecGeo = new THREE.ShapeGeometry(pecShape, 10);
  const finUV=pecGeo.attributes.uv;
  for(let i=0;i<finUV.count;i++)finUV.setXY(i,-finUV.getX(i)/.34,.5+finUV.getY(i)/.32);
  const pecMat = new THREE.MeshPhysicalMaterial({
    map: makeFinTexture(v.finColor, v.baseColor, "rays", 0.54),
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const pecs = [];
  for (const side of [-1, 1]) {
    const p = new THREE.Mesh(pecGeo, pecMat);
    const uPec = 0.28;
    const prof = getFishProfile(v.shape, uPec);
    p.position.set((0.5 - uPec) * v.length, -v.height * 0.08, side * prof.halfW * v.width * 0.48);
    p.rotation.y = side * 0.45;
    p.scale.setScalar(v.length * 0.68);
    p.userData.side = side;
    root.add(p);
    pecs.push(p);
  }

  if(sp.id==="goatfish"){
    for(const side of [-1,1]){
      const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(.61,-.048,side*.022),
        new THREE.Vector3(.55,-.18,side*.06),new THREE.Vector3(.39,-.254,side*.089)]);
      const barb=new THREE.TubeGeometry(curve,18,.007,6,false);
      root.add(new THREE.Mesh(barb,new THREE.MeshStandardMaterial({color:0xe1c489})));
    }
  }
  // Glossy Multi-Layer Eyes on both flanks
  const uEye = sp.id==="millet"?.143:v.shape === "butterfly" ? 0.215 : v.shape === "moorish" ? 0.26 : 0.19;
  const eyeProf = getFishProfile(v.shape, uEye);
  const eyeR = sp.id==="millet"?.045:Math.min(0.068, v.height * 0.075);
  for (const side of [-1, 1]) {
    const eye = createEye(eyeR, v.eyeColor, false);
    eye.position.set(
      (0.5 - uEye) * v.length,
      sp.id==="millet"?-.11:eyeProf.top * v.height * 0.36,
      side * eyeProf.halfW * v.width * 0.45
    );
    eye.rotation.y = side > 0 ? 0.15 : Math.PI - 0.15;
    root.add(eye);
  }

  // Normalize visual scale so every fish fills the ocean showcase beautifully
  const targetScale = 1.35 / Math.max(v.length, v.height * 1.15);
  root.scale.setScalar(targetScale);

  const deformMeshes = [bodyMesh, tailMesh, dorsalMesh, analMesh];
  if (streamerMesh) deformMeshes.push(streamerMesh);

  // Real-time carangiform swimming animator
  // Cadence, tail travel and fin stroke for hovering, sculling or cruising.
  const [speed,travel,rowing]=({
    fourspot:[5,.075,7.2],threadfin:[4.9,.078,7],millet:[5.6,.09,7.6],
    snapper:[5.9,.18,3.5],goatfish:[5,.15,4.3],saddle:[4,.07,8.1],
    hawaiianSergeant:[6.4,.12,6.8],chromis:[7.1,.11,7.5],durgon:[3,.045,5]
  })[sp.id]||[(v.swimSpeed||1)*3.8,.18,3.8];
  const animate = (t, dt, paused) => {
    if (paused) return;
    const phase = t * speed;
    // Deform body & fins with traveling sinusoidal wave anchored at snout
    for (const mesh of deformMeshes) {
      const geo = mesh.geometry;
      const rest = geo.userData.restPos;
      if (!rest) continue;
      const pos = geo.attributes.position;
      const offsetX = mesh.position.x;
      for (let i = 0; i < pos.count; i++) {
        const rx = rest[i * 3];
        const ry = rest[i * 3 + 1];
        const rz = rest[i * 3 + 2];
        // Normalized distance from nose (+0.5*len) to tail (-0.9*len)
        const worldX = rx + offsetX;
        const along = Math.max(0, (v.length * 0.48 - worldX) / (v.length * 1.25));
        const amp = Math.pow(along, 1.95) * travel * (.8+.2*Math.sin(t*1.42));
        const wave = Math.sin(phase - along * 4.4) * amp;
        const ripple = mesh===dorsalMesh || mesh===analMesh
          ? (v.shape==="trigger"?.032:.009)*Math.sin(t*9-along*12)*Math.min(1,Math.abs(ry)/v.height) : 0;
        pos.setXYZ(i, rx, ry, rz + wave + ripple);
      }
      pos.needsUpdate = true;
    }
    // Gentle pectoral rowing
    for (const p of pecs) {
      const s = p.userData.side;
      p.rotation.y = s * (0.42 + Math.sin(t*rowing + (s > 0 ? 0 : 1.1)) * 0.32);
    }
    // Gentle Lionfish plume sway
    for (const pl of plumes) {
      pl.rotation.z = pl.userData.baseRotZ + Math.sin(t * 2.1 + pl.userData.phase) * 0.08;
    }
    // Natural underwater hover & subtle banking
    root.position.y = Math.sin(t * 1.15) * 0.018;
    root.rotation.z = Math.sin(t * 0.85) * 0.04;
    root.rotation.y = Math.sin(t * 0.55) * 0.08;
  };

  // Lets a school bend these on the graphics chip instead, in the same travelling wave.
  const bendOnGpu = () => {
    for (const mesh of deformMeshes) {
      if (!mesh.geometry.userData.restPos) continue;
      mesh.geometry.userData.restPos = null;
      mesh.material = mesh.material.clone();
      mesh.userData.swim = { phase: 0, freq: speed, amp: travel, wave: 4.4, maxX: v.length * 0.48 - mesh.position.x, spanX: v.length * 1.25, halfY: v.height };
    }
  };

  return { group: root, animate, bendOnGpu };
}

// ============================================================================
// 2. Sculpted 3D Octopus Builder (Day Octopus, Giant Pacific, Blue-Ringed!)
// ============================================================================
// High-detail matte papillated octopus skin (1024x1024 color + organic bump map)
// ============================================================================
export function makeOctopusSkinTextures(v) {
  const S = 1024;
  const { c: colC, ctx: col } = makeCanvas(S, S);
  const { c: bmpC, ctx: bmp } = makeCanvas(S, S);

  // Matte organic base tone with subtle depth mottling
  const baseGrad = col.createLinearGradient(0, 0, 0, S);
  baseGrad.addColorStop(0, v.baseColor);
  baseGrad.addColorStop(0.55, v.accentColor);
  baseGrad.addColorStop(1, v.baseColor);
  col.fillStyle = baseGrad;
  col.fillRect(0, 0, S, S);

  bmp.fillStyle = "#7c7c7c";
  bmp.fillRect(0, 0, S, S);

  // Deterministic pseudo-random helper so every load looks consistently rich
  let seed = 1337;
  const rng = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // 1. Large organic camouflage mottling clouds
  for (let i = 0; i < 110; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const rx = 28 + rng() * 82;
    const ry = 20 + rng() * 62;
    const ang = rng() * Math.PI;
    const g = col.createRadialGradient(x, y, 2, x, y, Math.max(rx, ry));
    const isLight = i % 3 === 0;
    g.addColorStop(0, isLight ? v.spotColor : v.accentColor);
    g.addColorStop(1, "rgba(0,0,0,0)");
    col.save();
    col.globalAlpha = isLight ? 0.24 : 0.34;
    col.translate(x, y);
    col.rotate(ang);
    col.scale(1, ry / rx);
    col.beginPath();
    col.arc(0, 0, rx, 0, Math.PI * 2);
    col.fillStyle = g;
    col.fill();
    col.restore();
  }

  // 2. Reticulated skin creases / dark dermal network
  col.strokeStyle = "rgba(18, 8, 5, 0.22)";
  bmp.strokeStyle = "rgba(38, 38, 38, 0.55)";
  for (let i = 0; i < 160; i++) {
    const x0 = rng() * S;
    const y0 = rng() * S;
    const len = 30 + rng() * 90;
    const ang = rng() * Math.PI * 2;
    col.lineWidth = 1.5 + rng() * 2.5;
    bmp.lineWidth = 2.0 + rng() * 3.0;
    const cx = x0 + Math.cos(ang + 0.5) * len * 0.5;
    const cy = y0 + Math.sin(ang + 0.5) * len * 0.5;
    const x1 = x0 + Math.cos(ang) * len;
    const y1 = y0 + Math.sin(ang) * len;
    col.beginPath();
    col.moveTo(x0, y0);
    col.quadraticCurveTo(cx, cy, x1, y1);
    col.stroke();
    bmp.beginPath();
    bmp.moveTo(x0, y0);
    bmp.quadraticCurveTo(cx, cy, x1, y1);
    bmp.stroke();
  }

  // 3. Raised dermal papillae (bumpy skin tubercles) in BOTH color and bump map
  for (let i = 0; i < 340; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = 4 + rng() * 14;
    // Dark crease rim
    col.fillStyle = "rgba(22, 10, 6, 0.28)";
    col.beginPath();
    col.ellipse(x, y, r * 1.15, r * 0.9, rng() * Math.PI, 0, Math.PI * 2);
    col.fill();
    // Lighter fleshy papilla crest
    col.fillStyle = i % 2 === 0 ? v.spotColor : v.baseColor;
    col.globalAlpha = 0.42;
    col.beginPath();
    col.arc(x - r * 0.12, y - r * 0.12, r * 0.62, 0, Math.PI * 2);
    col.fill();
    col.globalAlpha = 1;

    // Matching raised bump tubercle
    const bg = bmp.createRadialGradient(x, y, 0, x, y, r * 1.1);
    bg.addColorStop(0, "rgba(245,245,245,0.85)");
    bg.addColorStop(0.55, "rgba(180,180,180,0.45)");
    bg.addColorStop(1, "rgba(70,70,70,0)");
    bmp.fillStyle = bg;
    bmp.beginPath();
    bmp.arc(x, y, r * 1.1, 0, Math.PI * 2);
    bmp.fill();
  }

  // 4. Thousands of fine chromatophore pigment speckles for velvety real skin grain
  for (let i = 0; i < 2400; i++) {
    const x = rng() * S;
    const y = rng() * S;
    const r = 0.8 + rng() * 2.4;
    const pick = i % 5;
    col.fillStyle =
      pick === 0 ? "rgba(245, 224, 198, 0.24)"
      : pick === 1 ? "rgba(26, 10, 6, 0.30)"
      : pick === 2 ? v.spotColor
      : v.accentColor;
    col.globalAlpha = 0.35;
    col.beginPath();
    col.arc(x, y, r, 0, Math.PI * 2);
    col.fill();

    bmp.fillStyle = i % 2 === 0 ? "rgba(210,210,210,0.3)" : "rgba(65,65,65,0.3)";
    bmp.beginPath();
    bmp.arc(x, y, r * 1.15, 0, Math.PI * 2);
    bmp.fill();
  }
  col.globalAlpha = 1;

  // 5. Electric iridescent blue warning rings for Greater Blue-Ringed Octopus!
  if (v.ringColor) {
    for (let i = 0; i < 42; i++) {
      const x = 48 + rng() * (S - 96);
      const y = 48 + rng() * (S - 96);
      const r = 18 + rng() * 14;
      col.fillStyle = "rgba(34, 18, 6, 0.88)";
      col.beginPath();
      col.arc(x, y, r + 9, 0, Math.PI * 2);
      col.fill();
      col.strokeStyle = v.ringColor;
      col.lineWidth = 7;
      col.shadowColor = v.ringColor;
      col.shadowBlur = 14;
      col.beginPath();
      col.arc(x, y, r, 0, Math.PI * 2);
      col.stroke();
      col.shadowBlur = 0;
    }
  }

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bmpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function buildOctopus(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const { map: skinTex, bumpMap: skinBump } = makeOctopusSkinTextures(v);

  // Authentic matte, velvety, papillated cephalopod skin — NO fake plastic clearcoat shine!
  const skinMat = new THREE.MeshStandardMaterial({
    map: skinTex,
    bumpMap: skinBump,
    bumpScale: sp.id==="dayOctopus" ? .035 : .082,
    roughness: 0.58,
    metalness: 0.0,
    emissive: v.ringColor ? new THREE.Color(0x003344) : new THREE.Color(0x0a0403),
    emissiveIntensity: v.ringColor ? 0.55 : 0.08,
  });

  // 1. Organically sculpted rounded muscular mantle (NO pointy chestnut/onion tip!)
  const mantleGeo = new THREE.SphereGeometry(0.36, 88, 60);
  const mPos = mantleGeo.attributes.position;
  for (let i = 0; i < mPos.count; i++) {
    let x = mPos.getX(i), y = mPos.getY(i), z = mPos.getZ(i);
    // Elongate gently backward into a natural rounded bulbous sac
    const tBack = THREE.MathUtils.clamp((-x + 0.36) / 0.72, 0, 1);
    const bulge = 0.82 + 0.36 * Math.sin(tBack * Math.PI * 0.88);
    x *= 1.27;
    y *= 0.76 * bulge;
    z *= 1.02 * bulge;
    // Slight organic flatten underneath + natural dermal folds & papillae bumps
    if (y < 0) y *= 0.82;
    const fold =
      Math.sin(x * 14.0 + z * 9.0) * 0.011 +
      Math.cos(y * 16.0 - z * 13.0) * 0.010 +
      Math.sin((x + y + z) * 26.0) * 0.006 +
      0.022 * Math.pow(Math.max(0, Math.sin(x*56 + z*17) * Math.cos(y*61 - z*34)), 3);
    const len = Math.hypot(x, y, z) || 1;
    mPos.setXYZ(i, x + (x / len) * fold, y + (y / len) * fold, z + (z / len) * fold);
  }
  mantleGeo.computeVertexNormals();
  const mantle = new THREE.Mesh(mantleGeo, skinMat);
  mantle.position.set(-0.19, 0.23, 0);
  mantle.rotation.z = -0.13;
  root.add(mantle);

  // 2. Broad muscular head seamlessly bridging mantle to arms (no narrow snowman pinch)
  const headGeo = new THREE.SphereGeometry(0.28, 32, 24);
  const hPos = headGeo.attributes.position;
  for (let i = 0; i < hPos.count; i++) {
    let x = hPos.getX(i), y = hPos.getY(i), z = hPos.getZ(i);
    x *= 1.18;
    y *= 0.82;
    z *= 1.15;
    const bump = Math.sin(x * 20 + z * 18) * 0.008;
    hPos.setXYZ(i, x + bump, y + bump, z + bump);
  }
  headGeo.computeVertexNormals();
  const head = new THREE.Mesh(headGeo, skinMat);
  head.position.set(0.10, 0.17, 0);
  root.add(head);

  // Muscular siphon (exhalant funnel) tucked along the right flank
  const siphonGeo = new THREE.CylinderGeometry(0.042, 0.072, 0.22, 16, 4, false);
  const siphon = new THREE.Mesh(siphonGeo, skinMat);
  siphon.position.set(-0.04, 0.14, 0.25);
  siphon.rotation.set(0.85, 0.25, 0.65);
  root.add(siphon);

  // 3. Expressive hooded eye turrets + fleshy horned supraocular papillae!
  for (const side of [-1, 1]) {
    const turret = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 16), skinMat);
    turret.position.set(0.20, 0.30, side * 0.175);
    turret.scale.set(1.15, 0.92, 0.92);
    root.add(turret);

    // Little textured skin horn/papilla above each eye (signature octopus feature)
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.095, 10), skinMat);
    horn.position.set(0.17, 0.40, side * 0.185);
    horn.rotation.set(side * 0.28, 0, 0.22);
    root.add(horn);

    const eye = createEye(0.052, v.ringColor ? "#f0cf65" : "#d9b466", true);
    eye.position.set(0.255, 0.315, side * 0.224);
    eye.rotation.y = side > 0 ? 0.55 : Math.PI - 0.55;
    root.add(eye);
  }

  // 4. Muscular interbrachial web (skirt) uniting the bases of all 8 arms
  const webSegs = 64;
  const webGeo = new THREE.RingGeometry(0.08, 0.55, webSegs, 4);
  webGeo.rotateX(-Math.PI * 0.5);
  const wPos = webGeo.attributes.position;
  for (let i = 0; i < wPos.count; i++) {
    const x = wPos.getX(i), z = wPos.getZ(i);
    const rad = Math.hypot(x, z);
    const ang = Math.atan2(z, x);
    const lobe = 0.88 - 0.16 * Math.cos(ang * 8);
    const nr = rad * lobe;
    const t = THREE.MathUtils.clamp((rad - 0.08) / 0.36, 0, 1);
    const y = 0.12 - t * 0.10 + Math.sin(ang * 8) * 0.015 * t;
    wPos.setXYZ(i, Math.cos(ang) * nr + 0.05, y, Math.sin(ang) * nr);
  }
  webGeo.computeVertexNormals();
  const webMat = skinMat.clone();
  webMat.side = THREE.DoubleSide;
  const web = new THREE.Mesh(webGeo, webMat);
  root.add(web);
  const soft=sp.id==="dayOctopus";
  const mantleRest=soft?mPos.array.slice():null;
  const webRest=soft?wPos.array.slice():null;

  // 5. Eight continuous, smooth, high-res tapered tubular arms (ZERO segmented sausage capsules!)
  //    Each arm updates its continuous vertex ring mesh in real time and clamps against the true seabed floor!
  const RINGS = 42;
  const RADIAL = 16;
  const suckerMat = new THREE.MeshStandardMaterial({
    color: v.suckerColor || "#ead8c6",
    roughness: 0.78,
    metalness: 0.0,
  });
  // Recessed cup-shaped sucker geometry
  const suckerGeo = new THREE.TorusGeometry(0.019, 0.007, 6, 12).rotateX(Math.PI / 2);

  const arms = [];
  for (let a = 0; a < 8; a++) {
    // Spread 8 arms naturally around the body (slightly forward-biased like a real foraging octopus)
    const angle = (a / 8) * Math.PI * 2 + 0.39;
    const vertCount = RINGS * (RADIAL + 1);
    const positions = new Float32Array(vertCount * 3);
    const uvs = new Float32Array(vertCount * 2);
    const indices = [];

    for (let s = 0; s < RINGS; s++) {
      const f = s / (RINGS - 1);
      for (let k = 0; k <= RADIAL; k++) {
        const idx = s * (RADIAL + 1) + k;
        uvs[idx * 2] = (k / RADIAL) * 1.5;
        uvs[idx * 2 + 1] = f * 3.0;
      }
      if (s < RINGS - 1) {
        for (let k = 0; k < RADIAL; k++) {
          const i0 = s * (RADIAL + 1) + k;
          const i1 = i0 + 1;
          const i2 = i0 + (RADIAL + 1);
          const i3 = i2 + 1;
          indices.push(i0, i2, i1, i1, i2, i3);
        }
      }
    }

    const armGeo = new THREE.BufferGeometry();
    armGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    armGeo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    armGeo.setIndex(indices);
    const armMesh = new THREE.Mesh(armGeo, skinMat);
    armMesh.frustumCulled = false;
    root.add(armMesh);

    // Double alternating rows of ventral suckers placed strictly on the UNDERSIDE of each arm
    const suckers = [];
    for (let s = 2; s < RINGS - 4; s += 3) {
      const f = s / (RINGS - 1);
      const sScale = Math.pow(1 - f * 0.78, 0.95);
      for (const side of [-1, 1]) {
        const sk = new THREE.Mesh(suckerGeo, suckerMat);
        sk.scale.setScalar(sScale);
        root.add(sk);
        suckers.push({ mesh: sk, ringIdx: s, side, f });
      }
    }

    arms.push({
      angle,
      phaseOffset: a * 0.85,
      widths:new Float32Array(RINGS),
      heights:new Float32Array(RINGS),
      armLen: 1.11 + 0.21 * Math.cos(angle) + 0.09 * Math.sin(a * 4.1),
      mesh: armMesh,
      geo: armGeo,
      posArr: positions,
      spine: Array.from({ length: RINGS }, () => new THREE.Vector3()),
      radii: Array.from({ length: RINGS }, (_, s) => {
        const f = s / (RINGS - 1);
        return 0.117 * Math.pow(1 - f * 0.96, 1.12);
      }),
      suckers,
    });
  }

  root.scale.setScalar(0.88 * (v.scale || 1));

  // Scratch vectors to avoid per-frame GC allocations
  const _tan = new THREE.Vector3();
  const _up = new THREE.Vector3(0, 1, 0);
  const _right = new THREE.Vector3();
  const _norm = new THREE.Vector3();
  const _worldPt = new THREE.Vector3();
  const _downQ = new THREE.Quaternion();

  const animate = (t, dt, paused, floorCtx = null) => {
    if (paused) return;
    const spd = (v.swimSpeed || 0.9) * 1.45;

    // Subtle organic mantle respiration pulse
    const breath = 1 + Math.sin(t * spd * 1.05) * 0.04;
    if(!soft) mantle.scale.set(breath,1/Math.sqrt(breath),breath);
    else {
      // Let the mantle fill from the collar back, then squeeze out water.
      // The neck stays anchored and a compressing mantle spreads sideways.
      const phase=t*2.22+.23*Math.sin(.8*t);
      const settle=.5+.5*Math.sin(t*spd*.76);
      for(let i=0;i<mPos.count;i++){
        const k=3*i,x=mantleRest[k],y=mantleRest[k+1],z=mantleRest[k+2];
        const rear=THREE.MathUtils.smoothstep(-x,-.24,.38);
        const pulse=Math.sin(phase-rear*.85)+.21*Math.sin(2*phase-rear);
        const squash=rear*(.125*pulse-.18*settle);
        const wave=.014*Math.sin(t*1.55+5*x+3*z)*rear;
        mPos.setXYZ(i,x*(1-.23*squash)+wave,
          y+(y+.21)*squash+wave,z*(1+rear*(.12*settle+.042*pulse))+.018*rear*Math.sin(phase*.6));
      }
      mPos.needsUpdate=true;
      mantleGeo.computeVertexNormals();
      head.scale.set(1,1-.08*settle,1+.054*settle);
      head.position.y=.17-.018*settle;
      siphon.scale.setScalar(.94+.15*Math.max(0,-Math.cos(phase)));
      for(let i=0;i<wPos.count;i++){
        const k=i*3,x=webRest[k]-.05,z=webRest[k+2],edge=Math.hypot(x,z)*1.8;
        const reach=Math.sin(t*spd*.76+Math.atan2(z,x)*2-edge);
        const spread=1+.085*edge*reach+.05*settle;
        wPos.setXYZ(i,.05+x*spread,webRest[k+1]-.03*settle+.023*reach*edge,z*spread);
      }
      wPos.needsUpdate=true;
      webGeo.computeVertexNormals();
    }
    if (v.ringColor) {
      skinMat.emissiveIntensity = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.6));
    }

    // Gentle body hover/crawl pulse (kept cleanly above the seabed!)
    root.position.y = floorCtx ? 0 : -0.02 + Math.sin(t * 1.0) * 0.05;

    // World transform helpers for exact per-ring seabed floor collision
    let cosY = 1, sinY = 0, wx0 = 0, wy0 = 0, wz0 = 0, wScale = 1;
    if (floorCtx) {
      cosY = Math.cos(floorCtx.yaw);
      sinY = Math.sin(floorCtx.yaw);
      wx0 = floorCtx.pos.x;
      wy0 = floorCtx.pos.y + root.position.y;
      wz0 = floorCtx.pos.z;
      wScale = floorCtx.scale;
    }

    for (const arm of arms) {
      const cosA = Math.cos(arm.angle);
      const sinA = Math.sin(arm.angle);

      // 1. Compute smooth flowing spine along the seabed with gracefully curling tips
      for (let s = 0; s < RINGS; s++) {
        const f = s / (RINGS - 1);
        const r = arm.radii[s];
        // Integrate a changing heading so the last third can curl back on
        // itself without stretching the arm. Alternate reach and recovery.
        const cycle = t * spd * 0.76 + arm.phaseOffset;
        const lift = 0.5 + 0.5 * Math.sin(cycle);
        const curl = Math.max(0, (f - 0.6) / 0.4);
        const heading = arm.angle + Math.sin(cycle - f*6) * 0.53 * f
          + Math.sin(arm.phaseOffset * 5) * curl * curl * (2.5 + 2.1 * lift);
        const strain=soft?1+.105*Math.sin(cycle-f*4.2):1;
        const step = arm.armLen * strain / (RINGS - 1);
        const last = arm.spine[s-1];
        const lx = s ? last.x + Math.cos(heading)*step : 0.05 + cosA*0.12;
        const lz = s ? last.z + Math.sin(heading)*step : sinA*0.12;
        let y = 0.075 - 0.25 * Math.sin(Math.min(1, f*1.7)*Math.PI/2)
          + 0.23 * curl * curl * lift + 0.044 * f * Math.sin(cycle - f*5);

        // Preserve cross-sectional volume as the arm extends. Where it
        // bears weight, widen the contact patch and keep the suckers attached.
        let radius=r/Math.sqrt(strain), squash=1;
        // Hard floor-contact constraint: NO ring (including ventral suckers & mesh triangle slope) can penetrate the seabed!
        if (floorCtx) {
          const rx = (lx * cosY + lz * sinY) * wScale;
          const rz = (-lx * sinY + lz * cosY) * wScale;
          const groundY = floorCtx.groundAt(wx0 + rx, wz0 + rz);
          const floor=(groundY-wy0)/wScale;
          if(soft) squash=1-.26*(1-THREE.MathUtils.smoothstep(y-floor-radius,-.04,.075));
          const minLocalY=floor+radius*squash+.012;
          if (y < minLocalY) y = minLocalY;
        }

        arm.widths[s]=radius/squash;
        arm.heights[s]=radius*squash;
        arm.spine[s].set(lx,y,lz);
      }

      // 2. Skin the continuous tubular arm mesh around the spine
      const posArr = arm.posArr;
      for (let s = 0; s < RINGS; s++) {
        const cur = arm.spine[s];
        const prev = arm.spine[Math.max(0, s - 1)];
        const next = arm.spine[Math.min(RINGS - 1, s + 1)];
        _tan.subVectors(next, prev);
        if (_tan.lengthSq() < 1e-8) _tan.set(cosA, 0, sinA);
        else _tan.normalize();

        _right.crossVectors(_tan, _up);
        if (_right.lengthSq() < 1e-6) _right.set(0, 0, 1);
        else _right.normalize();
        _norm.crossVectors(_right, _tan).normalize(); // points smoothly UPward

        const r = arm.radii[s];
        const f = s / (RINGS - 1);
        for (let k = 0; k <= RADIAL; k++) {
          const theta = (k / RADIAL) * Math.PI * 2;
          const ct = Math.cos(theta);
          const st = Math.sin(theta);
          // Slightly flatter ventral underside & subtly organic dermal ripple along arm
          const ventralFlat = st < 0 ? 0.78 : 1.04;
          const bump = 1 + Math.sin(f * 34 + theta * 3 + arm.phaseOffset) * 0.045;
          const rx = ct * arm.widths[s] * bump;
          const ry = st * arm.heights[s] * ventralFlat * bump;

          const idx = (s * (RADIAL + 1) + k) * 3;
          posArr[idx]     = cur.x + _right.x * rx + _norm.x * ry;
          posArr[idx + 1] = cur.y + _right.y * rx + _norm.y * ry;
          posArr[idx + 2] = cur.z + _right.z * rx + _norm.z * ry;
        }
      }
      arm.geo.attributes.position.needsUpdate = true;
      arm.geo.computeVertexNormals();

      // 3. Position ventral suckers strictly along the underside (-_norm) of each arm
      for (const sk of arm.suckers) {
        const s = sk.ringIdx;
        const cur = arm.spine[s];
        const prev = arm.spine[Math.max(0, s - 1)];
        const next = arm.spine[Math.min(RINGS - 1, s + 1)];
        _tan.subVectors(next, prev).normalize();
        _right.crossVectors(_tan, _up);
        if (_right.lengthSq() < 1e-6) _right.set(0, 0, 1);
        else _right.normalize();
        _norm.crossVectors(_right, _tan).normalize();

        const r = arm.radii[s];
        _worldPt
          .copy(cur)
          .addScaledVector(_right, sk.side * arm.widths[s] * 0.42)
          .addScaledVector(_norm, -arm.heights[s] * 0.76);
        sk.mesh.position.copy(_worldPt);
        _downQ.setFromUnitVectors(_up, _norm.clone().negate());
        sk.mesh.quaternion.copy(_downQ);
      }
    }
  };

  root.userData.armSpines = arms.map(arm => arm.spine);
  // Run one initial pose so bounding box and first frame are immediately valid
  animate(0, 0.016, false, null);

  return { group: root, animate };
}

// ============================================================================
// 3. High-Detail Sculpted 3D Hawaiian Green Sea Turtle (Honu)
//    1024px interlocking hexagonal scutes + matching bump map + 3D scute relief + polygonal reptilian scales
// ============================================================================
function makeTurtleShellTextures(v) {
  const S = 1024;
  const { c: colC, ctx: col } = makeCanvas(S, S);
  const { c: bmpC, ctx: bmp } = makeCanvas(S, S);

  col.fillStyle = v.shellDark;
  col.fillRect(0, 0, S, S);
  bmp.fillStyle = "#262626";
  bmp.fillRect(0, 0, S, S);

  // Interlocking vertebral (center 5), costal (4 pairs), and marginal rim scutes
  const scutes = [
    [512, 175, 118, 86], [512, 345, 142, 98], [512, 520, 148, 102], [512, 695, 134, 92], [512, 850, 106, 74],
    [275, 270, 142, 114], [749, 270, 142, 114],
    [244, 464, 158, 124], [780, 464, 158, 124],
    [275, 668, 146, 116], [749, 668, 146, 116],
    [344, 836, 104, 80],  [680, 836, 104, 80],
  ];

  // Outer marginal rim scutes (22 plates around the perimeter)
  for (let m = 0; m < 22; m++) {
    const a = (m / 22) * Math.PI * 2;
    const cx = 512 + Math.cos(a) * 448;
    const cy = 512 + Math.sin(a) * 448;
    scutes.push([cx, cy, 48, 42]);
  }

  for (const [cx, cy, rx, ry] of scutes) {
    // 6-sided organic hexagonal scute plate
    const drawHex = (ctx, shrink = 1.0) => {
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.25;
        const px = cx + Math.cos(a) * rx * shrink;
        const py = cy + Math.sin(a) * ry * shrink;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const grad = col.createRadialGradient(cx - rx * 0.12, cy - ry * 0.12, 8, cx, cy, Math.max(rx, ry));
    grad.addColorStop(0, v.shellLight);
    grad.addColorStop(0.52, v.shellBase);
    grad.addColorStop(0.88, v.shellDark);
    grad.addColorStop(1, "#161008");
    col.fillStyle = grad;
    drawHex(col, 0.98);
    col.fill();

    // Concentric keratin growth rings + amber sunburst striations
    col.save();
    drawHex(col, 0.94);
    col.clip();
    for (let ring = 0.28; ring < 0.95; ring += 0.16) {
      col.strokeStyle = "rgba(28, 18, 8, 0.28)";
      col.lineWidth = 2.5;
      drawHex(col, ring);
      col.stroke();
    }
    col.strokeStyle = "rgba(242, 206, 128, 0.38)";
    col.lineWidth = 2.4;
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2 + (cx % 7) * 0.1;
      col.beginPath();
      col.moveTo(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8);
      col.lineTo(cx + Math.cos(a) * rx * 0.95, cy + Math.sin(a) * ry * 0.95);
      col.stroke();
    }
    col.restore();

    // Deep recessed dark scute seam
    col.strokeStyle = "#140e06";
    col.lineWidth = 8;
    drawHex(col, 0.98);
    col.stroke();

    // Matching 3D raised scute dome + recessed groove in bump map!
    const bg = bmp.createRadialGradient(cx, cy, 8, cx, cy, Math.max(rx, ry));
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(0.75, "#c8c8c8");
    bg.addColorStop(0.95, "#555555");
    bg.addColorStop(1, "#141414");
    bmp.fillStyle = bg;
    drawHex(bmp, 0.96);
    bmp.fill();
    bmp.strokeStyle = "#0e0e0e";
    bmp.lineWidth = 10;
    drawHex(bmp, 0.98);
    bmp.stroke();
  }

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bmpC);
  return { map, bumpMap };
}

function makeTurtleSkinTextures(v) {
  const S = 512;
  const { c: colC, ctx: col } = makeCanvas(S, S);
  const { c: bmpC, ctx: bmp } = makeCanvas(S, S);

  // Pale cream-olive skin mortar between reptilian armored scales
  col.fillStyle = "#c9bfa0";
  col.fillRect(0, 0, S, S);
  bmp.fillStyle = "#222222";
  bmp.fillRect(0, 0, S, S);

  // Polygonal reptilian scale mosaic (Voronoi-like staggered plates!)
  const rows = 14, cols = 14;
  const cw = S / cols, ch = S / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jitterX = Math.sin(r * 12.7 + c * 31.1) * cw * 0.16;
      const jitterY = Math.cos(r * 19.3 + c * 17.7) * ch * 0.16;
      const cx = (c + 0.5 + (r % 2) * 0.35) * cw + jitterX;
      const cy = (r + 0.5) * ch + jitterY;
      const rx = cw * 0.42;
      const ry = ch * 0.42;

      const isDark = ((r * 7 + c * 13) % 5) !== 0;
      const g = col.createRadialGradient(cx - 2, cy - 2, 1, cx, cy, Math.max(rx, ry));
      g.addColorStop(0, isDark ? v.skinColor : v.spotColor);
      g.addColorStop(0.75, isDark ? v.spotColor : "#3a452c");
      g.addColorStop(1, "#1e2416");
      col.fillStyle = g;
      col.beginPath();
      col.ellipse(cx, cy, rx, ry, (r + c) * 0.25, 0, Math.PI * 2);
      col.fill();

      const bg = bmp.createRadialGradient(cx, cy, 1, cx, cy, Math.max(rx, ry));
      bg.addColorStop(0, "#f2f2f2");
      bg.addColorStop(0.72, "#a8a8a8");
      bg.addColorStop(1, "#181818");
      bmp.fillStyle = bg;
      bmp.beginPath();
      bmp.ellipse(cx, cy, rx * 0.94, ry * 0.94, (r + c) * 0.25, 0, Math.PI * 2);
      bmp.fill();
    }
  }

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(bmpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  return { map, bumpMap };
}

function buildTurtle(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const { map: shellMap, bumpMap: shellBump } = makeTurtleShellTextures(v);
  const { map: skinMap, bumpMap: skinBump } = makeTurtleSkinTextures(v);

  // Satin keratin carapace vs matte reptilian scaly skin!
  const shellMat = new THREE.MeshPhysicalMaterial({
    map: shellMap,
    bumpMap: shellBump,
    bumpScale: 0.032,
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.26,
    envMapIntensity: 1.35,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    map: skinMap,
    bumpMap: skinBump,
    bumpScale: 0.036,
    roughness: 0.78,
    metalness: 0.0,
    envMapIntensity: 0.9,
  });

  // High-resolution 64x44 domed heart-shaped carapace with 3D sculpted scute ridges & scalloped margin!
  const shellGeo = new THREE.SphereGeometry(0.68, 64, 44, 0, Math.PI * 2, 0, Math.PI * 0.53);
  const pos = shellGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const rearTaper = x < 0 ? 1 + x * 0.38 : 1;
    const ang = Math.atan2(z, x);
    const radFrac = Math.hypot(x, z) / 0.68;
    // Physical 3D central vertebral keel + subtle scute pillows + scalloped marginal rim
    const keel = Math.exp(-Math.pow(z * 5.2, 2)) * 0.028 * (1 - radFrac * 0.5);
    const scuteRelief = Math.abs(Math.sin(x * 7.2) * Math.cos(z * 6.4)) * 0.014 * (1 - radFrac * 0.4);
    const scallop = radFrac > 0.85 ? Math.sin(ang * 22) * 0.012 * ((radFrac - 0.85) / 0.15) : 0;
    const rimFlare = radFrac > 0.88 ? 1 + ((radFrac - 0.88) / 0.12) * 0.06 : 1;
    pos.setXYZ(
      i,
      x * 1.20 * rimFlare,
      y * 0.46 + keel + scuteRelief,
      z * 0.94 * rearTaper * rimFlare + scallop
    );
  }
  shellGeo.computeVertexNormals();
  const carapace = new THREE.Mesh(shellGeo, shellMat);
  root.add(carapace);

  // Sculpted cream-gold plastron underside
  const plastron = new THREE.Mesh(
    new THREE.SphereGeometry(0.64, 32, 20, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
    new THREE.MeshStandardMaterial({ color: 0xe2cfa0, roughness: 0.68, bumpMap: shellBump, bumpScale: 0.012 })
  );
  plastron.scale.set(1.14, 0.22, 0.88);
  root.add(plastron);

  // Muscular wrinkled neck & sculpted reptilian head with hooked beak + brow ridges
  const headGroup = new THREE.Group();
  headGroup.position.set(0.75, 0.02, 0);
  const neckGeo = new THREE.CylinderGeometry(0.105, 0.145, 0.30, 20, 8);
  const nPos = neckGeo.attributes.position;
  for (let i = 0; i < nPos.count; i++) {
    const ny = nPos.getY(i);
    const wrinkle = 1 + Math.sin(ny * 42) * 0.05;
    nPos.setX(i, nPos.getX(i) * wrinkle);
    nPos.setZ(i, nPos.getZ(i) * wrinkle);
  }
  neckGeo.computeVertexNormals();
  const neck = new THREE.Mesh(neckGeo, skinMat);
  neck.rotation.z = Math.PI * 0.5;
  headGroup.add(neck);

  const skullGeo = new THREE.SphereGeometry(0.165, 28, 22);
  const sPos = skullGeo.attributes.position;
  for (let i = 0; i < sPos.count; i++) {
    let sx = sPos.getX(i), sy = sPos.getY(i), sz = sPos.getZ(i);
    // Taper forward into an authentic turtle snout & slight downward hooked beak
    if (sx > 0) {
      const f = sx / 0.165;
      sy -= f * f * 0.032;
      sz *= 1 - f * 0.34;
    }
    sPos.setXYZ(i, sx * 1.38, sy * 0.90, sz * 0.86);
  }
  skullGeo.computeVertexNormals();
  const skull = new THREE.Mesh(skullGeo, skinMat);
  skull.position.set(0.21, 0.03, 0);
  headGroup.add(skull);

  // Lower jaw & sculpted brow ridges
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skinMat);
  jaw.position.set(0.24, -0.055, 0);
  jaw.scale.set(1.25, 0.45, 0.72);
  headGroup.add(jaw);

  for (const side of [-1, 1]) {
    const brow = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), skinMat);
    brow.position.set(0.26, 0.088, side * 0.105);
    brow.scale.set(1.2, 0.65, 0.7);
    headGroup.add(brow);

    const eye = createEye(0.038, "#3e3322");
    eye.position.set(0.28, 0.06, side * 0.112);
    eye.rotation.y = side > 0 ? 0.32 : Math.PI - 0.32;
    headGroup.add(eye);
  }
  root.add(headGroup);

  // Sweeping Wing-Like Fore-Flippers with tapered leading/trailing profile!
  const flipperShape = new THREE.Shape();
  flipperShape.moveTo(0, 0.09);
  flipperShape.bezierCurveTo(0.24, 0.16, 0.52, -0.04, 0.96, -0.35);
  flipperShape.quadraticCurveTo(0.86, -0.46, 0.46, -0.30);
  flipperShape.quadraticCurveTo(0.16, -0.18, 0, -0.09);
  flipperShape.closePath();
  const foreGeo = new THREE.ExtrudeGeometry(flipperShape, {
    depth: 0.034,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.015,
    bevelSegments: 5,
  });
  foreGeo.rotateX(Math.PI * 0.5);

  const foreFlippers = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(0.42, -0.02, side * 0.48);
    const mesh = new THREE.Mesh(foreGeo, skinMat);
    if (side < 0) mesh.scale.z = -1;
    mesh.rotation.y = side * -0.95;
    pivot.add(mesh);
    pivot.userData.side = side;
    root.add(pivot);
    foreFlippers.push(pivot);
  }

  // Trailing Hind Flippers + short tail
  const hindGeo = new THREE.SphereGeometry(0.18, 20, 14);
  hindGeo.scale(1.65, 0.22, 0.74);
  for (const side of [-1, 1]) {
    const hind = new THREE.Mesh(hindGeo, skinMat);
    hind.position.set(-0.68, -0.04, side * 0.26);
    hind.rotation.y = side * 0.35;
    root.add(hind);
  }

  const animate = (t, dt, paused) => {
    if (paused) return;
    const beat = Math.sin(t * 1.85);
    const pitch = Math.cos(t * 1.85);
    for (const f of foreFlippers) {
      const s = f.userData.side;
      f.rotation.x = s * (beat * 0.52);
      f.rotation.z = pitch * 0.22;
    }
    headGroup.rotation.z = Math.sin(t * 1.1) * 0.06;
    headGroup.rotation.y = Math.sin(t * 0.7) * 0.08;
    root.position.y = Math.sin(t * 1.85 - 0.6) * 0.11;
    root.rotation.z = Math.sin(t * 1.85) * 0.05;
  };

  return { group: root, animate };
}

// ============================================================================
// 4. Sculpted 3D Manta Ray & Spotted Eagle Ray
// ============================================================================
function makeRayTexture(v) {
  const { c, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = v.topColor;
  ctx.fillRect(0, 0, 512, 512);

  if (v.style === "manta") {
    // Signature luminous white shoulder chevrons of Reef Manta Ray!
    ctx.fillStyle = v.shoulderColor;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(256, 95);
    ctx.quadraticCurveTo(175, 115, 118, 185);
    ctx.quadraticCurveTo(180, 175, 240, 148);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(256, 95);
    ctx.quadraticCurveTo(337, 115, 394, 185);
    ctx.quadraticCurveTo(332, 175, 272, 148);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  } else {
    // Spotted Eagle Ray: glowing snowy ocelli & polka-dots!
    for (let i = 0; i < 150; i++) {
      const x = 40 + ((i * 113.7) % 432);
      const y = 70 + ((i * 83.1) % 380);
      const r = 4.5 + (i % 6);
      ctx.strokeStyle = v.spotColor;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      if (i % 2 === 0) {
        ctx.fillStyle = "rgba(235, 246, 255, 0.72)";
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// The underside of a manta: pale, with gill slits, a few spots and a smoky trailing edge.
function makeRayBelly(v) {
  const { c, ctx } = makeCanvas(1024, 512), W = c.width, H = c.height; // across the wings, nose to tail
  ctx.fillStyle = v.bellyColor;
  ctx.fillRect(0, 0, W, H);
  const smoke = ctx.createLinearGradient(0, 0, 0, H);
  smoke.addColorStop(0, "rgba(60,70,80,.35)");
  smoke.addColorStop(.12, "rgba(60,70,80,0)");
  smoke.addColorStop(.68, "rgba(60,70,80,0)");
  smoke.addColorStop(1, "rgba(44,52,62,.85)");
  ctx.fillStyle = smoke;
  ctx.fillRect(0, 0, W, H);
  for (const side of [-1, 1]) {
    const tip = ctx.createLinearGradient(W / 2 + side * W * .33, 0, W / 2 + side * W * .5, 0);
    tip.addColorStop(0, "rgba(44,52,62,0)");
    tip.addColorStop(1, "rgba(44,52,62,.8)");
    ctx.fillStyle = tip;
    ctx.fillRect(side < 0 ? 0 : W / 2, 0, W / 2, H);
    ctx.strokeStyle = "rgba(52,46,52,.8)";
    ctx.lineCap = "round";
    for (let k = 0; k < 5; k++) {
      ctx.lineWidth = 5 - k * .5;
      ctx.beginPath();
      ctx.moveTo(W / 2 + side * (22 - k), H * (.25 + k * .068));
      ctx.quadraticCurveTo(W / 2 + side * (46 - k * 2), H * (.225 + k * .068), W / 2 + side * (74 - k * 6), H * (.255 + k * .068));
      ctx.stroke();
    }
  }
  if (v.style === "manta") for (let k = 0; k < 16; k++) {
    ctx.fillStyle = `rgba(48,52,60,${.5 + .3 * Math.random()})`;
    ctx.beginPath();
    ctx.ellipse(W / 2 + (Math.random() - .5) * 150, H * (.6 + Math.random() * .22), 3 + Math.random() * 7, 5 + Math.random() * 10, Math.random() * 3, 0, 7);
    ctx.fill();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function buildRay(sp) {
  const root = new THREE.Group(), v = sp.visual, span = v.wingspan, manta = v.style === "manta";
  // Outline of one wing, as shares of the span: a runs from the backbone to the tip.
  const lead = (a) => manta ? .185 - .025 * Math.min(1, a * 9) ** 2 - .27 * a ** 1.75 : .13 - .05 * Math.min(1, a * 6) - .21 * a ** 1.35;
  const trail = (a) => (manta ? -.215 + .15 * Math.sin(Math.min(1, a * 1.3) * Math.PI / 2) : -.19 + .13 * Math.sin(Math.min(1, a * 1.2) * Math.PI / 2)) - .055 * a ** 7;
  const NX = 16, NZ = 52, positions = [], uvs = [], index = [];
  // Both faces in one skin, so light wraps around the leading edge.
  for (const face of [1, -1]) for (let iz = 0; iz <= NZ; iz++) {
    const w = iz / NZ * 2 - 1, a = Math.abs(w), front = lead(a), back = Math.min(trail(a), front - .004);
    const thick = (manta ? .05 : .056) * Math.exp(-((a * (manta ? 3.4 : 4.4)) ** 2)) + .02 * (1 - a) ** 1.4 + .0015;
    for (let ix = 0; ix <= NX; ix++) {
      const u = ix / NX, across = u ** 1.4; // more points near the leading edge
      const lift = Math.sin(Math.PI * across ** .55) * thick * (face > 0 ? 1 : .6);
      positions.push((front + (back - front) * across) * span, face * lift * span, w * span / 2);
      uvs.push(iz / NZ, face > 0 ? across : 1 - across);
    }
  }
  const row = NX + 1, half = row * (NZ + 1), top = [], under = [];
  for (let iz = 0; iz < NZ; iz++) for (let ix = 0; ix < NX; ix++) {
    const a = iz * row + ix, b = a + row, c = a + half, d = b + half;
    top.push(a, a + 1, b, a + 1, b + 1, b);
    under.push(c, d, c + 1, c + 1, d, d + 1);
  }
  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  wingGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  wingGeo.setIndex([...top, ...under]);
  // facing check: the back must point up
  wingGeo.computeVertexNormals();
  if (wingGeo.attributes.normal.getY(Math.floor(NZ / 2) * row + 8) < 0) {
    for (const list of [top, under]) for (let i = 0; i < list.length; i += 3) [list[i], list[i + 1]] = [list[i + 1], list[i]];
    wingGeo.setIndex([...top, ...under]);
  }
  wingGeo.addGroup(0, top.length, 0);
  wingGeo.addGroup(top.length, under.length, 1);
  const rest = new Float32Array(positions);
  const skin = { roughness: .58, clearcoat: .12, clearcoatRoughness: .5, envMapIntensity: .5 };
  const backMat = new THREE.MeshPhysicalMaterial({ map: makeRayTexture(v), ...skin });
  const bellyMat = new THREE.MeshPhysicalMaterial({ map: makeRayBelly(v), ...skin });
  const parts = [[top, backMat], [under, bellyMat]].map(([list, material]) => {
    const g = new THREE.BufferGeometry();
    for (const name of ["position", "uv"]) g.setAttribute(name, wingGeo.attributes[name]);
    g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(positions.length), 3));
    g.setIndex(list);
    const mesh = new THREE.Mesh(g, material);
    root.add(mesh);
    return g;
  });
  const dark = new THREE.MeshPhysicalMaterial({ color: v.topColor, ...skin });

  // A tapering limb with an oval section: points, then half height and half width at each.
  const limb = (points, tall, wide, material) => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p).multiplyScalar(span))), N = 18, M = 12;
    const p = [], idx = [], at = (list, t) => { const k = t * (list.length - 1), i = Math.min(list.length - 2, Math.floor(k)); return list[i] + (list[i + 1] - list[i]) * (k - i); };
    for (let i = 0; i <= N; i++) {
      const t = i / N, c = curve.getPoint(t), along = curve.getTangent(t), out = new THREE.Vector3(0, 1, 0).cross(along).normalize(), up = along.clone().cross(out);
      for (let j = 0; j < M; j++) {
        const q = j / M * 6.2832, d = c.clone().addScaledVector(up, Math.cos(q) * at(tall, t) * span).addScaledVector(out, Math.sin(q) * at(wide, t) * span);
        p.push(d.x, d.y, d.z);
        if (i) { const k = i * M + j, n = i * M + (j + 1) % M; idx.push(k - M, k, n - M, n - M, k, n); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, material);
    root.add(mesh);
    return mesh;
  };
  dark.side = THREE.DoubleSide;
  for (const side of [-1, 1]) {
    // The lobes either side of a manta's mouth, unrolled to steer plankton in.
    if (manta) limb([[.12, 0, side * .078], [.19, -.002, side * .08], [.245, -.012, side * .068], [.285, -.024, side * .046]], [.016, .02, .022, .006], [.02, .011, .007, .003], dark);
    const eye = createEye(span * (manta ? .009 : .0125), manta ? "#4a4f55" : "#a88d4c");
    if (manta) eye.position.set(.155 * span, .004 * span, side * .099 * span);
    else eye.position.set(.155 * span, .012 * span, side * .045 * span);
    eye.rotation.y = side > 0 ? .2 : Math.PI - .2;
    root.add(eye);
  }
  if (manta) {
    const mouth = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), new THREE.MeshStandardMaterial({ color: 0x07090c, roughness: 1 }));
    mouth.scale.set(.012 * span, .017 * span, .07 * span);
    mouth.position.set(.166 * span, -.004 * span, 0);
    root.add(mouth);
  } else {
    limb([[.05, .008, 0], [.13, .008, 0], [.18, 0, 0], [.225, -.008, 0]], [.05, .042, .026, .006], [.05, .05, .04, .014], dark);
  }
  const length = manta ? .34 : 1.05;
  const tail = limb([[-.18, .004, 0], [-.2 - length * .3, .002, 0], [-.2 - length * .7, 0, 0], [-.2 - length, 0, 0]], [.011, .006, .0035, .001], [.013, .006, .0035, .001], dark);
  const fin = limb([[-.165, .012, 0], [-.195, .03, 0], [-.215, .036, 0]], [.012, .009, .002], [.004, .003, .001], dark);
  fin.userData.noSwim = true;
  const tailRest = new Float32Array(tail.geometry.attributes.position.array);

  const animate = (t, dt, paused) => {
    if (paused) return;
    const pos = wingGeo.attributes.position, beat = t * 1.75;
    for (let i = 0; i < pos.count; i++) {
      const x = rest[i * 3], y = rest[i * 3 + 1], z = rest[i * 3 + 2], a = Math.abs(z) / (span / 2);
      // The stroke starts at the shoulder and reaches the tip and trailing edge later.
      const lift = span * (.15 * a ** 1.5 * Math.sin(beat - a * 1.5 + x / span * 2.2) + .05 * a * a);
      pos.setXYZ(i, x, y + lift, z * (1 - .06 * a * a * Math.abs(Math.sin(beat - a))));
    }
    pos.needsUpdate = true;
    wingGeo.computeVertexNormals();
    for (const g of parts) { g.attributes.normal.array.set(wingGeo.attributes.normal.array); g.attributes.normal.needsUpdate = true; }
    const tp = tail.geometry.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const along = Math.max(0, -.18 - tailRest[i * 3] / span) / length;
      tp.setXYZ(i, tailRest[i * 3], tailRest[i * 3 + 1] - Math.sin(beat - along * 2.4) * .03 * span * along, tailRest[i * 3 + 2] + Math.sin(t * .6 - along * 2) * .03 * span * along);
    }
    tp.needsUpdate = true;
    root.position.y = -Math.sin(beat - .4) * .018 * span;
  };
  return { group: root, animate };
}

// ============================================================================
// 5. Sculpted 3D Sharks (Whale Shark, Scalloped Hammerhead, Whitetip Reef)
// ============================================================================
function makeSharkSkinTexture(v) {
  const { c, ctx } = makeCanvas(1024, 512);
  const W = 1024, H = 512;

  // Countershading: slate dorsal to bright white belly
  const paintHalf = (flip) => {
    ctx.save();
    if (flip) {
      ctx.translate(0, H);
      ctx.scale(1, -1);
    }
    const grad = ctx.createLinearGradient(0, 0, 0, H * 0.52);
    grad.addColorStop(0, v.bodyColor);
    grad.addColorStop(0.56, v.bodyColor);
    grad.addColorStop(0.72, v.bellyColor);
    grad.addColorStop(1, v.bellyColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H * 0.52);

    // 5 crisp dark lateral gill slits!
    ctx.strokeStyle = "rgba(15, 22, 32, 0.72)";
    ctx.lineWidth = 4;
    for (let g = 0; g < 5; g++) {
      const gx = W * (0.20 + g * 0.017);
      ctx.beginPath();
      ctx.moveTo(gx, H * 0.18);
      ctx.lineTo(gx - 3, H * 0.32);
      ctx.stroke();
    }

    // Whale Shark: iconic constellation of starry pale spots & checkerboard stripes!
    if (v.style === "whale") {
      ctx.strokeStyle = "rgba(218, 238, 255, 0.34)";
      ctx.lineWidth = 4;
      for (let x = W * 0.18; x < W * 0.88; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H * 0.30);
        ctx.stroke();
      }
      ctx.fillStyle = "#e6f4ff";
      for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 24; col++) {
          const sx = W * 0.08 + col * 36 + (row % 2) * 14;
          const sy = 16 + row * 28 + Math.sin(col) * 4;
          if (sy < H * 0.31) {
            ctx.beginPath();
            ctx.arc(sx, sy, 3.8 + ((row + col) % 3), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    ctx.restore();
  };
  paintHalf(false);
  paintHalf(true);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildShark(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const L = v.length;

  // Hydrodynamic lofted shark torso
  const segU = 44, segV = 28;
  const positions = [], uvs = [], indices = [];
  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    const x = (0.5 - u) * L;
    const girth = Math.sin(Math.PI * Math.pow(u, 0.62));
    const headFlat = v.style === "whale" ? 1 + 0.35 * Math.exp(-Math.pow(u * 5, 2)) : 1;
    const ry = Math.max(0.004, (0.04 + 0.28 * girth) * (v.style === "whale" ? 1.15 : 0.92));
    const rz = Math.max(0.004, (0.04 + 0.25 * girth) * headFlat * (v.style === "whale" ? 1.32 : 0.92));
    const nose = u === 0 ? 0.002 : Math.min(1, Math.pow(u * 12, 0.48));
    for (let j = 0; j <= segV; j++) {
      const vf = j / segV;
      const th = vf * Math.PI * 2;
      positions.push(x, Math.cos(th) * ry * nose, Math.sin(th) * rz * nose);
      uvs.push(u, vf);
    }
  }
  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j, b = a + segV + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const bodyGeo = new THREE.BufferGeometry();
  bodyGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  bodyGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  bodyGeo.setIndex(indices);
  bodyGeo.computeVertexNormals();
  bodyGeo.userData.restPos = new Float32Array(positions);

  // Authentic rough satin dermal-denticle sharkskin (NO fake plastic clearcoat!)
  const skinMat = new THREE.MeshPhysicalMaterial({
    map: makeSharkSkinTexture(v),
    bumpMap: SHARED_SCALE_BUMP,
    bumpScale: 0.009,
    roughness: 0.64,
    metalness: 0.06,
    clearcoat: 0.06,
    clearcoatRoughness: 0.55,
    envMapIntensity: 0.6,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, skinMat);
  root.add(bodyMesh);

  // Fins share the skin's colour. White tips are painted on, fading in over the last quarter.
  const finMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, clearcoat: 0.06, envMapIntensity: 0.6 });
  const finSkin = (g, reach) => {
    const p = g.attributes.position, colors = new Float32Array(p.count * 3), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const k = reach ? Math.max(0, Math.min(1, (reach(p.getX(i), p.getY(i)) - 0.74) * 9)) : 0;
      c.set(v.bodyColor).multiplyScalar(0.92).lerp(new THREE.Color(0xf1f4f4), k);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  };
  const makeTriFin = (w, h, tipWhite = false) => {
    const sh = new THREE.Shape();
    sh.moveTo(w * 0.5, 0);
    sh.quadraticCurveTo(w * 0.1, h * 0.72, -w * 0.28, h);
    sh.quadraticCurveTo(-w * 0.18, h * 0.42, -w * 0.45, 0);
    sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { curveSegments: 24, depth: 0.025, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 3 });
    g.translate(0, 0, -0.0125);
    g.userData.restPos = new Float32Array(g.attributes.position.array);
    return new THREE.Mesh(finSkin(g, tipWhite && ((x, y) => y / h)), finMat);
  };

  const dorsal1 = makeTriFin(0.46, v.style === "hammerhead" ? 0.54 : 0.42, v.style === "whitetip");
  dorsal1.position.set(L * 0.06, 0.22, 0);
  root.add(dorsal1);

  const dorsal2 = makeTriFin(0.20, 0.16, false);
  dorsal2.position.set(-L * 0.28, 0.10, 0);
  root.add(dorsal2);

  // Sweeping Pectoral Hydrofoils
  const pecShape = new THREE.Shape();
  pecShape.moveTo(0.18, 0);
  pecShape.quadraticCurveTo(-0.08, 0.45, -0.34, 0.68);
  pecShape.quadraticCurveTo(-0.24, 0.26, -0.22, 0);
  pecShape.closePath();
  const pecGeo = new THREE.ExtrudeGeometry(pecShape, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2 });
  pecGeo.rotateX(Math.PI * 0.5);
  const finUV=pecGeo.attributes.uv;
  for(let i=0;i<finUV.count;i++)finUV.setXY(i,-finUV.getX(i)/.34,.5+finUV.getY(i)/.32);
  const pecMat = new THREE.MeshPhysicalMaterial({ color: v.bodyColor, roughness: 0.62, clearcoat: 0.06, envMapIntensity: 0.6 });
  for (const side of [-1, 1]) {
    const p = new THREE.Mesh(pecGeo, pecMat);
    p.position.set(L * 0.16, -0.10, side * 0.16);
    if (side < 0) p.scale.z = -1;
    p.rotation.x = side * 0.22;
    root.add(p);
  }

  // Asymmetric Heterocercal Shark Tail Fin
  const tailSh = new THREE.Shape();
  tailSh.moveTo(0, 0.08);
  tailSh.quadraticCurveTo(-0.22, 0.34, -0.58, 0.62);
  tailSh.quadraticCurveTo(-0.34, 0.24, -0.24, 0.02);
  tailSh.quadraticCurveTo(-0.34, -0.22, -0.44, -0.36);
  tailSh.quadraticCurveTo(-0.18, -0.18, 0, -0.07);
  tailSh.closePath();
  const tailGeo = new THREE.ExtrudeGeometry(tailSh, { curveSegments: 24, depth: 0.022, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2 });
  tailGeo.translate(0, 0, -0.011);
  tailGeo.userData.restPos = new Float32Array(tailGeo.attributes.position.array);
  const tailMesh = new THREE.Mesh(finSkin(tailGeo, v.style === "whitetip" && ((x, y) => y / 0.62)), finMat);
  tailMesh.position.set(-L * 0.46, 0, 0);
  root.add(tailMesh);

  // Species-specific Head & Eyes!
  if (v.style === "hammerhead") {
    // Iconic Scalloped Hammerhead Cephalofoil!
    const foilGeo = new THREE.BoxGeometry(0.22, 0.075, 0.88, 6, 2, 16);
    const fPos = foilGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const fx = fPos.getX(i), fy = fPos.getY(i), fz = fPos.getZ(i);
      const zFrac = Math.abs(fz) / 0.44;
      const sweepBack = -0.10 * zFrac * zFrac;
      const scallop = fx > 0 ? Math.cos(zFrac * Math.PI * 3) * 0.014 : 0;
      fPos.setXYZ(i, fx * (1 - zFrac * 0.25) + sweepBack + scallop, fy * (1 - zFrac * 0.35), fz);
    }
    foilGeo.computeVertexNormals();
    const foil = new THREE.Mesh(foilGeo, pecMat);
    foil.position.set(L * 0.44, 0.02, 0);
    root.add(foil);

    // Eyes mounted on the outer tips of the hammer!
    for (const side of [-1, 1]) {
      const eye = createEye(0.032, "#e8d27c");
      eye.position.set(L * 0.40, 0.02, side * 0.43);
      eye.rotation.y = side > 0 ? 0.1 : Math.PI - 0.1;
      root.add(eye);
    }
  } else {
    for (const side of [-1, 1]) {
      const eye = createEye(v.style === "whale" ? 0.030 : 0.034, v.style === "whale" ? "#1d2a38" : "#d8c882");
      eye.position.set(L * (v.style === "whale" ? 0.43 : 0.37), 0.03, side * (v.style === "whale" ? 0.24 : 0.14));
      eye.rotation.y = side > 0 ? 0.25 : Math.PI - 0.25;
      root.add(eye);
    }
  }

  root.scale.setScalar(0.86);

  const deformList = [bodyMesh, tailMesh, dorsal2];
  const animate = (t, dt, paused) => {
    if (paused) return;
    const phase = t * 2.85;
    for (const m of deformList) {
      const geo = m.geometry;
      const rest = geo.userData.restPos;
      if (!rest) continue;
      const pos = geo.attributes.position;
      const ox = m.position.x;
      for (let i = 0; i < pos.count; i++) {
        const rx = rest[i * 3], ry = rest[i * 3 + 1], rz = rest[i * 3 + 2];
        const along = Math.max(0, (L * 0.45 - (rx + ox)) / (L * 1.15));
        const wave = Math.sin(phase - along * 4.0) * Math.pow(along, 1.65) * 0.24;
        pos.setXYZ(i, rx, ry, rz + wave);
      }
      pos.needsUpdate = true;
    }
    root.position.y = Math.sin(t * 1.0) * 0.08;
    root.rotation.y = Math.sin(t * 0.45) * 0.08;
  };

  return { group: root, animate };
}

// ============================================================================
// 6. High-Detail Sculpted 3D Yellowmargin Moray Eel
//    1024px leopard-mottled skin + wrinkled dermal bump + tall undulating dorsal crest + fanged jaws
// ============================================================================
function makeMorayTextures(v) {
  const W = 1024, H = 512;
  const { c: colC, ctx: col } = makeCanvas(W, H);
  const { c: bmpC, ctx: bmp } = makeCanvas(W, H);

  // Rich olive-ochre base gradient
  const grad = col.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, v.marginColor);
  grad.addColorStop(0.09, v.baseColor);
  grad.addColorStop(0.5, "#6b6136");
  grad.addColorStop(0.91, v.baseColor);
  grad.addColorStop(1, v.marginColor);
  col.fillStyle = grad;
  col.fillRect(0, 0, W, H);

  bmp.fillStyle = "#7c7c7c";
  bmp.fillRect(0, 0, W, H);

  let seed = 4242;
  const rng = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Dense organic dark-brown & golden-olive leopard mottling (1,600+ speckles!)
  for (let i = 0; i < 1650; i++) {
    const x = rng() * W;
    const y = 32 + rng() * (H - 64);
    const rx = 3 + rng() * 11;
    const ry = 2.5 + rng() * 8;
    col.fillStyle = i % 3 === 0 ? v.spotColor : i % 3 === 1 ? "#3a3118" : "#b8a05a";
    col.globalAlpha = 0.55;
    col.beginPath();
    col.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
    col.fill();

    bmp.fillStyle = i % 2 === 0 ? "rgba(215,215,215,0.32)" : "rgba(55,55,55,0.32)";
    bmp.beginPath();
    bmp.ellipse(x, y, rx * 1.1, ry * 1.1, rng() * Math.PI, 0, Math.PI * 2);
    bmp.fill();
  }
  col.globalAlpha = 1;

  // Longitudinal muscular skin folds along the dorsal fin & flanks
  bmp.strokeStyle = "rgba(42,42,42,0.45)";
  bmp.lineWidth = 3;
  for (let y = 18; y < H; y += 22) {
    bmp.beginPath();
    bmp.moveTo(0, y);
    for (let x = 0; x <= W; x += 64) bmp.lineTo(x, y + Math.sin(x * 0.04 + y) * 5);
    bmp.stroke();
  }

  // Signature bright chartreuse-yellow dorsal fin margin rim!
  col.fillStyle = v.marginColor;
  col.fillRect(0, 0, W, 24);
  col.fillRect(0, H - 24, W, 24);

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bmpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function buildMoray(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const L = v.length;
  const segU = 88, segV = 28;
  const positions = [], uvs = [], indices = [];

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    const x = (0.48 - u) * L;
    // Muscular bulldog-like heavy neck behind head (u ~ 0.14..0.28), tapering into a ribbon tail!
    const headBulge = Math.exp(-Math.pow((u - 0.16) * 7.5, 2)) * 0.34;
    const env =
      u < 0.09
        ? 0.46 + (u / 0.09) * 0.54
        : Math.pow(Math.max(0.02, 1 - (u - 0.09) / 0.93), 0.58) + headBulge;
    const ry = Math.max(0.012, 0.155 * env);
    const rz = Math.max(0.008, 0.098 * env);
    for (let j = 0; j <= segV; j++) {
      const vf = j / segV;
      const th = vf * Math.PI * 2;
      // Tall, fleshy, ribbon-like dorsal fin crest running from behind eyes to tail!
      const crestEnv = u > 0.07 ? Math.sin(Math.min(1, (u - 0.07) / 0.12) * Math.PI * 0.5) * (1 - u * 0.35) : 0;
      const taper = 1 - THREE.MathUtils.smoothstep(u, .76, 1);
      const crest = Math.pow(Math.max(0, Math.cos(th)), 14) * .105 * crestEnv * taper;
      // Subtle ventral fin near rear half
      const ventral = u > 0.45 ? Math.pow(Math.max(0, -Math.cos(th)), 12) * 0.075 * (1 - u * 0.4) : 0;
      const tip = Math.min(1, (1-u)*26);
      positions.push(x, (Math.cos(th)*ry + crest - ventral*taper)*tip, Math.sin(th)*rz*tip);
      uvs.push(u * 2.5, vf);
    }
  }
  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j, b = a + segV + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.userData.restPos = new Float32Array(positions);

  const { map: skinMap, bumpMap: skinBump } = makeMorayTextures(v);
  // Supple wet-mucus moray skin (natural sheen, NOT mirror plastic!)
  const skinMat = new THREE.MeshPhysicalMaterial({
    map: skinMap,
    bumpMap: skinBump,
    bumpScale: 0.026,
    roughness: 0.38,
    metalness: 0.02,
    clearcoat: 0.36,
    clearcoatRoughness: 0.28,
    envMapIntensity: 1.2,
  });
  const body = new THREE.Mesh(geo, skinMat);
  root.add(body);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(.083, 24, 16), skinMat);
  snout.scale.set(1.35, .90, .72);
  snout.position.set(L*.464, .008, 0);
  root.add(snout);

  // Expressive hinged lower jaw + upper palate fangs + signature tubular moray nostrils!
  const jawPivot = new THREE.Group();
  jawPivot.position.set(L * 0.39, -0.045, 0);
  const lowerJaw = new THREE.Mesh(new THREE.CapsuleGeometry(0.050, 0.25, 8, 14), skinMat);
  lowerJaw.rotation.z = Math.PI * 0.5;
  lowerJaw.position.set(0.11, -0.015, 0);
  jawPivot.add(lowerJaw);

  const toothMat = new THREE.MeshStandardMaterial({ color: 0xf7f5eb, roughness: 0.22 });
  for (let k = 0; k < 6; k++) {
    for (const side of [-1, 1]) {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.007, 0.036, 6), toothMat);
      tooth.position.set(0.04 + k * 0.038, 0.028, side * 0.034);
      tooth.rotation.z = -0.22; // backward-curved needle fangs
      jawPivot.add(tooth);
    }
  }
  root.add(jawPivot);

  for (const side of [-1, 1]) {
    // Tubular front nostrils on snout tip
    const nostril = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.032, 8), skinMat);
    nostril.position.set(L * 0.47, 0.035, side * 0.028);
    nostril.rotation.set(side * 0.4, 0, -0.5);
    root.add(nostril);

    const eye = createEye(0.034, v.eyeColor);
    eye.position.set(L * 0.43, 0.052, side * 0.072);
    eye.rotation.y = side > 0 ? 0.3 : Math.PI - 0.3;
    root.add(eye);
  }

  root.scale.setScalar(0.92);

  const animate = (t, dt, paused) => {
    if (paused) return;
    const rest = geo.userData.restPos;
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const rx = rest[i * 3], ry = rest[i * 3 + 1], rz = rest[i * 3 + 2];
      const along = Math.max(0, (L * 0.48 - rx) / L);
      const swayZ = Math.sin(t * 2.4 - along * 6.8 + 0.6) * (along * 0.42);
      const swayY = Math.cos(t * 1.6 - along * 4.8 + 0.4) * along * 0.095;
      pos.setXYZ(i, rx, ry + swayY, rz + swayZ);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    jawPivot.rotation.z = -0.26 - Math.sin(t * 2.2) * 0.14;
    root.position.y = Math.sin(t * 1.1) * 0.07;
  };

  // Run one initial pose so the moray starts in a natural muscular S-curve (never a straight stick!)
  animate(0.8, 0.016, false);

  return { group: root, animate };
}

// ============================================================================
// Underwater Ocean Backdrop & Specimen Studio Scene
// ============================================================================
const SKIN_CACHE = new Map();

// Build any creature by archetype. Returns { group, animate(t, dt, paused) }.
// Reef fish face +X with length ~1.35 units; other archetypes are roughly 1.6-2.5 units long.
export function buildCreature(sp) {
  switch (sp.archetype) {
    case "octopus":
      return sp.id === "dayOctopus" ? buildDayOctopus(sp) : buildOctopus(sp);
    case "turtle":
      return buildTurtle(sp);
    case "ray":
      return hasRaySkin(sp.id) ? buildPhotoRay(sp) : buildRay(sp);
    case "shark":
      return buildShark(sp);
    case "moray":
      return buildMoray(sp);
    default:
      return sp.id === "splendidToadfish" ? buildToadfish() : buildReefFish(sp);
  }
}

// Share the same scan maps across dive and specimen stages.
const bedMaps = new Map();
export function bedMap(name, color = false) {
  if (!bedMaps.has(name)) {
    const map = new THREE.TextureLoader().load("textures/" + name + "_1k.webp");
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = 4;
    if (color) map.colorSpace = THREE.SRGBColorSpace;
    bedMaps.set(name, map);
  }
  return bedMaps.get(name);
}

export class OceanStage {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x075371, 0.048);

    this.time = 0;
    this.paused = false;
    this.activeCreature = null;
    this.compareGroup = null;
    this.showCompare = false;
    this.playTimer = 0;
    this.kelpFronds = [];
    this.treats = [];
    this.bgFish = [];

    const sunDir = new THREE.Vector3(0.28, 0.88, -0.38).normalize();
    this.sunDir = sunDir;

    // One body of water, shared by the backdrop, the sand and every animal and rock.
    this.water = {
      uTopColor: { value: new THREE.Color(0x28b8c4) },
      uMidColor: { value: new THREE.Color(0x0b5878) },
      uDeepColor: { value: new THREE.Color(0x05243b) },
      uSunDir: { value: sunDir },
      uWaterAbsorb: { value: 0.6 },
      uWaterHaze: { value: 1 },
      uAbyss: { value: -0.1 }, // how steeply down the open water is seen
      uSunlit: { value: 1 },
      uLamp: { value: new THREE.Vector4(0, -50, 0, 0) },
    };

    // 1. Pelagic Underwater Volume Dome (Mie forward-scattering sunlight!)
    this.domeMat = new THREE.ShaderMaterial({
      vertexShader: oceanDomeVertex,
      fragmentShader: oceanDomeFragment,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        ...this.water,
      },
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(32, 32, 24), this.domeMat);
    dome.frustumCulled = false;
    this.scene.add(dome);

    // 2. Real Overhead Gerstner-Wave Water Surface (Snell's Window + liquid-silver TIR!)
    const surfGeo = new THREE.PlaneGeometry(54, 54, 96, 96);
    surfGeo.rotateX(Math.PI * 0.5);
    this.waterSurfMat = new THREE.ShaderMaterial({
      vertexShader: waterSurfaceVertex,
      fragmentShader: waterSurfaceFragment,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: sunDir },
        uTopColor: { value: new THREE.Color(0x2ec7cf) },
        uDeepColor: { value: new THREE.Color(0x083a54) },
        uSunlit: this.water.uSunlit,
        uClear: { value: 1 },
      },
    });
    const waterSurface = new THREE.Mesh(surfGeo, this.waterSurfMat);
    this.waterSurface = waterSurface;
    this.surfaceY = waterSurface.position.y = 3.85;
    this.scene.add(waterSurface);

    // 0. Procedural Underwater HDR Environment Map so reflective/iridescent fish catch real ocean light!
    const envC = document.createElement("canvas");
    envC.width = 512;
    envC.height = 256;
    const ectx = envC.getContext("2d");
    const envGrad = ectx.createLinearGradient(0, 0, 0, 256);
    envGrad.addColorStop(0.0, "#eaffff");   // radiant Snell's Window zenith
    envGrad.addColorStop(0.20, "#66e8ec");  // turquoise sunlit shallows
    envGrad.addColorStop(0.48, "#167a96");  // luminous cerulean horizon
    envGrad.addColorStop(0.68, "#184d5e");  // warm sand-bounce lower horizon
    envGrad.addColorStop(1.0, "#051c2e");   // deep pelagic abyss
    ectx.fillStyle = envGrad;
    ectx.fillRect(0, 0, 512, 256);
    // Bright sunlit caustic streaks near top of environment sphere for sparkling scale glints
    for (let i = 0; i < 18; i++) {
      const gx = (i / 18) * 512 + Math.sin(i * 2.1) * 18;
      const gy = 18 + (i % 4) * 14;
      const rg = ectx.createRadialGradient(gx, gy, 2, gx, gy, 36);
      rg.addColorStop(0, "rgba(255, 255, 240, 0.85)");
      rg.addColorStop(1, "rgba(120, 245, 250, 0)");
      ectx.fillStyle = rg;
      ectx.fillRect(gx - 38, gy - 38, 76, 76);
    }
    const envTex = new THREE.CanvasTexture(envC);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    this.scene.environment = envTex;

    // 3. Physically-inspired Underwater Lighting (warm sunlit key + turquoise sand bounce + crisp rim!)
    this.sunLight = new THREE.DirectionalLight(0xfff9ea, 2.95);
    this.sunLight.position.set(3.2, 9.5, -4.0);
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.HemisphereLight(0xc6f6ff, 0x50888b, 1.65);
    this.scene.add(this.fillLight);

    this.rimLight = new THREE.DirectionalLight(0x8ff5ff, 1.35);
    this.rimLight.position.set(-4.5, 2.5, 4.5);
    this.scene.add(this.rimLight);

    // 4. Sunbeams are marched through the finished frame in oceanPass.js.
    this.beamColor = new THREE.Color(0xa6f7f5);

    // 5. Sculpted Hawaiian Sandy/Volcanic Seabed with RGB Prismatic Caustics (NO plastic spheres!)
    const floorGeo = new THREE.PlaneGeometry(48, 48, 256, 256);
    floorGeo.rotateX(-Math.PI * 0.5);
    // Avoid CPU/GPU differences in the sine hash used for the dunes.
    this.floorGeo = floorGeo;
    // Where coral rubble gathers, painted once per reef layout.
    const bed = document.createElement("canvas");
    bed.width = bed.height = 512;
    this.bedContext = bed.getContext("2d");
    this.seabedMat = new THREE.ShaderMaterial({
      vertexShader: seabedVertex,
      fragmentShader: seabedFragment,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uSandMap: { value: bedMap("coast_sand_02_diff", true) },
        uSandN: { value: bedMap("coast_sand_02_nor_gl") },
        uRubble: { value: bedMap("coral_gravel_diff", true) },
        uRubbleN: { value: bedMap("coral_gravel_nor_gl") },
        uRockTint:{value:new THREE.Color(0xb6aa86)},uGravelBias:{value:0},
        uGround: { value: null },
        uContact: { value: new THREE.CanvasTexture(bed) },
        uSandColor: { value: new THREE.Color(0xc9bfa2) },
        ...this.water,
      },
    });
    const floor = new THREE.Mesh(floorGeo, this.seabedMat);
    floor.position.y = -2.85;
    // Another stage's sea floor may be in use, so put it back afterwards.
    const inUse = [drifts, edge];
    edge = null;
    this.bankSand([]);
    [drifts, edge] = inUse;
    // Blended things draw in a fixed order: sand, water surface, sheer fins, then motes and bubbles.
    floor.renderOrder = -2;
    waterSurface.renderOrder = -1;
    this.scene.add(floor);

    // 6. Soft circular sunlit water motes (no square pixels!) & delicate bubbles
    const dotCanvas = document.createElement("canvas");
    dotCanvas.width = 64;
    dotCanvas.height = 64;
    const dctx = dotCanvas.getContext("2d");
    const dg = dctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    dg.addColorStop(0, "rgba(235, 252, 255, 0.95)");
    dg.addColorStop(0.45, "rgba(180, 238, 248, 0.45)");
    dg.addColorStop(1, "rgba(180, 238, 248, 0.0)");
    dctx.fillStyle = dg;
    dctx.fillRect(0, 0, 64, 64);
    const softDotTex = new THREE.CanvasTexture(dotCanvas);

    const pCount = 420;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 18;
      pPos[i * 3 + 1] = -2.4 + Math.random() * 6.4;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    this.plankton = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        map: softDotTex,
        color: 0xd0f0ee,
        size: 0.085,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.plankton.renderOrder = 1;
    this.scene.add(this.plankton);

    // Translucent rising bubbles
    this.bubbles = [];
    const bGeo = new THREE.SphereGeometry(0.032, 12, 10);
    // A grazing reflection avoids a second full scene transmission pass.
    const bMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec3 eyeNormal;
        void main() {
          eyeNormal = normalMatrix * normal;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: `
        varying vec3 eyeNormal;
        void main() {
          vec3 n = normalize(eyeNormal);
          float rim = pow(1. - abs(n.z), 2.);
          float glint = pow(max(dot(n, normalize(vec3(.35,.72,.6))), 0.), 40.);
          gl_FragColor = vec4(.54,.93,1.,.30 * rim + .8 * glint);
        }`,
    });
    for (let i = 0; i < 12; i++) {
      const bm = new THREE.Mesh(bGeo, bMat);
      bm.scale.setScalar(0.4 + Math.random() * 0.95);
      bm.position.set((Math.random() - 0.5) * 10, -2.2 + Math.random() * 6, -4 + Math.random() * 8);
      bm.userData.speed = 0.22 + Math.random() * 0.38;
      bm.userData.wobble = Math.random() * 6.28;
      bm.renderOrder = 1;
      this.scene.add(bm);
      this.bubbles.push(bm);
    }

    // Creature Mount
    this.specimenMount = new THREE.Group();
    this.specimenMount.position.set(0, 0.06, 0);
    this.scene.add(this.specimenMount);
  }

  render(renderer, camera) {
    renderOcean(renderer, this, camera);
  }

  triggerPlayfulReaction() {
    this.playTimer = 2.6;
    // Release a celebratory swirl of golden storybook snack morsels & pearly bubbles!
    const treatMat = new THREE.MeshStandardMaterial({
      color: 0xffd25a,
      emissive: 0xff9f38,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    const treatGeo = new THREE.SphereGeometry(0.045, 10, 8);
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(treatGeo, treatMat);
      const a = (i / 16) * Math.PI * 2;
      m.position.set(Math.cos(a) * 0.5, 0.9 + Math.random() * 0.6, Math.sin(a) * 0.5);
      m.userData.vx = (Math.random() - 0.5) * 0.45;
      m.userData.vy = -0.35 - Math.random() * 0.35;
      m.userData.vz = (Math.random() - 0.5) * 0.45;
      m.userData.life = 2.4;
      this.specimenMount.add(m);
      this.treats.push(m);
    }
  }

  setAtmosphere(theme = "tropical") {
    if (theme === "kelp") {
      this.domeMat.uniforms.uTopColor.value.set(0x3ca38b);
      this.domeMat.uniforms.uMidColor.value.set(0x11544d);
      this.domeMat.uniforms.uDeepColor.value.set(0x052424);
      this.waterSurfMat.uniforms.uTopColor.value.set(0x47b59a);
      this.waterSurfMat.uniforms.uDeepColor.value.set(0x0c423c);
      this.scene.fog.color.set(0x0e4742);
      this.seabedMat.uniforms.uSandColor.value.set(0x99a385);
      this.beamColor.set(0xbef5cf);
    } else if (theme === "night") {
      this.domeMat.uniforms.uTopColor.value.set(0x1b3e6e);
      this.domeMat.uniforms.uMidColor.value.set(0x0a1e3d);
      this.domeMat.uniforms.uDeepColor.value.set(0x030c1c);
      this.waterSurfMat.uniforms.uTopColor.value.set(0x244e87);
      this.waterSurfMat.uniforms.uDeepColor.value.set(0x071630);
      this.scene.fog.color.set(0x081936);
      this.seabedMat.uniforms.uSandColor.value.set(0x738199);
      this.beamColor.set(0xb5d6ff);
    } else {
      this.domeMat.uniforms.uTopColor.value.set(0x28b8c4);
      this.domeMat.uniforms.uMidColor.value.set(0x0b5878);
      this.domeMat.uniforms.uDeepColor.value.set(0x05243b);
      this.waterSurfMat.uniforms.uTopColor.value.set(0x2ec7cf);
      this.waterSurfMat.uniforms.uDeepColor.value.set(0x083a54);
      this.scene.fog.color.set(0x075371);
      this.seabedMat.uniforms.uSandColor.value.set(0xc9bfa2);
      this.beamColor.set(0xa6f7f5);
    }
  }

  loadSpecies(sp, siteId = null) {
    // Clear previous specimen
    while (this.specimenMount.children.length) {
      this.specimenMount.remove(this.specimenMount.children[0]);
    }
    this.activeCreature = null;
    this.compareGroup = null;

    // Pick ocean atmosphere lighting from site or species habitat
    if (siteId === "monterey-bay" || sp.id === "garibaldi" || sp.id === "giantPacificOctopus") {
      this.setAtmosphere("kelp");
    } else if (siteId === "kona-manta") {
      this.setAtmosphere("night");
    } else {
      this.setAtmosphere("tropical");
    }

    const built = buildCreature(sp);
    this.activeCreature = built;
    this.specimenMount.add(built.group);

    // Build translucent 3D Scale Reference (Scuba Diver = 1.8m or Human Hand = 0.18m)
    this.compareGroup = this.buildSizeReference(sp);
    this.compareGroup.visible = this.showCompare;
    this.specimenMount.add(this.compareGroup);
  }

  buildSizeReference(sp) {
    const g = new THREE.Group();
    const creatureM = sp.sizeMeters || 0.3;
    const useHand = creatureM < 0.45;
    const refMeters = useHand ? 0.18 : 1.8;
    // Our normalized creature occupies roughly 1.65 scene units along X
    const unitsPerMeter = 1.65 / creatureM;
    const refUnits = Math.min(2.6, Math.max(0.28, refMeters * unitsPerMeter));

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xefc990,
      transparent: true,
      opacity: 0.34,
      wireframe: true,
    });
    const solidMat = new THREE.MeshBasicMaterial({
      color: 0xefc990,
      transparent: true,
      opacity: 0.16,
    });

    if (useHand) {
      // Stylized human hand silhouette beside small reef fish
      const palm = new THREE.Mesh(new THREE.BoxGeometry(refUnits * 0.48, refUnits * 0.52, 0.05), solidMat);
      g.add(palm);
      for (let f = 0; f < 4; f++) {
        const finger = new THREE.Mesh(
          new THREE.CapsuleGeometry(refUnits * 0.05, refUnits * (0.34 + (f === 1 || f === 2 ? 0.08 : 0)), 4, 6),
          wireMat
        );
        finger.position.set((-0.16 + f * 0.11) * refUnits, refUnits * 0.42, 0);
        g.add(finger);
      }
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(refUnits * 0.055, refUnits * 0.24, 4, 6), wireMat);
      thumb.position.set(-refUnits * 0.30, refUnits * 0.02, 0);
      thumb.rotation.z = 0.65;
      g.add(thumb);
      g.position.set(0, -0.05, -0.85);
    } else {
      // Sleek floating scuba diver silhouette (1.8m) behind large marine megafauna!
      const s = refUnits / 1.8;
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.14 * s, 0.56 * s, 6, 10), wireMat);
      torso.rotation.z = Math.PI * 0.5;
      g.add(torso);
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * s, 0.08 * s, 0.52 * s, 10), solidMat);
      tank.rotation.z = Math.PI * 0.5;
      tank.position.set(0.05 * s, 0.16 * s, 0);
      g.add(tank);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.11 * s, 10, 8), wireMat);
      head.position.set(0.46 * s, 0.04 * s, 0);
      g.add(head);
      for (const legSide of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.065 * s, 0.62 * s, 4, 8), wireMat);
        leg.rotation.z = Math.PI * 0.5 + legSide * 0.12;
        leg.position.set(-0.62 * s, legSide * 0.06 * s, legSide * 0.09 * s);
        g.add(leg);
      }
      g.position.set(0, -0.55, -0.95);
    }

    return g;
  }

  setCompareVisible(visible) {
    this.showCompare = visible;
    if (this.compareGroup) this.compareGroup.visible = visible;
  }

  // How deep sand is banked at a point.
  bankedAt(x, z) {
    return drifts ? drifts.heightAt(x, z) : 0;
  }

  // Shape the sea floor around the rocks of a dive, or level it with none.
  // Compile every shader this stage needs without holding up the page.
  warm(renderer, camera) {
    return warmOcean(renderer, this, camera);
  }

  // Forget the last reef's drifts while the next one is laid out.
  clearSand() {
    drifts = null;
  }

  // Where the reef drops off, how deep the dive is, and how much daylight gets down there.
  setPlace({ edge: rim = null, surface = 3.85, sunlit = 1, haze = 1 } = {}) {
    if (JSON.stringify(rim) !== JSON.stringify(edge)) {
      this.level = null;
      edge = rim;
    }
    this.surfaceY = this.waterSurface.position.y = surface;
    this.water.uAbyss.value = rim ? -1 : -0.1;
    this.water.uSunlit.value = sunlit;
    this.water.uWaterHaze.value = haze;
    this.waterSurfMat.uniforms.uClear.value = Math.exp(-0.0075 * haze * Math.max(0, surface - 3.85) ** 2);
    this.beamColor.multiplyScalar(sunlit < 1 ? sunlit * 0.6 : 1);
    this.sunLight.intensity = 2.95 * sunlit;
    this.fillLight.intensity = 1.65 * (0.25 + 0.75 * sunlit);
    this.rimLight.intensity = 1.35 * (0.3 + 0.7 * sunlit);
  }
  bankSand(rocks) {
    drifts = null;
    const next = pileSand(rocks, seabedHeightAt, edge, edge && ((x, z) => _smoothstep(0.1, 1.1, rimAt(z) - x))); // no banks on the lip
    drifts = next;
    const { uGround } = this.seabedMat.uniforms;
    uGround.value?.dispose();
    uGround.value = next.texture;
    const grid = this.floorGeo.attributes.position;
    this.level ??= Float32Array.from({ length: grid.count }, (_, i) => {
      const x = grid.getX(i), z = grid.getZ(i);
      return seabedHeightAt(x, z) - drifts.heightAt(x, z) + 2.85;
    });
    for (let i = 0; i < grid.count; i++) grid.setY(i, this.level[i] + drifts.heightAt(grid.getX(i), grid.getZ(i)));
    grid.needsUpdate = true;
    this.floorGeo.computeVertexNormals();
  }

  update(dt) {
    this.time += dt;
    this.domeMat.uniforms.uTime.value = this.time;
    this.waterSurfMat.uniforms.uTime.value = this.time;
    this.seabedMat.uniforms.uTime.value = this.time;

    // Gentle plankton drift
    this.plankton.rotation.y = this.time * 0.018;
    this.plankton.position.y = Math.sin(this.time * 0.3) * 0.18;

    // Swaying illustrated kelp ribbons
    for (const frond of this.kelpFronds) {
      const rest = frond.userData.restPos;
      const pos = frond.geometry.attributes.position;
      const ph = frond.userData.phase;
      for (let i = 0; i < pos.count; i++) {
        const rx = rest[i * 3], ry = rest[i * 3 + 1], rz = rest[i * 3 + 2];
        const sway = Math.sin(this.time * 1.45 + ph + ry * 1.6) * 0.14 * ry;
        pos.setXYZ(i, rx + sway, ry, rz + Math.cos(this.time * 1.1 + ph + ry) * 0.06 * ry);
      }
      pos.needsUpdate = true;
    }

    // Distant tiny storybook fish swimming around the reef!
    for (const f of this.bgFish) {
      f.userData.angle += f.userData.speed * dt;
      const a = f.userData.angle;
      const r = f.userData.radius;
      f.position.set(Math.cos(a) * r, f.userData.y + Math.sin(this.time * 1.6 + a * 3) * 0.12, Math.sin(a) * r);
      f.rotation.y = -a + Math.PI * 0.5;
    }

    // Rising bubbles
    for (const b of this.bubbles) {
      b.position.y += b.userData.speed * dt;
      b.position.x += Math.sin(this.time * 1.8 + b.userData.wobble) * 0.004;
      if (b.position.y > 4.2) b.position.y = -2.2;
    }

    // Animate golden snack treats & playful happy creature wiggle!
    for (let i = this.treats.length - 1; i >= 0; i--) {
      const m = this.treats[i];
      m.userData.life -= dt;
      m.position.x += m.userData.vx * dt;
      m.position.y += m.userData.vy * dt;
      m.position.z += m.userData.vz * dt;
      m.scale.setScalar(Math.max(0.01, m.userData.life / 2.4));
      if (m.userData.life <= 0) {
        this.specimenMount.remove(m);
        this.treats.splice(i, 1);
      }
    }

    if (this.activeCreature) {
      const speedMult = this.playTimer > 0 ? 1.85 : 1.0;
      this.activeCreature.animate(this.time * speedMult, dt, this.paused);
      if (this.playTimer > 0) {
        this.playTimer = Math.max(0, this.playTimer - dt);
        const p = 1 - this.playTimer / 2.6;
        // Joyful barrel-twirl + happy hop when fed a treat!
        this.activeCreature.group.rotation.y += Math.sin(p * Math.PI) * 0.95;
        this.activeCreature.group.position.y += Math.sin(p * Math.PI * 2) * 0.16;
      }
    }
  }
}
