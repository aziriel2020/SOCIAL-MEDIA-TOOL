// ─────────────────────────────────────────────────────────────────────────────
// THEME COLORS
// ─────────────────────────────────────────────────────────────────────────────
export const TC = {
  COMMUNITY:"#00ffcc", FORGIVENESS:"#c084fc", LOVE:"#f472b6", "SELF-ACCEPTANCE":"#fb923c",
  INDEPENDENCE:"#fbbf24", MONEY:"#4ade80", "SELF-PRESERVATION":"#f87171", PEACE:"#22d3ee",
  FRIENDSHIP:"#60a5fa", SITUATIONSHIP:"#e879f9", REBELLION:"#facc15", RISK:"#ff7c20",
  LONELINESS:"#a78bfa", GRIEF:"#94a3b8", "DIGITAL DETOX":"#00e5ff", "SOCIAL MEDIA":"#ff44cc",
  URBAN:"#9ca3af", "PHONE ADDICTION":"#f59e0b", HUMOR:"#a3e635", EGO:"#fcd34d",
  VULNERABILITY:"#c4b5fd", NOSTALGIA:"#d97706", COURAGE:"#34d399", STAGNATION:"#64748b",
  HEALING:"#6ee7b7", IMPERFECTION:"#fb7185", "ANTI-HUSTLE":"#ff4444", SACRIFICE:"#e2a44a", DISHONESTY:"#dc2626",
};

// ─────────────────────────────────────────────────────────────────────────────
// POSTING TIMES
// ─────────────────────────────────────────────────────────────────────────────
export const PT = {
  COMMUNITY:"Dim 18h–20h",FORGIVENESS:"Mer 20h–22h",LOVE:"Ven 19h–21h", "SELF-ACCEPTANCE":"Lun 07h–09h",
  INDEPENDENCE:"Sam 10h–12h",MONEY:"Lun 12h–14h", "SELF-PRESERVATION":"Mar 19h–21h",PEACE:"Dim 09h–11h",
  FRIENDSHIP:"Jeu 18h–20h", SITUATIONSHIP:"Ven 22h–00h",REBELLION:"Lun 08h–10h",RISK:"Ven 12h–14h",
  LONELINESS:"Jeu 21h–23h",GRIEF:"Mer 21h–23h","DIGITAL DETOX":"Dim 10h–12h", "SOCIAL MEDIA":"Lun 12h–14h",
  URBAN:"Ven 17h–19h","PHONE ADDICTION":"Sam 11h–13h", HUMOR:"Mer 12h–14h",EGO:"Mar 20h–22h",
  VULNERABILITY:"Dim 20h–22h", NOSTALGIA:"Sam 19h–21h",COURAGE:"Lun 06h–08h",STAGNATION:"Lun 19h–21h",
  HEALING:"Dim 09h–11h",IMPERFECTION:"Mer 08h–10h","ANTI-HUSTLE":"Lun 08h–10h", SACRIFICE:"Jeu 20h–22h",DISHONESTY:"Mar 21h–23h",
};

