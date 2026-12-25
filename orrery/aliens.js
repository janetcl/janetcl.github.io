// Real planets around other stars. Sizes, orbits and suns are measured (most checked against the
// Open Exoplanet Catalogue); every surface and every living thing on them is invented.
// suns: [radius in Suns, color]; a: orbit in AU; at: [RA, Dec] in degrees; light: where the sun stands
// relative to the first camera view [turn, height] in radians.
export const aliens = [
  {
    name: "Proxima b", at: [217.43, -62.68], ly: 4.24, size: "At least 1.1 × Earth’s mass", year: "11.2 days", temp: "≈ −39 °C, without air",
    link: "Proxima%20Cen%20b", a: 0.0486, suns: [[0.141, "#ff8a55"]], light: [1.45, 0.25],
    style: 1, colors: ["#1d5a78", "#6a4a3c", "#dfe9f2"], life: "#b03cff", air: ["#ff9d7a", 0.02, 0.9], seed: 3.1,
    known: "The closest known planet beyond our solar system. It probably keeps one face turned to its small red sun forever, so half the world never sees night.",
    guess: "Life crowds into the ring of endless sunset between the desert and the ice. Violet forests lean toward a sun that never moves, and glow faintly on their dark side.",
  },
  {
    name: "TRAPPIST-1e", at: [346.622, -5.041], ly: 40.7, size: "0.92 × Earth’s width", year: "6.1 days", temp: "≈ −22 °C, without air",
    link: "TRAPPIST-1%20e", a: 0.02925, suns: [[0.121, "#ff6a3c"]], light: [1.15, 0.2],
    style: 2, colors: ["#123c4c", "#5b4636", "#d9e2e6"], life: "#c22f4e", air: ["#ffb38a", 0.02, 0.95], seed: 7.4,
    neighbours: [[0.0052, 2.86, 0.02, "#c98d6c"], [0.0049, 2.74, -0.13, "#a9b8c8"]],
    known: "One of seven rocky planets packed around a star barely larger than Jupiter. From here the neighbours would look as big as our Moon does at home.",
    guess: "Crimson meadows soak up the dim red light. Every few days a sister planet swells in the sky, and whole coastlines bloom to meet the tide it pulls.",
  },
  {
    name: "K2-18 b", at: [172.56, 7.588], ly: 124, size: "≈ 2.6 × Earth’s width", year: "33 days", temp: "≈ −8 °C, without air",
    link: "K2-18%20b", a: 0.15, suns: [[0.44, "#ff9a5e"]], light: [2.05, 0.3],
    style: 3, colors: ["#06283f", "#0f5e78", "#dbe8ee"], life: "#36f0c8", air: ["#7fd0ff", 0.035, 1.15], seed: 11.2,
    known: "The Webb telescope found methane and carbon dioxide in its air. Whether there is an ocean underneath, or a deep blanket of gas, is still argued over.",
    guess: "One ocean, no shore. After dark, drifting mats of plankton light up along the currents, bright enough to trace from orbit.",
  },
  {
    name: "Kepler-186f", at: [298.653, 43.955], ly: 580, size: "≈ 1.1 × Earth’s width", year: "130 days", temp: "≈ −85 °C, without air",
    link: "Kepler-186%20f", a: 0.356, suns: [[0.472, "#ffb27a"]], light: [1.8, 0.2],
    style: 2, colors: ["#14384f", "#6d5b45", "#e6ebee"], life: "#4a5d1c", cities: 1, air: ["#9cc4ff", 0.022, 1], seed: 14.6,
    known: "The first planet close to Earth’s size found where liquid water could last. Its noon is about as bright as an hour before our sunset.",
    guess: "What if someone is home? Lamps line the coasts here. The light reaching us tonight left before the telescope was invented, so they’d have no idea about us either.",
  },
  {
    name: "Kepler-16b", at: [289.075, 51.757], ly: 245, size: "≈ 8.5 × Earth’s width", year: "229 days", temp: "≈ −85 °C",
    link: "Kepler-16%20b", a: 0.7048, suns: [[0.649, "#ffb066"], [0.226, "#ff5a36"]], light: [2.82, -0.04],
    style: 5, colors: ["#d9b48a", "#9a6b52", "#f1e0c2"], life: "#8fffe0", air: ["#ffd3a0", 0.02, 0.8], seed: 5.5,
    known: "A cold giant about the size of Saturn, circling two stars at once. Everything here casts two shadows, and each day ends in a double sunset.",
    guess: "No ground, so nothing here has ever stood still. Herds of living balloons ride the warm bands and flicker to each other through the night.",
  },
  {
    name: "55 Cancri e", at: [133.149, 28.331], ly: 41, size: "1.9 × Earth’s width", year: "17.7 hours", temp: "≈ 2,000 °C or more by day",
    link: "55%20Cnc%20e", a: 0.01544, suns: [[0.943, "#ffd9a0"]], light: [2.62, -0.02],
    style: 4, colors: ["#1b1413", "#4a2c22", "#ff6a1a"], air: ["#ff8a4a", 0.014, 0.8], seed: 9.3,
    known: "So close to its star that a year is over in 18 hours. The day side is hot enough to melt rock.",
    guess: "Seas of lava slosh under a sky of vaporized rock, and it snows minerals on the night side. Even we couldn’t think of anyone who’d live here.",
  },
  {
    name: "HD 189733 b", at: [300.179, 22.711], ly: 64, size: "≈ 12.8 × Earth’s width", year: "2.2 days", temp: "≈ 930 °C",
    link: "HD%20189733%20b", a: 0.03142, suns: [[0.788, "#ffd09a"]], light: [1.25, 0.2],
    style: 5, colors: ["#2458c4", "#0f2f86", "#9cc4f4"], air: ["#5c93ff", 0.03, 1.1], seed: 1.7,
    known: "A giant that Hubble measured to be a deep cobalt blue. The color likely comes from haze full of tiny silicate grains, not water.",
    guess: "Those grains may melt into glass, so the rain here could be glass too, blowing sideways at several times the speed of sound.",
  },
  {
    name: "WASP-76 b", at: [26.633, 2.7], ly: 630, size: "≈ 20 × Earth’s width", year: "1.8 days", temp: "≈ 2,400 °C by day",
    link: "WASP-76%20b", a: 0.033, suns: [[1.73, "#fff0d6"]], light: [1.95, 0.15],
    style: 6, colors: ["#e9a874", "#57304a", "#ffe3bd"], air: ["#ffb7a0", 0.04, 1.1], seed: 16.1,
    known: "One side always faces its star and is hot enough to turn iron into vapor. Winds carry that vapor toward the night side.",
    guess: "As it cools past sunset, the iron may fall as molten rain. We’ve drawn the storm glowing along the edge of the night.",
  },
];
