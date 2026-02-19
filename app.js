/**
 * TWO TRUTHS & A TWIST — app.js
 * Romantic couples co-op game
 * Vanilla JS, no frameworks, localStorage persistence
 */

/* ═══════════════════════════════════════════════════════════════════
   PROMPT LIBRARY (80+ prompts, 6 categories)
   ═══════════════════════════════════════════════════════════════════ */
const PROMPTS = [
  // ── Fun & Random ──────────────────────────────────────────────
  { id:'f1', text:'If you were a kitchen appliance, which one would you be?', category:'Fun & Random', difficulty:1 },
  { id:'f2', text:'What superpower would you secretly have that seems totally useless?', category:'Fun & Random', difficulty:1 },
  { id:'f3', text:'If our relationship were a movie genre, what would it be?', category:'Fun & Random', difficulty:1 },
  { id:'f4', text:'What animal do you think best represents your personality today?', category:'Fun & Random', difficulty:1 },
  { id:'f5', text:'If you could swap one of your bad habits with a random good one, which would you trade?', category:'Fun & Random', difficulty:2 },
  { id:'f6', text:'What is your most unpopular food opinion?', category:'Fun & Random', difficulty:1 },
  { id:'f7', text:'If we had a theme song that played every time we entered a room together, what would it be?', category:'Fun & Random', difficulty:1 },
  { id:'f8', text:'What random skill do you wish you could instantly master?', category:'Fun & Random', difficulty:1 },
  { id:'f9', text:'If you could live inside any video game world, which one?', category:'Fun & Random', difficulty:1 },
  { id:'f10', text:'What is the weirdest thing you genuinely find cute?', category:'Fun & Random', difficulty:2 },
  { id:'f11', text:'If your life had a laugh track, when would it play most often?', category:'Fun & Random', difficulty:2 },
  { id:'f12', text:'What is something weird you do when no one is watching?', category:'Fun & Random', difficulty:2 },
  { id:'f13', text:'If you had to eat only one cuisine for a year, which would it be?', category:'Fun & Random', difficulty:1 },
  { id:'f14', text:'What emoji describes your current mood most accurately?', category:'Fun & Random', difficulty:1 },
  { id:'f15', text:'If you were a weather pattern, what would you be right now?', category:'Fun & Random', difficulty:1 },

  // ── Memories ──────────────────────────────────────────────────
  { id:'m1', text:'What is the first thing that made you laugh together as a couple?', category:'Memories', difficulty:2 },
  { id:'m2', text:'Describe the moment you realized this person was special to you.', category:'Memories', difficulty:2 },
  { id:'m3', text:'What is a small everyday moment from our relationship you secretly treasure?', category:'Memories', difficulty:2 },
  { id:'m4', text:'What is the most unexpected adventure we have shared?', category:'Memories', difficulty:2 },
  { id:'m5', text:'What is one thing you remember about our very first conversation?', category:'Memories', difficulty:2 },
  { id:'m6', text:'Recall a time when the other person completely surprised you.', category:'Memories', difficulty:2 },
  { id:'m7', text:'What is a tradition we have started that you hope we keep forever?', category:'Memories', difficulty:2 },
  { id:'m8', text:'Name a moment where we both laughed until it hurt.', category:'Memories', difficulty:1 },
  { id:'m9', text:'What is your favorite photo from our time together and what is happening in it?', category:'Memories', difficulty:2 },
  { id:'m10', text:'Describe a time when the other person took care of you when you needed it.', category:'Memories', difficulty:3 },
  { id:'m11', text:'What trip or outing do you remember most vividly, and why?', category:'Memories', difficulty:2 },
  { id:'m12', text:'What silly argument have we had that you can now laugh about?', category:'Memories', difficulty:2 },
  { id:'m13', text:'Name a song that instantly takes you back to a moment with this person.', category:'Memories', difficulty:1 },
  { id:'m14', text:'What is a challenge we overcame together that you are proud of?', category:'Memories', difficulty:3 },

  // ── Preferences ───────────────────────────────────────────────
  { id:'p1', text:'Morning coffee or evening tea — and how do you take it?', category:'Preferences', difficulty:1 },
  { id:'p2', text:'Mountains or ocean? Describe your ideal setting.', category:'Preferences', difficulty:1 },
  { id:'p3', text:'What is your dream date night that costs absolutely nothing?', category:'Preferences', difficulty:2 },
  { id:'p4', text:'If you could only listen to one album on repeat for a week, what would you pick?', category:'Preferences', difficulty:1 },
  { id:'p5', text:'Book, movie, or podcast — what would you choose on a lazy Sunday?', category:'Preferences', difficulty:1 },
  { id:'p6', text:'What time of year makes you feel most alive?', category:'Preferences', difficulty:1 },
  { id:'p7', text:'What is your ultimate comfort food when you are feeling down?', category:'Preferences', difficulty:1 },
  { id:'p8', text:'Describe your ideal Saturday from morning to night.', category:'Preferences', difficulty:2 },
  { id:'p9', text:'Would you rather have a library or a music room in your dream home?', category:'Preferences', difficulty:1 },
  { id:'p10', text:'What is something small that instantly improves your mood?', category:'Preferences', difficulty:2 },
  { id:'p11', text:'Crowded city adventure or quiet countryside retreat?', category:'Preferences', difficulty:1 },
  { id:'p12', text:'What is your love language and a specific way you like it expressed?', category:'Preferences', difficulty:3 },
  { id:'p13', text:'Name a movie you could watch on repeat and never get tired of.', category:'Preferences', difficulty:1 },
  { id:'p14', text:'What kind of weather makes you feel most cozy?', category:'Preferences', difficulty:1 },

  // ── Hypotheticals ─────────────────────────────────────────────
  { id:'h1', text:'If you could live in any decade from the past, which would it be and why?', category:'Hypotheticals', difficulty:2 },
  { id:'h2', text:'If we had a week with no responsibilities at all, what would be our first day like?', category:'Hypotheticals', difficulty:2 },
  { id:'h3', text:'If you could teleport anywhere right now, where would you go?', category:'Hypotheticals', difficulty:1 },
  { id:'h4', text:'If you had to describe us as a couple in three words, what would they be?', category:'Hypotheticals', difficulty:2 },
  { id:'h5', text:'If we could adopt any animal together, what would it be and what would we name it?', category:'Hypotheticals', difficulty:1 },
  { id:'h6', text:'If you woke up one day with a completely different skill set, what skills would you hope you had?', category:'Hypotheticals', difficulty:2 },
  { id:'h7', text:'If our relationship were a book, what would the title be?', category:'Hypotheticals', difficulty:2 },
  { id:'h8', text:'If you had to teach a class on something you love, what would the subject be?', category:'Hypotheticals', difficulty:2 },
  { id:'h9', text:'If money were no object, what would you do with your next year?', category:'Hypotheticals', difficulty:2 },
  { id:'h10', text:'If you could have dinner with any historical figure, who would it be?', category:'Hypotheticals', difficulty:1 },
  { id:'h11', text:'If we started a business together, what would it be?', category:'Hypotheticals', difficulty:2 },
  { id:'h12', text:'If you could change one thing about the world today, what would it be?', category:'Hypotheticals', difficulty:3 },
  { id:'h13', text:'If you could know the answer to one unsolved mystery, which would you pick?', category:'Hypotheticals', difficulty:2 },
  { id:'h14', text:'If our home had a secret room, what would you hope was inside?', category:'Hypotheticals', difficulty:1 },

  // ── Teamwork ──────────────────────────────────────────────────
  { id:'t1', text:'What is something new you would love to learn together?', category:'Teamwork', difficulty:2 },
  { id:'t2', text:'What is a goal you think we can realistically achieve together in the next 6 months?', category:'Teamwork', difficulty:3 },
  { id:'t3', text:'Where is one place on your mutual bucket list?', category:'Teamwork', difficulty:2 },
  { id:'t4', text:'What would our ideal team name be in a trivia night?', category:'Teamwork', difficulty:1 },
  { id:'t5', text:'What is something you think we should do more often as a pair?', category:'Teamwork', difficulty:2 },
  { id:'t6', text:'If we were on a reality competition show together, what would our strategy be?', category:'Teamwork', difficulty:2 },
  { id:'t7', text:'What do you think is our greatest strength as a team?', category:'Teamwork', difficulty:3 },
  { id:'t8', text:'Name one thing that always feels better when you do it together.', category:'Teamwork', difficulty:2 },
  { id:'t9', text:'What is a small ritual or routine we could start to feel more connected?', category:'Teamwork', difficulty:3 },
  { id:'t10', text:'If we wrote a recipe for our relationship, what ingredients would it have?', category:'Teamwork', difficulty:2 },
  { id:'t11', text:'What is one thing you think the other person brings out in you?', category:'Teamwork', difficulty:3 },
  { id:'t12', text:'How do you think we best support each other under pressure?', category:'Teamwork', difficulty:3 },
  { id:'t13', text:'If we planned a surprise for a friend together, what would it be?', category:'Teamwork', difficulty:2 },

  // ── Compliments & Appreciation ─────────────────────────────────
  { id:'c1', text:'Name one thing the other person does that you quietly find adorable.', category:'Compliments & Appreciation', difficulty:2 },
  { id:'c2', text:'What is something you admire about how this person handles hard days?', category:'Compliments & Appreciation', difficulty:3 },
  { id:'c3', text:'What is a quality this person has that you wish you had more of?', category:'Compliments & Appreciation', difficulty:2 },
  { id:'c4', text:'Describe a moment when this person made you feel truly seen.', category:'Compliments & Appreciation', difficulty:3 },
  { id:'c5', text:'What is something this person does for others that you silently respect?', category:'Compliments & Appreciation', difficulty:2 },
  { id:'c6', text:'Name one small thing they do that always makes you smile.', category:'Compliments & Appreciation', difficulty:2 },
  { id:'c7', text:'What is the most creative or thoughtful thing they have ever done for you?', category:'Compliments & Appreciation', difficulty:2 },
  { id:'c8', text:'What about this person gives you a sense of calm when things get chaotic?', category:'Compliments & Appreciation', difficulty:3 },
  { id:'c9', text:'Tell them one thing you have never said out loud but always thought.', category:'Compliments & Appreciation', difficulty:3 },
  { id:'c10', text:'What physical feature of theirs do you find irresistibly charming?', category:'Compliments & Appreciation', difficulty:2 },
  { id:'c11', text:'What is something they do that you hope they never stop doing?', category:'Compliments & Appreciation', difficulty:2 },
  { id:'c12', text:'In one word, describe how this person makes you feel — then explain it.', category:'Compliments & Appreciation', difficulty:2 },
];

