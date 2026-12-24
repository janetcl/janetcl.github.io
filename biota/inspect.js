import {evidence} from "./evidence.js";
import {SPECIES, SPECIES_LOCATIONS} from "./data.js?v=13";
const el = id => document.getElementById(id);
const noaa = "https://www.fisheries.noaa.gov/species/green-turtle";
const clues = {
 greenTurtle:"Turn the turtle overhead. The mosaic on its upper shell is made of plates called scutes. Now look for the long front flippers and smaller rear pair.",
 dayOctopus:"Look for the short web between eight arms. Underneath, the suckers help the octopus grip and explore.",
 giantPacificOctopus:"Rotate underneath the arms to see how the suckers are arranged.",
 blueRingOctopus:"Look for the blue rings. They can become much brighter when this venomous octopus is disturbed. Never handle one.",
 mantaRay:"Look for the two rolled fins beside the mouth. These cephalic fins guide plankton-rich water inward.",
 eagleRay:"Look down on the white spots and trace the pointed wings to the long, narrow tail.",
 morayEel:"Follow the fin along the back. The opening and closing jaws help move water over the gills.",
 hammerhead:"Turn the shark overhead. Its eyes sit at opposite ends of the broad, flattened head.",
 whaleShark:"Look for pale spots and a broad mouth at the front of the head. This shark filters small animals from the water.",
 whitetipShark:"Look for pale tips on the first dorsal fin and upper tail lobe.",
 convictTang:"Count the vertical bars, starting at the eye. The dark bands inspired this fish’s common name.",
 yellowTang:"Check the base of the yellow tail for a small white spine. Surgeonfishes use these spines for defense.",
 achillesTang:"Find the orange teardrop near the tail. It marks the position of a sharp defensive spine.",
 humuhumu:"Follow the black wedge from the tail towards the belly. The first dorsal spine can lock upright.",
 parrotfish:"Look for the blunt beak. Fused teeth help parrotfish scrape food from reef surfaces.",
 moorishIdol:"Trace the long white streamer to its base. It grows from the dorsal fin, above the body.",
 longnoseButterfly:"Look closely at the slender snout. It can reach small prey concealed in reef cracks.",
 giantTrevally:"Turn the fish head-on to see its deep, powerful body. The forked tail helps it accelerate.",
 clownfish:"Look for pale bars against orange. In the wild, these fish shelter among anemone tentacles.",
 regalTang:"Trace the dark palette-shaped marking on the blue flank to the bright yellow tail.",
 lionfish:"Look at the fan-shaped pectoral fins and tall spines. The spines are venomous. Keep your distance.",
 napoleonWrasse:"Notice the thick lips and prominent forehead. The hump becomes larger as this fish grows.",
 mandarinFish:"Find the winding blue lines along the sides and the broad fins near the bottom of the body.",
 garibaldi:"Adults are a vivid orange. Look for the rounded tail and deep, oval body.",
 frenchAngelfish:"Look for the gold edges on the dark scales. Juveniles instead have broad yellow bars.",
 splendidToadfish:"Look for a broad head, striped face and bright fin margins. Check below reef ledges."
};
const cameraState = { yaw:0, pitch:0, zoom:1 };
export function resetModel() {
  Object.assign(cameraState,{yaw:0,pitch:.19,zoom:1});
}
export function turnModel(dx,dy) {
  cameraState.yaw+=dx*.009;
  cameraState.pitch=Math.max(-1.55,Math.min(1.55,cameraState.pitch+dy*.009));
}
export function zoomModel(factor) {
  cameraState.zoom=Math.max(.6,Math.min(3,cameraState.zoom*factor));
}
export function frameModel(stage,cam,collapsed) {
  const w=innerWidth,h=innerHeight,mobile=w<=760;
  const panel=el("specimen-panel");
  const left=collapsed||mobile?0:panel.offsetWidth;
  const bottom=mobile&&!collapsed?panel.offsetHeight:0;
  stage.specimenMount.rotation.set(cameraState.pitch,cameraState.yaw,0,"XYZ");
  const area=Math.min((w-left-42)/2.55,(h-bottom-95)/1.95);
  cam.position.set(0,.06,Math.max(1.45,h/(Math.max(40,area)*.728*cameraState.zoom)));
  cam.lookAt(0,.06,0);
  cam.setViewOffset(w,h,-left/2,(bottom-48)/2,w,h);
}
function question(sp,site) {
  const turtle=sp.id==="greenTurtle";
  const others=site.species.map(e=>SPECIES[e.id]).filter(s=>s!==sp);
  const answers=turtle?["To breathe air","To drink rain","To warm its shell"]:
    [sp,...others.sort(()=>Math.random()-.5).slice(0,2)];
  const right=answers[0];
  el("challenge").textContent=turtle?"Why must this turtle come to the surface?":"Which silhouette matches the model?";
  el("choices").replaceChildren();
  el("feedback").textContent="";
  for(const item of answers.sort(()=>Math.random()-.5)) {
    const button=document.createElement("button");
    if(turtle) button.textContent=item;
    else button.innerHTML=`<img alt="${item.shortName}" src="guide/fish/${item.id}.webp">`;
    button.onclick=()=>{
      const correct=item===right;
      button.classList.add(correct?"correct":"miss");
      el("feedback").textContent=correct?(turtle?"Exactly. Sea turtles are reptiles with lungs. Even a resting turtle must surface for air.":"You found it! "+sp.shortName+" · "+sp.scientific):
        (turtle?"Think about what a reptile uses to breathe. Try again.":"That’s the "+item.shortName+". Compare the head and tail and try again.");
      if(correct) for(const b of el("choices").children)b.disabled=true;
    };
    el("choices").append(button);
  }
}
export function inspect(sp,current,open) {
  const site=current?.species.some(e=>e.id===sp.id)?current:SPECIES_LOCATIONS[sp.id][0].site;
  const proof=evidence[site.id];
  const [km,n,taxon]=proof.records[sp.id];
  resetModel();
  el("sp-summary").textContent=clues[sp.id]||sp.summary;
  el("side").onclick=()=>{resetModel();cameraState.pitch=0;};
  el("above").onclick=()=>{resetModel();cameraState.pitch=1.52;};
  el("front").onclick=()=>{resetModel();cameraState.yaw=-1.48;};
  el("evidence").innerHTML=`<b>${site.name} · ${km===4?"Nearby":"Regional"} records</b>
    <p>OBIS lists ${n.toLocaleString()} record${n===1?"":"s"} for this species in a roughly ${2*km} km square centered on the dive. Records can span many years and do not predict a sighting.</p>
    <a href="${proof.urls[km]}" target="_blank" rel="noopener">OBIS checklist ↗</a> · <a href="https://www.marinespecies.org/aphia.php?p=taxdetails&id=${taxon}" target="_blank" rel="noopener">WoRMS taxonomy ↗</a>
    ${sp.id==="greenTurtle"?`<p><a href="${noaa}" target="_blank" rel="noopener">NOAA green turtle guide ↗</a></p>`:""}`;
  question(sp,site);
  const next=site.species[(site.species.findIndex(e=>e.id===sp.id)+1)%site.species.length].id;
  el("next-animal").onclick=()=>open(next);
  el("next-animal").textContent="Next · "+SPECIES[next].shortName+" →";
}
