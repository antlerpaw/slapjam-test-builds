// DIE AGAIN, SAINT feature function 46/70: deathCause (pex i senis)
function deathCause(cause) { return {time:'The bell took her.',foe:'Slain in the temple.',boss:'The guardian prevails.'}[cause]||'She died.'; }
if (typeof module !== 'undefined') module.exports = deathCause;
