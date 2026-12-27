// Curated encounters for the simulation. Sizes are representative model lengths in metres.
// id, common and scientific names, length, silhouette, pigment, pattern, field cue, food, model
const fish = [
 ["purple","Purple queen anthias","Pseudanthias tuka",.12,"long","b43db1","stripe","Look for purple flanks. Females have a yellow stripe along the upper back.","Zooplankton"],
 ["yellowtailSnapper","Yellowtail snapper","Ocyurus chrysurus",.36,"long","adbec0","stripe","Follow the yellow stripe into a deeply forked yellow tail.","Small fish and crustaceans"],
 ["twoBand","Two-band anemonefish","Amphiprion bicinctus",.13,"disc","e17b25","two","A white band crosses behind the eye and another crosses the middle of the body.","Algae and zooplankton"],
 ["reefClown","Barrier Reef anemonefish","Amphiprion akindynos",.11,"disc","aa582a","two","Watch for two slim white bars on a brown-orange body near an anemone.","Algae and zooplankton"],
 ["indianLion","Common lionfish","Pterois miles",.32,"disc","ab5127","bars","Fan-shaped pectoral fins flank a striped body. Keep clear of the venomous spines.","Small fish and crustaceans"],
 ["atlanticRay","Atlantic spotted eagle ray","Aetobatus narinari",1.65,"disc","233444","speckle","Watch for broad pointed wings, pale spots and a long whip-like tail.","Molluscs and crustaceans"],
 ["saddle","Saddle wrasse","Thalassoma duperrey",.24,"long","339888","saddle","Look for an orange saddle behind the head as it darts over rock.","Small crustaceans and molluscs"],
 ["millet","Milletseed butterflyfish","Chaetodon miliaris",.17,"disc","f9d548","dots","Rows of black spots run down a lemon-yellow flank. This butterflyfish is endemic to Hawaiʻi.","Zooplankton"],
 ["fourspot","Fourspot butterflyfish","Chaetodon quadrimaculatus",.16,"disc","ffc536","four","Two white spots on each dark upper flank give this fish its name.","Coral polyps"],
 ["hawaiianSergeant","Hawaiian sergeant","Abudefduf abdominalis",.2,"disc","bcd4c4","bars","Watch for black bars and a wash of yellow high on the back.","Plankton and algae"],
 ["durgon","Black triggerfish","Melichthys niger",.35,"trigger","142d37","edge","Pale lines trace the bases of the dorsal and anal fins.","Algae and plankton"],
 ["threadfin","Threadfin butterflyfish","Chaetodon auriga",.2,"disc","f4e4ac","mask","Follow the dark eye band and the yellow rear of the body.","Benthic invertebrates","chaetodon_auriga"],
 ["snapper","Bluestripe snapper","Lutjanus kasmira",.29,"long","f7bd25","lines","Blue stripes mark the yellow sides. This schooling snapper was introduced to Hawaiʻi.","Fish and crustaceans","lutjanus_kasmira"],
 ["puffer","White-spotted puffer","Arothron hispidus",.32,"disc","6d7253","speckle","Small white spots cover the olive back. Watch the little fins steer it around rocks.","Molluscs and crustaceans","arothron_hispidus"],
 ["porcupine","Longspine porcupinefish","Diodon holocanthus",.34,"disc","b09b62","dots","Spines lie flat against the body when this nocturnal hunter is relaxed.","Hard-shelled invertebrates","diodon_holocanthus"],
 ["squirrel","Hawaiian squirrelfish","Sargocentron xantherythrum",.15,"long","dd4939","lines","Check the shaded reef for a red fish with thin pale stripes and large eyes.","Small crustaceans"],
 ["chromis","Threespot chromis","Chromis verater",.16,"disc","657589","opal","Look for a dark, deep-bodied damselfish hovering along the reef slope.","Zooplankton"],
 ["barracuda","Great barracuda","Sphyraena barracuda",1.2,"long","98aebb","flecks","Watch the blue water for a long silver jaw and a forked tail.","Fish","sphyraena_barracuda"],
 ["batfish","Longfin batfish","Platax teira",.48,"disc","b5beba","bars","A tall silver body and elongated fins give this fish a distinctive outline.","Algae and invertebrates","platax_teira"],
 ["boxfish","Yellow boxfish","Ostracion cubicum",.18,"disc","ffd632","dots","Young fish are bright yellow with black spots. The rigid body turns using small fins.","Algae and tiny invertebrates","ostracion_cubicum"],
 ["emperor","Emperor angelfish","Pomacanthus imperator",.32,"disc","224799","gold","Alternating yellow and blue lines sweep back from a dark eye mask.","Sponges and tunicates","pomacanthus_imperator"],
 ["regalAngel","Regal angelfish","Pygoplites diacanthus",.22,"disc","ffae16","bars","Blue-edged white bands cross an orange body.","Sponges and tunicates","pygoplites_diacanthus"],
 ["redtooth","Redtooth triggerfish","Odonus niger",.32,"trigger","324594","edge","Deep blue fins undulate as it feeds in the current.","Zooplankton","odonus_niger"],
 ["clownTrigger","Clown triggerfish","Balistoides conspicillum",.36,"trigger","202535","speckle","Large white spots stand out against a black lower body.","Urchins and molluscs","balistoides_conspicillum"],
 ["anthias","Lyretail anthias","Pseudanthias squamipinnis",.11,"long","ff783c","cheek","Orange females gather above the reef and face into the current.","Zooplankton"],
 ["blacksmith","Blacksmith","Chromis punctipinnis",.23,"disc","405d88","flecks","Blue-grey schools hover over rocky reefs near kelp.","Zooplankton"],
 ["senorita","Señorita","Oxyjulis californica",.21,"long","c97c49","tail","A dark mark at the tail base identifies this slender cleaner fish.","Parasites and small invertebrates"],
 ["opaleye","Opaleye","Girella nigricans",.35,"disc","47645b","opal","Look for pale patches high on an olive-green back.","Algae and small invertebrates"],
 ["blueRock","Blue rockfish","Sebastes mystinus",.33,"rock","445266","marble","Dark mottling breaks up the blue-grey body in kelp shadows.","Plankton and crustaceans"],
 ["kelpBass","Kelp bass","Paralabrax clathratus",.42,"rock","756b40","marble","Cream blotches on brown camouflage this bass among kelp blades.","Fish and crustaceans"],
 ["sardine","Pacific sardine","Sardinops sagax",.22,"long","aac0c9","silver","Look for a silver school with a row of small dark spots.","Plankton"],
 ["stripedPerch","Striped surfperch","Embiotoca lateralis",.28,"disc","b9763f","lines","Copper and blue stripes run the length of the body. Surfperch give birth to live young.","Small crustaceans and worms"],
 ["pilePerch","Pile perch","Phanerodon vacca",.32,"disc","8d949a","silver","A dark bar crosses the middle of a silver body, and the tail is deeply forked.","Mussels, crabs and other hard-shelled animals"],
 ["kelpRock","Kelp rockfish","Sebastes atrovirens",.3,"rock","a89468","marble","Look for a tan fish hanging motionless among the kelp blades.","Crustaceans and small fish"],
 ["copperRock","Copper rockfish","Sebastes caurinus",.38,"rock","a5602f","marble","A pale stripe runs along the rear of each side, behind copper blotches.","Crustaceans and small fish"],
 ["vermilionRock","Vermilion rockfish","Sebastes miniatus",.45,"rock","d2492c","marble","A brick-red rockfish with grey mottling, usually close to the rocks.","Fish, squid and crustaceans"],
 ["sheephead","California sheephead","Bodianus pulcher",.5,"long","b4564a","saddle","Large males have a black head and tail with a rosy band between. Every sheephead starts life female.","Sea urchins, crabs and molluscs"],
 ["king","King angelfish","Holacanthus passer",.31,"disc","293351","king","A single white bar cuts across the dark flank behind the head.","Sponges and algae"],
 ["yellowtail","Yellowtail surgeonfish","Prionurus laticlavius",.39,"disc","909da2","yellow","A vivid yellow tail contrasts with a grey body and dark band behind the head.","Algae"],
 ["creole","Pacific creolefish","Cephalopholis colonus",.29,"long","b95644","flecks","Reddish schools rise above rocky slopes to catch passing plankton.","Zooplankton"],
 ["blueTang","Atlantic blue tang","Acanthurus coeruleus",.26,"disc","234cb3","blue","Adults are deep blue with a pale spine at the base of the tail.","Algae"],
 ["grunt","French grunt","Haemulon flavolineatum",.23,"long","becdd2","gold","Yellow stripes cover the silvery body. Schools shelter under ledges by day.","Small invertebrates"],
 ["sergeant","Sergeant major","Abudefduf saxatilis",.16,"disc","cfdfcd","bars","Five dark bands cross a yellow-backed silver body.","Plankton and algae"],
 ["goatfish","Yellowfin goatfish","Mulloidichthys vanicolensis",.31,"long","d7c991","stripe","Look for yellow fins and a gold stripe above sandy channels.","Worms and crustaceans"]
];