const CATEGORIES = [...new Set(PROMPTS.map(p => p.category))];

/* ═══════════════════════════════════════════════════════════════════
   TWISTS
   ═══════════════════════════════════════════════════════════════════ */
const TWISTS = [
  { id:'tw1', name:'No Words 🤐', desc:'Answers must be emojis only.', type:'emoji_only' },
  { id:'tw2', name:'Speed Round ⚡', desc:'10-second timer per answer!', type:'speed' },
  { id:'tw3', name:'One Sentence 📏', desc:'Answers must be 12 words or fewer.', type:'word_limit' },
  { id:'tw4', name:'Reverse Guess 🔄', desc:'Guess your OWN answer after — then the other guesses.', type:'reverse' },
  { id:'tw5', name:'Whisper Mode 🤫', desc:'Answers must be three words or fewer.', type:'whisper' },
];

const MINI_TASKS = [
  'Do a victory pose together! 🏆',
  'Share a fun fact about yourself! 💡',
  'Give each other a tiny gift — could be a compliment 🎁',
  'Do your best impression of the other person! 😄',
  'Tell each other a joke right now! 🎭',
  'High five — but make it dramatic! ✋',
  'Recreate a photo from earlier in your relationship 📸',
  'Hum 10 seconds of a song the other person likes 🎵',
];

/* ═══════════════════════════════════════════════════════════════════
   STORAGE HELPERS
   ═══════════════════════════════════════════════════════════════════ */
const KEYS = {
  state: 'tttq_state',
  memories: 'tttq_memories',
  customPrompts: 'tttq_custom_prompts',
  settings: 'tttq_settings',
};

function loadJSON(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}

function saveJSON(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
}

/* ═══════════════════════════════════════════════════════════════════
   STRING SIMILARITY (token overlap + Levenshtein hybrid)
   ═══════════════════════════════════════════════════════════════════ */
function normalize(s) {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
}

