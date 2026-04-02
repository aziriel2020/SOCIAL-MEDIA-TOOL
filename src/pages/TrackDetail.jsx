import React, { useState, useCallback } from 'react';
import { useApp } from '../contexts/AppContext';
import { TC, PLATFORMS, FRAMEWORKS, TONES, DEFAULT_TASKS, VB } from '../data/constants';
import { Card, Btn, SectionTitle, TabBar, MockWarning, Badge } from '../components/UI';
import { hex2rgb, copyToClipboard } from '../utils/helpers';
import { fetchTrends, fetchPost, fetchVideoScript, fetchImagePrompts, fetchDSPCopy, fetchReplies } from '../utils/api';

const TABS = [
  ["posts", "POSTS"], ["trends", "TRENDS"], ["script", "SCRIPT"], ["images", "VISUALS"],
  ["dsp", "DSP"], ["replies", "REPLIES"], ["analytics", "STATS"], ["tasks", "TASKS"], ["workspace", "WORKSPACE"]
];

export default function TrackDetail({ track, onClose }) {
  const {
    posts, setPosts, trends, setTrends, scripts, setScripts, imgPrompts, setImgP,
    dspCopy, setDSP, replies, setReplies, stats, statuses, tasks, teamNotes,
    setTeamNotes, loading, setLoad, isLoad, cycleStatus, toggleTask, updateStat
  } = useApp();

  const [tab, setTab] = useState("posts");
  const [lang, setLang] = useState("fr");
  const [plat, setPlat] = useState("tiktok");
  const [tone, setTone] = useState("brutal");
  const [fw, setFw] = useState("AIDA");
  const [copied, setCopied] = useState(null);

  const tr = track;
  const col = TC[tr.theme] || "#00ffcc";
  const rgb = hex2rgb(col);

  const copy = (text, key) => {
    copyToClipboard(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const run = useCallback(async (key, fn, setter) => {
    if (isLoad(key)) return;
    setLoad(key, true);
    try { const r = await fn(); if (r) setter(r); } catch (e) { console.error(key, e); }
    setLoad(key, false);
  }, [isLoad, setLoad]);

  const renderPosts = () => {
    const curPost = ((posts[tr.id] || {})[plat] || {})[lang];
    const postKey = `${tr.id}-${plat}-${lang}`;
    const ld = isLoad(`post-${postKey}`);
    const allText = curPost ? [curPost.hookA, "", curPost.body, "", curPost.engagementQ, "", curPost.cta, "", curPost.hashtags].join("\n") : "";

    return (
      <div style={{ display: "grid", gap: 16 }}>
        <MockWarning isMock={curPost?._isMock} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {PLATFORMS.map(p => <Btn key={p} small accent={plat === p ? col : null} onClick={() => setPlat(p)}>{p.toUpperCase()}</Btn>)}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["fr", "en"].map(l => <Btn key={l} small accent={lang === l ? col : null} onClick={() => setLang(l)}>{l.toUpperCase()}</Btn>)}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", background: "rgba(255,255,255,0.02)", padding: 12, borderRadius: 6 }}>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', alignSelf: 'center' }}>TONE:</span>
          {TONES.map(t => <Btn key={t.id} small accent={tone === t.id ? col : null} onClick={() => setTone(t.id)}>{t.l}</Btn>)}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", background: "rgba(255,255,255,0.02)", padding: 12, borderRadius: 6 }}>
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', alignSelf: 'center' }}>FRAMEWORK:</span>
          {FRAMEWORKS.map(f => <Btn key={f.id} small accent={fw === f.id ? col : null} onClick={() => setFw(f.id)}>{f.l}</Btn>)}
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {!curPost && <Btn accent={col} onClick={() => run(`post-${postKey}`, () => fetchPost(tr, plat, lang, trends[tr.id], tone, fw), r => setPosts(p => ({ ...p, [tr.id]: { ...(p[tr.id] || {}), [plat]: { ...((p[tr.id] || {})[plat] || {}), [lang]: r } } })))}>{ld ? "GENERATING..." : `GENERATE (${fw})`}</Btn>}
          {curPost && <Btn onClick={() => copy(allText, postKey)} accent={col}>{copied === postKey ? "COPIED" : "COPY ALL"}</Btn>}
          {curPost && <Btn onClick={() => { setPosts(p => { const n = { ...p }; if (n[tr.id]?.[plat]?.[lang]) delete n[tr.id][plat][lang]; return n; }); }}>REGENERATE</Btn>}
        </div>
        {curPost && (
          <div style={{ display: 'grid', gap: 12 }}>
            <Card accent={col} style={{ border: `1px solid ${col}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: col }}>ALGORITHM OPTIMIZED</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Target: {curPost.targetAudience}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: '#fff' }}>{curPost.score || "10/10"}</div>
                  <div style={{ fontSize: 10, color: '#00ffcc', fontWeight: 'bold' }}>{curPost.estimatedReach} potential views</div>
                </div>
              </div>
              {(curPost.excellenceExplanation || []).map((r, i) => (
                <div key={i} style={{ fontSize: 12, display: 'flex', gap: 8, color: '#fff', marginTop: 8 }}>
                  <span style={{ color: col }}>+</span><span>{r}</span>
                </div>
              ))}
            </Card>
            <Card accent={col}>
              <SectionTitle color={col}>HOOKS (A/B)</SectionTitle>
              <div style={{ background: "rgba(0,0,0,0.3)", padding: 12, borderRadius: 4, fontSize: 13, fontWeight: 'bold', marginBottom: 8 }}>A: {curPost.hookA}</div>
              <div style={{ background: "rgba(0,0,0,0.3)", padding: 12, borderRadius: 4, fontSize: 13, fontWeight: 'bold' }}>B: {curPost.hookB}</div>
            </Card>
            <Card><SectionTitle color={col}>BODY</SectionTitle><div style={{ fontSize: 13, whiteSpace: 'pre-line', lineHeight: 1.8 }}>{curPost.body}</div></Card>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Card accent="#facc15"><SectionTitle color="#facc15">ENGAGEMENT</SectionTitle><div style={{ fontSize: 12, fontStyle: 'italic' }}>{curPost.engagementQ}</div></Card>
              <Card><SectionTitle color={col}>CTA</SectionTitle><div style={{ fontSize: 12 }}>{curPost.cta}</div></Card>
            </div>
            <Card><SectionTitle color={col}>HASHTAGS</SectionTitle><div style={{ fontSize: 11, color: col }}>{curPost.hashtags}</div></Card>
          </div>
        )}
      </div>
    );
  };

  const renderTrends = () => {
    const trend = trends[tr.id];
    const ld = isLoad(`trend-${tr.id}`);
    return (
      <div style={{ display: "grid", gap: 14 }}>
        <MockWarning isMock={trend?._isMock} />
        {!trend && <Btn accent="#facc15" onClick={() => run(`trend-${tr.id}`, () => fetchTrends(tr), r => setTrends(p => ({ ...p, [tr.id]: r })))}>{ld ? "SCANNING..." : "ANALYZE CURRENT TRENDS"}</Btn>}
        {trend && (
          <div style={{ display: 'grid', gap: 12 }}>
            <Card accent="#facc15"><SectionTitle color="#facc15" flexRight={<Btn small onClick={() => setTrends(p => { const n = { ...p }; delete n[tr.id]; return n; })}>RESCAN</Btn>}>VIRAL ANGLE</SectionTitle><div style={{ fontSize: 13 }}>{trend.viralAngle}</div></Card>
            <Card><SectionTitle color={col}>CULTURAL MOMENT</SectionTitle><div style={{ fontSize: 12 }}>{trend.culturalMoment}</div></Card>
            <Card><SectionTitle color={col}>TRENDING HOOKS</SectionTitle>{(trend.hookFormulas || []).map((h, i) => <div key={i} style={{ fontSize: 12, padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>{h}</div>)}</Card>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Card><SectionTitle color={col}>FORMATS</SectionTitle>{(trend.trendingFormats || []).map((f, i) => <div key={i} style={{ fontSize: 11, marginBottom: 4 }}>- {f}</div>)}</Card>
              <Card><SectionTitle color={col}>AUDIOS</SectionTitle>{(trend.compatibleAudio || []).map((a, i) => <div key={i} style={{ fontSize: 11, marginBottom: 4 }}>- {a}</div>)}</Card>
            </div>
            <Card><SectionTitle color={col}>HASHTAGS</SectionTitle><div style={{ fontSize: 12, color: col }}>{trend.trendingHashtags}</div></Card>
          </div>
        )}
      </div>
    );
  };

  const renderScript = () => {
    const key = `script-${tr.id}-${lang}`;
    const sc = (scripts[tr.id] || {})[lang];
    const ld = isLoad(key);
    return (
      <div style={{ display: "grid", gap: 14 }}>
        <MockWarning isMock={sc?._isMock} />
        <div style={{ display: "flex", gap: 8 }}>
          {["fr", "en"].map(l => <Btn key={l} small accent={lang === l ? col : null} onClick={() => setLang(l)}>{l.toUpperCase()}</Btn>)}
          <Btn accent={col} onClick={() => run(key, () => fetchVideoScript(tr, lang), r => setScripts(p => ({ ...p, [tr.id]: { ...(p[tr.id] || {}), [lang]: r } })))}>{ld ? "WRITING..." : "GENERATE SCRIPT (30s)"}</Btn>
        </div>
        {sc && (
          <div style={{ display: 'grid', gap: 10 }}>
            {[
              { k: "hook", l: "0-3S : HOOK", c: "#facc15" },
              { k: "middle", l: "3-22S : BODY", c: col },
              { k: "transition", l: "22-26S : TRANSITION", c: "#94a3b8" },
              { k: "cta", l: "26-30S : CTA", c: "#22c55e" },
            ].map(({ k, l, c }) => {
              if (!sc[k]) return null;
              return (
                <Card key={k} style={{ borderLeft: `4px solid ${c}` }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: c, marginBottom: 8 }}>{l}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div><div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>VISUAL</div><div style={{ fontSize: 12 }}>{sc[k].visual}</div></div>
                    <div><div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>TEXT / VO</div><div style={{ fontSize: 12, fontWeight: 'bold' }}>{sc[k].text}</div></div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderImages = () => {
    const ip = imgPrompts[tr.id];
    const ld = isLoad(`img-${tr.id}`);
    return (
      <div style={{ display: "grid", gap: 14 }}>
        <MockWarning isMock={ip?._isMock} />
        {tr.grokPrompt && (
          <Card accent="#facc15" style={{ borderLeft: "4px solid #facc15" }}>
            <SectionTitle color="#facc15" flexRight={<Btn small accent="#facc15" onClick={() => copy(tr.grokPrompt, 'grok')}>{copied === 'grok' ? 'COPIED' : 'COPY PROMPT'}</Btn>}>
              GROK IMAGINE V6 PROMPT (OFFICIAL)
            </SectionTitle>
            <div style={{ fontSize: 11, fontFamily: "monospace", color: "rgba(255,255,255,0.8)", lineHeight: 1.5, maxHeight: 120, overflow: 'auto' }}>{tr.grokPrompt}</div>
          </Card>
        )}
        <Btn accent={col} onClick={() => run(`img-${tr.id}`, () => fetchImagePrompts(tr), r => setImgP(p => ({ ...p, [tr.id]: r })))}>{ld ? "GENERATING..." : "GENERATE ALT PROMPTS (MJ/DALLE)"}</Btn>
        {ip && (
          <div style={{ display: 'grid', gap: 12 }}>
            <Card accent="#c084fc"><SectionTitle color="#c084fc" flexRight={<Btn small onClick={() => copy(ip.midjourney, 'mj')}>{copied === 'mj' ? 'Copied' : 'Copy'}</Btn>}>MIDJOURNEY V6</SectionTitle><div style={{ fontSize: 12, fontFamily: "monospace" }}>{ip.midjourney}</div></Card>
            <Card accent="#f472b6"><SectionTitle color="#f472b6" flexRight={<Btn small onClick={() => copy(ip.dalleStory, 'dalle')}>{copied === 'dalle' ? 'Copied' : 'Copy'}</Btn>}>DALL-E 3</SectionTitle><div style={{ fontSize: 12, fontFamily: "monospace" }}>{ip.dalleStory}</div></Card>
            <div style={{ display: 'flex', gap: 10 }}>
              {ip.colorPalette?.map((c, i) => <div key={i} style={{ width: 40, height: 40, background: c, borderRadius: 4, border: "1px solid rgba(255,255,255,0.2)" }} title={c} />)}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderDSP = () => {
    const d = dspCopy[tr.id];
    const ld = isLoad(`dsp-${tr.id}`);
    return (
      <div style={{ display: "grid", gap: 14 }}>
        <MockWarning isMock={d?._isMock} />
        <Btn accent={col} onClick={() => run(`dsp-${tr.id}`, () => fetchDSPCopy(tr), r => setDSP(p => ({ ...p, [tr.id]: r })))}>{ld ? "GENERATING..." : "GENERATE DSP/YT COPY"}</Btn>
        {d && (
          <div style={{ display: 'grid', gap: 12 }}>
            <Card><SectionTitle color={col} flexRight={<Btn small onClick={() => copy(d.youtubeTitle, 'yt')}>Copy</Btn>}>YOUTUBE TITLE</SectionTitle><div style={{ fontSize: 14, fontWeight: 'bold' }}>{d.youtubeTitle}</div></Card>
            <Card><SectionTitle color={col}>YOUTUBE DESC</SectionTitle><div style={{ fontSize: 12, whiteSpace: 'pre-line' }}>{d.youtubeDescription}</div></Card>
            <Card accent="#22c55e"><SectionTitle color="#22c55e">SPOTIFY BIO</SectionTitle><div style={{ fontSize: 12 }}>{d.spotifyBio}</div></Card>
            <Card><SectionTitle color={col}>PLAYLIST PITCH</SectionTitle><div style={{ fontSize: 12 }}>{d.pitchBlurb}</div></Card>
          </div>
        )}
      </div>
    );
  };

  const renderReplies = () => {
    const rp = replies[tr.id];
    const ld = isLoad(`replies-${tr.id}`);
    const curPost = ((posts[tr.id] || {})[plat] || {})[lang];
    return (
      <div style={{ display: "grid", gap: 14 }}>
        <MockWarning isMock={rp?._isMock} />
        <Btn accent={col} onClick={() => run(`replies-${tr.id}`, () => fetchReplies(tr, curPost?.body), r => setReplies(p => ({ ...p, [tr.id]: r })))}>{ld ? "GENERATING..." : "GENERATE FAN REPLIES"}</Btn>
        {rp?.replies?.map((item, i) => (
          <Card key={i}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontStyle: 'italic', marginBottom: 8 }}>Fan: "{item.comment}"</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <Badge color={col}>JCAY</Badge>
              <div style={{ fontSize: 13, flex: 1 }}>{item.reply}</div>
              <Btn small onClick={() => copy(item.reply, `r${i}`)}>{copied === `r${i}` ? "OK" : "Copy"}</Btn>
            </div>
          </Card>
        ))}
      </div>
    );
  };

  const renderStats = () => (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Enter real performance data to feed the global dashboard.</div>
      {["tiktok", "instagram", "facebook", "x", "linkedin"].map(p => {
        const s = (stats[tr.id] || {})[p] || {};
        return (
          <Card key={p} accent={col}>
            <SectionTitle color={col}>{p.toUpperCase()}</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: 10 }}>
              {[["views", "Views"], ["likes", "Likes"], ["saves", "Saves"], ["comments", "Comments"]].map(([f, l]) => (
                <div key={f}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{l}</div>
                  <input type="number" value={s[f] || ""} onChange={e => updateStat(tr.id, p, f, e.target.value)}
                    style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: `1px solid rgba(${rgb},0.3)`, color: '#fff', padding: 8, borderRadius: 4, fontFamily: 'monospace' }} placeholder="0" />
                </div>
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );

  const renderTasks = () => {
    const tks = tasks[tr.id] || {};
    const completed = DEFAULT_TASKS.filter(t => tks[t.id]).length;
    const pct = Math.round((completed / DEFAULT_TASKS.length) * 100);
    return (
      <div style={{ display: "grid", gap: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Track progress</span>
          <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, color: col }}>{pct}%</span>
        </div>
        <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
          <div style={{ height: 6, width: `${pct}%`, background: col, borderRadius: 3, transition: 'width 0.3s' }} />
        </div>
        {DEFAULT_TASKS.map(task => (
          <label key={task.id} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.02)', padding: 14, borderRadius: 6, border: `1px solid ${tks[task.id] ? col : 'rgba(255,255,255,0.05)'}`, cursor: 'pointer' }}>
            <input type="checkbox" checked={!!tks[task.id]} onChange={() => toggleTask(tr.id, task.id)} style={{ accentColor: col, width: 18, height: 18 }} />
            <span style={{ fontSize: 12, color: tks[task.id] ? '#fff' : 'rgba(255,255,255,0.5)', textDecoration: tks[task.id] ? 'line-through' : 'none' }}>{task.label}</span>
          </label>
        ))}
      </div>
    );
  };

  const renderWorkspace = () => {
    const notes = teamNotes[tr.id] || "";
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
          <b>Collaboration Workspace</b> — Leave strategic notes for yourself or the team. Auto-saved.
        </div>
        <textarea value={notes} onChange={e => setTeamNotes(p => ({ ...p, [tr.id]: e.target.value }))}
          placeholder="Ex: @VideoTeam - Use the hook visual at 0:15 for the TikTok Reel."
          style={{ minHeight: 250, background: 'rgba(0,0,0,0.4)', border: `1px solid rgba(${rgb},0.3)`, borderRadius: 8, color: '#fff', padding: 16, fontFamily: "'Space Mono',monospace", fontSize: 13, resize: 'vertical', outline: 'none' }} />
      </div>
    );
  };

  const tabContent = {
    posts: renderPosts,
    trends: renderTrends,
    script: renderScript,
    images: renderImages,
    dsp: renderDSP,
    replies: renderReplies,
    analytics: renderStats,
    tasks: renderTasks,
    workspace: renderWorkspace,
  };

  const st = statuses[tr.id] || "draft";
  const sBg = s => s === "posted" ? "#22c55e" : s === "ready" ? col : "rgba(255,255,255,0.07)";
  const sFg = s => s === "draft" ? "rgba(255,255,255,0.4)" : "#000";

  return (
    <div style={{ position: "fixed", inset: 0, background: "#020208", zIndex: 500, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: 20, borderBottom: `1px solid rgba(${rgb},0.2)`, background: `rgba(${rgb},0.03)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>#{tr.num} · {tr.scheduledDate}</span>
              <span style={{ fontSize: 10, color: col }}>{tr.theme}</span>
              <span onClick={() => cycleStatus(tr.id)} style={{ fontSize: 9, background: sBg(st), color: sFg(st), padding: "2px 6px", borderRadius: 4, cursor: 'pointer' }}>{st.toUpperCase()}</span>
            </div>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: "#fff", lineHeight: 1.1 }}>{tr.title}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontStyle: 'italic', marginTop: 6 }}>"{tr.keyLine}"</div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", width: 36, height: 36, borderRadius: 8, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", cursor: 'pointer', flexShrink: 0 }}>X</button>
        </div>
        <div style={{ marginTop: 20 }}>
          <TabBar tabs={TABS} active={tab} onChange={setTab} color={col} />
        </div>
      </div>
      <div style={{ padding: 20, overflowY: "auto", flex: 1 }}>
        {tabContent[tab]?.()}
      </div>
    </div>
  );
}