// ─────────────────────────────────────────────────────────────────────────────
// VISUAL BRIEFS
// ─────────────────────────────────────────────────────────────────────────────
export const VB = {
  COMMUNITY:"Plan séquence : main qui ouvre une porte / table pleine. Lumière naturelle ambre.",
  FORGIVENESS:"Split screen : deux personnes, dos à dos → se retournent. Texte ligne par ligne.",
  LOVE:"Cuisine 7h du matin. Geste banal en slow : verser le café. Grain argentique.",
  "SELF-ACCEPTANCE":"Miroir brisé. Visage partiel. Texte centré blanc sur noir.",
  INDEPENDENCE:"Two shot : côte à côte mais chacun dans sa propre lumière.",
  MONEY:"Appartement vide malgré le luxe. Plans larges. Contraste froid/chaud.",
  "SELF-PRESERVATION":"Porte qui se ferme. Côté intérieur. Silence puis le beat kick.",
  PEACE:"Écran de téléphone, message typé puis effacé. Plan rapproché doigts.",
  FRIENDSHIP:"Bar local, lumière jaune. Deux mecs qui rient sans regarder la caméra.",
  SITUATIONSHIP:"Main sur bras, retirée en public. POV caméra subjective. Inconfort.",
  REBELLION:"Jump cuts rapides. Typo explosive. Couleurs saturées. Énergie punk.",
  RISK:"Valise ouverte, passeport, billet. Mains tremblantes. Macro.",
  LONELINESS:"Penthouse vide, skyline derrière. Assis au sol. Lumière bleue froide.",
  GRIEF:"Chaussures de running. Compteur. S'arrête. 3h du mat. Static.",
  "DIGITAL DETOX":"Scroll infini, puis écran noir, reflet du visage. Poser le téléphone.",
  "SOCIAL MEDIA":"Ring light, vêtements éparpillés, sourire forcé derrière la caméra.",
  URBAN:"Filmé dans le métro ou le bus. Vraies personnes. Aucune mise en scène.",
  "PHONE ADDICTION":"Table de dîner. POV assiette. Téléphone à côté. L'autre personne floue.",
  HUMOR:"Cuts rapides comiques. Caméra shaky. Se moquer de soi sans filtre.",
  EGO:"Cuisine, vaisselle. Bras croisés. Text overlay split. Dialogue intérieur.",
  VULNERABILITY:"Chambre sombre. Assis au sol. 1 bougie. Texte blanc lent.",
  NOSTALGIA:"Footage grain VHS. Couleurs délavées. Rue pluvieuse. Années 90.",
  COURAGE:"Seuil de porte. Dehors lumineux. Dedans sombre. Silhouette de dos qui sort.",
  STAGNATION:"Même trajet, mêmes gestes, même canapé. Loop visuel. Ralenti.",
  HEALING:"Lumière naturelle. Fenêtre ouverte. Plante verte. Simplicité.",
  IMPERFECTION:"Backstage total. Erreurs gardées au montage. Café renversé.",
  "ANTI-HUSTLE":"Bureau. Fermer le laptop. S'allonger. Regarder le plafond. Sourire.",
  SACRIFICE:"Voiture. Nuit. Lumières qui défilent. Téléphone retourné. Silence.",
  DISHONESTY:"Parc. Café froid. Sourire en face. Yeux qui regardent ailleurs.",
};

// ─────────────────────────────────────────────────────────────────────────────
// NARRATIVE ARCS
// ─────────────────────────────────────────────────────────────────────────────
export const ARCS = [
  { id:"arc1", name:"ARC 1 — L'ISOLEMENT DORÉ", color:"#4ade80", period:"6–22 Avr", desc:"Tracks 01–06 : Avoir tout, ne rien ressentir. Le prix de l'ambition. La prison du succès.", tracks:[1,2,3,4,5,6] },
  { id:"arc2", name:"ARC 2 — LES BLESSURES", color:"#f472b6", period:"27 Avr–22 Mai", desc:"Tracks 07–15 : Relations toxiques, situationships, ego, amour choisi. Le coût humain.", tracks:[7,8,9,10,11,12,13,14,15] },
  { id:"arc3", name:"ARC 3 — LE MONDE EXTÉRIEUR", color:"#00e5ff", period:"25 Mai–5 Jun", desc:"Tracks 16–24 : Critique sociale, addiction aux écrans, réseaux vides, nostalgie urbaine.", tracks:[16,17,18,19,20,21,22,23,24] },
  { id:"arc4", name:"ARC 4 — LE RETOUR", color:"#6ee7b7", period:"8–22 Jun", desc:"Tracks 25–34 : Courage, guérison, ancrage. Choisir de rester. L'arc de la résolution.", tracks:[25,26,27,28,29,30,31,32,33,34] },
];