function tokenOverlap(a, b) {
  const ta = new Set(normalize(a).split(/\s+/).filter(Boolean));
  const tb = new Set(normalize(b).split(/\s+/).filter(Boolean));
  if (!ta.size && !tb.size) return 1;
  if (!ta.size || !tb.size) return 0;
  let common = 0;
  ta.forEach(t => { if (tb.has(t)) common++; });
  return common / Math.max(ta.size, tb.size);
}

function levenshtein(a, b) {
  a = normalize(a); b = normalize(b);
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i-1] === b[j-1]
        ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
    }
  }
  return dp[a.length][b.length];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  const na = normalize(a), nb = normalize(b);
  if (na === nb) return 1;
  const lev = 1 - levenshtein(na, nb) / Math.max(na.length, nb.length);
  const tok = tokenOverlap(a, b);
  return Math.max(lev, tok);
}

/* ═══════════════════════════════════════════════════════════════════
   GAME STATE
   ═══════════════════════════════════════════════════════════════════ */
let G = {
  players: { A: 'Player A', B: 'Player B' },
  enabledCategories: [...CATEGORIES],
  gameLength: 5,   // 0 = endless
  roundIndex: 0,
  step: 1,         // 1=answer, 2=guess, 3=reveal
  scores: { A: 0, B: 0 },
  questProgress: 0, // 0-100
  currentPrompt: null,
  activeAnswerer: 'A',   // who answers first this round
  answers: { A: '', B: '' },
  guesses: { A: '', B: '' },
  reactions: [],
  twist: null,     // active twist this round
  usedPromptIds: [],
  roundHistory: [],
  phase: 'welcome', // welcome | game | results
};

function resetGame() {
  G.roundIndex = 0;
  G.step = 1;
  G.scores = { A: 0, B: 0 };
  G.questProgress = 0;
  G.answers = { A: '', B: '' };
  G.guesses = { A: '', B: '' };
  G.reactions = [];
  G.twist = null;
  G.usedPromptIds = [];
  G.roundHistory = [];
  G.activeAnswerer = 'A';
}

/* ═══════════════════════════════════════════════════════════════════
   AUDIO — Romantic piano/violin generated via Web Audio API
   (No external files needed, works offline)
   ═══════════════════════════════════════════════════════════════════ */
let audioCtx = null;
let musicGain = null;
let musicPlaying = false;
let musicNodes = [];

function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

// A simple romantic melody: Pachelbel's Canon chord progression notes
const MELODY_NOTES = [
  // D major romantic progression
  [293.66, 1.2], [329.63, 0.8], [369.99, 0.8], [392.00, 1.2],
  [440.00, 0.8], [392.00, 0.8], [349.23, 1.6],
  [329.63, 1.2], [293.66, 0.8], [261.63, 0.8], [220.00, 1.2],
  [246.94, 0.8], [261.63, 0.8], [293.66, 1.6],
];

const HARMONY = [
  [146.83, 1.6], [164.81, 1.6], [184.99, 1.6], [196.00, 1.6],
  [220.00, 1.6], [196.00, 1.6], [174.61, 1.6], [164.81, 1.6],
];

function startMusic() {
  if (musicPlaying) return;
  try {
    const ctx = getAudioCtx();
    if (ctx.state === 'suspended') ctx.resume();

    musicGain = ctx.createGain();
    musicGain.gain.value = 0;
    musicGain.connect(ctx.destination);
    // Fade in
    musicGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 2);

    let time = ctx.currentTime;
    const totalDuration = MELODY_NOTES.reduce((a, n) => a + n[1], 0);

    function scheduleMelody(startTime) {
      let t = startTime;
      MELODY_NOTES.forEach(([freq, dur]) => {
        playPianoNote(ctx, musicGain, freq, t, dur * 0.9);
        t += dur;
      });
      return t;
    }

    function scheduleHarmony(startTime) {
      let t = startTime;
      HARMONY.forEach(([freq, dur]) => {
        playPianoNote(ctx, musicGain, freq, t, dur * 1.8, 0.04);
        t += dur;
      });
    }

    function loop() {
      if (!musicPlaying) return;
      time = scheduleMelody(time);
      scheduleHarmony(ctx.currentTime);
      setTimeout(loop, (totalDuration - 0.5) * 1000);
    }

    scheduleMelody(time);
    scheduleHarmony(time);
    musicPlaying = true;

    setTimeout(() => {
      if (musicPlaying) loop();
    }, (totalDuration - 0.5) * 1000);

  } catch (e) {
    console.warn('Audio unavailable:', e);
  }
}

function playPianoNote(ctx, gainNode, freq, startTime, duration, baseGain = 0.08) {
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.value = freq;

    // Add slight vibrato
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5;
    lfoGain.gain.value = 2;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfo.start(startTime);
    lfo.stop(startTime + duration);

    filter.type = 'lowpass';
    filter.frequency.value = 1800;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(gainNode);

    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(baseGain, startTime + 0.05);
    gain.gain.setValueAtTime(baseGain, startTime + duration * 0.6);
    gain.gain.linearRampToValueAtTime(0, startTime + duration);

    osc.start(startTime);
    osc.stop(startTime + duration);
  } catch {}
}

function stopMusic() {
  if (!musicPlaying) return;
  musicPlaying = false;
  try {
    if (musicGain) {
      musicGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1);
    }
  } catch {}
}

function toggleMusic() {
  const settings = loadJSON(KEYS.settings, {});
  settings.music = !settings.music;
  saveJSON(KEYS.settings, settings);
  updateMusicBtn();
  if (settings.music) startMusic();
  else stopMusic();
}

function updateMusicBtn() {
  const settings = loadJSON(KEYS.settings, {});
  const btn = document.getElementById('musicToggle');
  if (btn) btn.innerHTML = settings.music ? '<span>🎵</span>' : '<span>🔇</span>';
}

/* Click sound effect */
function playClick() {
  const settings = loadJSON(KEYS.settings, {});
  if (!settings.sound) return;
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.connect(g);
    g.connect(ctx.destination);
    osc.frequency.value = 800;
    g.gain.setValueAtTime(0.05, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.08);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.08);
  } catch {}
}

function toggleSound() {
  const settings = loadJSON(KEYS.settings, {});
  settings.sound = !settings.sound;
  saveJSON(KEYS.settings, settings);
  updateSoundBtn();
}

