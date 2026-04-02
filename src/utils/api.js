import { VB } from '../data/constants';
import { parseJSON } from './helpers';

// ─────────────────────────────────────────────────────────────────────────────
// API CALLS (Gemini 2.5)
// ─────────────────────────────────────────────────────────────────────────────
const apiCall = async (system, userMsg, useSearch = false, requireJson = true, schema = null) => {
  const apiKey = "";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ role: "user", parts: [{ text: userMsg }] }],
    systemInstruction: { parts: [{ text: system }] }
  };

  if (requireJson) {
    payload.generationConfig = { responseMimeType: "application/json" };
    if (schema) {
      payload.generationConfig.responseSchema = schema;
    }
  }

  if (useSearch) {
    payload.tools = [{ google_search: {} }];
  }

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errText}`);
      }
      const data = await res.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise(r => setTimeout(r, delays[attempt]));
    }
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA GENERATORS (FALLBACK)
// ─────────────────────────────────────────────────────────────────────────────
const getMockData = (type, track, platform = "", lang = "fr") => {
  const isFr = lang === "fr";
  if (type === "trends") return {
    _isMock: true,
    viralAngle: "POV: " + track.summary.split(".")[0],
    culturalMoment: `L'esthétique '${track.theme}' domine l'algorithme cette semaine.`,
    hookFormulas: [isFr ? "POV: Tu écoutes ça à 3h du mat..." : "POV: 3AM drives with this...", "Ne swipe pas si tu as déjà ressenti ça."],
    trendingFormats: ["Vlog esthétique rapide (flash cuts)", "Car ride POV nocturne", "Texte à l'écran sans parler"],
    compatibleAudio: ["Original audio - JCAY", "Sped up / Nightcore edit"],
    engagementTactics: ["Texte long à l'écran pour forcer la relecture", "Question clivante en légende", "Laisser la musique parler 5s avant le texte"],
    captionStrategy: "Très court, mystérieux, un seul hashtag bien ciblé.",
    competitorWatch: "Fred again.. et Bicep capitalisent sur cette vibe en ce moment.",
    trendingHashtags: `#${track.theme.toLowerCase().replace(/[^a-z0-9]/g, '')} #jcay #deephouse #ukdnb`
  };
  if (type === "post") return {
    _isMock: true,
    hookA: isFr ? `Arrête de scroller.` : `Stop the scroll.`,
    hookB: isFr ? "3h du mat." : "3AM thoughts.",
    body: isFr ? `J'ai écrit ${track.title} quand j'ai réalisé que ${track.keyLine.toLowerCase()}.\n\nC'est pas juste une track.\nC'est un morceau de verre dans la gorge.\n\n${track.theme}\nDeep House x DnB\nOutro: "${track.outro}"` : `I wrote ${track.title} when I realized that ${track.keyLine.toLowerCase()}.\n\nIt's not just a track.\nIt's a piece of glass in the throat.\n\n${track.theme}\nDeep House x DnB\nOutro: "${track.outro}"`,
    engagementQ: isFr ? "On se voit dans les commentaires ?" : "Drop a comment if you relate.",
    cta: isFr ? "Le lien est là où tu sais." : "Link in bio.",
    hashtags: `#jcay #${track.title.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
    targetAudience: isFr ? "Fans de DnB mélancolique, 18-35 ans, noctambules." : "Melancholic DnB fans, 18-35, night owls.",
    estimatedReach: platform === "tiktok" ? "100k - 500k" : "15k - 50k",
    score: "10/10",
    excellenceExplanation: [
      "Hook creates an immediate curiosity gap under 3 seconds.",
      "Text is highly scannable with intentional white space.",
      "Active voice and 80/20 rule perfectly applied."
    ]
  };
  if (type === "script") return {
    _isMock: true,
    duration: "30s", lang,
    hook: { visual: `Plan serré. ${(VB[track.theme] || '').split('.')[0]}`, text: `"${track.keyLine}"`, voiceover: "" },
    middle: { visual: `Rythme accéléré. ${track.summary.slice(0, 50)}...`, text: "", voiceover: "", beats: ["Kick", "Drop"] },
    transition: { visual: "Écran noir (0.5s)", text: "" },
    cta: { visual: `Typo JCAY en gros.`, text: "OUT NOW", call: "Listen" },
    captionOverlay: `Track: ${track.title}`, editingNotes: "Cuts très rapides sur le beat.", soundDesign: "Bruit de ville fondu avec l'intro."
  };
  if (type === "img") return {
    _isMock: true,
    midjourney: `Cinematic photography, ${VB[track.theme] || 'urban'}, dramatic lighting, 8k, photorealistic --ar 16:9 --style raw`,
    dalleStory: `A vertical smartphone wallpaper showing the concept of ${track.theme}. Cyberpunk urban style.`,
    instagram_cover: `Minimalist album cover art for ${track.title}, typography focused.`,
    tiktok_thumbnail: `Eye-catching split frame showing ${track.theme}.`,
    colorPalette: ["#00ffcc", "#020208", "#ffffff"],
    mood_keywords: [track.theme, "Urban", "Cinematic", "Raw", "Deep House"]
  };
  if (type === "dsp") return {
    _isMock: true,
    spotifyBio: `JCAY revient avec "${track.title}", un titre explorant ${track.theme} à travers un prisme Deep House / DnB.`,
    youtubeTitle: `JCAY - ${track.title} (Official Visualizer)`,
    youtubeDescription: `Listen to "${track.title}" by JCAY.\n\n${track.summary}\n\nFollow JCAY everywhere.`,
    distrokidNotes: `Deep House / Drum & Bass track focusing on ${track.theme}.`,
    pressOneLiner: `JCAY redéfinit la nuit urbaine avec "${track.title}".`,
    pitchBlurb: `Un titre taillé pour les playlists de nuit et de réflexion.`
  };
  if (type === "replies") return {
    _isMock: true,
    replies: [
      { comment: "This hits way too close to home", reply: "Wrote it for exactly this reason." },
      { comment: "The drop is absolutely insane.", reply: "Wait till you hear it live..." },
      { comment: "Need this on Spotify ASAP", reply: "It's coming. Soon." },
      { comment: "This aesthetic is everything.", reply: "Appreciate you witnessing the vision." },
      { comment: "Bro doesn't miss", reply: "Trying my best out here!" }
    ]
  };
  return null;
};

// ─────────────────────────────────────────────────────────────────────────────
// PUBLIC API
// ─────────────────────────────────────────────────────────────────────────────
export const fetchTrends = async (track) => {
  try {
    const raw = await apiCall(
      `You are a social media trend analyst. Search for CURRENT viral trends (2025-2026) for this music theme.`,
      `Search viral trends for a deep house x DnB track. Theme: ${track.theme}. Key lyric: "${track.keyLine}".`,
      true, false
    );
    const structured = await apiCall(
      `Extract trend intelligence into JSON format ONLY.`,
      `Based on this research: ${raw.slice(0, 3000)}\n\nExtract the trends.`,
      false, true
    );
    const res = parseJSON(structured);
    if (!res) throw new Error("Invalid JSON");
    return res;
  } catch (e) {
    console.error("fetchTrends error", e);
    return getMockData("trends", track);
  }
};

export const fetchPost = async (track, platform, lang, trend, tone = "brutal", framework = "AIDA") => {
  try {
    const tCtx = trend?.viralAngle ? `TREND: ${trend.viralAngle}. Hashtags: ${trend.trendingHashtags}` : "";
    const text = await apiCall(
      `You are a master social media copywriter for JCAY (Deep House x DnB artist). Tone: ${tone}. Platform: ${platform}. Lang: ${lang}. Framework: ${framework}. ${tCtx}`,
      `Track: "${track.title}". Theme: ${track.theme}. Key Lyric: "${track.keyLine}". Story: ${track.summary}. Outro: ${track.outro}.`,
      false, true
    );
    const res = parseJSON(text);
    if (!res) throw new Error("JSON failed");
    return res;
  } catch (e) {
    return getMockData("post", track, platform, lang);
  }
};

export const fetchVideoScript = async (track, lang) => {
  try {
    const text = await apiCall(
      `You write viral short-form video scripts.`,
      `Track: "${track.title}". Theme: ${track.theme}. Visual ref: ${VB[track.theme] || "urban"}. Write ${lang} script.`,
      false, true
    );
    const res = parseJSON(text);
    if (!res) throw new Error("JSON failed");
    return res;
  } catch (e) {
    return getMockData("script", track, "", lang);
  }
};

export const fetchImagePrompts = async (track) => {
  try {
    const text = await apiCall(
      `Generate AI image prompts.`,
      `Track: "${track.title}". Theme: ${track.theme}. Summary: ${track.summary}. Artist: JCAY (cyberpunk, urban).`,
      false, true
    );
    const res = parseJSON(text);
    if (!res) throw new Error("JSON failed");
    return res;
  } catch (e) {
    return getMockData("img", track);
  }
};

export const fetchDSPCopy = async (track) => {
  try {
    const text = await apiCall(
      `Write DSP release copy.`,
      `Artist: JCAY. Track: "${track.title}". Theme: ${track.theme}.`,
      false, true
    );
    const res = parseJSON(text);
    if (!res) throw new Error("JSON failed");
    return res;
  } catch (e) {
    return getMockData("dsp", track);
  }
};

export const fetchReplies = async (track, postBody) => {
  try {
    const text = await apiCall(
      `Write authentic social media comment replies.`,
      `Track: "${track.title}". Theme: ${track.theme}. Post: "${(postBody || "").slice(0, 100)}". Generate 5 comments and replies.`,
      false, true
    );
    const res = parseJSON(text);
    if (!res?.replies) throw new Error("JSON failed");
    return res;
  } catch (e) {
    return getMockData("replies", track);
  }
};
