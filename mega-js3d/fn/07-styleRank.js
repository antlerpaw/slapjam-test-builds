// DIE AGAIN, SAINT feature function 7/70: styleRank (pex i senis)
function styleRank(combo) { return combo>=30?'SSS':combo>=22?'SS':combo>=15?'S':combo>=10?'A':combo>=6?'B':combo>=3?'C':'D'; }
if (typeof module !== 'undefined') module.exports = styleRank;