function updateSoundBtn() {
  const settings = loadJSON(KEYS.settings, {});
  const btn = document.getElementById('soundToggle');
  if (btn) btn.innerHTML = settings.sound ? '<span>🔔</span>' : '<span>🔕</span>';
}

/* ═══════════════════════════════════════════════════════════════════
   CONFETTI
   ═══════════════════════════════════════════════════════════════════ */
function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: -20,
    r: Math.random() * 8 + 4,
    d: Math.random() * 60 + 30,
    color: ['#c9606b','#e8929a','#c9933a','#f0d5a0','#5a9e7c','#f7c5ca'][Math.floor(Math.random()*6)],
    tilt: Math.random() * 20 - 10,
    tiltSpeed: Math.random() * 3 + 1,
    speed: Math.random() * 2 + 1.5,
  }));

  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      if (p.y < canvas.height + 20) {
        alive = true;
        p.y += p.speed;
        p.tilt += p.tiltSpeed * 0.04;
        p.x += Math.sin(p.tilt) * 1.5;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r, p.r * 0.4, p.tilt, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    });
    if (alive) frame = requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  if (frame) cancelAnimationFrame(frame);
  draw();
}

/* ═══════════════════════════════════════════════════════════════════
   SCREEN NAVIGATION
   ═══════════════════════════════════════════════════════════════════ */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    if (s.id === 'screen-handover') s.style.display = '';
  });
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('active');
    if (id === 'screen-handover') el.style.display = 'flex';
  }
}

/* ═══════════════════════════════════════════════════════════════════
   PROMPT PICKER
   ═══════════════════════════════════════════════════════════════════ */
function pickPrompt(forceCategoryLock = null) {
  const custom = loadJSON(KEYS.customPrompts, []);
  const pool = [...PROMPTS, ...custom].filter(p => {
    const catOk = forceCategoryLock
      ? p.category === forceCategoryLock
      : G.enabledCategories.includes(p.category);
    const notUsed = !G.usedPromptIds.includes(p.id);
    return catOk && notUsed;
  });

  // If pool exhausted with category lock, fall back to no lock; if fully exhausted, reset used list
  if (!pool.length) {
    if (forceCategoryLock) return pickPrompt(null); // drop the lock, pick freely
    G.usedPromptIds = [];
    return pickPrompt(null);
  }

  const pick = pool[Math.floor(Math.random() * pool.length)];
  G.usedPromptIds.push(pick.id);
  return pick;
}

/* ═══════════════════════════════════════════════════════════════════
   TWIST ROLLER
   ═══════════════════════════════════════════════════════════════════ */
function rollTwist() {
  if (Math.random() < 0.30) {
    return TWISTS[Math.floor(Math.random() * TWISTS.length)];
  }
  return null;
}

/* ═══════════════════════════════════════════════════════════════════
   RENDER ROUND — Step 1: Answer
   ═══════════════════════════════════════════════════════════════════ */
let timerInterval = null;

function startRound() {
  G.step = 1;
  G.answers = { A: '', B: '' };
  G.guesses = { A: '', B: '' };
  G.reactions = [];
  G.activeAnswerer = 'A'; // A always answers first

  // Pick twist (from previous roll)
  const prevHistory = G.roundHistory[G.roundHistory.length - 1];
  const categoryLock = prevHistory && prevHistory.categoryLock ? prevHistory.loserCategory : null;
  G.currentPrompt = pickPrompt(categoryLock);

  renderTwistBanner();
  renderRoundMeta();
  showScreen('screen-game');
  renderAnswerStep('A');
}

function renderRoundMeta() {
  const total = G.gameLength || '∞';
  document.getElementById('roundLabel').textContent = `Round ${G.roundIndex + 1}${G.gameLength ? ' / ' + G.gameLength : ''}`;
  document.getElementById('stepLabel').textContent = `Step ${G.step} / 3`;
  document.getElementById('scoreA').textContent = `${G.players.A}: ${G.scores.A}`;
  document.getElementById('scoreB').textContent = `${G.players.B}: ${G.scores.B}`;

  // Progress bar
  const pct = G.gameLength
    ? Math.min((G.roundIndex / G.gameLength) * 100, 100)
    : Math.min((G.roundIndex / 15) * 100, 100);
  document.getElementById('progressBar').style.width = pct + '%';
}

function renderTwistBanner() {
  const banner = document.getElementById('twistBanner');
  if (G.twist) {
    document.getElementById('twistIcon').textContent = G.twist.name.split(' ').pop();
    document.getElementById('twistName').textContent = G.twist.name;
    document.getElementById('twistDesc').textContent = G.twist.desc;
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }
}

function renderAnswerStep(player) {
  // Switch visible panel
  ['answer', 'guess', 'reveal'].forEach(p => {
    document.getElementById('step-' + p).classList.remove('active');
  });
  document.getElementById('step-answer').classList.add('active');
  document.getElementById('stepLabel').textContent = 'Step 1 / 3';

  document.getElementById('promptCategory').textContent = G.currentPrompt.category;
  document.getElementById('promptText').textContent = G.currentPrompt.text;
  document.getElementById('turnIndicator').textContent =
    `${G.players[player]}, it's your turn 💕`;

  const answerInput = document.getElementById('answerInput');
  answerInput.value = '';
  answerInput.type = 'password'; // hidden by default (privacy)
  answerInput.placeholder = G.twist?.type === 'emoji_only' ? 'Emojis only! 😀💕🌹'
    : G.twist?.type === 'word_limit' ? 'Max 12 words…'
    : G.twist?.type === 'whisper' ? 'Max 3 words…'
    : 'Your answer…';
  answerInput.focus();

  // Timer
  clearTimer();
  if (G.twist?.type === 'speed') {
    startTimer(10, () => lockAnswer(player));
  }

  // Toggle reveal button
  const toggle = document.getElementById('toggleReveal');
  toggle.textContent = '👁';
  toggle.onclick = () => {
    answerInput.type = answerInput.type === 'password' ? 'text' : 'password';
    toggle.textContent = answerInput.type === 'password' ? '👁' : '🙈';
  };

  document.getElementById('submitAnswerBtn').onclick = () => lockAnswer(player);
}

