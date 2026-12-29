// DIE AGAIN, SAINT feature function 4/70: heartbeatRate (pex i senis)
function heartbeatRate(t) { return t<=2?2.5:t<=5?1.5:1; }
if (typeof module !== 'undefined') module.exports = heartbeatRate;