// Plus signs mark larger schools. Asterisk marks a small group.
const additions = {
 "kahaluu-bay":"saddle* hawaiianSergeant+ fourspot threadfin puffer snapper* goatfish* longnoseButterfly millet* durgon* chromis*",
 "hanauma-bay":"saddle* hawaiianSergeant+ puffer fourspot threadfin longnoseButterfly snapper* goatfish*",
 "kealakekua-bay":"millet+ chromis+ durgon* hawaiianSergeant* saddle* snapper* humuhumu morayEel",
 "molokini-crater":"durgon+ millet+ chromis* moorishIdol achillesTang barracuda threadfin",
 "kona-manta":"squirrel+ snapper* porcupine puffer goatfish* barracuda",
 "raja-ampat":"purple+ batfish* clownTrigger emperor boxfish regalAngel redtooth* regalTang",
 "great-barrier-reef":"anthias+ batfish* emperor regalAngel boxfish threadfin barracuda moorishIdol",
 "maldives-ari":"anthias+ redtooth* regalAngel emperor batfish* threadfin giantTrevally",
 "palau-blue-corner":"barracuda redtooth+ purple+ clownTrigger emperor batfish* regalTang",
 "sipadan":"barracuda batfish* purple+ redtooth* emperor clownTrigger moorishIdol lionfish",
 "galapagos-darwin":"king* yellowtail+ creole+ porcupine moorishIdol",
 "cozumel-palancar":"blueTang* grunt+ sergeant+ barracuda porcupine yellowtailSnapper*",
 "monterey-bay":"blacksmith+ senorita* opaleye* blueRock* kelpBass sardine+ stripedPerch* pilePerch* kelpRock* copperRock vermilionRock sheephead",
 "ras-mohammed":"anthias+ redtooth* emperor regalAngel batfish* boxfish threadfin"
};

