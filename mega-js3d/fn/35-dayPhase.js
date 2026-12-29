// DIE AGAIN, SAINT feature function 35/70: dayPhase (pex i senis)
function dayPhase(hour) { return hour<6?'night':hour<12?'dawn':hour<18?'day':'dusk'; }
if (typeof module !== 'undefined') module.exports = dayPhase;