export const ALBUM_COVER_PROMPT = `VISIBLE TEXT REQUIRED: Large bold glowing text "GRAVITY AND GLASS" fills the top third in ultra-condensed neon-chrome 3D extruded letters, clearly legible. Bold glowing text "JCAY" is burned into the wet asphalt at center frame, readable. Text "NANOBANANA PRO 2" on a crumbling backlit billboard, sharp. — 1:1 square. IMAX 70mm, Zeiss Master Prime 28mm T1.9. Five hyper-attractive ethnically diverse characters: JCAY center (white spiky hair, dark round sunglasses, defined abs under mist), flanked by two sculpted women and two men in rain-soaked techwear. Above: a colossal glass ceiling explodes upward — razor shards ascending in inverted gravity. Camera at hip level, Dutch tilt 3°. Beauty dish 5600K, cold cyan rim 8000K, amber fill 2700K from below. 1/8000s. Cinematic teal-orange grade. Volumetric fog, UE5. Text "GRAVITY AND GLASS" and "JCAY" are clearly readable. 8K photorealistic.`;

// ─────────────────────────────────────────────────────────────────────────────
// PLATFORMS & FRAMEWORKS
// ─────────────────────────────────────────────────────────────────────────────
export const PLATFORMS = ["tiktok", "instagram", "facebook", "x", "linkedin"];

export const PLATFORM_ICONS = {
  tiktok: "T",
  instagram: "IG",
  facebook: "FB",
  x: "X",
  linkedin: "IN"
};

export const FRAMEWORKS = [
  {id: "AIDA", l:"AIDA"},
  {id: "PAS", l:"PAS"},
  {id: "BAB", l:"BAB"},
  {id: "HSL", l:"Hook-Story-Lesson"},
  {id: "MICRO", l:"Micro-AIDA"}
];

export const TONES = [
  {id:"brutal", l:"Brutal", icon:"!"},
  {id:"poetic", l:"Poetic", icon:"~"},
  {id:"cryptic", l:"Cryptic", icon:"?"},
  {id:"genz", l:"Gen-Z", icon:"z"}
];

export const DOW = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
export const MONTHS = [
  {name:"APRIL 2026",year:2026,month:3},
  {name:"MAY 2026",year:2026,month:4},
  {name:"JUNE 2026",year:2026,month:5}
];

export const DEFAULT_TASKS = [
  {id:'audio', label:'Audio Mastered'},
  {id:'cover', label:'Cover Art Ready'},
  {id:'video', label:'Video Shoot Done'},
  {id:'edit', label:'Video Edited'},
  {id:'dsp', label:'Uploaded to DSP'},
  {id:'social', label:'Socials Scheduled'}
];

// ─────────────────────────────────────────────────────────────────────────────
// CONNECTED ACCOUNTS (MOCK)
// ─────────────────────────────────────────────────────────────────────────────
export const MOCK_ACCOUNTS = [
  { id: 'tiktok-1', platform: 'tiktok', name: '@jcay_official', avatar: 'J', followers: 45200, connected: true },
  { id: 'ig-1', platform: 'instagram', name: '@jcay', avatar: 'J', followers: 32100, connected: true },
  { id: 'x-1', platform: 'x', name: '@jcaymusic', avatar: 'J', followers: 18700, connected: true },
  { id: 'fb-1', platform: 'facebook', name: 'JCAY Music', avatar: 'J', followers: 12300, connected: true },
  { id: 'li-1', platform: 'linkedin', name: 'JCAY', avatar: 'J', followers: 5400, connected: false },
  { id: 'yt-1', platform: 'youtube', name: 'JCAY', avatar: 'J', followers: 28900, connected: true },
];

