// DIE AGAIN, SAINT feature function 47/70: tutorialHint (pex i senis)
function tutorialHint(step) { const H=['Drag to run.','SLASH the foe. Kills add time.','DASH through danger.','Grab keys. Death keeps them.'];return H[Math.min(step,H.length-1)]; }
if (typeof module !== 'undefined') module.exports = tutorialHint;
