// Verified castaway portrait thumbnails (all 48 unique US winners + legends)
export const PLAYER_PHOTOS = {
  "richard-hatch": "assets/players/richard-hatch.jpg",
  "tina-wesson": "assets/players/tina-wesson.jpg",
  "ethan-zohn": "assets/players/ethan-zohn.jpg",
  "vecepia-towery": "assets/players/vecepia-towery.jpg",
  "brian-heidik": "assets/players/brian-heidik.jpg",
  "jenna-morasca": "assets/players/jenna-morasca.jpg",
  "sandra-diaz-twine": "assets/players/sandra-diaz-twine.jpg",
  "amber-brkich": "assets/players/amber-brkich.jpg",
  "chris-daugherty": "assets/players/chris-daugherty.jpg",
  "tom-westman": "assets/players/tom-westman.jpg",
  "danni-boatwright": "assets/players/danni-boatwright.jpg",
  "aras-baskauskas": "assets/players/aras-baskauskas.jpg",
  "yul-kwon": "assets/players/yul-kwon.jpg",
  "earl-cole": "assets/players/earl-cole.jpg",
  "todd-herzog": "assets/players/todd-herzog.jpg",
  "parvati-shallow": "assets/players/parvati-shallow.jpg",
  "bob-crowley": "assets/players/bob-crowley.jpg",
  "jt-thomas": "assets/players/jt-thomas.jpg",
  "natalie-white": "assets/players/natalie-white.jpg",
  "fabio-birza": "assets/players/fabio-birza.jpg",
  "rob-mariano": "assets/players/rob-mariano.jpg",
  "sophie-clarke": "assets/players/sophie-clarke.jpg",
  "kim-spradlin": "assets/players/kim-spradlin.jpg",
  "denise-stapley": "assets/players/denise-stapley.jpg",
  "john-cochran": "assets/players/john-cochran.jpg",
  "tyson-apostol": "assets/players/tyson-apostol.jpg",
  "tony-vlachos": "assets/players/tony-vlachos.jpg",
  "natalie-anderson": "assets/players/natalie-anderson.jpg",
  "mike-holloway": "assets/players/mike-holloway.jpg",
  "jeremy-collins": "assets/players/jeremy-collins.jpg",
  "michele-fitzgerald": "assets/players/michele-fitzgerald.jpg",
  "adam-klein": "assets/players/adam-klein.jpg",
  "sarah-lacina": "assets/players/sarah-lacina.jpg",
  "ben-driebergen": "assets/players/ben-driebergen.jpg",
  "wendell-holland": "assets/players/wendell-holland.jpg",
  "nick-wilson": "assets/players/nick-wilson.jpg",
  "chris-underwood": "assets/players/chris-underwood.jpg",
  "tommy-sheehan": "assets/players/tommy-sheehan.jpg",
  "erika-casupanan": "assets/players/erika-casupanan.jpg",
  "maryanne-oketch": "assets/players/maryanne-oketch.jpg",
  "mike-gabler": "assets/players/mike-gabler.jpg",
  "yam-yam-arocho": "assets/players/yam-yam-arocho.jpg",
  "dee-valladares": "assets/players/dee-valladares.jpg",
  "kenzie-petty": "assets/players/kenzie-petty.jpg",
  "rachel-lamont": "assets/players/rachel-lamont.jpg",
  "kyle-fraser": "assets/players/kyle-fraser.jpg",
  "savannah-louie": "assets/players/savannah-louie.jpg",
  "aubry-bracco": "assets/players/aubry-bracco.jpg",
  "cirie-fields": "assets/players/cirie-fields.jpg",
  "ozzy-lusth": "assets/players/ozzy-lusth.jpg",
  "russell-hantz": "assets/players/russell-hantz.jpg",
  "rupert-boneham": "assets/players/rupert-boneham.jpg",
  "jeff-probst": "assets/players/jeff-probst.jpg",
  "mike-white": "assets/players/mike-white.jpg"
};

const NAME_TO_SLUG = {
  "J.T. Thomas": "jt-thomas",
  'Jud "Fabio" Birza': "fabio-birza",
  "Boston Rob Mariano": "rob-mariano",
  "Rob Mariano": "rob-mariano"
};

export function getPlayerPhoto(name) {
  if (!name) return "";
  if (NAME_TO_SLUG[name]) return PLAYER_PHOTOS[NAME_TO_SLUG[name]] || "";
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return PLAYER_PHOTOS[slug] || "";
}
