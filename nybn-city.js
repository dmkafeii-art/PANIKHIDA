// Colors the borough map from the borough cards and pins each place card whose borough is recorded.
// To update the board, edit only the HTML: data-status on a borough card (secure, contested, danger, unknown)
// and data-borough on a place card (manhattan, brooklyn, queens, bronx, staten).
(function () {
  var map = document.querySelector('.borough-map');
  if (!map) return;
  var NS = 'http://www.w3.org/2000/svg';
  var centers = { manhattan: [150, 150], bronx: [248, 98], queens: [306, 230], brooklyn: [224, 314], staten: [75, 376] };
  var labels = { secure: 'secure', contested: 'contested', danger: 'danger', unknown: 'status unknown' };

  document.querySelectorAll('.borough-card[data-borough]').forEach(function (card) {
    var link = map.querySelector('#map-' + card.dataset.borough);
    var status = labels[card.dataset.status] ? card.dataset.status : 'unknown';
    if (!link) return;
    link.setAttribute('class', 'st-' + status);
    var name = card.querySelector('h3');
    if (name) link.setAttribute('aria-label', name.textContent + ': ' + labels[status]);
    var pill = card.querySelector('.borough-head .pill');
    if (pill) { pill.className = 'pill pill-' + status; pill.textContent = status.charAt(0).toUpperCase() + status.slice(1); }
    var slot = card.querySelector('[data-auto="places"]');
    var places = document.querySelectorAll('.place-card[data-borough="' + card.dataset.borough + '"]');
    if (slot && places.length) {
      slot.textContent = '';
      places.forEach(function (place, i) {
        var a = document.createElement('a');
        a.href = '#' + place.id;
        a.textContent = place.querySelector('h3').textContent;
        if (i) slot.appendChild(document.createTextNode(', '));
        slot.appendChild(a);
      });
    }
  });

  var count = {};
  document.querySelectorAll('.place-card[data-borough]').forEach(function (card) {
    var borough = card.dataset.borough;
    var center = centers[borough];
    if (!center || !card.id) return;
    var n = count[borough] = (count[borough] || 0) + 1;
    var x = center[0] + (n - 1) * 22 - (borough === 'manhattan' ? (n - 1) * 30 : 0);
    var y = center[1] + 16 + (borough === 'manhattan' ? (n - 1) * 22 : 0);
    var number = card.querySelector('.pin-no');
    var title = card.querySelector('h3');
    var pin = document.createElementNS(NS, 'a');
    pin.setAttribute('href', '#' + card.id);
    pin.setAttribute('class', 'pin is-' + (card.dataset.status || 'unknown'));
    if (title) pin.setAttribute('aria-label', title.textContent);
    var circle = document.createElementNS(NS, 'circle');
    circle.setAttribute('cx', x); circle.setAttribute('cy', y); circle.setAttribute('r', 9);
    var text = document.createElementNS(NS, 'text');
    text.setAttribute('x', x); text.setAttribute('y', y + 3.5);
    text.textContent = number ? number.textContent : n;
    pin.appendChild(circle); pin.appendChild(text);
    map.appendChild(pin);
  });
})();