function lockAnswer(player) {
  const input = document.getElementById('answerInput');
  let val = input.value.trim();

  // Twist validations
  if (G.twist?.type === 'emoji_only') {
    const emojiRegex = /\p{Emoji}/u;
    const noText = /[a-zA-Z0-9]/.test(val);
    if (noText && val.length > 0) {
      shakeInput(input);
      showToast('Emojis only for this twist! 🤐');
      return;
    }
  }
  if (G.twist?.type === 'word_limit') {
    const words = val.split(/\s+/).filter(Boolean);
    if (words.length > 12) {
      shakeInput(input);
      showToast('Max 12 words! ✂️');
      return;
    }
  }
  if (G.twist?.type === 'whisper') {
    const words = val.split(/\s+/).filter(Boolean);
    if (words.length > 3) {
      shakeInput(input);
      showToast('Max 3 words! 🤫');
      return;
    }
  }

  if (!val) {
    shakeInput(input);
    return;
  }

  clearTimer();
  G.answers[player] = val;
  playClick();

  if (player === 'A') {
    // Handover to B
    document.getElementById('handoverName').textContent = G.players.B;
    showScreen('screen-handover');
    document.getElementById('handoverReadyBtn').onclick = () => {
      showScreen('screen-game');
      renderAnswerStep('B');
    };
  } else {
    // Both answered — move to guess phase
    renderGuessStep('A');
  }
}

/* ═══════════════════════════════════════════════════════════════════
   STEP 2: GUESS
   ═══════════════════════════════════════════════════════════════════ */
function renderGuessStep(guesser) {
  ['answer', 'guess', 'reveal'].forEach(p => {
    document.getElementById('step-' + p).classList.remove('active');
  });
  document.getElementById('step-guess').classList.add('active');
  document.getElementById('stepLabel').textContent = 'Step 2 / 3';
  renderRoundMeta();

  const target = guesser === 'A' ? 'B' : 'A';
  document.getElementById('guessPromptText').textContent = `"${G.currentPrompt.text}"`;
  document.getElementById('guessIndicator').textContent =
    `${G.players[guesser]}, guess what ${G.players[target]} wrote… 🤔`;

  // Build multiple choice options (the real answer + 2 random distractors)
  const allAnswers = [G.answers[target]];
  const pool = [...PROMPTS].filter(p => G.enabledCategories.includes(p.category));
  // Generate plausible distractors from the same prompt pool concepts
  const distractors = generateDistractors(G.answers[target], 2);
  allAnswers.push(...distractors);
  shuffle(allAnswers);

  const choicesEl = document.getElementById('guessChoices');
  const freeText = document.getElementById('guessFreeText');
  choicesEl.innerHTML = '';
  freeText.classList.add('hidden');

  let selectedGuess = '';
  allAnswers.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = opt;
    btn.onclick = () => {
      document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedGuess = opt;
      playClick();
    };
    choicesEl.appendChild(btn);
  });

  // Free text fallback option
  const freeBtn = document.createElement('button');
  freeBtn.className = 'choice-btn';
  freeBtn.textContent = '✏️ Write my own guess…';
  freeBtn.onclick = () => {
    document.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
    freeBtn.classList.add('selected');
    freeText.classList.remove('hidden');
    document.getElementById('guessFreeInput').focus();
    selectedGuess = '';
  };
  choicesEl.appendChild(freeBtn);

  document.getElementById('guessFreeInput').value = '';
  document.getElementById('guessFreeInput').oninput = () => {
    selectedGuess = document.getElementById('guessFreeInput').value;
  };

  document.getElementById('submitGuessBtn').onclick = () => {
    const freeVal = document.getElementById('guessFreeInput').value.trim();
    const finalGuess = freeText.classList.contains('hidden') ? selectedGuess : freeVal;
    if (!finalGuess) { showToast('Pick or type your guess!'); return; }
    G.guesses[guesser] = finalGuess;
    playClick();

    if (guesser === 'A') {
      // Handover to B for their guess
      document.getElementById('handoverName').textContent = G.players.B;
      showScreen('screen-handover');
      document.getElementById('handoverReadyBtn').onclick = () => {
        showScreen('screen-game');
        renderGuessStep('B');
      };
    } else {
      // Both guessed — reveal!
      renderRevealStep();
    }
  };
}

function generateDistractors(realAnswer, count) {
  // Simple: take random other prompts' concept words
  const fakeAnswers = [
    'Probably somewhere warm and quiet.',
    'Definitely something unexpected.',
    'A good book and some coffee.',
    'Anywhere with good food!',
    'Somewhere by the water.',
    'At home, honestly.',
    'Something creative and fun.',
    'Nothing specific, just relaxed.',
  ];
  shuffle(fakeAnswers);
  return fakeAnswers.filter(f => similarity(f, realAnswer) < 0.4).slice(0, count);
}

/* ═══════════════════════════════════════════════════════════════════
   STEP 3: REVEAL & SCORING
   ═══════════════════════════════════════════════════════════════════ */