export function populate(species,sites) {
  for(const [id,name,scientific,sizeMeters,shape,color,pattern,summary,diet,model] of fish) {
    const long=shape==="long", rock=shape==="rock";
    const profiles={
      saddle:["wrasse",.41,"rounded"],senorita:["wrasse",.29,"rounded"],
      millet:["millet",.95,"truncate"],threadfin:["butterfly",.9,"rounded"],fourspot:["butterfly",.88,"rounded"],
      blueTang:["tang",.82,"forked"],yellowtail:["tang",.76,"forked"],
      king:["disc",.94,"rounded"],emperor:["disc",.86,"rounded"],regalAngel:["disc",.91,"rounded"],
      sardine:["slender",.255,"deepFork"],anthias:["trevally",.48,"deepFork"],purple:["trevally",.47,"forked"],
      blacksmith:["clown",.55,"forked"],chromis:["clown",.58,"forked"],opaleye:["garibaldi",.55,"truncate"],
      hawaiianSergeant:["clown",.68,"forked"],sergeant:["clown",.69,"forked"],
      grunt:["trevally",.5,"forked"],squirrel:["trevally",.49,"forked"],redtooth:["trigger",.71,"deepFork"],
      reefClown:["clown",.65,"rounded"],twoBand:["clown",.69,"rounded"]
    };
    const [body,depth,tail]=profiles[id]||[long?"trevally":rock?"garibaldi":shape,long?.4:rock?.53:.8,rock?"rounded":long?"forked":"truncate"];
    species[id]={id,name,shortName:name,scientific,localName:scientific,group:"Marine fish",archetype:"reefFish",
      sizeMeters,summary,diet,model,edible:{status:"unrated",verdict:"",taste:""},
      visual:{shape:body,pattern:"regional",mark:pattern,
        baseColor:"#"+color,accentColor:"#304252",accent2:"#acc0bf",finColor:["emperor","regalAngel","threadfin"].includes(id)?"#efc21c":["yellow","stripe","gold"].includes(pattern)?"#efbd35":"#"+color,
        length:1.35,height:depth,width:rock?.35:.24,tailStyle:tail,
        eyeColor:"#bfac78",swimSpeed:1.15}};
  }
  species.atlanticRay.archetype="ray";
  species.atlanticRay.visual=species.eagleRay.visual;
  species.indianLion.visual=species.lionfish.visual;
  // Distinct local taxa, plus replacements for unsupported records.
  const revise={
    "great-barrier-reef":{clownfish:"reefClown",mantaRay:"goatfish",eagleRay:"snapper"},
    "maldives-ari":{lionfish:"indianLion",regalTang:"longnoseButterfly"},
    "ras-mohammed":{lionfish:"indianLion",clownfish:"twoBand"},
    "cozumel-palancar":{eagleRay:"atlanticRay",morayEel:"durgon"},
    "sipadan":{hammerhead:"puffer"}
  };
  for(const site of sites) {
    for(const entry of site.species){
      const replacement=revise[site.id]?.[entry.id];
      if(replacement) Object.assign(entry,{id:replacement,rarity:"common",note:species[replacement].summary});
    }
    for(const key of additions[site.id].split(" ")) {
      const id=key.replace(/[+*]/g,"");
      site.species.push({id,rarity:key.endsWith("+")?"abundant":key.endsWith("*")?"common":"uncommon",note:species[id].summary});
    }
  }
}

