// DIE AGAIN, SAINT feature function 29/70: trapDamage (pex i senis)
function trapDamage(kind) { return {spike:1,fire:2,void:3}[kind]||1; }
if (typeof module !== 'undefined') module.exports = trapDamage;