function renderRevealStep() {
  ['answer', 'guess', 'reveal'].forEach(p => {
    document.getElementById('step-' + p).classList.remove('active');
  });
  document.getElementById('step-reveal').classList.add('active');
  document.getElementById('stepLabel').textContent = 'Step 3 / 3';
  renderRoundMeta();

  document.getElementById('revealNameA').textContent = G.players.A;
  document.getElementById('revealNameB').textContent = G.players.B;
  document.getElementById('revealAnswerA').textContent = G.answers.A || '(no answer)';
  document.getElementById('revealAnswerB').textContent = G.answers.B || '(no answer)';
  document.getElementById('revealGuessA').textContent = G.guesses.A || '(no guess)';
  document.getElementById('revealGuessB').textContent = G.guesses.B || '(no guess)';

  // Update guess labels with player names
  const labelsA = document.querySelectorAll('#revealA .reveal-label');
  if (labelsA[1]) labelsA[1].textContent = `${G.players.A}'s guess of ${G.players.B}`;
  const labelsB = document.querySelectorAll('#revealB .reveal-label');
  if (labelsB[1]) labelsB[1].textContent = `${G.players.B}'s guess of ${G.players.A}`;

  // Score calculation
  const result = scoreRound();

  document.getElementById('revealResultA').textContent = result.labelA;
  document.getElementById('revealResultA').className =
    'reveal-result' + (result.exactA ? '' : result.partialA ? ' partial' : ' miss');

  document.getElementById('revealResultB').textContent = result.labelB;
  document.getElementById('revealResultB').className =
    'reveal-result' + (result.exactB ? '' : result.partialB ? ' partial' : ' miss');

  const syncEl = document.getElementById('syncBonusBanner');
  if (result.sync) {
    syncEl.classList.remove('hidden');
    launchConfetti();
  } else {
    syncEl.classList.add('hidden');
  }

  if (result.exactA || result.exactB) launchConfetti();

  const scoreBox = document.getElementById('roundScoreBox');
  scoreBox.innerHTML = `
    <strong>${G.players.A}</strong>: ${G.scores.A} pts &nbsp;|&nbsp;
    <strong>${G.players.B}</strong>: ${G.scores.B} pts
    ${result.sync ? '<br>💞 Sync Bonus +1 each!' : ''}
    ${result.exactA || result.exactB ? '<br>🎯 Perfect guess! +2' : ''}
    ${!result.exactA && !result.exactB && (result.partialA || result.partialB) ? '<br>✨ Nice guess! +1' : ''}
  `;

  // Quest map update
  const questGain = (result.exactA ? 15 : result.partialA ? 8 : 0)
    + (result.exactB ? 15 : result.partialB ? 8 : 0)
    + (result.sync ? 10 : 0);
  G.questProgress = Math.min(100, G.questProgress + questGain);

  // Mini task on miss
  let miniTaskHTML = '';
  if (!result.exactA && !result.partialA && !result.exactB && !result.partialB) {
    const task = MINI_TASKS[Math.floor(Math.random() * MINI_TASKS.length)];
    miniTaskHTML = `<div class="mini-task"><span class="mini-task-icon">🎮</span><span>Team challenge: ${task}</span></div>`;
  }

  // Quest bar
  const questHTML = `
    <div class="quest-bar-wrap">
      <div class="quest-bar-label">
        <span>🗺 Quest Progress</span>
        <span>${G.questProgress}%</span>
      </div>
      <div class="quest-track"><div class="quest-fill" style="width:${G.questProgress}%"></div></div>
    </div>
    ${miniTaskHTML}
  `;
  scoreBox.innerHTML += questHTML;

  // Reactions — reset for this round (reactions happen AFTER scoring)
  G.reactions = [];
  document.getElementById('reactDisplay').textContent = '';
  document.querySelectorAll('.emoji-btn').forEach(btn => {
    btn.classList.remove('reacted');
    btn.onclick = () => {
      btn.classList.toggle('reacted');
      const e = btn.dataset.emoji;
      if (G.reactions.includes(e)) G.reactions = G.reactions.filter(x => x !== e);
      else G.reactions.push(e);
      document.getElementById('reactDisplay').textContent = G.reactions.join(' ');
      playClick();
    };
  });

  // Save memory button — capture reactions at save-time, not score-time
  document.getElementById('saveMemoryBtn').onclick = () => {
    // Update the last history entry with current reactions before saving
    if (G.roundHistory.length) {
      G.roundHistory[G.roundHistory.length - 1].reactions = [...G.reactions];
    }
    saveMemory();
  };
  document.getElementById('nextRoundBtn').onclick = () => nextRound();
}

function scoreRound() {
  // A guesses B's answer; B guesses A's answer
  const simAB = similarity(G.answers.B, G.guesses.A); // how well A guessed B's answer
  const simBA = similarity(G.answers.A, G.guesses.B); // how well B guessed A's answer

  const exactA = simAB >= 0.95;
  const partialA = !exactA && simAB >= 0.7;
  const exactB = simBA >= 0.95;
  const partialB = !exactB && simBA >= 0.7;

  if (exactA) G.scores.A += 2;
  else if (partialA) G.scores.A += 1;

  if (exactB) G.scores.B += 2;
  else if (partialB) G.scores.B += 1;

  // Sync bonus — did they answer similarly?
  const sync = similarity(G.answers.A, G.answers.B) >= 0.7;
  if (sync) { G.scores.A += 1; G.scores.B += 1; }

  const labelA = exactA ? '🎯 Perfect! +2'
    : partialA ? '✨ Close! +1'
    : '😅 Not quite! +0';

  const labelB = exactB ? '🎯 Perfect! +2'
    : partialB ? '✨ Nice guess 😄 +1'
    : '😅 Not quite! +0';

  // Category lock data for next round twist
  const loserCategory = !exactA && !partialA ? G.currentPrompt.category : null;

  G.roundHistory.push({
    roundIndex: G.roundIndex,
    prompt: G.currentPrompt,
    answers: { ...G.answers },
    guesses: { ...G.guesses },
    sync,
    exactA, exactB,
    reactions: [...G.reactions],
    loserCategory,
    categoryLock: loserCategory && G.twist?.type === 'category_lock',
  });

  renderRoundMeta();
  return { exactA, partialA, exactB, partialB, sync, labelA, labelB };
}

/* ═══════════════════════════════════════════════════════════════════
   NEXT ROUND / GAME END
   ═══════════════════════════════════════════════════════════════════ */
function nextRound() {
  playClick();
  G.roundIndex++;
  // Roll twist for next round
  G.twist = rollTwist();

  if (G.gameLength && G.roundIndex >= G.gameLength) {
    showResults();
    return;
  }

  startRound();
}

function showResults() {
  G.phase = 'results';
  saveJSON(KEYS.state, G);
  showScreen('screen-results');

  const winner = G.scores.A > G.scores.B
    ? G.players.A
    : G.scores.B > G.scores.A
    ? G.players.B
    : null;

  document.getElementById('resultsTitle').textContent = winner
    ? `${winner} wins! 🎉`
    : "It's a tie! 💕";

  document.getElementById('resultsWinner').textContent = winner
    ? `${G.players.A}: ${G.scores.A} pts  ·  ${G.players.B}: ${G.scores.B} pts`
    : `Both scored ${G.scores.A} points — perfect sync! 💞`;

  // Stats
  const syncCount = G.roundHistory.filter(r => r.sync).length;
  const perfectGuesses = G.roundHistory.filter(r => r.exactA || r.exactB).length;
  const reactedRound = [...G.roundHistory].sort((a, b) => b.reactions.length - a.reactions.length)[0];
  const funniest = reactedRound ? reactedRound.prompt.text : '—';

  const statsGrid = document.getElementById('statsGrid');
  statsGrid.innerHTML = [
    { v: G.scores.A + G.scores.B, l: 'Total points scored' },
    { v: syncCount, l: '💞 Sync Bonuses' },
    { v: perfectGuesses, l: '🎯 Perfect guesses' },
    { v: G.questProgress + '%', l: '🗺 Quest completed' },
  ].map(s => `
    <div class="stat-item">
      <div class="stat-value">${s.v}</div>
      <div class="stat-label">${s.l}</div>
    </div>
  `).join('');

  if (perfectGuesses > 0 || syncCount > 0) launchConfetti();

  document.getElementById('playAgainBtn').onclick = () => {
    resetGame();
    showScreen('screen-welcome');
    renderWelcome();
  };

  document.getElementById('endlessBtn').onclick = () => {
    G.gameLength = 0;
    G.roundIndex = G.roundHistory.length;
    G.phase = 'game';
    startRound();
  };
}

