// DIE AGAIN, SAINT feature function 9/70: deathLine (pex i senis)
function deathLine(deaths) { const L=['The bell rang. Again.','Ten seconds was almost enough.','The ghost takes notes.','Roses for the next life.'];return L[deaths%L.length]; }
if (typeof module !== 'undefined') module.exports = deathLine;
