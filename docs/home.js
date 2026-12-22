/* index.html no longer uses this file. It stays for a while because browsers may still
   have an older copy of the page that asks for it. */

// Swaps one picture in the collage every few seconds.

var EVERY = 5000;
var pictures = ['neon', 'corridor', 'lantern', 'city', 'windmill', 'lanterns', 'alley', 'room'];

var tiles = document.querySelectorAll('.collage img');
var tile = 1;                  // which spot changes next
var next = tiles.length;       // which picture comes in next

function swap() {
  if (document.hidden) return;
  var src = 'assets/collage/' + pictures[next] + '.webp';
  var spot = tiles[tile];
  var img = new Image();
  img.onload = function () { spot.src = src; };   // only swap once it has loaded
  img.src = src;
  next = (next + 1) % pictures.length;
  tile = (tile + 1) % tiles.length;
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(swap, EVERY);