/* ═══════════════════════════════════════════════════════════════════
   MEMORY MAP
   ═══════════════════════════════════════════════════════════════════ */
function saveMemory() {
  const memories = loadJSON(KEYS.memories, []);
  const lastRound = G.roundHistory[G.roundHistory.length - 1];
  if (!lastRound) return;

  memories.push({
    id: Date.now(),
    date: new Date().toLocaleDateString(),
    prompt: lastRound.prompt,
    answers: lastRound.answers,
    players: { ...G.players },
    reactions: G.reactions,
    category: lastRound.prompt.category,
  });

  saveJSON(KEYS.memories, memories);
  showToast('💌 Saved to Memory Map!');
  playClick();
}

function renderMemories() {
  const memories = loadJSON(KEYS.memories, []);
  const search = document.getElementById('memorySearch').value.toLowerCase();
  const catFilter = document.getElementById('memoryCategoryFilter').value;

  const filtered = memories.filter(m => {
    const matchSearch = !search ||
      m.prompt.text.toLowerCase().includes(search) ||
      Object.values(m.answers).some(a => a.toLowerCase().includes(search));
    const matchCat = !catFilter || m.category === catFilter;
    return matchSearch && matchCat;
  }).reverse();

  const list = document.getElementById('memoriesList');
  if (!filtered.length) {
    list.innerHTML = '<p class="memories-empty">No memories yet 🌸<br/><small>Save moments from the reveal screen!</small></p>';
    return;
  }

  list.innerHTML = filtered.map(m => `
    <div class="memory-item">
      <div class="memory-meta">
        <span class="memory-category">${m.category}</span>
        <span class="memory-date">${m.date}</span>
      </div>
      <div class="memory-prompt">"${m.prompt.text}"</div>
      <div class="memory-answers">
        ${Object.entries(m.answers).map(([k, v]) => `
          <div class="memory-answer-row">
            <span class="memory-player-name">${m.players[k]}:</span>
            <span class="memory-answer-text">${v}</span>
          </div>
        `).join('')}
      </div>
      ${m.reactions.length ? `<div class="memory-reaction">${m.reactions.join(' ')}</div>` : ''}
    </div>
  `).join('');
}

function openMemories() {
  showScreen('screen-memories');
  // Populate category filter
  const sel = document.getElementById('memoryCategoryFilter');
  sel.innerHTML = '<option value="">All categories</option>' +
    CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
  renderMemories();
}

/* ═══════════════════════════════════════════════════════════════════
   CUSTOM PROMPTS MODAL
   ═══════════════════════════════════════════════════════════════════ */
function openCustomModal() {
  const modal = document.getElementById('customModal');
  modal.classList.remove('hidden');
  // Fill category select
  const sel = document.getElementById('customPromptCategory');
  sel.innerHTML = CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
  renderCustomPromptList();
}

function closeCustomModal() {
  document.getElementById('customModal').classList.add('hidden');
}

function renderCustomPromptList() {
  const prompts = loadJSON(KEYS.customPrompts, []);
  const list = document.getElementById('customPromptList');
  if (!prompts.length) {
    list.innerHTML = '<p style="font-size:0.85rem;color:var(--text3);text-align:center;">No custom prompts yet.</p>';
    return;
  }
  list.innerHTML = prompts.map((p, i) => `
    <div class="custom-prompt-item">
      <span>${p.text} <em style="font-size:0.75rem;color:var(--text3);">(${p.category})</em></span>
      <button onclick="deleteCustomPrompt(${i})" aria-label="Delete">✕</button>
    </div>
  `).join('');
}

function addCustomPrompt() {
  const input = document.getElementById('customPromptInput');
  const cat = document.getElementById('customPromptCategory').value;
  const text = input.value.trim();
  if (!text) { shakeInput(input); return; }

  const prompts = loadJSON(KEYS.customPrompts, []);
  prompts.push({ id: 'c' + Date.now(), text, category: cat, difficulty: 2 });
  saveJSON(KEYS.customPrompts, prompts);
  input.value = '';
  renderCustomPromptList();
  showToast('Custom prompt added! ✨');
  playClick();
}

function deleteCustomPrompt(index) {
  const prompts = loadJSON(KEYS.customPrompts, []);
  prompts.splice(index, 1);
  saveJSON(KEYS.customPrompts, prompts);
  renderCustomPromptList();
}
window.deleteCustomPrompt = deleteCustomPrompt;

/* ═══════════════════════════════════════════════════════════════════
   WELCOME / SETUP RENDER
   ═══════════════════════════════════════════════════════════════════ */
