// DIE AGAIN, SAINT feature function 64/70: soundCue (pex i senis)
function soundCue(event) { return {kill:'tick',death:'bell',win:'chime'}[event]||'none'; }
if (typeof module !== 'undefined') module.exports = soundCue;