// ─────────────────────────────────────────────────────────────────────────────
// INBOX MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────
export const MOCK_INBOX = [
  { id: 'm1', platform: 'tiktok', type: 'comment', user: '@dnb_head', avatar: 'D', text: 'This track is absolute fire. The drop at 0:45 hit me different.', time: '2m ago', sentiment: 'positive', read: false, trackRef: 'THE LONGER TABLE' },
  { id: 'm2', platform: 'instagram', type: 'dm', user: '@midnight.aesthetics', avatar: 'M', text: 'Hey JCAY! Would love to collab on a visualizer for your next drop. Been following since day one.', time: '15m ago', sentiment: 'positive', read: false },
  { id: 'm3', platform: 'x', type: 'mention', user: '@sarah_tunes', avatar: 'S', text: '@jcaymusic really capturing that 3am drive feeling perfectly. Need the full album yesterday.', time: '1h ago', sentiment: 'positive', read: true },
  { id: 'm4', platform: 'tiktok', type: 'comment', user: '@vibes.only', avatar: 'V', text: 'POV: you find JCAY at 2am and your whole playlist changes', time: '2h ago', sentiment: 'positive', read: true },
  { id: 'm5', platform: 'facebook', type: 'comment', user: 'Tom Richards', avatar: 'T', text: 'Saw you at Printworks last year. When\'s the next live show?', time: '3h ago', sentiment: 'neutral', read: false },
  { id: 'm6', platform: 'instagram', type: 'comment', user: '@house_daily', avatar: 'H', text: 'Don\'t scroll. This ID is everything. @jcay', time: '4h ago', sentiment: 'positive', read: true },
  { id: 'm7', platform: 'x', type: 'mention', user: '@ukf_official', avatar: 'U', text: 'New @jcaymusic incoming. If it\'s anything like the snippets... we\'re not ready.', time: '5h ago', sentiment: 'positive', read: true },
  { id: 'm8', platform: 'tiktok', type: 'comment', user: '@not.impressed', avatar: 'N', text: 'Sounds like every other deep house track tbh', time: '6h ago', sentiment: 'negative', read: false },
  { id: 'm9', platform: 'instagram', type: 'dm', user: '@djmag', avatar: 'DJ', text: 'Hi JCAY, we\'d love to feature you in our next emerging artists spotlight. Can we schedule a call?', time: '8h ago', sentiment: 'positive', read: false },
  { id: 'm10', platform: 'tiktok', type: 'comment', user: '@bass.culture', avatar: 'B', text: 'The production quality on this is insane. What DAW are you using?', time: '12h ago', sentiment: 'positive', read: true },
];

// ─────────────────────────────────────────────────────────────────────────────
// LISTENING MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────
export const MOCK_MENTIONS = [
  { source: 'Reddit', sub: 'r/DnB', text: 'Has anyone heard the new JCAY previews? The deep house x DnB fusion is unlike anything else right now.', sentiment: 'positive', volume: 234, time: '2h ago' },
  { source: 'Twitter/X', sub: 'Trending', text: '#JCAY trending in UK Music after snippet leak. Over 50k plays in 3 hours.', sentiment: 'positive', volume: 892, time: '4h ago' },
  { source: 'YouTube', sub: 'Comments', text: 'Multiple comments on the teaser video comparing JCAY to early Disclosure and Bicep.', sentiment: 'positive', volume: 156, time: '6h ago' },
  { source: 'TikTok', sub: 'FYP', text: '"JCAY type beat" searches up 340% this week. 12 creator videos using snippet audio.', sentiment: 'positive', volume: 1240, time: '1d ago' },
  { source: 'Blog', sub: 'Mixmag', text: 'Article: "5 Artists Redefining UK Electronic Music in 2026" — JCAY featured at #2.', sentiment: 'positive', volume: 45, time: '2d ago' },
];

export const MOCK_COMPETITORS = [
  { name: 'Fred again..', platform: 'All', followers: '4.2M', engagement: '8.2%', trend: 'up', recentPost: 'New album announcement with Instagram Reel — 2.1M views' },
  { name: 'Bicep', platform: 'All', followers: '1.8M', engagement: '6.5%', trend: 'stable', recentPost: 'Festival tour dates reveal — 890k likes' },
  { name: 'Skrillex', platform: 'All', followers: '28M', engagement: '3.1%', trend: 'down', recentPost: 'Studio session BTS on TikTok — 5.2M views' },
  { name: 'Disclosure', platform: 'All', followers: '3.5M', engagement: '5.8%', trend: 'up', recentPost: 'Collab tease with Khalid — 1.4M views' },
];
