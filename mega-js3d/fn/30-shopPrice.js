// DIE AGAIN, SAINT feature function 30/70: shopPrice (pex i senis)
function shopPrice(item) { return {heart:30,clock:40,shield:35}[item]||25; }
if (typeof module !== 'undefined') module.exports = shopPrice;
