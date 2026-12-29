// DIE AGAIN, SAINT feature function 18/70: roomGoal (pex i senis)
function roomGoal(kind) { return {boss:'Slay the guardian',shop:'Spend rose essence',secret:'Find the relic'}[kind]||'Reach the gate'; }
if (typeof module !== 'undefined') module.exports = roomGoal;
