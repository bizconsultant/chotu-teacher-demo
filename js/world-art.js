/* Chotu Teacher "Know My World": consistent flat 2D illustrations (inline SVG, 100x100) for
   items that have no safe emoji (guava, lauki, haldi, dadi, auto-rickshaw ...). One outline colour,
   flat fills, no gradients, so they sit well beside the emoji. ChotuArt.get(key) returns SVG markup. */
(function () {
  "use strict";
  const O = "#3d2b1f";
  const S = 'stroke="' + O + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  const wrap = (b, vb) => '<svg class="art" viewBox="' + (vb || "0 0 100 100") + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + b + "</svg>";
  function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // ---------------------------------------------------------------- fruits
  const leaf = (x, y, rot, c) => '<path transform="translate(' + x + " " + y + ") rotate(" + rot + ')" d="M0 0 Q12 -12 26 -2 Q14 10 0 0Z" fill="' + (c || "#4caf50") + '" ' + S + "/>";
  const fruit = {
    guava: () => wrap(
      '<ellipse cx="40" cy="52" rx="27" ry="28" fill="#b5dc62" ' + S + "/>" +
      '<ellipse cx="30" cy="40" rx="8" ry="5" fill="#dff3a8" opacity=".8" transform="rotate(-30 30 40)"/>' +
      '<path d="M33 25 q7 -6 14 0 q-7 5 -14 0z" fill="#7a8f2e" ' + S + "/>" + leaf(42, 24, -25) +
      '<circle cx="68" cy="68" r="22" fill="#b5dc62" ' + S + "/>" +
      '<circle cx="68" cy="68" r="16" fill="#f48fb1"/><circle cx="68" cy="68" r="8" fill="#fde2ea"/>' +
      '<circle cx="64" cy="66" r="1.4" fill="#d9a441"/><circle cx="72" cy="64" r="1.4" fill="#d9a441"/><circle cx="68" cy="73" r="1.4" fill="#d9a441"/><circle cx="62" cy="71" r="1.4" fill="#d9a441"/><circle cx="74" cy="71" r="1.4" fill="#d9a441"/>'),
    chikoo: () => {
      const r = rng(7); let sp = "";
      for (let i = 0; i < 14; i++) sp += '<circle cx="' + (26 + r() * 48).toFixed(1) + '" cy="' + (46 + r() * 30).toFixed(1) + '" r="1.5" fill="#7a4a24"/>';
      return wrap('<ellipse cx="50" cy="60" rx="30" ry="26" fill="#b87a48" ' + S + "/>" +
        '<ellipse cx="38" cy="50" rx="9" ry="5" fill="#d29a68" opacity=".8" transform="rotate(-25 38 50)"/>' + sp +
        '<path d="M42 36 L50 30 L58 36 L52 40 L48 40Z" fill="#6c8a2c" ' + S + "/>" +
        '<path d="M50 30 q2 -10 8 -12" fill="none" ' + S + "/>" + leaf(56, 20, -20));
    },
    papaya: () => wrap(
      '<ellipse cx="50" cy="54" rx="25" ry="40" fill="#f2b84b" ' + S + ' transform="rotate(-18 50 54)"/>' +
      '<ellipse cx="50" cy="54" rx="19" ry="34" fill="#ff8f3d" transform="rotate(-18 50 54)"/>' +
      '<ellipse cx="50" cy="54" rx="9" ry="19" fill="#e5662a" transform="rotate(-18 50 54)"/>' +
      '<g fill="#2b2220"><circle cx="46" cy="42" r="2.4"/><circle cx="52" cy="48" r="2.4"/><circle cx="46" cy="55" r="2.4"/><circle cx="53" cy="61" r="2.4"/><circle cx="48" cy="67" r="2.4"/><circle cx="55" cy="38" r="2.4"/></g>' +
      '<path d="M58 14 q4 -6 10 -6" fill="none" ' + S + "/>"),
    jamun: () => wrap(
      '<path d="M50 24 L34 48 M50 24 L58 44 M50 24 L46 36" fill="none" ' + S + "/>" + leaf(50, 24, -35, "#3f9b4b") +
      '<ellipse cx="32" cy="62" rx="14" ry="18" fill="#4a1d63" ' + S + ' transform="rotate(-12 32 62)"/>' +
      '<ellipse cx="62" cy="66" rx="14" ry="18" fill="#4a1d63" ' + S + ' transform="rotate(10 62 66)"/>' +
      '<ellipse cx="48" cy="44" rx="13" ry="16" fill="#5c2678" ' + S + "/>" +
      '<ellipse cx="27" cy="55" rx="3" ry="5" fill="#fff" opacity=".45"/><ellipse cx="57" cy="59" rx="3" ry="5" fill="#fff" opacity=".45"/><ellipse cx="43" cy="38" rx="3" ry="4.5" fill="#fff" opacity=".45"/>'),
    litchi: () => {
      let sc = ""; const r = rng(11);
      for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = r() * 22; sc += '<circle cx="' + (38 + Math.cos(a) * d).toFixed(1) + '" cy="' + (56 + Math.sin(a) * d).toFixed(1) + '" r="1.6" fill="#b3203d"/>'; }
      return wrap('<circle cx="38" cy="56" r="26" fill="#e0405a" ' + S + "/>" + sc +
        '<path d="M34 31 q4 -10 10 -12" fill="none" ' + S + "/>" + leaf(40, 22, -20) +
        '<circle cx="72" cy="70" r="17" fill="#fbf6ea" ' + S + "/>" +
        '<ellipse cx="72" cy="70" rx="7" ry="9" fill="#6b3b1f"/><ellipse cx="70" cy="66" rx="2" ry="3" fill="#a06a3a"/>');
    }
  };

  // ---------------------------------------------------------------- vegetables
  const pod = (rot) => '<g transform="translate(50 14) rotate(' + rot + ')"><path d="M-6 2 Q-9 32 -2 74 Q0 79 2 74 Q9 32 6 2Z" fill="#7cc24f" ' + S + '/><path d="M-7 2 Q0 -6 7 2 Q0 8 -7 2Z" fill="#3f7d2c" ' + S + '/><path d="M0 8 V68 M-3 10 Q-4 40 -1 66 M3 10 Q4 40 1 66" fill="none" stroke="#3a7d2a" stroke-width="1.4"/></g>';
  const veg = {
    bhindi: () => wrap(pod(-30) + pod(30) + pod(0)),
    lauki: () => wrap(
      '<path d="M46 16 Q50 10 54 16 Q56 32 62 46 Q76 66 66 84 Q50 98 34 84 Q24 66 38 46 Q44 32 46 16Z" fill="#c5e29b" ' + S + "/>" +
      '<path d="M44 52 Q40 70 46 86" fill="none" stroke="#e6f3c9" stroke-width="5" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M50 14 q1 -8 6 -10" fill="none" ' + S + "/>"),
    karela: () => {
      let b = ""; const r = rng(5);
      for (let i = 0; i < 26; i++) { const t = r(); const x = 24 + t * 52, y = 74 - t * 46 + (r() - 0.5) * 10; b += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="2.4" ry="1.4" fill="#9ad18b" transform="rotate(-50 ' + x.toFixed(1) + " " + y.toFixed(1) + ')"/>'; }
      return wrap('<path d="M16 86 Q14 60 38 40 Q62 20 86 14 Q84 40 66 62 Q44 86 16 86Z" fill="#2f8f46" ' + S + "/>" +
        '<path d="M22 80 Q40 58 60 40 M30 84 Q52 66 72 46 M18 70 Q34 52 54 36" fill="none" stroke="#1f6b33" stroke-width="1.6"/>' + b);
    },
    baingan: () => wrap(
      '<path d="M50 30 Q76 34 77 62 Q77 90 52 92 Q35 92 31 74 Q29 54 40 44 Q44 34 50 30Z" fill="#5e2a84" ' + S + "/>" +
      '<path d="M44 52 Q38 66 44 80" fill="none" stroke="#9a63c4" stroke-width="5" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M36 32 Q50 20 66 32 L58 44 Q50 38 42 44Z" fill="#4c9a3f" ' + S + "/>" +
      '<path d="M50 24 Q52 12 60 10" fill="none" ' + S + "/>"),
    gobhi: () => wrap(
      '<path d="M8 66 Q8 34 38 40 L52 80Z" fill="#6dbb4a" ' + S + '/><path d="M92 66 Q92 34 62 40 L48 80Z" fill="#6dbb4a" ' + S + "/>" +
      '<g fill="#f6f0da" ' + S + '><circle cx="30" cy="60" r="14"/><circle cx="70" cy="60" r="14"/><circle cx="50" cy="66" r="16"/><circle cx="36" cy="44" r="14"/><circle cx="64" cy="44" r="14"/><circle cx="50" cy="34" r="14"/></g>'),
    palak: () => wrap(
      '<path d="M50 96 Q50 70 50 56" fill="none" ' + S + "/>" +
      '<path d="M50 60 Q16 52 20 22 Q52 16 50 60Z" fill="#2f9e4f" ' + S + "/>" +
      '<path d="M50 60 Q84 52 80 22 Q48 16 50 60Z" fill="#3fae5c" ' + S + "/>" +
      '<path d="M50 62 Q36 34 50 8 Q66 34 50 62Z" fill="#4cbf68" ' + S + "/>" +
      '<path d="M50 60 V14 M48 56 Q30 44 24 28 M52 56 Q70 44 76 28" fill="none" stroke="#1d7a38" stroke-width="1.6"/>')
  };

  // ---------------------------------------------------------------- spices (steel bowl)
  function bowl(heap, behind) {
    return '<ellipse cx="50" cy="90" rx="34" ry="4" fill="#000" opacity=".1"/>' +
      '<ellipse cx="50" cy="58" rx="38" ry="9" fill="#9aa5b1" ' + S + "/>" + (behind || "") + (heap || "") +
      '<path d="M12 58 Q50 72 88 58 Q86 90 50 92 Q14 90 12 58Z" fill="#c8d0d8" ' + S + "/>" +
      '<path d="M22 66 Q30 84 44 88" fill="none" stroke="#eef2f6" stroke-width="3" stroke-linecap="round"/>';
  }
  const HEAP = "M14 58 Q24 22 50 20 Q76 22 86 58 Q50 72 14 58Z";
  function scatter(n, seed, fn) {
    const r = rng(seed); let o = "";
    for (let i = 0; i < n; i++) {
      const x = 20 + r() * 60; const top = 58 - 36 * (1 - Math.pow((x - 50) / 38, 2));
      const y = top + 3 + r() * (56 - top);
      o += fn(x, y, r);
    }
    return o;
  }
  const spice = {
    haldi: () => wrap(bowl('<path d="' + HEAP + '" fill="#f4b400" ' + S + '/><path d="M30 46 Q40 28 52 26" fill="none" stroke="#ffd95e" stroke-width="4" stroke-linecap="round"/>')),
    jeera: () => wrap(bowl('<path d="' + HEAP + '" fill="#a07f4a" ' + S + "/>" + scatter(30, 3, (x, y, r) => '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="3.6" ry="1.4" fill="' + (r() > 0.5 ? "#6e5230" : "#caa86c") + '" transform="rotate(' + Math.round(r() * 180) + " " + x.toFixed(1) + " " + y.toFixed(1) + ')"/>'))),
    dhaniya: () => wrap(bowl('<path d="' + HEAP + '" fill="#cda24f" ' + S + "/>" + scatter(26, 9, (x, y) => '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.2" fill="#dcb96a" stroke="#8c6a2c" stroke-width=".9"/><path d="M' + (x - 1.4).toFixed(1) + " " + y.toFixed(1) + "h2.8" + '" stroke="#8c6a2c" stroke-width=".8"/>'))),
    elaichi: () => wrap(bowl('<path d="' + HEAP + '" fill="#6fa83c" ' + S + "/>" + scatter(12, 21, (x, y, r) => '<path transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + Math.round(r() * 160 - 80) + ')" d="M-8 0 Q0 -6 8 0 Q0 6 -8 0Z" fill="#a8d668" stroke="#3b6a1f" stroke-width="1.3"/><path transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + Math.round(r() * 160 - 80) + ')" d="M-6 0 H6" stroke="#3b6a1f" stroke-width=".9"/>'))),
    laung: () => wrap(bowl('<path d="' + HEAP + '" fill="#5a3418" ' + S + "/>" + scatter(16, 31, (x, y, r) => '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + Math.round(r() * 180 - 90) + ')"><path d="M0 -6 L-1.2 7 L1.2 7Z" fill="#8a5a2c"/><circle cx="0" cy="-7" r="2.6" fill="#a8703a" stroke="#3d2412" stroke-width=".8"/></g>'))),
    dalchini: () => {
      const stick = (rot) => '<g transform="rotate(' + rot + ' 50 58)"><rect x="43" y="8" width="14" height="52" rx="6" fill="#b9763f" ' + S + '/><ellipse cx="50" cy="10" rx="7" ry="3.6" fill="#8c5427" stroke="' + O + '" stroke-width="1.4"/><path d="M46 10 Q50 6 54 10" fill="none" stroke="#e1b27d" stroke-width="1.4"/><path d="M44 30 Q50 33 56 30 M44 42 Q50 45 56 42" fill="none" stroke="#8c5427" stroke-width="1.4"/></g>';
      return wrap(bowl("", stick(-16) + stick(16) + stick(0)));
    },
    rai: () => wrap(bowl('<path d="' + HEAP + '" fill="#4a3b32" ' + S + "/>" + scatter(34, 41, (x, y, r) => '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.1" fill="' + (r() > 0.5 ? "#2b2220" : "#76594a") + '"/>')))
  };

  // ---------------------------------------------------------------- people (family and helpers)
  const SKIN = { a: "#f2c29b", b: "#e0a679", c: "#c68a5d", d: "#a9704a" };
  function person(o) {
    const sk = SKIN[o.skin || "b"], hair = o.hair || "#1f1612", cloth = o.cloth || "#4e8cd8";
    const kid = o.kid;
    let back = "", front = "", acc = "", top = "";
    const st = o.style || "short";
    if (st === "long" || st === "wavy") back += '<path d="M31 38 Q27 72 36 76 L64 76 Q73 72 69 38Z" fill="' + hair + '" ' + S + "/>";
    if (st === "bob") back += '<path d="M31 40 Q29 64 40 64 L60 64 Q71 64 69 40Z" fill="' + hair + '" ' + S + "/>";
    if (st === "bun" || st === "bunlong") back += '<circle cx="50" cy="17" r="9" fill="' + hair + '" ' + S + "/>";
    if (st === "ponytails") back += '<circle cx="29" cy="40" r="8" fill="' + hair + '" ' + S + '/><circle cx="71" cy="40" r="8" fill="' + hair + '" ' + S + '/><circle cx="31" cy="33" r="2.6" fill="#e5398b"/><circle cx="69" cy="33" r="2.6" fill="#e5398b"/>';
    if (st !== "white" && st !== "turban" && st !== "none") front += '<path d="M32 40 Q30 19 50 19 Q70 19 68 40 Q62 28 50 28 Q38 28 32 40Z" fill="' + hair + '" ' + S + "/>";
    if (st === "white") front += '<ellipse cx="32.5" cy="41" rx="4.5" ry="8" fill="#eee" ' + S + '/><ellipse cx="67.5" cy="41" rx="4.5" ry="8" fill="#eee" ' + S + '/><path d="M40 24 Q50 20 60 24" fill="none" stroke="#eee" stroke-width="3" stroke-linecap="round"/>';
    if (st === "braid") acc += '<path d="M64 52 Q74 68 66 88" fill="none" stroke="' + O + '" stroke-width="10" stroke-linecap="round"/><path d="M64 52 Q74 68 66 88" fill="none" stroke="' + hair + '" stroke-width="7" stroke-linecap="round"/>';
    // body
    let body = '<path d="M16 100 Q18 66 50 62 Q82 66 84 100Z" fill="' + cloth + '" ' + S + "/>";
    if (o.outfit === "saree") body += '<path d="M50 64 L80 72 L84 100 L58 100Z" fill="' + (o.cloth2 || "#c2185b") + '" opacity=".92" ' + S + '/><path d="M40 63 Q50 72 60 63" fill="none" stroke="' + O + '" stroke-width="1.6"/>';
    else if (o.outfit === "kurta") body += '<path d="M42 63 L50 78 L58 63" fill="#fff" opacity=".85" ' + S + "/>";
    else if (o.outfit === "coat") body = '<path d="M16 100 Q18 66 50 62 Q82 66 84 100Z" fill="#fdfdfd" ' + S + '/><path d="M50 64 V100" stroke="' + O + '" stroke-width="1.6"/><path d="M40 63 L50 78 L60 63" fill="' + cloth + '" ' + S + "/>";
    else if (o.outfit === "apron") body += '<path d="M34 72 L66 72 L70 100 L30 100Z" fill="#fff" ' + S + "/>";
    else if (o.outfit === "vest") body += '<path d="M30 66 L42 66 L42 100 L26 100Z M70 66 L58 66 L58 100 L74 100Z" fill="#ff9800" ' + S + "/>";
    else if (o.outfit === "fire") body += '<path d="M18 88 H82 M19 94 H81" stroke="#ffeb3b" stroke-width="4" fill="none"/>';
    const neck = '<rect x="44" y="52" width="12" height="14" fill="' + sk + '" ' + S + "/>";
    const head = '<circle cx="50" cy="40" r="17" fill="' + sk + '" ' + S + '/><circle cx="43" cy="41" r="2" fill="' + O + '"/><circle cx="57" cy="41" r="2" fill="' + O + '"/><path d="M44 48 Q50 54 56 48" fill="none" stroke="' + O + '" stroke-width="2" stroke-linecap="round"/><circle cx="38" cy="46" r="3" fill="#e8738a" opacity=".35"/><circle cx="62" cy="46" r="3" fill="#e8738a" opacity=".35"/>';
    if (o.bindi) acc += '<circle cx="50" cy="32" r="2" fill="#d32f2f"/>';
    if (o.mous) acc += '<path d="M42 47 Q50 43 58 47 Q50 50 42 47Z" fill="' + (o.mousC || hair) + '" ' + S + "/>";
    if (o.glasses) acc += '<circle cx="43" cy="41" r="5.6" fill="none" stroke="' + O + '" stroke-width="1.8"/><circle cx="57" cy="41" r="5.6" fill="none" stroke="' + O + '" stroke-width="1.8"/><path d="M48.6 41 H51.4" stroke="' + O + '" stroke-width="1.8"/>';
    // role props
    const p = o.prop;
    if (p === "doctor") top += '<path d="M40 62 Q36 86 50 88 Q64 86 60 62" fill="none" stroke="#455a64" stroke-width="2.4"/><circle cx="50" cy="89" r="3.6" fill="#90a4ae" ' + S + '/><rect x="62" y="74" width="12" height="9" rx="1.5" fill="#e53935" ' + S + '/><path d="M68 76 V81 M65.5 78.5 H70.5" stroke="#fff" stroke-width="2"/>';
    if (p === "teacher") top += '<path d="M78 98 L92 56" stroke="#8d5524" stroke-width="3" stroke-linecap="round"/><rect x="2" y="72" width="22" height="26" rx="2" fill="#2e5e4e" ' + S + '/><path d="M6 80 H20 M6 86 H16" stroke="#fff" stroke-width="1.6"/>';
    if (p === "police") top += '<path d="M31 29 Q50 4 69 29Z" fill="#8a6d3b" ' + S + '/><rect x="29" y="28" width="42" height="6" rx="2" fill="#5d4a27" ' + S + '/><path d="M50 14 l2.4 4.6 5 .8 -3.6 3.4 .9 5 -4.7 -2.5 -4.7 2.5 .9 -5 -3.6 -3.4 5 -.8Z" fill="#ffd54f"/><path d="M26 78 H74" stroke="#4e342e" stroke-width="3"/><circle cx="50" cy="78" r="3" fill="#ffd54f"/>';
    if (p === "fire") top += '<path d="M30 33 Q50 2 70 33Z" fill="#e53935" ' + S + '/><path d="M26 33 H74 L70 38 H30Z" fill="#c62828" ' + S + '/><path d="M44 18 H56" stroke="#ffeb3b" stroke-width="4" stroke-linecap="round"/>';
    if (p === "farmer") top += '<path d="M30 34 Q30 12 50 12 Q70 12 70 34 Q50 26 30 34Z" fill="#ff9800" ' + S + '/><path d="M34 24 Q50 14 66 24 M33 30 Q50 20 67 30" fill="none" stroke="#e65100" stroke-width="1.6"/><path d="M84 98 L82 40" stroke="#8d5524" stroke-width="3.4" stroke-linecap="round"/><path d="M74 38 H92 V46 H78Z" fill="#9e9e9e" ' + S + "/>";
    if (p === "cook") top += '<ellipse cx="50" cy="16" rx="17" ry="9" fill="#fff" ' + S + '/><circle cx="36" cy="22" r="9" fill="#fff" ' + S + '/><circle cx="64" cy="22" r="9" fill="#fff" ' + S + '/><rect x="34" y="24" width="32" height="7" rx="2" fill="#fff" ' + S + "/>";
    if (p === "post") top += '<path d="M31 30 Q50 6 69 30Z" fill="#d32f2f" ' + S + '/><rect x="29" y="29" width="42" height="6" rx="2" fill="#a31515" ' + S + '/><path d="M22 66 L78 92" stroke="#6d4c41" stroke-width="5"/><rect x="58" y="82" width="26" height="18" rx="3" fill="#8d6e63" ' + S + '/><path d="M62 86 H80 L71 93Z" fill="#fff" ' + S + "/>";
    if (p === "clean") top += '<path d="M31 32 Q50 12 69 32Z" fill="#1565c0" ' + S + '/><rect x="29" y="31" width="42" height="5" rx="2" fill="#0d47a1" ' + S + '/><path d="M86 98 L72 40" stroke="#8d5524" stroke-width="3.4" stroke-linecap="round"/><path d="M68 90 L80 84 L96 98 L78 100Z" fill="#c9a24a" ' + S + "/>";
    if (p === "elder-stick") top += '<path d="M84 98 L82 62 Q82 56 76 56" fill="none" stroke="#8d5524" stroke-width="3.4" stroke-linecap="round"/>';
    const g = '<g' + (kid ? ' transform="translate(9 20) scale(.82)"' : "") + ">" + back + body + neck + head + front + acc + top + "</g>";
    return wrap(g);
  }
  const fam = {
    mummy: { skin: "b", style: "long", hair: "#1f1612", cloth: "#e8588c", outfit: "kurta", bindi: 1 },
    papa: { skin: "b", style: "short", hair: "#1f1612", cloth: "#3f7fd0", outfit: "shirt", mous: 1 },
    dadi: { skin: "a", style: "bun", hair: "#d9d9d9", cloth: "#8e2447", cloth2: "#b0305a", outfit: "saree", glasses: 1, bindi: 1 },
    dada: { skin: "a", style: "white", hair: "#eee", cloth: "#f1e7c8", outfit: "kurta", glasses: 1, mous: 1, mousC: "#eee", prop: "elder-stick" },
    nani: { skin: "b", style: "bun", hair: "#cfcfcf", cloth: "#1f8a8a", cloth2: "#2fb0a8", outfit: "saree", bindi: 1 },
    nana: { skin: "c", style: "white", hair: "#e9e9e9", cloth: "#e9833a", outfit: "shirt", glasses: 1, mous: 1, mousC: "#e9e9e9" },
    chacha: { skin: "b", style: "short", hair: "#3a261a", cloth: "#2e9e5b", outfit: "shirt" },
    chachi: { skin: "b", style: "braid", hair: "#1f1612", cloth: "#7e57c2", outfit: "kurta", bindi: 1 },
    mama: { skin: "c", style: "short", hair: "#1f1612", cloth: "#f08a24", outfit: "shirt", mous: 1 },
    mami: { skin: "c", style: "bob", hair: "#2a1d16", cloth: "#26a69a", outfit: "kurta", bindi: 1 },
    bua: { skin: "a", style: "wavy", hair: "#4a3020", cloth: "#f2c200", outfit: "kurta", bindi: 1 },
    masi: { skin: "d", style: "wavy", hair: "#1f1612", cloth: "#f08a6a", cloth2: "#d9573a", outfit: "saree", bindi: 1 },
    bhaiya: { skin: "b", style: "short", hair: "#1f1612", cloth: "#e53935", outfit: "shirt", kid: 1 },
    didi: { skin: "b", style: "ponytails", hair: "#1f1612", cloth: "#ec6fb1", outfit: "dress", kid: 1 }
  };
  const helper = {
    doctor: { skin: "b", style: "short", hair: "#1f1612", cloth: "#1e88e5", outfit: "coat", prop: "doctor" },
    teacher: { skin: "a", style: "bunlong", hair: "#2a1d16", cloth: "#2e7d6f", cloth2: "#1b5e50", outfit: "saree", glasses: 1, bindi: 1, prop: "teacher" },
    police: { skin: "c", style: "short", hair: "#1f1612", cloth: "#c9b27c", outfit: "shirt", mous: 1, prop: "police" },
    firefighter: { skin: "b", style: "short", hair: "#1f1612", cloth: "#d93a2b", outfit: "fire", prop: "fire" },
    farmer: { skin: "d", style: "none", hair: "#1f1612", cloth: "#f1e7c8", outfit: "kurta", mous: 1, prop: "farmer" },
    cook: { skin: "b", style: "short", hair: "#1f1612", cloth: "#f5f5f5", outfit: "apron", prop: "cook" },
    postman: { skin: "c", style: "short", hair: "#1f1612", cloth: "#b9a46a", outfit: "shirt", prop: "post" },
    cleaner: { skin: "d", style: "short", hair: "#1f1612", cloth: "#1976d2", outfit: "vest", prop: "clean" }
  };

  // ---------------------------------------------------------------- transport (no safe emoji)
  const wheel = (cx, cy, r) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#37474f" ' + S + '/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.45) + '" fill="#b0bec5"/>';
  const transport = {
    auto: () => wrap(
      '<path d="M16 42 Q18 24 46 22 L74 24 Q84 26 85 40Z" fill="#2b2b2b" ' + S + "/>" +
      '<path d="M12 64 Q12 44 24 42 H76 Q88 44 90 62 L91 68 H12Z" fill="#fcc419" ' + S + "/>" +
      '<path d="M12 60 H91 V68 H12Z" fill="#2e7d32" ' + S + "/>" +
      '<path d="M66 32 L80 32 L83 46 L66 46Z" fill="#bfe3f2" ' + S + '/><path d="M26 44 H60 V58 H26Z" fill="#455a64" opacity=".85"/>' +
      '<path d="M26 56 H60" stroke="#fcc419" stroke-width="3"/><circle cx="88" cy="56" r="3" fill="#fff" ' + S + "/>" +
      '<path d="M70 18 L84 22" stroke="' + O + '" stroke-width="3" stroke-linecap="round"/>' + wheel(30, 76, 11) + wheel(76, 76, 10)),
    bullockcart: () => wrap(
      '<path d="M8 50 Q26 22 54 50Z" fill="#e0c068" ' + S + '/><path d="M16 42 Q26 34 40 40 M22 46 Q32 38 48 44" fill="none" stroke="#b08a2c" stroke-width="1.4"/>' +
      '<rect x="6" y="50" width="52" height="8" rx="2" fill="#8d5524" ' + S + '/><path d="M56 56 L68 52" stroke="' + O + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="28" cy="72" r="15" fill="#c68a4a" ' + S + '/><circle cx="28" cy="72" r="3.6" fill="#5d3a1a"/><path d="M28 57 V87 M13 72 H43 M17.4 61.4 L38.6 82.6 M38.6 61.4 L17.4 82.6" stroke="#5d3a1a" stroke-width="1.8"/>' +
      '<ellipse cx="78" cy="58" rx="15" ry="10" fill="#e4d2b0" ' + S + '/><circle cx="72" cy="47" r="6" fill="#e4d2b0" ' + S + '/>' +
      '<ellipse cx="93" cy="55" rx="6" ry="5" fill="#e4d2b0" ' + S + ' transform="rotate(20 93 55)"/><path d="M90 49 Q86 42 90 40 M96 50 Q100 44 97 41" fill="none" ' + S + "/><circle cx=\"94\" cy=\"54\" r=\"1.2\" fill=\"" + O + '"/>' +
      '<path d="M66 64 V82 M72 66 V84 M85 66 V84 M90 64 V82" stroke="' + O + '" stroke-width="4" stroke-linecap="round"/><path d="M63 56 Q58 62 60 70" fill="none" ' + S + "/>")
  };

  // ---------------------------------------------------------------- colours, shapes, days, notes
  const COLOURS = { red: "#e53935", yellow: "#fdd835", blue: "#1e88e5", green: "#43a047", orange: "#fb8c00", pink: "#f06292", white: "#ffffff", black: "#212121", brown: "#8d5524", purple: "#8e24aa" };
  const swatch = (c) => wrap('<path d="M50 10 Q86 12 90 46 Q92 84 56 90 Q14 94 10 56 Q8 16 50 10Z" fill="' + c + '" ' + S + '/><ellipse cx="34" cy="32" rx="12" ry="7" fill="#fff" opacity="' + (c === "#ffffff" ? 0 : 0.35) + '" transform="rotate(-30 34 32)"/>');
  const sh = (inner) => wrap(inner);
  const shape = {
    circle: () => sh('<circle cx="50" cy="50" r="38" fill="#ef5350" ' + S + "/>"),
    square: () => sh('<rect x="14" y="14" width="72" height="72" rx="4" fill="#42a5f5" ' + S + "/>"),
    triangle: () => sh('<path d="M50 12 L90 86 H10Z" fill="#ffca28" ' + S + "/>"),
    rectangle: () => sh('<rect x="8" y="26" width="84" height="48" rx="4" fill="#66bb6a" ' + S + "/>"),
    star: () => sh('<path d="M50 8 L61 36 L92 38 L68 57 L76 88 L50 71 L24 88 L32 57 L8 38 L39 36Z" fill="#ffd54f" ' + S + "/>"),
    heart: () => sh('<path d="M50 88 C10 60 8 28 30 20 C42 16 50 26 50 32 C50 26 58 16 70 20 C92 28 90 60 50 88Z" fill="#ec407a" ' + S + "/>"),
    oval: () => sh('<ellipse cx="50" cy="50" rx="25" ry="40" fill="#ab47bc" ' + S + ' transform="rotate(20 50 50)"/>'),
    diamond: () => sh('<path d="M50 6 L90 50 L50 94 L10 50Z" fill="#26c6da" ' + S + "/>")
  };
  const DAYCOL = { mon: "#e53935", tue: "#fb8c00", wed: "#43a047", thu: "#1e88e5", fri: "#8e24aa", sat: "#00897b", sun: "#f9a825" };
  const day = (k) => wrap('<rect x="10" y="14" width="80" height="74" rx="10" fill="#fff" ' + S + '/><path d="M10 24 Q10 14 20 14 H80 Q90 14 90 24 V40 H10Z" fill="' + DAYCOL[k] + '" ' + S + '/><circle cx="28" cy="14" r="3.4" fill="#fff" ' + S + '/><circle cx="72" cy="14" r="3.4" fill="#fff" ' + S + '/><text x="50" y="74" text-anchor="middle" font-family="Fredoka,Arial,sans-serif" font-weight="700" font-size="28" fill="' + DAYCOL[k] + '">' + k.toUpperCase() + "</text>");
  const note = {
    warn: () => wrap('<path d="M50 8 L94 86 H6Z" fill="#ffca28" ' + S + '/><rect x="46" y="34" width="8" height="28" rx="3" fill="' + O + '"/><circle cx="50" cy="72" r="4.6" fill="' + O + '"/>'),
    hand: () => wrap('<circle cx="50" cy="50" r="42" fill="#ff7043" ' + S + '/><path d="M30 52 V34 Q30 28 36 28 Q42 28 42 34 V24 Q42 18 48 18 Q54 18 54 24 V28 Q54 22 60 22 Q66 22 66 28 V50 Q66 70 50 74 Q34 74 30 58Z" fill="#fff" ' + S + "/>")
  };

  const lib = {};
  Object.keys(fruit).forEach((k) => (lib[k] = fruit[k]));
  Object.keys(veg).forEach((k) => (lib[k] = veg[k]));
  Object.keys(spice).forEach((k) => (lib[k] = spice[k]));
  Object.keys(fam).forEach((k) => (lib["fam-" + k] = () => person(fam[k])));
  Object.keys(helper).forEach((k) => (lib["helper-" + k] = () => person(helper[k])));
  Object.keys(transport).forEach((k) => (lib[k] = transport[k]));
  Object.keys(COLOURS).forEach((k) => (lib["col-" + k] = () => swatch(COLOURS[k])));
  Object.keys(shape).forEach((k) => (lib["shape-" + k] = shape[k]));
  Object.keys(DAYCOL).forEach((k) => (lib["day-" + k] = () => day(k)));
  Object.keys(note).forEach((k) => (lib["note-" + k] = note[k]));

  const cache = {};
  window.ChotuArt = {
    keys: () => Object.keys(lib),
    colours: COLOURS,
    get(key) { if (!lib[key]) throw new Error("ChotuArt: no illustration '" + key + "'"); return cache[key] || (cache[key] = lib[key]()); }
  };
})();
