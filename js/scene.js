/* On The Go · animated drive-thru scene (original SVG, themed by CSS variables).
   Any element with [data-scene] gets the scene injected. */
(function () {
  "use strict";
  var wheel = function (x) {
    return '<g transform="translate(' + x + ' 0)"><g class="sc-wheel"><circle r="19" fill="#17162e"/><circle r="9" fill="#d9d8f5"/>' +
      '<path d="M0-9V9M-9 0H9" stroke="#17162e" stroke-width="3"/></g></g>';
  };
  var palm = function (x, s) {
    return '<g transform="translate(' + x + ' 250) scale(' + s + ')" fill="var(--sc-far)"><path d="M-3 0h6l-2-90h-2z"/>' +
      '<path d="M0-92c-14-10-34-8-44 4 14-4 28-2 44-4zM0-92c14-10 34-8 44 4-14-4-28-2-44-4zM0-92c-6-14-22-22-36-18 12 4 24 10 36 18zM0-92c6-14 22-22 36-18-12 4-24 10-36 18z"/></g>';
  };
  var svg =
    '<svg class="scene" viewBox="0 0 800 420" role="img" aria-label="Animation: a car pulls up to the On The Go drive-thru window, the driver is handed a coffee, and drives off happy">' +
    '<defs><linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sc-sky1)"/><stop offset="1" stop-color="var(--sc-sky2)"/></linearGradient>' +
    '<clipPath id="scClip"><rect width="800" height="420" rx="28"/></clipPath></defs>' +
    '<g clip-path="url(#scClip)">' +
    '<rect width="800" height="420" fill="url(#scSky)"/>' +
    '<circle class="sc-sun" cx="300" cy="104" r="46" fill="var(--sunset)"/>' +
    '<g class="sc-cloud c1" fill="#fff" opacity=".85"><ellipse cx="120" cy="80" rx="46" ry="16"/><ellipse cx="150" cy="70" rx="30" ry="18"/></g>' +
    '<g class="sc-cloud c2" fill="#fff" opacity=".6"><ellipse cx="420" cy="58" rx="36" ry="12"/><ellipse cx="444" cy="50" rx="22" ry="14"/></g>' +
    /* far skyline, two copies for a seamless loop */
    '<g class="sc-far">' + [0, 800].map(function (o) {
      return '<g transform="translate(' + o + ' 0)" fill="var(--sc-far)"><rect x="20" y="170" width="46" height="90" rx="4"/><rect x="74" y="140" width="34" height="120" rx="4"/>' +
        '<path d="M150 260V120l14-26 14 26v140z"/><rect x="230" y="186" width="60" height="74" rx="4"/><rect x="320" y="150" width="28" height="110" rx="4"/>' +
        '<path d="M380 260v-60a30 30 0 0 1 60 0v60z"/><rect x="470" y="176" width="50" height="84" rx="4"/><rect x="560" y="132" width="30" height="128" rx="4"/>' +
        '<rect x="640" y="190" width="70" height="70" rx="4"/><rect x="730" y="160" width="40" height="100" rx="4"/>' +
        palm(200, 1) + palm(540, .8) + "</g>";
    }).join("") + "</g>" +
    /* ground and road */
    '<rect y="258" width="800" height="162" fill="var(--sc-ground)"/>' +
    '<rect y="300" width="800" height="120" fill="#2a2850"/>' +
    '<g class="sc-lanes">' + Array.apply(null, Array(12)).map(function (_, i) { return '<rect x="' + i * 80 + '" y="368" width="44" height="6" rx="3" fill="#fff" opacity=".55"/>'; }).join("") + "</g>" +
    /* drive-thru kiosk */
    '<g class="sc-kiosk">' +
    '<rect x="520" y="150" width="230" height="150" rx="10" fill="#fff"/>' +
    '<path d="M508 150h254l-14-34H522z" fill="var(--sunset)"/>' +
    '<path d="M522 116h28l-6 34h-30zM578 116h28l-4 34h-28zM634 116h28l-2 34h-28zM690 116h28v34h-28z" fill="#fff" opacity=".55"/>' +
    '<g transform="translate(548 44)"><rect width="174" height="58" rx="14" fill="var(--indigo)"/>' +
    '<g transform="translate(12 6) scale(.7)"><path d="M32 10c-9 0-16 7-16 16 0 12 16 28 16 28s16-16 16-28c0-9-7-16-16-16z" fill="var(--sunset)"/><circle cx="32" cy="26" r="7" fill="var(--indigo)"/></g>' +
    '<text x="54" y="37" fill="#fff" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="20">On The Go</text></g>' +
    '<rect x="632" y="102" width="6" height="14" fill="var(--indigo)"/>' +
    /* window + server */
    '<rect x="536" y="176" width="92" height="74" rx="8" fill="var(--sc-sky2)"/>' +
    '<g class="sc-server"><circle cx="590" cy="204" r="15" fill="#c98b5e"/><path d="M574 200c0-14 32-14 32 0-6-6-26-6-32 0z" fill="#17162e"/>' +
    '<path d="M566 250c0-18 12-28 24-28s24 10 24 28z" fill="var(--sunset)"/>' +
    '<g class="sc-arm"><path d="M572 236l-26 6" stroke="#c98b5e" stroke-width="9" stroke-linecap="round"/></g></g>' +
    '<rect x="532" y="246" width="100" height="10" rx="4" fill="var(--indigo)"/>' +
    '<rect x="650" y="190" width="80" height="110" rx="6" fill="var(--indigo-soft)"/>' +
    '<text x="690" y="236" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="700" font-size="13" fill="var(--indigo)">MENU</text>' +
    '<path d="M664 248h52M664 262h40M664 276h46" stroke="var(--indigo)" stroke-width="4" stroke-linecap="round" opacity=".35"/></g>' +
    /* cup handed over */
    '<g class="sc-cup-hand"><path d="M-9 0h18l-3 22h-12z" fill="#fff" stroke="var(--indigo)" stroke-width="2"/><rect x="-11" y="-5" width="22" height="6" rx="2" fill="var(--sunset)"/></g>' +
    /* car */
    '<g class="sc-car">' +
    '<path d="M0 340v-34c0-10 6-16 16-18l40-8 34-34c6-6 12-8 20-8h74c10 0 16 4 22 10l30 36 30 6c10 2 16 10 16 20v30z" fill="var(--accent-2)"/>' +
    '<path d="M98 250h40v34H66zM146 250h34c6 0 10 2 14 6l26 28h-74z" fill="#d9f2ff" opacity=".95"/>' +
    /* driver */
    '<g class="sc-driver"><circle cx="168" cy="270" r="12" fill="#a86b45"/><path d="M154 268c0-16 28-18 28-2-2-6-10-10-16-8-4 1-8 4-12 10z" fill="#17162e"/>' +
    '<circle cx="174" cy="270" r="1.6" fill="#17162e"/><path class="sc-smile" d="M170 276q4 3 8 0" stroke="#17162e" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>' +
    '<rect x="242" y="300" width="22" height="8" rx="3" fill="#fff6c9"/><rect x="2" y="300" width="14" height="8" rx="3" fill="#ff5f5f"/>' +
    '<g class="sc-cup-car" transform="translate(206 262)"><path d="M-7 0h14l-2 16h-10z" fill="#fff" stroke="var(--indigo)" stroke-width="2"/><rect x="-9" y="-4" width="18" height="5" rx="2" fill="var(--sunset)"/>' +
    '<path class="sc-steam" d="M-2-8c-3-4 3-6 0-10M4-8c-3-4 3-6 0-10" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>' +
    '<g transform="translate(0 340)">' + wheel(58) + wheel(214) + "</g>" +
    '<g class="sc-hearts" fill="#ff5c8a"><path d="M180 222c-4-6-14-4-12 4 1 5 12 12 12 12s11-7 12-12c2-8-8-10-12-4z"/><path class="h2" d="M204 206c-3-4-9-3-8 3 1 3 8 8 8 8s7-5 8-8c1-6-5-7-8-3z"/></g>' +
    "</g>" +
    "</g></svg>";
  Array.prototype.forEach.call(document.querySelectorAll("[data-scene]"), function (el) { el.innerHTML = svg; });
})();
