(function () {
  // Change these to your friends' photo file names. Add or remove lines as needed.
  var PHOTOS = [
    'friend1.jpeg',
    'friend2.jpeg',
    'friend3.jpeg',
    'friend4.jpeg',
    'friend5.jpeg',
    'friend6.jpeg',
    'friend7.jpeg',
    'friend8.jpeg',
    'friend9.jpeg',
    'friend10.jpeg',
  ];

  // Keep only one wish
  var next = document.getElementById('nextWishBtn');
  if (next) next.remove();

  var style = document.createElement('style');
  style.textContent =
    '.friend-slide{display:block;width:clamp(110px,22vh,180px);aspect-ratio:1;margin:12px auto 0;padding:0;' +
    'border:3px solid #ffd97d;border-radius:18px;overflow:hidden;cursor:pointer;background:none}' +
    '.wish-card.visible .friend-slide{pointer-events:auto}' +
    '.friend-slide img{width:100%;height:100%;object-fit:cover;display:block;transition:opacity .5s}' +
    '.photo-view{position:fixed;inset:0;z-index:40;display:none;align-items:center;' +
    'justify-content:center;background:rgba(8,10,30,.88);padding:20px;cursor:pointer}' +
    '.photo-view img{max-width:100%;max-height:100%;border:8px solid #fffaf2;border-radius:12px}';
  document.head.appendChild(style);

  var view = document.createElement('div');
  view.className = 'photo-view';
  var big = document.createElement('img');
  view.appendChild(big);
  document.body.appendChild(view);
  view.onclick = function () { view.style.display = 'none'; };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') view.style.display = 'none';
  });

  var SECONDS = 3; // time each photo stays on screen

  var slide = document.createElement('button');
  slide.type = 'button';
  slide.className = 'friend-slide';
  var img = document.createElement('img');
  img.alt = 'Photo of a friend';
  slide.appendChild(img);

  var actions = document.querySelector('.wish-actions');
  actions.parentNode.insertBefore(slide, actions);

  // Load the photos first and skip any that are missing
  var ready = [];
  var current = 0;
  PHOTOS.forEach(function (src) {
    var test = new Image();
    test.onload = function () {
      ready.push(src);
      ready.sort(function (a, b) { return PHOTOS.indexOf(a) - PHOTOS.indexOf(b); });
      if (ready.length === 1) { img.src = src; slide.style.display = 'block'; }
    };
    test.src = src;
  });
  slide.style.display = 'none';

  setInterval(function () {
    if (ready.length < 2 || view.style.display === 'flex') return;
    img.style.opacity = 0;
    setTimeout(function () {
      current = (current + 1) % ready.length;
      img.src = ready[current];
      img.style.opacity = 1;
    }, 500);
  }, SECONDS * 1000);

  slide.onclick = function () {
    big.src = img.src;
    big.alt = img.alt;
    view.style.display = 'flex';
  };
})();
