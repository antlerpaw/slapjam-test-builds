// DIE AGAIN, SAINT feature function 12/70: dashCooldown (pex i senis)
function dashCooldown(level) { return Math.max(0.4,1.2-level*0.1); }
if (typeof module !== 'undefined') module.exports = dashCooldown;
