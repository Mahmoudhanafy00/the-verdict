// Anonymous voter token, stored in the browser. It is NOT a real identity.
function getVoterToken() {
  const KEY = 'verdict_voter_token';
  let token = null;
  try { token = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }
  if (!token) {
    token = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : 'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 12);
    try { localStorage.setItem(KEY, token); } catch (e) { /* ignore */ }
  }
  return token;
}