function renderWelcome() {
  const grid = document.getElementById('categoryGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <label class="category-check ${G.enabledCategories.includes(cat) ? 'checked' : ''}">
      <input type="checkbox" value="${cat}"
        ${G.enabledCategories.includes(cat) ? 'checked' : ''}
        onchange="toggleCategory('${cat}', this.checked)">
      ${cat}
    </label>
  `).join('');

  // Restore player names from previous session
  const saved = loadJSON(KEYS.state, null);
  if (saved) {
    document.getElementById('playerA').value = saved.players.A;
    document.getElementById('playerB').value = saved.players.B;
  }
}

function toggleCategory(cat, checked) {
  if (checked) {
    if (!G.enabledCategories.includes(cat)) G.enabledCategories.push(cat);
  } else {
    G.enabledCategories = G.enabledCategories.filter(c => c !== cat);
  }
  // Update label class
  document.querySelectorAll('.category-check').forEach(el => {
    const cb = el.querySelector('input');
    el.classList.toggle('checked', cb.checked);
  });
}
window.toggleCategory = toggleCategory;

/* ═══════════════════════════════════════════════════════════════════
   TIMER
   ═══════════════════════════════════════════════════════════════════ */
function startTimer(seconds, onExpire) {
  const wrap = document.getElementById('timerWrap');
  const bar = document.getElementById('timerBar');
  const label = document.getElementById('timerLabel');
  wrap.classList.remove('hidden');
  bar.style.width = '100%';
  label.textContent = seconds + 's';

  let remaining = seconds;
  timerInterval = setInterval(() => {
    remaining--;
    bar.style.width = ((remaining / seconds) * 100) + '%';
    label.textContent = remaining + 's';
    if (remaining <= 0) {
      clearTimer();
      onExpire();
    }
  }, 1000);
}

function clearTimer() {
  clearInterval(timerInterval);
  const wrap = document.getElementById('timerWrap');
  if (wrap) wrap.classList.add('hidden');
}

/* ═══════════════════════════════════════════════════════════════════
   UTILITIES
   ═══════════════════════════════════════════════════════════════════ */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let toastTimeout;
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = `
      position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
      background:var(--surface); color:var(--text);
      border:1px solid var(--border); border-radius:50px;
      padding:10px 20px; font-size:0.88rem; font-family:var(--font-body);
      box-shadow:var(--shadow); z-index:999; white-space:nowrap;
      transition:opacity 0.2s ease;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

function shakeInput(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.3s ease';
  el.style.borderColor = 'var(--accent)';
  setTimeout(() => { el.style.borderColor = ''; el.style.animation = ''; }, 400);
}

// Inject shake keyframe dynamically
(function injectShake() {
  const style = document.createElement('style');
  style.textContent = `@keyframes shake {
    0%,100%{transform:translateX(0)}
    25%{transform:translateX(-8px)}
    75%{transform:translateX(8px)}
  }`;
  document.head.appendChild(style);
})();

/* ═══════════════════════════════════════════════════════════════════
   EXPORT MEMORIES
   ═══════════════════════════════════════════════════════════════════ */
function exportMemories() {
  const memories = loadJSON(KEYS.memories, []);
  if (!memories.length) { showToast('No memories to export yet!'); return; }
  const blob = new Blob([JSON.stringify(memories, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'tttq-memories.json';
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ═══════════════════════════════════════════════════════════════════
   DARK MODE
   ═══════════════════════════════════════════════════════════════════ */
function initTheme() {
  const settings = loadJSON(KEYS.settings, {});
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = settings.theme || (prefersDark ? 'dark' : 'light');
  document.body.setAttribute('data-theme', theme);
}

function toggleTheme() {
  const current = document.body.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', next);
  const settings = loadJSON(KEYS.settings, {});
  settings.theme = next;
  saveJSON(KEYS.settings, settings);
}

/* ═══════════════════════════════════════════════════════════════════
   INIT
   ═══════════════════════════════════════════════════════════════════ */
function init() {
  initTheme();
  updateMusicBtn();
  updateSoundBtn();
  renderWelcome();
  showScreen('screen-welcome');

  // Start music if previously enabled
  const settings = loadJSON(KEYS.settings, {});
  if (settings.music) {
    // Defer until first user interaction
    document.addEventListener('click', function startOnInteract() {
      if (loadJSON(KEYS.settings, {}).music) startMusic();
      document.removeEventListener('click', startOnInteract);
    }, { once: true });
  }

  // ── Toolbar buttons ──
  document.getElementById('themeToggle').onclick = () => { toggleTheme(); playClick(); };
  document.getElementById('musicToggle').onclick = () => { toggleMusic(); };
  document.getElementById('soundToggle').onclick = () => { toggleSound(); playClick(); updateSoundBtn(); };
  document.getElementById('memoryBtn').onclick = () => {
    playClick();
    if (document.getElementById('screen-memories').classList.contains('active')) {
      // Go back
      showScreen(G.phase === 'game' ? 'screen-game' : 'screen-welcome');
    } else {
      openMemories();
    }
  };

  // ── Setup Form ──
  document.getElementById('setupForm').onsubmit = (e) => {
    e.preventDefault();
    const nameA = document.getElementById('playerA').value.trim();
    const nameB = document.getElementById('playerB').value.trim();
    if (!nameA || !nameB) {
      showToast('Both players need a name! 💕');
      return;
    }
    if (!G.enabledCategories.length) {
      showToast('Pick at least one prompt pack!');
      return;
    }

    G.players.A = nameA;
    G.players.B = nameB;
    resetGame();
    G.phase = 'game';
    G.twist = rollTwist(); // first round might get a twist
    saveJSON(KEYS.state, G);
    startRound();
    playClick();
  };

  // Game length pills
  document.getElementById('lengthGroup').onclick = (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    G.gameLength = parseInt(pill.dataset.value);
    playClick();
  };

  // Handover screen "I'm ready" (secondary listener in case of direct DOM re-use)
  document.getElementById('handoverReadyBtn').onclick = () => {};

  // Custom prompts
  document.getElementById('customPromptsBtn').onclick = () => { openCustomModal(); playClick(); };
  document.getElementById('customModalClose').onclick = () => { closeCustomModal(); };
  document.getElementById('addCustomPromptBtn').onclick = () => { addCustomPrompt(); };
  document.querySelector('.modal-backdrop').onclick = () => closeCustomModal();

  // Memories screen
  document.getElementById('memoriesBack').onclick = () => {
    playClick();
    showScreen(G.phase === 'game' ? 'screen-game' : 'screen-welcome');
  };
  document.getElementById('memorySearch').oninput = () => renderMemories();
  document.getElementById('memoryCategoryFilter').onchange = () => renderMemories();
  document.getElementById('exportMemoriesBtn').onclick = () => { exportMemories(); playClick(); };
  document.getElementById('clearMemoriesBtn').onclick = () => {
    if (confirm('Clear all memories? This cannot be undone.')) {
      saveJSON(KEYS.memories, []);
      renderMemories();
      showToast('Memories cleared.');
    }
  };

  // Keyboard: Enter submits focused form-like screens
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') {
      const active = document.querySelector('.step-panel.active');
      if (active) {
        const btn = active.querySelector('.btn-primary');
        if (btn) btn.click();
      }
    }
    if (e.key === 'Escape') {
      closeCustomModal();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