// Fish that gather in numbers, and how many swim together where they are abundant.
const schooling = {
  sardine:28,anthias:20,purple:20,creole:16,convictTang:16,hawaiianSergeant:14,sergeant:14,grunt:14,blacksmith:14,
  yellowtail:12,redtooth:12,snapper:12,chromis:12,millet:12,yellowTang:10,squirrel:9,blueTang:9,goatfish:8,
  regalTang:8,durgon:7,yellowtailSnapper:6,blueRock:6,senorita:6
};

// Large animals these places are known for seeing together.
const gatherings = {
  "kona-manta":{mantaRay:3,squirrel:9}, "palau-blue-corner":{giantTrevally:7,barracuda:8,whitetipShark:4}, "sipadan":{barracuda:16,giantTrevally:6,greenTurtle:3,whitetipShark:2},
  "monterey-bay":{seaOtter:3,blueRock:14,senorita:10,stripedPerch:8,opaleye:6,pilePerch:5,kelpRock:4,kelpBass:3,garibaldi:2,copperRock:2,vermilionRock:2,sheephead:2},
  "galapagos-darwin":{hammerhead:6,greenTurtle:2}, "great-barrier-reef":{batfish:4}, "maldives-ari":{mantaRay:2,batfish:4}, "ras-mohammed":{batfish:7}, "raja-ampat":{batfish:6}
};

export function population(site,species) {
  const plans=site.species.map(({id,rarity})=>{
    const sp=species[id];
    const single=sp.sizeMeters>.9 || ["turtle","octopus","moray"].includes(sp.archetype) || ["mandarinFish","splendidToadfish"].includes(id);
    const many=schooling[id];
    const count=gatherings[site.id]?.[id]||(single?1:rarity==="abundant"?many||5:rarity==="common"?Math.max(3,Math.round((many||0)*.6)):1);
    return {sp,count};
  });
  let total=plans.reduce((sum,p)=>sum+p.count,0);
  while(total>Math.max(site.id==="monterey-bay"?110:90,plans.length)) {
    plans.reduce((a,b)=>a.count>b.count?a:b).count--;
    total--;
  }
  return plans;
}
