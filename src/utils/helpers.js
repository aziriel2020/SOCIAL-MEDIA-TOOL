export const hex2rgb = h => {
  if (!h) return "0,255,204";
  const c = h.replace("#", "");
  return `${parseInt(c.slice(0, 2), 16)},${parseInt(c.slice(2, 4), 16)},${parseInt(c.slice(4, 6), 16)}`;
};

export const copyToClipboard = (text) => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return fallbackCopy(text);
};

const fallbackCopy = (text) => {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) { /* noop */ }
  document.body.removeChild(ta);
  return Promise.resolve();
};

export const exportICS = (tracks) => {
  let ics = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//JCAY//GRAVITY AND GLASS//EN\n";
  tracks.forEach(t => {
    if (!t.scheduledDate) return;
    const [y, m, d] = t.scheduledDate.split("-");
    ics += `BEGIN:VEVENT\nDTSTART;VALUE=DATE:${y}${m}${d}\nSUMMARY:JCAY - Release #${t.num} ${t.title}\nDESCRIPTION:${t.theme} - ${t.summary}\nEND:VEVENT\n`;
  });
  ics += "END:VCALENDAR";
  downloadFile(ics, "JCAY_GRAVITY_AND_GLASS_Schedule.ics", "text/calendar");
};

export const downloadFile = (content, filename, mime = "text/plain") => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type: mime }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
};

export const formatNumber = (n) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
};

export const getStatusBg = (status, color) =>
  status === "posted" ? "#22c55e" : status === "ready" ? color : "rgba(255,255,255,0.07)";

export const getStatusFg = (status) =>
  status === "draft" ? "rgba(255,255,255,0.4)" : "#000";

export const parseJSON = text => {
  if (!text) return null;
  try { return JSON.parse(text); }
  catch (e) {
    try {
      const m = text.match(/\{[\s\S]*\}/);
      if (m) return JSON.parse(m[0]);
    } catch (e2) { /* noop */ }
    return null;
  }
};

export const generateId = () => Math.random().toString(36).slice(2, 10);

export const debounce = (fn, ms = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
};

export const timeAgo = (date) => {
  const now = new Date();
  const d = new Date(date);
  const diff = Math.floor((now - d) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};
