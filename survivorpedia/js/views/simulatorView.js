import { icon } from '../utils/icons.js';
import { audio } from '../utils/audio.js';
import { PLAYER_PHOTOS } from '../data/playerPhotos.js';

const BUFFS = [
  { name: 'Orange', color: '#e67e22' },
  { name: 'Teal', color: '#0f766e' },
  { name: 'Purple', color: '#7c3aed' },
  { name: 'Green', color: '#15803d' },
  { name: 'Crimson', color: '#b91c1c' }
];

const ARCHETYPES = [
  { id: 'social', name: 'Social Butterfly', desc: 'High Jury trust & low starting threat.', stats: { social: 9, strategy: 6, challenge: 5, stealth: 7 }, startThreat: 28 },
  { id: 'mastermind', name: 'Vote Architect', desc: 'Strong whisper campaigns & blindside equity.', stats: { social: 6, strategy: 9, challenge: 5, stealth: 8 }, startThreat: 44 },
  { id: 'beast', name: 'Comp Beast', desc: 'Dominates Immunity & Final 4 Fire-Making.', stats: { social: 6, strategy: 5, challenge: 9, stealth: 5 }, startThreat: 48 },
  { id: 'hunter', name: 'Idol Hunter', desc: 'Top odds of finding Hidden Immunity Idols.', stats: { social: 6, strategy: 7, challenge: 6, stealth: 9 }, startThreat: 34 }
];

const LEGENDS_CAST = [
  { id: 'ai1', name: 'Parvati', role: 'Black Widow · S16 Winner', photo: PLAYER_PHOTOS['parvati-shallow'], buff: '#7c3aed', social: 9, strategy: 9, challenge: 7, threat: 64, trust: 50 },
  { id: 'ai2', name: 'Tony', role: 'Spy Shack · 2× Winner', photo: PLAYER_PHOTOS['tony-vlachos'], buff: '#e85d24', social: 7, strategy: 9, challenge: 8, threat: 70, trust: 46 },
  { id: 'ai3', name: 'Sandra', role: 'Queen · 2× Winner', photo: PLAYER_PHOTOS['sandra-diaz-twine'], buff: '#dc2626', social: 9, strategy: 8, challenge: 3, threat: 56, trust: 54 },
  { id: 'ai4', name: 'Boston Rob', role: 'Godfather · S22 Winner', photo: PLAYER_PHOTOS['rob-mariano'], buff: '#0284c7', social: 7, strategy: 9, challenge: 9, threat: 72, trust: 44 },
  { id: 'ai5', name: 'Cirie', role: '3-2-1 Tactician · Icon', photo: PLAYER_PHOTOS['cirie-fields'], buff: '#15803d', social: 9, strategy: 9, challenge: 4, threat: 58, trust: 62 },
  { id: 'ai6', name: 'Ozzy', role: 'Comp Beast · 5× Immunity', photo: PLAYER_PHOTOS['ozzy-lusth'], buff: '#0f766e', social: 6, strategy: 5, challenge: 10, threat: 66, trust: 52 },
  { id: 'ai7', name: 'Aubry', role: 'Tactician · S50 Winner', photo: PLAYER_PHOTOS['aubry-bracco'], buff: '#d97706', social: 8, strategy: 8, challenge: 6, threat: 52, trust: 60 }
];

const AI_CAST = [
  { id: 'ai1', name: 'Marcus', role: 'Firefighter', buff: '#0f766e', social: 8, strategy: 6, challenge: 8, threat: 52, trust: 58 },
  { id: 'ai2', name: 'Vera', role: 'Trial Lawyer', buff: '#7c3aed', social: 7, strategy: 9, challenge: 5, threat: 60, trust: 46 },
  { id: 'ai3', name: 'Kofi', role: 'Marine Biologist', buff: '#15803d', social: 8, strategy: 6, challenge: 7, threat: 46, trust: 62 },
  { id: 'ai4', name: 'Sloane', role: 'Poker Pro', buff: '#e67e22', social: 6, strategy: 8, challenge: 6, threat: 55, trust: 42 },
  { id: 'ai5', name: 'Devon', role: 'Triathlete', buff: '#b45309', social: 5, strategy: 5, challenge: 9, threat: 66, trust: 50 },
  { id: 'ai6', name: 'Mina', role: 'Archivist', buff: '#2563eb', social: 8, strategy: 8, challenge: 5, threat: 34, trust: 60 },
  { id: 'ai7', name: 'Trey', role: 'Surf Coach', buff: '#be185d', social: 9, strategy: 5, challenge: 7, threat: 44, trust: 64 }
];

const CHALLENGES = [
  {
    name: 'Hold Onto the Pole',
    desc: 'Endurance showdown clinging to a wooden pole above the lagoon.',
    choices: [
      { label: 'Lock legs & outlast steadily', bonus: 'challenge', risk: 0, note: 'Consistent endurance' },
      { label: 'Trash-talk rivals to break focus', bonus: 'strategy', risk: 6, note: 'Mental edge (+small threat)' },
      { label: 'Step down for camp goodwill & rations', bonus: 'forfeit', risk: 0, note: 'Forfeit win, +10 Trust with everyone' }
    ]
  },
  {
    name: 'Sunken Slide Puzzle',
    desc: 'Dive for puzzle pieces and finish the 24-piece tribal crest first.',
    choices: [
      { label: 'Solve outer frame methodically', bonus: 'strategy', risk: 0, note: 'Reliable strategic solve' },
      { label: 'Sprint swim & gamble on speed', bonus: 'challenge', risk: 8, note: 'High-variance sprint' },
      { label: 'Peek at Vera’s adjacent board', bonus: 'stealth', risk: 5, note: 'Clever shortcut' }
    ]
  },
  {
    name: 'Ocean Buoy Balance',
    desc: 'Balance barefoot on a floating buoy in choppy Fijian surf.',
    choices: [
      { label: 'Calm breathing & soft knees', bonus: 'social', risk: 0, note: 'Composure bonus' },
      { label: 'Push grit past leg burn', bonus: 'challenge', risk: 5, note: 'Highest win ceiling' }
    ]
  },
  {
    name: 'Island Memory Totem',
    desc: 'Repeat a rapid sequence of carved symbols shown by Jeff Probst.',
    choices: [
      { label: 'Link symbols into a story', bonus: 'strategy', risk: 0, note: 'Sharp memory technique' },
      { label: 'Go fast on pure instinct', bonus: 'stealth', risk: 7, note: 'Quick-draw edge' }
    ]
  },
  {
    name: 'Final 4 Simmotion Tower',
    desc: 'Drop steel balls down a spiraling chute and catch them before they hit sand.',
    choices: [
      { label: 'Steady rhythm & tunnel vision', bonus: 'challenge', risk: 0, note: 'Pure clutch composure' },
      { label: 'Switch hands on ball #3', bonus: 'strategy', risk: 6, note: 'High-upside pro tactic' }
    ]
  }
];

