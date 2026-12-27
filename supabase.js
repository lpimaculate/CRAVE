/* CRAVE cloud sync — Supabase Auth + private per-user data.
   The publishable key is designed for browser use. Table access is protected by RLS. */
(function () {
  "use strict";
  const SUPABASE_URL = "https://ctucsmicxhnpgpeqeiwj.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_dkbWYsgLQX3ya6JIkzUhPg_8w5Z5WM9";
  const KEYS = ["crave_cart", "crave_saved", "crave_profile", "crave_orders", "crave_theme", "crave_onboarded"];
  const status = () => document.getElementById("cloud-status");
  const authForm = () => document.getElementById("cloud-auth-form");
  const logoutButton = () => document.getElementById("cloud-logout");
  let client = null, currentUser = null, syncTimer = null, busy = false;

  function message(text, isError) {
    const node = status();
    if (node) { node.textContent = text; node.dataset.state = isError ? "error" : "ok"; }
  }
  function setSignedIn(user) {
    currentUser = user || null;
    const form = authForm(), out = logoutButton();
    if (form) form.hidden = !!currentUser;
    if (out) out.hidden = !currentUser;
    message(currentUser ? "Signed in as " + currentUser.email + ". Your CRAVE data syncs to this account." : "Sign in or create an account to sync your CRAVE data across devices.");
  }
  function localSnapshot() {
    const data = {};
    KEYS.forEach(key => {
      const value = localStorage.getItem(key);
      if (value !== null) data[key] = value;
    });
    return data;
  }
  async function saveCloud() {
    if (!client || !currentUser || busy) return;
    const { error } = await client.from("user_data").upsert({
      user_id: currentUser.id,
      data: localSnapshot(),
      updated_at: new Date().toISOString()
    }, { onConflict: "user_id" });
    if (error) message("Cloud save failed: " + error.message, true);
    else message("Signed in as " + currentUser.email + " · cloud data saved.");
  }
  function scheduleSave() {
    if (!currentUser || busy) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(saveCloud, 700);
  }
  async function hydrateFromCloud() {
    if (!client || !currentUser) return;
    busy = true;
    const { data, error } = await client.from("user_data").select("data").eq("user_id", currentUser.id).maybeSingle();
    if (error) {
      busy = false;
      message("Could not load cloud data: " + error.message, true);
      return;
    }
    if (!data) {
      busy = false;
      await saveCloud();
      return;
    }
    let changed = false;
    const remote = data.data || {};
    KEYS.forEach(key => {
      if (Object.prototype.hasOwnProperty.call(remote, key) && localStorage.getItem(key) !== remote[key]) {
        localStorage.setItem(key, remote[key]);
        changed = true;
      }
    });
    busy = false;
    if (changed) {
      message("Your CRAVE data was restored from the cloud. Refreshing…");
      location.reload();
    } else {
      message("Signed in as " + currentUser.email + " · your CRAVE data is up to date.");
    }
  }
  function installStorageSync() {
    const originalSet = Storage.prototype.setItem;
    const originalRemove = Storage.prototype.removeItem;
    Storage.prototype.setItem = function (key, value) {
      originalSet.call(this, key, value);
      if (this === localStorage && KEYS.includes(String(key))) scheduleSave();
    };
    Storage.prototype.removeItem = function (key) {
      originalRemove.call(this, key);
      if (this === localStorage && KEYS.includes(String(key))) scheduleSave();
    };
  }
  async function signIn(email, password) {
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    currentUser = data.user;
    setSignedIn(currentUser);
    await hydrateFromCloud();
  }
  async function signUp(email, password) {
    const { data, error } = await client.auth.signUp({ email, password });
    if (error) throw error;
    if (data.session && data.user) {
      currentUser = data.user;
      setSignedIn(currentUser);
      await saveCloud();
    } else {
      message("Account created. Check your email to confirm it, then sign in here.");
    }
  }
  async function signOut() {
    const { error } = await client.auth.signOut();
    if (error) throw error;
    setSignedIn(null);
    message("Signed out. This device's existing local copy remains available.");
  }
  function attachUI() {
    const form = authForm(), out = logoutButton();
    if (form) form.addEventListener("submit", async event => {
      event.preventDefault();
      const email = document.getElementById("cloud-email").value.trim();
      const password = document.getElementById("cloud-password").value;
      const action = event.submitter && event.submitter.value || "signin";
      if (!email || password.length < 6) { message("Enter a valid email and a password with at least 6 characters.", true); return; }
      const buttons = Array.from(form.querySelectorAll("button"));
      buttons.forEach(button => button.disabled = true);
      try {
        if (action === "signup") await signUp(email, password);
        else await signIn(email, password);
      } catch (error) {
        message(error.message || "Authentication failed. Please try again.", true);
      } finally {
        buttons.forEach(button => button.disabled = false);
      }
    });
    if (out) out.addEventListener("click", async () => {
      out.disabled = true;
      try { await signOut(); }
      catch (error) { message(error.message || "Could not sign out.", true); }
      finally { out.disabled = false; }
    });
  }
  async function start() {
    if (!window.supabase || !window.supabase.createClient) {
      message("Supabase library did not load. Check your internet connection and refresh.", true);
      return;
    }
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
    installStorageSync();
    attachUI();
    const { data, error } = await client.auth.getSession();
    if (error) message("Could not check your session: " + error.message, true);
    currentUser = data && data.session ? data.session.user : null;
    setSignedIn(currentUser);
    if (currentUser) await hydrateFromCloud();
    client.auth.onAuthStateChange((_event, session) => {
      const nextUser = session ? session.user : null;
      const changed = (currentUser && nextUser && currentUser.id !== nextUser.id) || (!currentUser && nextUser);
      currentUser = nextUser;
      setSignedIn(currentUser);
      if (changed) setTimeout(hydrateFromCloud, 0);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
