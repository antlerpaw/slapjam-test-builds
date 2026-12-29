// DIE AGAIN, SAINT feature function 3/70: timerState (pex i senis)
function timerState(t) { return t>5?'green':t>2?'yellow':'red'; }
if (typeof module !== 'undefined') module.exports = timerState;
