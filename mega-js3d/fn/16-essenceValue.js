// DIE AGAIN, SAINT feature function 16/70: essenceValue (pex i senis)
function essenceValue(kind) { return {rose:3,essence:11,chest:8}[kind]||1; }
if (typeof module !== 'undefined') module.exports = essenceValue;
