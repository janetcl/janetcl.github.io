import {evidence} from "./evidence.js?v=2";
import {SPECIES, SPECIES_LOCATIONS} from "./data.js?v=19";
const el = id => document.getElementById(id);
const noaa = "https://www.fisheries.noaa.gov/species/green-turtle";
const clues = {
 saddle:"Look just behind the head for the orange saddle. Compare its width in the photo. The markings change as this wrasse matures.",
 hawaiianSergeant:"Count the dark bars on the sides. Follow each one down toward the pale belly and watch how its contrast fades.",
 fourspot:"Find two white spots high on one flank. Turn the fish around to find the other two. The dark stripe near the snout hides the eye.",
 threadfin:"Trace the diagonal lines on the white flanks. Notice how they change direction where the white meets the yellow rear.",
 puffer:"Watch the small fins behind the head. A puffer can steer with those fins while holding its body almost still.",
 snapper:"Start behind the eye and count the blue stripes along the side. This schooling snapper was introduced to Hawaiʻi.",
 goatfish:"Look underneath the chin for two slender barbels. They help the fish locate prey hidden in sand.",
 durgon:"Look for pale lines where the long fins meet the body. The fins ripple in waves as the fish swims.",
 chromis:"Find the pale spots high along the back. Compare them with the photo. The spots are easiest to see against darker skin.",
 greenTurtle:"Turn the turtle overhead. The mosaic on its upper shell is made of plates called scutes. Now look for the long front flippers and smaller rear pair.",
 millet:"Find the dark patch where the tail meets the body. Zoom in to see the tiny spots lined up like millet seeds. This Hawaiian butterflyfish often feeds on drifting plankton.",
 dayOctopus:"Watch the mantle fill and contract as water moves across the gills. Turn the model over to see how the arms bend around two rows of suckers.",
 seaOtter:"Turn the otter to see its hind feet. They are webbed like flippers and do most of the work underwater. The paws are small, for finding and holding food.",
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
// A cue to examine, a prediction and the mechanism behind it.
const challenges=[
["seaOtter","Bubbles stream from a diving otter. Where does the air come from?","Its thick fur","Its gills","Its ears","The fur traps a layer of air that keeps cold water off the skin. Sea otters have no blubber, so that layer matters."],
["greenTurtle","Why must this turtle come to the surface?","To breathe air","To drink rain","To warm its shell","Sea turtles have lungs. Even a resting turtle must surface for air."],
["dayOctopus blueRingOctopus giantPacificOctopus","An arm reaches into a dark crack. What can a sucker do besides grip?","Taste by touch","Detect light like an eye","Pump water to the gills","Chemical receptors in the suckers let an octopus sample what it touches."],
["yellowTang blueTang regalTang yellowtail achillesTang convictTang","A rival approaches. Which part carries the surgeonfish’s defensive blade?","Tail base","Gill cover","Lower jaw","One or more sharp spines near the tail can cut a rival during a sideways swipe."],
["morayEel","The eel opens and shuts its mouth at rest. What’s happening?","Ventilating its gills","Threatening a rival","Grinding prey","The jaws help pump water across the gills. An open mouth alone is a poor warning signal."],
["whaleShark mantaRay","What could keep this giant feeding in apparently empty water?","A plankton bloom","Algae on the rocks","Buried clams","Small drifting animals can gather in dense patches. A large mouth helps filter a lot of water."],
["atlanticRay eagleRay","The ray dips its snout into sand. What can its flat tooth plates process?","Clam shells","Drifting plankton","Seaweed blades","Broad plates crush hard prey such as molluscs hidden beneath the sediment."],
["lionfish indianLion","Watch the broad fins fan out. How can that help a hunt?","Corner prey","Filter plankton","Dig up clams","The spread pectoral fins can block escape routes. The venomous spines mainly serve defense."],
["goatfish","What would you expect the paired chin barbels to do?","Probe sand","Sting predators","Anchor in currents","Sensory barbels help detect small prey buried in sediment."],
["parrotfish","Where can some of the reef material scraped up by this beak end up?","As sand","As shell plates","As new coral","Grinding the hard surface to get food breaks calcium carbonate into fine grains."],
["millet","A school hangs above a reef facing the current. What food can it catch there?","Drifting zooplankton","Buried clams","Attached algae","The current brings small drifting animals within reach. Milletseeds often pick them out of the water above the reef."],
["longnoseButterfly threadfin fourspot","Which feeding spot gives a narrow, projecting mouth a mechanical advantage?","A tight crevice","A hard shell","A broad algae mat","A narrow snout can reach into a small opening. Butterflyfish diets vary, and some also feed in open water."],
["puffer porcupine","What fills this animal’s stomach when it inflates underwater?","Seawater","Air from the gills","Stored oil","Rapidly swallowing water makes the fish harder to swallow. Never provoke inflation."],
["clownfish twoBand reefClown","Where could this fish shelter from a predator that cannot follow?","Among anemone tentacles","Inside a sponge canal","Beneath loose sand","A protective mucus layer helps anemonefish live among their host’s stinging tentacles."],
["humuhumu durgon redtooth clownTrigger","How could a triggerfish stay wedged in a crack overnight?","Lock a dorsal spine","Grip with its tail","Suction with its mouth","A smaller spine locks the first dorsal spine upright, bracing the fish in shelter."],
["hammerhead","Turn it overhead. What does the wide head spread across a larger area?","Electrical sensors","Filtering gill rakers","Propulsive muscles","Pores on the head detect weak electrical fields from nearby prey."],
["whitetipShark","How can this shark rest on the bottom while still breathing?","Pump water over gills","Store air in its stomach","Breathe through skin","Whitetip reef sharks can actively move water over their gills while stationary."],
["giantTrevally sardine barracuda anthias purple snapper grunt yellowtailSnapper","Study the forked tail. Which movement is it especially suited to?","Forward swimming","Pivoting in place","Braking abruptly","A forked tail can generate thrust efficiently. The paired fins help with braking and fine steering."],
["squirrel splendidToadfish","Why are relatively large eyes useful in a shaded shelter?","Collect more light","Measure water pressure","Detect electric fields","A wide pupil admits more light, helping the fish see at dusk or beneath ledges."],
["kelpBass blueRock opaleye blacksmith senorita garibaldi kelpRock","A stand of giant kelp sways overhead. Where would you look for its base?","On solid rock","Rooted in sand","Floating freely","Kelp holdfasts grip hard surfaces. The blades absorb nutrients directly from seawater."],
["emperor king regalAngel frenchAngelfish moorishIdol batfish hawaiianSergeant sergeant chromis","Compare the face and side views. Where does a narrow body help?","Between coral heads","Under deep sand","Against a strong current","A deep but thin body fits narrow vertical gaps. The fins help steer around obstacles."],
["saddle napoleonWrasse mandarinFish","A fish hovers next to the reef and then backs away. Which paired fins help steer?","Behind the gills","On the midline above","At the tail tip","Pectoral fins on either side can push water in different directions for precise control."],
["stripedPerch pilePerch","Most fish scatter eggs. How do surfperch begin life?","Born live","In a floating egg","In a nest of sand","Surfperch young develop inside the mother and are born as small, swimming fish."],
["copperRock vermilionRock","Look at the raised front fin. What are those stiff spines for?","Defense","Tasting the water","Holding eggs","Rockfish spines are sharp and mildly venomous, which makes the fish hard to swallow."],
["sheephead","The black-headed fish is a large male. How did it begin life?","As a female","With a shell","In fresh water","California sheephead change sex. They mature as females, and some later become males."],
["boxfish","If the body is encased in rigid bony plates, what can still move it forward?","Beating fins","Bending the trunk","Pulsing the gill covers","The boxfish uses its fins to maneuver while the armored trunk stays stiff."],
["creole","A hunting fish approaches from below. Which background makes a pale belly harder to see?","Bright surface","Dark rock","Kelp shadows","Countershading reduces contrast against bright water above and darker water below."]
];
function question(sp) {
  const [,prompt,right,b,c,why]=challenges.find(row=>row[0].split(" ").includes(sp.id));
  const answers=[right,b,c];
  for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [answers[i],answers[j]]=[answers[j],answers[i]];
  }
  el("challenge").textContent=prompt;
  el("choices").replaceChildren();
  el("feedback").textContent="";
  for(const answer of answers){
    const button=document.createElement("button");
    button.textContent=answer;
    button.onclick=()=>{
      for(const other of el("choices").children){
        other.disabled=true;
        if(other.textContent===right)other.classList.add("correct");
      }
      if(answer!==right)button.classList.add("miss");
      el("feedback").textContent=(answer===right?"Exactly. ":right+". ")+why;
    };
    el("choices").append(button);
  }
}
// The corners of the square an OBIS link searches, for the same search on iNaturalist.
function bounds(url) {
  const at=decodeURIComponent(url).match(/-?[\d.]+ -?[\d.]+/g).map(p=>p.split(" ").map(Number));
  const lng=at.map(p=>p[0]), lat=at.map(p=>p[1]);
  return `swlat=${Math.min(...lat)}&swlng=${Math.min(...lng)}&nelat=${Math.max(...lat)}&nelng=${Math.max(...lng)}`;
}
export function inspect(sp,current,open) {
  const site=current?.species.some(e=>e.id===sp.id)?current:SPECIES_LOCATIONS[sp.id][0].site;
  const proof=evidence[site.id];
  const [km,n,taxon,from]=proof.records[sp.id];
  resetModel();
  el("sp-summary").textContent=clues[sp.id]||sp.summary;
  el("side").onclick=()=>{resetModel();cameraState.pitch=0;};
  el("above").onclick=()=>{resetModel();cameraState.pitch=1.52;};
  el("front").onclick=()=>{resetModel();cameraState.yaw=-1.48;};
  el("evidence").innerHTML=`<b>${site.name} · ${km===4?"Nearby":"Regional"} records</b>
    <p>${from?"iNaturalist open data holds":"OBIS lists"} ${n.toLocaleString()} ${from?"verified photograph sighting":"record"}${n===1?"":"s"} of this species in a roughly ${2*km} km square centered on the dive. Records can span many years and do not predict a sighting.</p>
    ${from?`<a href="https://www.inaturalist.org/observations?${bounds(proof.urls[km])}&taxon_id=${taxon}&quality_grade=research" target="_blank" rel="noopener">iNaturalist sightings ↗</a> · <a href="https://www.inaturalist.org/taxa/${taxon}" target="_blank" rel="noopener">Species page ↗</a>`:`<a href="${proof.urls[km]}" target="_blank" rel="noopener">OBIS checklist ↗</a> · <a href="https://www.marinespecies.org/aphia.php?p=taxdetails&id=${taxon}" target="_blank" rel="noopener">WoRMS taxonomy ↗</a>`}
    ${sp.id==="greenTurtle"?`<p><a href="${noaa}" target="_blank" rel="noopener">NOAA green turtle guide ↗</a></p>`:""}`;
  question(sp,site);
  const next=site.species[(site.species.findIndex(e=>e.id===sp.id)+1)%site.species.length].id;
  el("next-animal").onclick=()=>open(next);
  el("next-animal").textContent="Next: "+SPECIES[next].shortName;
}