export function renderSimulatorView(container, app) {
  const sim = {
    screen: 'setup',
    castMode: 'legends', // 'legends' | 'original'
    playerName: 'Alex',
    playerBuff: BUFFS[0].color,
    archetypeId: 'mastermind',
    day: 14,
    round: 1,
    phase: 'camp',
    actionsLeft: 2,
    pendingAction: null,
    castaways: [],
    immuneId: null,
    shotSafeId: null,
    playerShotUsed: false,
    currentChallenge: null,
    playerVoteId: null,
    votesCast: [],
    idolsPlayed: [],
    wasTieRevote: false,
    revealIdx: 0,
    revealedTallies: {},
    eliminatedThisRound: null,
    f4WinnerId: null,
    f4FirePair: [],
    firePlayerPct: 0,
    fireOppPct: 0,
    fireLog: '',
    ftcStep: 0,
    ftcBonus: 0,
    juryVotes: [],
    juryRevealIdx: 0,
    winnerId: null,
    resume: { immunities: 0, idolsFound: 0, idolsPlayed: 0, blindsides: 0, fireWin: false },
    historyRounds: [],
    logs: []
  };

  const getPlayer = () => sim.castaways.find(c => c.isPlayer);
  const alive = () => sim.castaways.filter(c => c.alive);
  const addLog = (text, type = '') => sim.logs.unshift({ text, type, day: sim.day });

  function startSeason() {
    const arch = ARCHETYPES.find(a => a.id === sim.archetypeId) || ARCHETYPES[1];
    const name = (sim.playerName || 'Alex').trim().slice(0, 16) || 'Alex';

    const player = {
      id: 'player', name, role: `${arch.name} (You)`, isPlayer: true, buff: sim.playerBuff,
      social: arch.stats.social, strategy: arch.stats.strategy, challenge: arch.stats.challenge, stealth: arch.stats.stealth,
      fireSkill: 5, threat: arch.startThreat, trust: 100, idols: 0, alive: true, placement: null, isJury: false
    };

    const activeRoster = sim.castMode === 'legends' ? LEGENDS_CAST : AI_CAST;
    const ais = activeRoster.map(t => ({
      ...t, isPlayer: false, idols: Math.random() < 0.14 ? 1 : 0, fireSkill: 4 + Math.floor(Math.random() * 4),
      alive: true, placement: null, isJury: false,
      trust: Math.min(95, Math.max(25, t.trust + (arch.id === 'social' ? 10 : 0) + Math.floor(Math.random() * 11 - 5))),
      threat: Math.min(85, Math.max(25, t.threat + Math.floor(Math.random() * 9 - 4)))
    }));

    sim.castaways = [player, ...ais];
    sim.day = 14; sim.round = 1; sim.phase = 'camp'; sim.actionsLeft = 2; sim.pendingAction = null;
    sim.immuneId = null; sim.shotSafeId = null; sim.playerShotUsed = false;
    sim.resume = { immunities: 0, idolsFound: 0, idolsPlayed: 0, blindsides: 0, fireWin: false };
    sim.historyRounds = []; sim.logs = []; sim.screen = 'playing';
    addLog(`Merge begins on Day 14 (Final 8). Survive to Day 26 and win the Jury vote.`, 'highlight');
    audio.playDrum(100, 0.2);
    render();
  }

  function doCampAction(act, targetId = null) {
    const p = getPlayer();
    if (act === 'bond' && targetId) {
      const t = sim.castaways.find(c => c.id === targetId);
      const gain = 14 + Math.floor(p.social * 1.1);
      t.trust = Math.min(100, t.trust + gain);
      p.threat = Math.max(15, p.threat - 3);
      addLog(`Bonded with ${t.name} (+${gain} Trust).`, 'highlight');
      audio.playChime();
    } else if (act === 'target' && targetId) {
      const t = sim.castaways.find(c => c.id === targetId);
      const shift = 14 + Math.floor(p.strategy * 1.3);
      t.threat = Math.min(100, t.threat + shift);
      t.trust = Math.max(5, t.trust - 8);
      p.threat = Math.min(100, p.threat + 6);
      addLog(`Pitched ${t.name} as the main target (+${shift} Threat on ${t.name}).`, 'highlight');
      audio.playDrum(135, 0.12);
    } else if (act === 'idol') {
      const roll = Math.random() * 100;
      const thresh = 26 + p.stealth * 3.2;
      if (roll < thresh && p.idols < 2) {
        p.idols += 1; sim.resume.idolsFound += 1;
        addLog(`Found a Hidden Immunity Idol tucked inside a banyan tree!`, 'idol');
        audio.playIdol();
        app.toast('Found a Hidden Immunity Idol!');
      } else if (roll < thresh + 28) {
        p.threat = Math.min(100, p.threat + 11);
        addLog(`No idol found — and Vera spotted you sneaking back into camp (+11 Threat).`);
        audio.playSnuff();
      } else {
        addLog(`Searched near the water well; no idol found, stayed undetected.`);
      }
    } else if (act === 'practice') {
      p.challenge = Math.min(12, p.challenge + 1);
      p.fireSkill = Math.min(12, p.fireSkill + 2);
      p.threat = Math.max(15, p.threat - 2);
      addLog(`Practiced fire-making & challenge drills (+1 Challenge, +2 Fire).`);
    }

    sim.pendingAction = null;
    sim.actionsLeft -= 1;
    if (sim.actionsLeft <= 0) {
      sim.phase = 'challenge';
      sim.currentChallenge = alive().length === 4 ? CHALLENGES[4] : CHALLENGES[(sim.round - 1) % 4];
    }
    render();
  }

  function resolveChallenge(idx) {
    const p = getPlayer();
    const active = alive();
    const ch = sim.currentChallenge.choices[idx];
    const scores = active.map(c => {
      let s = c.challenge * 6 + Math.random() * 34;
      if (c.isPlayer) {
        if (ch.bonus === 'forfeit') {
          s = -100;
          active.filter(x => !x.isPlayer).forEach(x => { x.trust = Math.min(100, x.trust + 10); });
          p.threat = Math.max(15, p.threat - 8);
          addLog(`Stepped down for goodwill (+10 Trust across the tribe).`, 'highlight');
        } else {
          s = (p[ch.bonus] || p.challenge) * 7.2 + Math.random() * (28 + ch.risk * 2.5);
        }
      }
      return { id: c.id, score: s };
    }).sort((a, b) => b.score - a.score);

    const winner = sim.castaways.find(c => c.id === scores[0].id);
    sim.immuneId = winner.id;
    winner.threat = Math.min(100, winner.threat + 8);
    if (winner.isPlayer) {
      sim.resume.immunities += 1;
      addLog(`You won Individual Immunity in "${sim.currentChallenge.name}"!`, 'win');
      audio.playIdol();
    } else {
      addLog(`${winner.name} won Individual Immunity in "${sim.currentChallenge.name}".`, 'highlight');
      audio.playDrum(110, 0.16);
    }

    if (active.length === 4) setupFinal4(winner);
    else { sim.phase = 'tribal-vote'; sim.playerVoteId = null; sim.shotSafeId = null; render(); }
  }

  function castVote(targetId, usedShot = false) {
    const p = getPlayer();
    sim.playerVoteId = usedShot ? null : targetId;
    if (usedShot) {
      sim.playerShotUsed = true;
      if (Math.random() < 0.26) { sim.shotSafeId = p.id; addLog(`Shot in the Dark: SAFE!`, 'idol'); audio.playIdol(); }
      else { addLog(`Shot in the Dark: NOT SAFE.`, 'elim'); audio.playSnuff(); }
    }
    if (p.idols > 0) { sim.phase = 'tribal-idol'; render(); }
    else computeVotes(null);
  }

  function computeVotes(idolTargetId) {
    const active = alive();
    const p = getPlayer();
    sim.idolsPlayed = []; sim.wasTieRevote = false;

    if (idolTargetId && p.idols > 0) {
      p.idols -= 1; sim.resume.idolsPlayed += 1;
      sim.idolsPlayed.push({ playerId: p.id, targetId: idolTargetId });
      const t = sim.castaways.find(c => c.id === idolTargetId);
      addLog(`You played a Hidden Immunity Idol for ${t.isPlayer ? 'yourself' : t.name}!`, 'idol');
      audio.playIdol();
    }

    const votes = [];
    if (sim.playerVoteId) votes.push({ voterId: p.id, targetId: sim.playerVoteId });

    const eligible = active.filter(c => c.id !== sim.immuneId);
    active.filter(c => !c.isPlayer).forEach(voter => {
      const opts = eligible.filter(c => c.id !== voter.id);
      let best = opts[0], bestScore = -999;
      opts.forEach(c => {
        let d = c.threat * 1.15 + Math.random() * 24;
        if (c.isPlayer) d += (65 - voter.trust) * 1.25;
        else if (voter.trust >= 70 && sim.playerVoteId === c.id) d += 38;
        if (d > bestScore) { bestScore = d; best = c; }
      });
      votes.push({ voterId: voter.id, targetId: best.id });
    });

    active.filter(c => !c.isPlayer && c.idols > 0 && c.id !== sim.immuneId).forEach(ai => {
      if (votes.filter(v => v.targetId === ai.id).length >= 2 && Math.random() < 0.65) {
        ai.idols -= 1; sim.idolsPlayed.push({ playerId: ai.id, targetId: ai.id });
        addLog(`${ai.name} played a Hidden Immunity Idol!`, 'idol'); audio.playIdol();
      }
    });

    const idoled = new Set(sim.idolsPlayed.map(x => x.targetId));
    if (sim.shotSafeId) idoled.add(sim.shotSafeId);

    const neg = votes.filter(v => idoled.has(v.targetId));
    const val = votes.filter(v => !idoled.has(v.targetId));
    const counts = {};
    val.forEach(v => { counts[v.targetId] = (counts[v.targetId] || 0) + 1; });

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1] || sim.castaways.find(c => c.id === b[0]).threat - sim.castaways.find(c => c.id === a[0]).threat);
    if (sorted.length >= 2 && sorted[0][1] === sorted[1][1]) sim.wasTieRevote = true;

    let elimId = sorted[0]?.[0];
    if (!elimId) elimId = (active.filter(c => c.id !== sim.immuneId && !idoled.has(c.id)).sort((a, b) => b.threat - a.threat)[0] || active[0]).id;

    if (sim.playerVoteId === elimId && (neg.length > 0 || (sim.castaways.find(c => c.id === elimId)?.threat || 0) >= 60)) sim.resume.blindsides += 1;

    sim.votesCast = [...neg, ...val].map(v => ({ ...v, negated: idoled.has(v.targetId) }));
    sim.revealIdx = 0; sim.revealedTallies = {};
    sim.eliminatedThisRound = sim.castaways.find(c => c.id === elimId);
    sim.phase = 'tribal-reveal';
    render();
  }

  function stepReveal() {
    if (sim.revealIdx < sim.votesCast.length) {
      const v = sim.votesCast[sim.revealIdx];
      if (!v.negated) sim.revealedTallies[v.targetId] = (sim.revealedTallies[v.targetId] || 0) + 1;
      sim.revealIdx += 1;
      audio.playDrum(v.negated ? 155 : 95, 0.14);
      render();
      return;
    }
    const n = alive().length;
    const elim = sim.eliminatedThisRound;
    elim.alive = false; elim.placement = n; elim.isJury = true;

    const voteMap = {};
    sim.votesCast.forEach(v => { voteMap[v.voterId] = v.targetId; });
    sim.historyRounds.push({ label: `F${n}`, immuneId: sim.immuneId, eliminatedId: elim.id, votes: voteMap, idoledIds: sim.idolsPlayed.map(i => i.targetId) });
    audio.playSnuff();
    addLog(`${elim.name} was voted out (#${n}${sim.wasTieRevote ? ' on revote' : ''}) and joins the Jury.`, 'elim');

    if (elim.isPlayer) {
      sim.screen = 'finished';
      sim.winnerId = alive().sort((a, b) => b.threat - a.threat)[0].id;
      app.updateBestRank(`Jury (#${n})`);
      render(); return;
    }

    sim.day += 2; sim.round += 1; sim.actionsLeft = 2; sim.immuneId = null; sim.shotSafeId = null; sim.phase = 'camp';
    render();
  }

  function setupFinal4(winner) {
    sim.f4WinnerId = winner.id;
    const active = alive();
    if (winner.isPlayer) { sim.phase = 'f4-choice'; render(); return; }
    const others = active.filter(c => c.id !== winner.id).sort((a, b) => a.threat - b.threat);
    const saved = others[0], pair = [others[1], others[2]];
    sim.f4FirePair = pair.map(c => c.id);
    if (pair.some(c => c.isPlayer)) {
      addLog(`${winner.name} took ${saved.name} to Final 3 — you must battle ${pair.find(c => !c.isPlayer).name} in Fire-Making!`, 'highlight');
      sim.phase = 'f4-fire'; sim.firePlayerPct = 10; sim.fireOppPct = 10; sim.fireLog = 'Jeff: "Survivors ready… GO!"'; render();
    } else {
      const loser = (pair[0].fireSkill + Math.random() * 6) > (pair[1].fireSkill + Math.random() * 6) ? pair[1] : pair[0];
      addLog(`${winner.name} brought you to Final 3! ${pair.find(c => c.id !== loser.id).name} beat ${loser.name} at fire.`, 'win');
      concludeF4(loser);
    }
  }

  function f4Decide(savedId, giveUp = false) {
    const active = alive(), p = getPlayer();
    if (giveUp) {
      const big = active.filter(c => !c.isPlayer).sort((a, b) => b.threat - a.threat)[0];
      sim.f4FirePair = [p.id, big.id]; sim.ftcBonus += 18;
      addLog(`You gave up Final 4 Immunity to take on ${big.name} in Fire-Making!`, 'idol');
      sim.phase = 'f4-fire'; sim.firePlayerPct = 10; sim.fireOppPct = 10; sim.fireLog = 'Jeff: "Survivors ready… GO!"'; render();
    } else {
      const pair = active.filter(c => !c.isPlayer && c.id !== savedId);
      const loser = (pair[0].fireSkill + Math.random() * 6) > (pair[1].fireSkill + Math.random() * 6) ? pair[1] : pair[0];
      addLog(`You brought ${sim.castaways.find(c => c.id === savedId).name} to Final 3. ${pair.find(c => c.id !== loser.id).name} beat ${loser.name} at fire.`, 'highlight');
      concludeF4(loser);
    }
  }

  function fireMove(mv) {
    const p = getPlayer(), opp = sim.castaways.find(c => c.id === sim.f4FirePair.find(id => id !== p.id));
    let pg = mv === 'strike' ? 14 + p.fireSkill + Math.floor(Math.random() * 14) : mv === 'wood' ? 16 + Math.floor(Math.random() * 12) : (Math.random() < 0.72 ? 22 + Math.floor(Math.random() * 16) : -6);
    sim.fireLog = pg > 0 ? `Flame grew +${pg}%!` : `Gust dipped your embers (${pg}%).`;
    sim.firePlayerPct = Math.max(5, Math.min(100, sim.firePlayerPct + pg));
    sim.fireOppPct = Math.max(5, Math.min(100, sim.fireOppPct + 12 + Math.floor(opp.fireSkill * 1.1) + Math.floor(Math.random() * 14)));
    audio.playDrum(130, 0.1);
    if (sim.firePlayerPct >= 100 || sim.fireOppPct >= 100) {
      if (sim.firePlayerPct >= sim.fireOppPct) { sim.resume.fireWin = true; addLog(`You beat ${opp.name} in Final 4 Fire-Making!`, 'win'); audio.playIdol(); concludeF4(opp); }
      else { addLog(`${opp.name} burned through the rope first — you finish 4th.`, 'elim'); audio.playSnuff(); concludeF4(p); }
      return;
    }
    render();
  }

  function concludeF4(loser) {
    loser.alive = false; loser.placement = 4; loser.isJury = true;
    sim.historyRounds.push({ label: 'F4 Fire', immuneId: sim.f4WinnerId, eliminatedId: loser.id, votes: { [loser.id]: 'Lost Fire' }, idoledIds: [] });
    if (loser.isPlayer) {
      sim.screen = 'finished'; sim.winnerId = alive().sort((a, b) => b.threat - a.threat)[0].id;
      app.updateBestRank('Fallen Angel (4th)'); render(); return;
    }
    sim.day = 26; sim.phase = 'ftc-qa'; sim.ftcStep = 0;
    addLog(`Day 26 — Final Tribal Council! Answer the Jury’s 3 questions.`, 'highlight');
    render();
  }

  const FTC_QS = [
    { q: 'Outwit: How did you control the strategic vote?', a: ['Own every blindside boldly', 'Emphasize social alliances & low threat'] },
    { q: 'Outplay: How did you survive when targeted?', a: ['Highlight Immunities, Idols & Fire-Making', 'Point out reading the room without needing idols'] },
    { q: 'Outlast: Final closing statement to the Jury:', a: ['Honor the Jury’s games from the heart', 'Make an assertive resume pitch'] }
  ];

  function answerFTC(idx) {
    const p = getPlayer();
    sim.ftcBonus += idx === 0 ? (10 + p.strategy + sim.resume.immunities * 5 + sim.resume.blindsides * 5) : (12 + p.social * 1.3);
    sim.ftcStep += 1; audio.playChime();
    if (sim.ftcStep >= FTC_QS.length) {
      const finalists = alive(), jurors = sim.castaways.filter(c => c.isJury);
      const pScore = 46 + sim.ftcBonus + sim.resume.immunities * 8 + sim.resume.idolsPlayed * 11 + sim.resume.blindsides * 7 + (sim.resume.fireWin ? 14 : 0);
      sim.juryVotes = jurors.map(j => {
        let bestId = finalists[0].id, bestV = -999;
        finalists.forEach(f => {
          const v = f.isPlayer ? pScore + j.trust * 0.65 + Math.random() * 18 : 52 + f.threat * 0.75 + f.social * 3 + Math.random() * 24;
          if (v > bestV) { bestV = v; bestId = f.id; }
        });
        return { jurorId: j.id, winnerPickId: bestId };
      });
      sim.juryRevealIdx = 0; sim.phase = 'ftc-reveal';
    }
    render();
  }

  function stepJury() {
    if (sim.juryRevealIdx < sim.juryVotes.length) { sim.juryRevealIdx += 1; audio.playDrum(100, 0.16); render(); return; }
    const counts = {}; sim.juryVotes.forEach(v => { counts[v.winnerPickId] = (counts[v.winnerPickId] || 0) + 1; });
    const ranked = alive().sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0));
    sim.winnerId = ranked[0].id;
    ranked.forEach((f, i) => { f.placement = i + 1; });
    const jMap = {}; sim.juryVotes.forEach(v => { jMap[v.jurorId] = v.winnerPickId; });
    sim.historyRounds.push({ label: 'Jury', immuneId: null, eliminatedId: null, votes: jMap, idoledIds: [] });

    const p = getPlayer();
    if (sim.winnerId === p.id) {
      audio.playIdol(); app.updateBestRank('Sole Survivor');
      localStorage.setItem('torchlight_sim_wins', String(Number(localStorage.getItem('torchlight_sim_wins') || 0) + 1));
    } else app.updateBestRank(`Finalist (#${p.placement})`);
    sim.screen = 'finished'; render();
  }

  function renderVoteMatrix() {
    if (sim.historyRounds.length === 0) {
      return `<p style="font-size:0.78rem;color:var(--text-3);margin:0;">Votes will populate here live after your first Tribal Council (just like the Survivor Wiki Elimination Table).</p>`;
    }
    const ordered = [...sim.castaways].sort((a, b) => (a.placement || 0) - (b.placement || 0));
    const nm = id => sim.castaways.find(c => c.id === id)?.name || id;
    return `
      <div style="overflow-x:auto;">
        <table class="vote-matrix">
          <thead><tr><th>Castaway</th><th>#</th>${sim.historyRounds.map(r => `<th>${r.label}</th>`).join('')}</tr></thead>
          <tbody>
            ${ordered.map(c => `
              <tr>
                <td><span class="swatch-dot" style="background:${c.buff};"></span>${c.name}${c.isPlayer ? '*' : ''}</td>
                <td>${c.placement || '—'}</td>
                ${sim.historyRounds.map(r => {
                  const v = r.votes[c.id];
                  if (r.label === 'Jury') return c.id === sim.winnerId ? `<td class="vm-win">WINNER</td>` : v ? `<td class="vm-imm">${nm(v)}</td>` : `<td class="vm-dead">Finalist</td>`;
                  if (r.eliminatedId === c.id) return `<td class="vm-out">${v ? nm(v) : 'OUT'}</td>`;
                  if (!v && r.label !== 'F4 Fire') return `<td class="vm-dead">—</td>`;
                  const imm = r.immuneId === c.id || r.idoledIds?.includes(c.id);
                  return `<td class="${imm ? 'vm-imm' : ''}">${r.immuneId === c.id ? '★ ' : ''}${v ? nm(v) : 'Safe'}</td>`;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderConsole() {
    const p = getPlayer(), active = alive();
    if (sim.phase === 'camp') {
      if (sim.pendingAction) {
        const isBond = sim.pendingAction === 'bond';
        return `
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:#93c5fd;">${isBond ? 'SELECT ALLY' : 'SELECT TARGET'}</div>
          <h2>${isBond ? 'Who do you want to bond with?' : 'Who do you want to target?'}</h2>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.65rem;">
            ${active.filter(c => !c.isPlayer).map(c => `<button class="btn ${isBond ? 'btn-teal' : 'btn-danger'} btn-xs" data-camp-t="${c.id}">${c.name} (${isBond ? `Trust ${c.trust}` : `Threat ${c.threat}`})</button>`).join('')}
            <button class="btn btn-xs" id="cancel-act">Cancel</button>
          </div>
        `;
      }
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#fdba74;">DAY ${sim.day} · CAMP PHASE · ${sim.actionsLeft} ACTION${sim.actionsLeft > 1 ? 'S' : ''} LEFT</div>
        <h2>Choose your camp move</h2>
        <div class="sim-actions-2col">
          <button class="sim-act-card" data-act="bond"><strong>Bond / Build Alliance</strong><span>Boost Trust with a rival so they vote with you.</span></button>
          <button class="sim-act-card" data-act="idol"><strong>Hunt for Hidden Idol</strong><span>Search the jungle ridge; small risk of getting caught.</span></button>
          <button class="sim-act-card" data-act="target"><strong>Whisper Campaign</strong><span>Raise a rival’s Threat to steer the tribe’s vote.</span></button>
          <button class="sim-act-card" data-act="practice"><strong>Practice Fire &amp; Drills</strong><span>Quietly boost Challenge (+1) &amp; Fire (+2).</span></button>
        </div>
      `;
    }
    if (sim.phase === 'challenge') {
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#5eead4;">INDIVIDUAL IMMUNITY CHALLENGE</div>
        <h2>${sim.currentChallenge.name}</h2>
        <p style="font-size:0.82rem;color:#cbd5e1;margin:0 0 0.7rem;">${sim.currentChallenge.desc}</p>
        <div style="display:flex;flex-direction:column;gap:0.45rem;">
          ${sim.currentChallenge.choices.map((c, i) => `<button class="sim-act-card" data-ch="${i}"><strong>${c.label}</strong><span>${c.note}</span></button>`).join('')}
        </div>
      `;
    }
    if (sim.phase === 'tribal-vote') {
      const elig = active.filter(c => !c.isPlayer && c.id !== sim.immuneId);
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#fdba74;">TRIBAL COUNCIL · CAST YOUR VOTE</div>
        <h2>Jeff: "It is time to vote. ${p.name}, you’re up."</h2>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin:0.7rem 0;">
          ${elig.map(c => `<button class="btn btn-primary btn-xs" data-vote="${c.id}">Vote ${c.name} (Threat ${c.threat})</button>`).join('')}
        </div>
        ${!sim.playerShotUsed && sim.immuneId !== p.id ? `<button class="btn btn-xs" id="shot-btn">Play Shot in the Dark Instead (25% Safety)</button>` : ''}
      `;
    }
    if (sim.phase === 'tribal-idol') {
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#fde68a;">IDOL WINDOW · ${p.idols} IDOL IN BAG</div>
        <h2>"If anybody has a Hidden Immunity Idol and wants to play it, now is the time."</h2>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.7rem;">
          <button class="btn btn-primary btn-xs" data-idol="${p.id}">Play for Myself</button>
          ${active.filter(c => !c.isPlayer && c.id !== sim.immuneId).map(c => `<button class="btn btn-teal btn-xs" data-idol="${c.id}">Save ${c.name}</button>`).join('')}
          <button class="btn btn-xs" data-idol="none">Keep Idol Hidden</button>
        </div>
      `;
    }
    if (sim.phase === 'tribal-reveal') {
      const done = sim.revealIdx >= sim.votesCast.length;
      const last = sim.revealIdx > 0 ? sim.votesCast[sim.revealIdx - 1] : null;
      const tName = last ? sim.castaways.find(c => c.id === last.targetId)?.name : '';
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#fdba74;">READING VOTES (${sim.revealIdx}/${sim.votesCast.length})</div>
        ${last ? `<div class="parchment-slip ${last.negated ? 'negated' : ''}"><div style="font-family:var(--font-mono);font-size:0.66rem;">${last.negated ? 'DOES NOT COUNT (IDOLED)' : `VOTE #${sim.revealIdx}`}</div><div class="parchment-hand">${tName}</div></div>` : `<p style="font-size:0.84rem;color:#cbd5e1;">"Once the votes are read, the decision is final…"</p>`}
        <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin:0.6rem 0;">
          ${Object.entries(sim.revealedTallies).map(([id, cnt]) => `<span class="user-rank-chip">${sim.castaways.find(c => c.id === id)?.name}: <strong>${cnt}</strong></span>`).join('')}
        </div>
        ${done && sim.wasTieRevote ? `<p style="font-size:0.78rem;color:#fde68a;margin:0 0 0.6rem;">Tie vote! On the revote, the tribe sends home <strong>${sim.eliminatedThisRound.name}</strong>.</p>` : ''}
        <button class="btn btn-primary" id="step-rev" style="width:100%;">${done ? `Snuff ${sim.eliminatedThisRound.name}’s Torch` : 'Pull Next Parchment'}</button>
      `;
    }
    if (sim.phase === 'f4-choice') {
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#5eead4;">FINAL 4 IMMUNITY DECISION</div>
        <h2>Choose one castaway to take to Final 3</h2>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin:0.7rem 0;">
          ${active.filter(c => !c.isPlayer).map(c => `<button class="btn btn-teal btn-xs" data-f4="${c.id}">Take ${c.name} (Threat ${c.threat})</button>`).join('')}
        </div>
        <button class="btn btn-primary btn-xs" id="f4-give">Give Up Immunity &amp; Make Fire Myself (+Jury Credit)</button>
      `;
    }
    if (sim.phase === 'f4-fire') {
      const opp = sim.castaways.find(c => c.id === sim.f4FirePair.find(id => id !== p.id));
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#fdba74;">FINAL 4 FIRE-MAKING</div>
        <h2>Beat ${opp.name} to 100% flame!</h2>
        <p style="font-size:0.8rem;color:#e2e8f0;margin:0.2rem 0 0.65rem;">${sim.fireLog}</p>
        <div style="font-size:0.74rem;">You (${p.name}): ${sim.firePlayerPct}%</div>
        <div class="bar-track" style="height:12px;margin:0.2rem 0 0.55rem;"><div class="bar-fill" style="width:${sim.firePlayerPct}%;background:#e67e22;"></div></div>
        <div style="font-size:0.74rem;">${opp.name}: ${sim.fireOppPct}%</div>
        <div class="bar-track" style="height:12px;margin:0.2rem 0 0.8rem;"><div class="bar-fill" style="width:${sim.fireOppPct}%;background:#0ea5e9;"></div></div>
        <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
          <button class="btn btn-primary btn-xs" data-fm="strike">Strike Flint</button>
          <button class="btn btn-xs" data-fm="blow">Blow Gently (Risk/Reward)</button>
          <button class="btn btn-xs" data-fm="wood">Stack Kindling</button>
        </div>
      `;
    }
    if (sim.phase === 'ftc-qa') {
      const fq = FTC_QS[sim.ftcStep];
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#fde68a;">FINAL TRIBAL COUNCIL · Q${sim.ftcStep + 1}/3</div>
        <h2>${fq.q}</h2>
        <div style="display:flex;flex-direction:column;gap:0.45rem;margin-top:0.65rem;">
          ${fq.a.map((txt, i) => `<button class="sim-act-card" data-ftc="${i}"><strong>"${txt}"</strong></button>`).join('')}
        </div>
      `;
    }
    if (sim.phase === 'ftc-reveal') {
      const done = sim.juryRevealIdx >= sim.juryVotes.length;
      const last = sim.juryRevealIdx > 0 ? sim.juryVotes[sim.juryRevealIdx - 1] : null;
      const pick = last ? sim.castaways.find(c => c.id === last.winnerPickId)?.name : '';
      const juror = last ? sim.castaways.find(c => c.id === last.jurorId)?.name : '';
      return `
        <div style="font-family:var(--font-mono);font-size:0.7rem;color:#fde68a;">JURY VOTES (${sim.juryRevealIdx}/${sim.juryVotes.length})</div>
        ${last ? `<div class="parchment-slip"><div style="font-family:var(--font-mono);font-size:0.66rem;">JURY VOTE BY ${juror.toUpperCase()}</div><div class="parchment-hand">${pick}</div></div>` : `<p style="font-size:0.84rem;color:#cbd5e1;">Jeff: "I’ll read the winning votes…"</p>`}
        <button class="btn btn-primary" id="step-jury" style="width:100%;margin-top:0.5rem;">${done ? 'Crown Sole Survivor' : 'Read Next Jury Ballot'}</button>
      `;
    }
    return '';
  }

  function render() {
    if (sim.screen === 'setup') {
      container.innerHTML = `
        <div class="sim-grid">
          <section class="wiki-box">
            <div class="wiki-box-head"><h1 class="wiki-box-title">${icon('compass', 15)} Fake Survivor Simulator — Castaway Setup</h1></div>
            <div class="wiki-box-body">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-bottom:0.85rem;">
                <div>
                  <label style="display:block;font-size:0.74rem;font-weight:700;color:var(--text-3);margin-bottom:0.25rem;" for="s-name">YOUR NAME</label>
                  <input id="s-name" type="text" value="${sim.playerName}" maxlength="16" style="width:100%;padding:0.45rem 0.6rem;border:1px solid var(--border);border-radius:4px;font:inherit;" />
                </div>
                <div>
                  <label style="display:block;font-size:0.74rem;font-weight:700;color:var(--text-3);margin-bottom:0.25rem;">BUFF COLOR</label>
                  <div style="display:flex;gap:0.4rem;padding-top:0.25rem;">
                    ${BUFFS.map(b => `<button data-b="${b.color}" title="${b.name}" style="width:26px;height:26px;border-radius:50%;background:${b.color};border:${sim.playerBuff === b.color ? '3px solid #17202a' : '2px solid transparent'};cursor:pointer;"></button>`).join('')}
                  </div>
                </div>
              </div>

              <div style="font-size:0.74rem;font-weight:700;color:var(--text-3);margin-bottom:0.4rem;">PLAYER ARCHETYPE</div>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0.55rem;margin-bottom:1rem;">
                ${ARCHETYPES.map(a => `
                  <button data-a="${a.id}" style="text-align:left;padding:0.7rem;border-radius:5px;border:${sim.archetypeId === a.id ? '2px solid var(--accent)' : '1px solid var(--border)'};background:${sim.archetypeId === a.id ? '#fff7ed' : 'var(--surface-2)'};cursor:pointer;font:inherit;">
                    <div style="font-weight:700;font-size:0.84rem;">${a.name}</div>
                    <div style="font-size:0.74rem;color:var(--text-2);margin:0.15rem 0 0.3rem;">${a.desc}</div>
                    <div style="font-family:var(--font-mono);font-size:0.66rem;color:var(--teal);">SOC ${a.stats.social} · STR ${a.stats.strategy} · CHL ${a.stats.challenge} · STL ${a.stats.stealth}</div>
                  </button>
                `).join('')}
              </div>

              <button class="btn btn-primary" id="start-sim" style="width:100%;padding:0.6rem;">Start Final 8 Merge Season →</button>
            </div>
          </section>

          <section class="wiki-box">
            <div class="wiki-box-head">
              <h2 class="wiki-box-title">${icon('users', 14)} Opponents on Your Beach</h2>
              <div class="seg-toggle">
                <button class="${sim.castMode === 'legends' ? 'active' : ''}" data-cm="legends">Legends</button>
                <button class="${sim.castMode === 'original' ? 'active' : ''}" data-cm="original">Original</button>
              </div>
            </div>
            <div class="wiki-box-body" style="padding:0;">
              <table class="data-table">
                <thead><tr><th>Castaway</th><th>Profile</th><th>Threat</th></tr></thead>
                <tbody>
                  ${(sim.castMode === 'legends' ? LEGENDS_CAST : AI_CAST).map(c => `
                    <tr style="cursor:default;">
                      <td>
                        <span style="display:inline-flex;align-items:center;gap:0.45rem;">
                          ${c.photo ? `<img src="${c.photo}" alt="${c.name}" class="mini-avatar" />` : `<span class="swatch-dot" style="background:${c.buff};"></span>`}
                          <strong>${c.name}</strong>
                        </span>
                      </td>
                      <td>${c.role}</td>
                      <td style="font-family:var(--font-mono);">${c.threat}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      `;
      container.querySelector('#s-name')?.addEventListener('input', e => { sim.playerName = e.target.value; });
      container.querySelectorAll('[data-b]').forEach(b => b.addEventListener('click', () => { sim.playerBuff = b.dataset.b; render(); }));
      container.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { sim.archetypeId = b.dataset.a; render(); }));
      container.querySelectorAll('[data-cm]').forEach(b => b.addEventListener('click', () => { sim.castMode = b.dataset.cm; render(); }));
      container.querySelector('#start-sim')?.addEventListener('click', startSeason);
      return;
    }

    if (sim.screen === 'finished') {
      const p = getPlayer(), w = sim.castaways.find(c => c.id === sim.winnerId);
      container.innerHTML = `
        <section class="wiki-box">
          <div class="wiki-box-head">
            <h1 class="wiki-box-title">${icon('trophy', 15)} Season Finale — ${w.isPlayer ? `${p.name} Wins Sole Survivor!` : `${w.name} Won (You Finished #${p.placement})`}</h1>
            <div style="display:flex;gap:0.45rem;">
              <button class="btn btn-primary btn-xs" id="replay-sim">Play Again</button>
              <button class="btn btn-xs" id="setup-sim">Change Castaway</button>
            </div>
          </div>
          <div class="wiki-box-body">
            <div class="hud-strip" style="margin-bottom:1rem;">
              <div class="hud-item"><div class="hud-lbl">Placement</div><div class="hud-num">#${p.placement}</div></div>
              <div class="hud-item"><div class="hud-lbl">Immunities</div><div class="hud-num">${sim.resume.immunities}</div></div>
              <div class="hud-item"><div class="hud-lbl">Idols Found</div><div class="hud-num">${sim.resume.idolsFound}</div></div>
              <div class="hud-item"><div class="hud-lbl">Big Moves</div><div class="hud-num">${sim.resume.blindsides + (sim.resume.fireWin ? 1 : 0)}</div></div>
            </div>
            <h2 class="wiki-h2" style="margin-top:0;">Survivor Wiki Voting History</h2>
            ${renderVoteMatrix()}
          </div>
        </section>
      `;
      container.querySelector('#replay-sim')?.addEventListener('click', startSeason);
      container.querySelector('#setup-sim')?.addEventListener('click', () => { sim.screen = 'setup'; render(); });
      return;
    }

    const p = getPlayer(), active = alive();
    container.innerHTML = `
      <div class="wiki-welcome-bar" style="padding:0.55rem 0.9rem;">
        <div style="display:flex;gap:1rem;flex-wrap:wrap;font-family:var(--font-mono);font-size:0.75rem;">
          <span><strong>DAY ${sim.day}</strong> (Final ${active.length})</span>
          <span>Idols: <strong>${p.idols}</strong></span>
          <span>Immunities: <strong>${sim.resume.immunities}</strong></span>
          <span>Your Threat: <strong style="color:var(--accent);">${p.threat}</strong></span>
        </div>
        <button class="btn btn-xs" id="reset-sim">${icon('refresh', 12)} Restart</button>
      </div>

      <div class="sim-grid">
        <div>
          <div class="sim-console">${renderConsole()}</div>

          <section class="wiki-box">
            <div class="wiki-box-head"><h2 class="wiki-box-title">${icon('users', 14)} Merged Tribe (${active.length} Remaining)</h2></div>
            <div class="wiki-box-body">
              <div class="cast-roster">
                ${sim.castaways.map(c => {
                  const sel = sim.phase === 'camp' && sim.pendingAction && c.alive && !c.isPlayer;
                  return `
                    <div class="cast-tile ${c.isPlayer ? 'is-player' : ''} ${!c.alive ? 'eliminated' : ''} ${sel ? 'selectable' : ''}" style="--buff-color:${c.buff};" data-ct="${c.id}">
                      <div style="display:flex;align-items:center;gap:0.5rem;">
                        ${c.photo
                          ? `<img src="${c.photo}" alt="${c.name}" class="sim-photo-avatar" />`
                          : `<div class="sim-photo-fallback" style="background:${c.buff};">${c.name.slice(0, 2).toUpperCase()}</div>`}
                        <div style="min-width:0;">
                          <div style="font-weight:700;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name}</div>
                          <div style="font-size:0.68rem;color:var(--text-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.role}</div>
                        </div>
                      </div>
                      <div style="display:flex;flex-wrap:wrap;gap:0.2rem;">
                        ${c.id === sim.immuneId ? '<span class="cast-badge cb-immune">Immune</span>' : ''}
                        ${c.isPlayer && c.idols > 0 ? `<span class="cast-badge cb-idol">${c.idols} Idol</span>` : ''}
                        ${!c.isPlayer && c.alive && c.trust >= 72 ? '<span class="cast-badge cb-ally">Ally</span>' : ''}
                        ${!c.alive ? `<span class="cast-badge cb-jury">Jury #${c.placement}</span>` : ''}
                      </div>
                      ${c.alive && !c.isPlayer ? `
                        <div class="mini-meter"><span>Trust</span><div class="mini-meter-bar"><div class="mini-meter-fill" style="width:${c.trust}%;background:var(--green);"></div></div><span>${c.trust}</span></div>
                        <div class="mini-meter"><span>Thrt</span><div class="mini-meter-bar"><div class="mini-meter-fill" style="width:${c.threat}%;background:var(--accent);"></div></div><span>${c.threat}</span></div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </section>
        </div>

        <!-- Right Column: Live Survivor Wiki Voting History Matrix + Island Log -->
        <div>
          <section class="wiki-box">
            <div class="wiki-box-head"><h2 class="wiki-box-title">${icon('table', 14)} Live Survivor Wiki Voting Table</h2></div>
            <div class="wiki-box-body">${renderVoteMatrix()}</div>
          </section>

          <section class="wiki-box">
            <div class="wiki-box-head"><h2 class="wiki-box-title">${icon('book', 14)} Episode Event Log</h2></div>
            <div class="wiki-box-body">
              <div class="log-feed">
                ${sim.logs.map(l => `<div class="log-row ${l.type}"><strong style="font-family:var(--font-mono);font-size:0.68rem;">D${l.day}</strong> ${l.text}</div>`).join('')}
              </div>
            </div>
          </section>
        </div>
      </div>
    `;

    container.querySelector('#reset-sim')?.addEventListener('click', () => { sim.screen = 'setup'; render(); });
    container.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => {
      const a = b.dataset.act;
      if (a === 'bond' || a === 'target') { sim.pendingAction = a; render(); }
      else doCampAction(a);
    }));
    container.querySelector('#cancel-act')?.addEventListener('click', () => { sim.pendingAction = null; render(); });
    container.querySelectorAll('[data-camp-t]').forEach(b => b.addEventListener('click', () => doCampAction(sim.pendingAction, b.dataset.campT)));
    container.querySelectorAll('[data-ct]').forEach(el => el.addEventListener('click', () => {
      if (sim.phase === 'camp' && sim.pendingAction) {
        const c = sim.castaways.find(x => x.id === el.dataset.ct);
        if (c && c.alive && !c.isPlayer) doCampAction(sim.pendingAction, c.id);
      }
    }));
    container.querySelectorAll('[data-ch]').forEach(b => b.addEventListener('click', () => resolveChallenge(Number(b.dataset.ch))));
    container.querySelectorAll('[data-vote]').forEach(b => b.addEventListener('click', () => castVote(b.dataset.vote, false)));
    container.querySelector('#shot-btn')?.addEventListener('click', () => castVote(null, true));
    container.querySelectorAll('[data-idol]').forEach(b => b.addEventListener('click', () => computeVotes(b.dataset.idol === 'none' ? null : b.dataset.idol)));
    container.querySelector('#step-rev')?.addEventListener('click', stepReveal);
    container.querySelectorAll('[data-f4]').forEach(b => b.addEventListener('click', () => f4Decide(b.dataset.f4, false)));
    container.querySelector('#f4-give')?.addEventListener('click', () => f4Decide(null, true));
    container.querySelectorAll('[data-fm]').forEach(b => b.addEventListener('click', () => fireMove(b.dataset.fm)));
    container.querySelectorAll('[data-ftc]').forEach(b => b.addEventListener('click', () => answerFTC(Number(b.dataset.ftc))));
    container.querySelector('#step-jury')?.addEventListener('click', stepJury);
  }

  render();
}
