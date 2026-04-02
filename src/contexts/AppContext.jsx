import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { useStickyState } from '../hooks/useStickyState';
import { TRACKS } from '../data/tracks';
import { TC } from '../data/constants';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [posts, setPosts] = useStickyState({}, "jcay_posts");
  const [trends, setTrends] = useStickyState({}, "jcay_trends");
  const [scripts, setScripts] = useStickyState({}, "jcay_scripts");
  const [imgPrompts, setImgP] = useStickyState({}, "jcay_img");
  const [dspCopy, setDSP] = useStickyState({}, "jcay_dsp");
  const [replies, setReplies] = useStickyState({}, "jcay_replies");
  const [stats, setStats] = useStickyState({}, "jcay_stats");
  const [statuses, setStatuses] = useStickyState({}, "jcay_statuses");
  const [tasks, setTasks] = useStickyState({}, "jcay_tasks");
  const [teamNotes, setTeamNotes] = useStickyState({}, "jcay_teamNotes");
  const [connectedAccounts, setConnectedAccounts] = useStickyState([], "jcay_accounts");
  const [inboxMessages, setInboxMessages] = useStickyState([], "jcay_inbox");
  const [brandVoice, setBrandVoice] = useStickyState(null, "jcay_brandVoice");
  const [scheduledPosts, setScheduledPosts] = useStickyState([], "jcay_scheduled");
  const [mediaLibrary, setMediaLibrary] = useStickyState([], "jcay_media");
  const [campaigns, setCampaigns] = useStickyState([], "jcay_campaigns");
  const [listeningStreams, setListeningStreams] = useStickyState([], "jcay_listening");
  const [teamMembers, setTeamMembers] = useStickyState([
    { id: 'owner', name: 'JCAY', role: 'Owner', email: 'jcay@gravityandglass.com', avatar: 'J' }
  ], "jcay_team");
  const [approvalQueue, setApprovalQueue] = useStickyState([], "jcay_approvals");
  const [adCampaigns, setAdCampaigns] = useStickyState([], "jcay_ads");
  const [settings, setSettings] = useStickyState({
    darkMode: true,
    language: 'fr',
    timezone: 'Europe/London',
    notifications: true,
    autoPublish: false,
    gdprCompliance: true,
    accessibilityCheck: true,
  }, "jcay_settings");
  const [loading, setLoading] = useState({});

  const setLoad = useCallback((key, val) => setLoading(l => ({ ...l, [key]: val })), []);
  const isLoad = useCallback((key) => !!loading[key], [loading]);

  const cycleStatus = useCallback((id) => {
    const order = ["draft", "ready", "posted"];
    setStatuses(s => ({ ...s, [id]: order[(order.indexOf(s[id] || "draft") + 1) % 3] }));
  }, [setStatuses]);

  const toggleTask = useCallback((trackId, taskId) => {
    setTasks(p => {
      const trackTasks = p[trackId] || {};
      return { ...p, [trackId]: { ...trackTasks, [taskId]: !trackTasks[taskId] } };
    });
  }, [setTasks]);

  const updateStat = useCallback((id, pl, field, val) => {
    setStats(s => ({
      ...s, [id]: { ...(s[id] || {}), [pl]: { ...((s[id] || {})[pl] || {}), [field]: Number(val) || 0 } }
    }));
  }, [setStats]);

  const getTotalViews = useCallback((id) => {
    const s = stats[id] || {};
    return Object.values(s).reduce((acc, pl) => acc + (pl.views || 0), 0);
  }, [stats]);

  const dateMap = useMemo(() => {
    const m = {};
    TRACKS.forEach(t => { m[t.scheduledDate] = t; });
    return m;
  }, []);

  const themes = useMemo(() => [...new Set(TRACKS.map(t => t.theme))], []);

  const postedCount = useMemo(() => TRACKS.filter(t => statuses[t.id] === "posted").length, [statuses]);
  const readyCount = useMemo(() => TRACKS.filter(t => statuses[t.id] === "ready").length, [statuses]);
  const draftCount = useMemo(() => TRACKS.filter(t => !statuses[t.id] || statuses[t.id] === "draft").length, [statuses]);
  const totalViews = useMemo(() => TRACKS.reduce((acc, t) => acc + getTotalViews(t.id), 0), [getTotalViews]);

  const value = useMemo(() => ({
    posts, setPosts, trends, setTrends, scripts, setScripts,
    imgPrompts, setImgP, dspCopy, setDSP, replies, setReplies,
    stats, setStats, statuses, setStatuses, tasks, setTasks,
    teamNotes, setTeamNotes, connectedAccounts, setConnectedAccounts,
    inboxMessages, setInboxMessages, brandVoice, setBrandVoice,
    scheduledPosts, setScheduledPosts, mediaLibrary, setMediaLibrary,
    campaigns, setCampaigns, listeningStreams, setListeningStreams,
    teamMembers, setTeamMembers, approvalQueue, setApprovalQueue,
    adCampaigns, setAdCampaigns, settings, setSettings,
    loading, setLoad, isLoad,
    cycleStatus, toggleTask, updateStat, getTotalViews,
    dateMap, themes, postedCount, readyCount, draftCount, totalViews,
  }), [
    posts, trends, scripts, imgPrompts, dspCopy, replies,
    stats, statuses, tasks, teamNotes, connectedAccounts,
    inboxMessages, brandVoice, scheduledPosts, mediaLibrary,
    campaigns, listeningStreams, teamMembers, approvalQueue,
    adCampaigns, settings, loading,
    cycleStatus, toggleTask, updateStat, getTotalViews,
    dateMap, themes, postedCount, readyCount, draftCount, totalViews,
    setLoad, isLoad,
    setPosts, setTrends, setScripts, setImgP, setDSP, setReplies,
    setStats, setStatuses, setTasks, setTeamNotes, setConnectedAccounts,
    setInboxMessages, setBrandVoice, setScheduledPosts, setMediaLibrary,
    setCampaigns, setListeningStreams, setTeamMembers, setApprovalQueue,
    setAdCampaigns, setSettings,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
