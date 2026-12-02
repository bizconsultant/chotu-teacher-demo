/* Chotu Teacher: LKG "Know My World" (Hindi: मेरी दुनिया), 12 units.
   Builds the units from js/world-data.js and pushes them into window.COURSE_UNITS.
   Every item: Chotu says the name (English + Hindi), then ONE short sentence about it (also shown as text).
   Each unit: objective card, teach carousel, 3 activities, a 20-question no-repeat pool
   (8 practice + 5 star check, the other 7 are fresh for a retry), a "You learnt" card, parent goal. */
(function () {
  "use strict";
  const D = window.ChotuWorldData, A = window.ChotuArt;
  if (!D || !A) return;
  const UNITS = (window.COURSE_UNITS = window.COURSE_UNITS || []);

  // ------------------------------------------------------------------ item helpers
  const ALL = {};
  Object.keys(D).forEach((k) => [].concat(D[k]).forEach((it) => { ALL[it.id] = it; }));
  const sim = (ids, tag) => ids.forEach((id) => { if (ALL[id]) ALL[id].sim = tag; });
  sim(["legs", "feet"], "lg"); sim(["mouth", "tongue", "teeth"], "mt"); sim(["train", "metro"], "rail"); sim(["boat", "ship"], "wat");
  sim(["wash", "bath"], "wb");

  const short = (it) => { const m = /\(([^)]+)\)/.exec(it.en); return m ? m[1] : it.en; };          // "Potato (Aloo)" -> "Aloo"
  const spokenEn = (it) => it.en.replace(/\s*\([^)]*\)/g, "");                                       // -> "Potato"
  const lastSentence = (s) => { const p = String(s).split(/(?<=[.!?।])\s+/); return p[p.length - 1]; };
  const pic = (it) => (it.pic.indexOf("s:") === 0 ? A.get(it.pic.slice(2)) : it.pic.slice(2));
  const okEnOf = (it) => "Yes! " + short(it) + ". " + lastSentence(it.sEn);
  const okHiOf = (it) => "हाँ! " + it.hi + "। " + lastSentence(it.sHi);
  const optOf = (it) => ({ value: it.id, label: short(it), labelHi: it.hi + " · " + short(it), emoji: pic(it) });
  const nameOpt = (it) => ({ value: it.id, label: short(it), labelHi: it.hi + " · " + short(it), emoji: "" });
  const txtOpt = (v, hi, emoji) => ({ value: v, label: v, labelHi: hi || v, emoji: emoji || "" });
  const EMOJI_RE = /[\u{1F000}-\u{1FFFF}\u{2190}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]+/gu;
  const strip = (t) => String(t).replace(EMOJI_RE, " ").replace(/\s+([.?!।])/g, "$1").replace(/\s+/g, " ").trim();

  function rng(seed) {
    let a = 0; for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const shuf = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function distract(it, pool, r, n) {
    const cand = shuf(pool.filter((x) => x.id !== it.id && !x.note && !x.month && !(x.sim && x.sim === it.sim)), r);
    const out = [], seen = new Set();
    cand.forEach((x) => { if (out.length < n && !(x.sim && seen.has(x.sim))) { out.push(x); if (x.sim) seen.add(x.sim); } });
    return out;
  }
  // pick k items spread evenly over an array (so every part of a unit is covered)
  const spread = (arr, k) => { if (k >= arr.length) return arr.slice(); const out = []; for (let i = 0; i < k; i++) out.push(arr[Math.floor((i * arr.length) / k)]); return out; };

  let seq = 0;
  function Qx(o) {
    seq += 1;
    const qEn = o.qEn, qHi = o.qHi;
    return Object.assign({
      id: "world-q" + seq, qEn, qHi, instrEn: qEn, instrHi: qHi, speakEn: strip(qEn), speakHi: strip(qHi),
      hintEn: "Look again. You can do it!", hintHi: "फिर से देखो। तुम कर सकते हो!"
    }, o);
  }

  // ------------------------------------------------------------------ question builders
  function tapQ(it, pool, r, cfg) {
    const d = distract(it, pool, r, 2);
    return Qx({
      qEn: cfg.tapEn(it), qHi: cfg.tapHi(it),
      options: shuf([optOf(it)].concat(d.map(optOf)), r), answer: it.id,
      hintEn: "Look for " + (cfg.hintName ? cfg.hintName(it) : "the " + short(it).toLowerCase()) + ". " + it.sEn, hintHi: it.hi + " को ढूँढो। " + it.sHi,
      okEn: okEnOf(it), okHi: okHiOf(it), wid: it.id
    });
  }
  function askQ(it) {
    const a = it.ask; if (!a) return null;
    const ds = [ALL[a[2]], ALL[a[3]]];
    if (ds.some((x) => !x)) throw new Error("world ask distractor missing for " + it.id);
    const r = rng(it.id);
    return Qx({
      qEn: a[0], qHi: a[1], options: shuf([optOf(it)].concat(ds.map(optOf)), r), answer: it.id,
      hintEn: "Remember: " + it.sEn, hintHi: "याद करो: " + it.sHi, okEn: okEnOf(it), okHi: okHiOf(it), wid: it.id
    });
  }
  function nameQ(it, pool, r) {
    const d = distract(it, pool, r, 2);
    return Qx({
      qEn: "What is this?", qHi: "यह क्या है?", showEmoji: pic(it), options: shuf([nameOpt(it)].concat(d.map(nameOpt)), r), answer: it.id,
      hintEn: "Look at its colour and shape. Say the names slowly.", hintHi: "इसका रंग और आकार देखो। नाम धीरे-धीरे बोलो।",
      okEn: okEnOf(it), okHi: okHiOf(it), wid: it.id + "-name"
    });
  }
  // text-answer question: right = [en, hi], wrong = [[en, hi], ...]
  function textQ(qEn, qHi, right, wrong, okEn, okHi, hintEn, hintHi, r) {
    const rr = r || rng(qEn);
    return Qx({
      qEn, qHi, options: shuf([txtOpt(right[0], right[1], right[2])].concat(wrong.map((w) => txtOpt(w[0], w[1], w[2]))), rr), answer: right[0],
      hintEn: hintEn || "Think about it. Which one is safe and kind?", hintHi: hintHi || "सोचो। कौन-सा सुरक्षित और अच्छा है?",
      okEn, okHi
    });
  }
  // "Which one is NOT a ...?" with explicit ids
  function oddQ(qEn, qHi, ids, oddId, okEn, okHi) {
    const r = rng(qEn + oddId);
    return Qx({
      qEn, qHi, options: shuf(ids.map((id) => optOf(ALL[id])), r), answer: oddId,
      hintEn: "Two of them are the same kind. Which one is different?", hintHi: "दो एक ही तरह के हैं। कौन-सा अलग है?",
      okEn, okHi
    });
  }
  const O = (en, hi) => [en, hi];

  // ------------------------------------------------------------------ activity builders
  const sayAct = (it, extraEn, extraHi) => ({
    type: "say", titleEn: "Say it", titleHi: "बोलो",
    instrEn: "Say: " + short(it) + (extraEn ? " " + extraEn : ""), instrHi: "बोलो: " + it.hi + (extraHi ? " " + extraHi : ""),
    speakEn: "Say: " + short(it) + (extraEn ? ", " + extraEn : "") + ".", speakHi: "बोलो: " + it.hi + (extraHi ? ", " + extraHi : "") + "।",
    word: short(it) + " · " + it.hi, emoji: pic(it), accept: [short(it).toLowerCase(), spokenEn(it).toLowerCase(), it.hi],
    micEn: "Tap and say", micHi: "टैप करो और बोलो", okEn: okEnOf(it), okHi: okHiOf(it)
  });
  const sortAct = (titleEn, titleHi, instrEn, instrHi, groups) => ({
    type: "sort", titleEn, titleHi, instrEn, instrHi, speakEn: instrEn, speakHi: instrHi, groups
  });
  const chip = (it) => ({ en: short(it), hi: it.hi, html: pic(it) });
  const matchAct = (titleEn, titleHi, instrEn, instrHi, pairs) => ({
    type: "match", titleEn, titleHi, instrEn, instrHi, speakEn: instrEn, speakHi: instrHi, pairs
  });
  const mcqAct = (q, titleEn, titleHi) => Object.assign({}, q, { type: "mcq", titleEn, titleHi });

  // ------------------------------------------------------------------ unit definitions
  // pool: [[kind, count], ...]  kinds: ask, tap, name, or a named array in cfg.extra
  const def = [];
  const swatch = (id) => A.get(id);
  const colourFor = (key, en, hi) => ({ en, hi, html: swatch(key) });

  // 1 Fruits
  const fruitsPoolItems = D.fruits;
  def.push({
    key: "fruits", n: 1, items: D.fruits, scene: "market",
    titleEn: "Know the Fruits", titleHi: "फलों को जानो", shortEn: "Mango, banana, guava, chikoo, papaya, jamun, litchi and more.", shortHi: "आम, केला, अमरूद, चीकू, पपीता, जामुन, लीची और बहुत कुछ।",
    objEn: "know ten fruits by name, in English and Hindi 🥭", objHi: "दस फलों को अंग्रेज़ी और हिंदी नाम से पहचानना 🥭",
    sumEn: "Mango, banana, apple, guava, chikoo, papaya, jamun, litchi, grapes and watermelon are fruits. Fruits are sweet and good for us.",
    sumHi: "आम, केला, सेब, अमरूद, चीकू, पपीता, जामुन, लीची, अंगूर और तरबूज़ फल हैं। फल मीठे होते हैं और हमारी सेहत के लिए अच्छे हैं।",
    goalEn: "Names ten Indian fruits in English and Hindi, tells them apart by colour and taste, and sorts fruits from vegetables.", goalHi: "दस भारतीय फलों के नाम अंग्रेज़ी और हिंदी में बताना, रंग और स्वाद से उन्हें पहचानना, और फल व सब्ज़ी अलग करना।",
    tapEn: (it) => "Tap the " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      sayAct(ALL.mango),
      sortAct("Fruit or vegetable?", "फल या सब्ज़ी?", "Tap a picture. Then tap its box: fruit or vegetable.", "एक चित्र पर टैप करो। फिर उसके डिब्बे पर टैप करो: फल या सब्ज़ी।", [
        { id: "fruit", okEn: "Yes! {n} is a fruit.", okHi: "हाँ! {n} एक फल है।", en: "🍎 Fruit", hi: "🍎 फल", items: [chip(ALL.mango), chip(ALL.banana), chip(ALL.guava)] },
        { id: "veg", okEn: "Yes! {n} is a vegetable.", okHi: "हाँ! {n} एक सब्ज़ी है।", en: "🥕 Vegetable", hi: "🥕 सब्ज़ी", items: [chip(ALL.gajar), chip(ALL.aloo), chip(ALL.bhindi)] }]),
      matchAct("Fruit and colour", "फल और रंग", "Match each fruit to its colour.", "हर फल को उसके रंग से मिलाओ।", [
        { key: "banana", leftEn: short(ALL.banana), leftHi: ALL.banana.hi, leftHtml: pic(ALL.banana), rightEn: "Yellow", rightHi: "पीला", rightHtml: swatch("col-yellow"), okEn: "Yes! Banana is yellow.", okHi: "हाँ! केला पीला होता है।" },
        { key: "jamun", leftEn: short(ALL.jamun), leftHi: ALL.jamun.hi, leftHtml: pic(ALL.jamun), rightEn: "Purple", rightHi: "बैंगनी", rightHtml: swatch("col-purple"), okEn: "Yes! Jamun is purple.", okHi: "हाँ! जामुन बैंगनी होता है।" },
        { key: "papaya", leftEn: "Papaya inside", leftHi: "पपीता अंदर से", leftHtml: pic(ALL.papaya), rightEn: "Orange", rightHi: "नारंगी", rightHtml: swatch("col-orange"), okEn: "Yes! Papaya is orange inside.", okHi: "हाँ! पपीता अंदर से नारंगी होता है।" },
        { key: "watermelon", leftEn: "Watermelon inside", leftHi: "तरबूज़ अंदर से", leftHtml: pic(ALL.watermelon), rightEn: "Red", rightHi: "लाल", rightHtml: swatch("col-red"), okEn: "Yes! Watermelon is red inside.", okHi: "हाँ! तरबूज़ अंदर से लाल होता है।" }])
    ],
    extra: () => ({
      odd: [
        oddQ("Which one is NOT a fruit?", "कौन-सा फल नहीं है?", ["mango", "banana", "gajar"], "gajar", "Yes! Gajar is a vegetable, not a fruit.", "हाँ! गाजर फल नहीं, सब्ज़ी है।"),
        oddQ("Which one is NOT a fruit?", "कौन-सा फल नहीं है? (दूसरा)", ["apple", "papaya", "aloo"], "aloo", "Yes! Aloo is a vegetable, not a fruit.", "हाँ! आलू फल नहीं, सब्ज़ी है।"),
        oddQ("Which one is NOT a fruit? Tap it.", "कौन-सा फल नहीं है? उस पर टैप करो।", ["grapes", "jamun", "pyaaz"], "pyaaz", "Yes! Pyaaz is a vegetable, not a fruit.", "हाँ! प्याज़ फल नहीं, सब्ज़ी है।")
      ]
    }),
    pool: [["ask", 10], ["odd", 3], ["tap", 7]]
  });

  // 2 Vegetables
  def.push({
    key: "veg", n: 2, items: D.vegetables, scene: "market",
    titleEn: "Know the Vegetables", titleHi: "सब्ज़ियों को जानो", shortEn: "Aloo, bhindi, lauki, karela, baingan and more.", shortHi: "आलू, भिंडी, लौकी, करेला, बैंगन और बहुत कुछ।",
    objEn: "know ten vegetables by name, in English and Hindi 🥕", objHi: "दस सब्ज़ियों को अंग्रेज़ी और हिंदी नाम से पहचानना 🥕",
    sumEn: "Aloo, tamatar, pyaaz, gajar, bhindi, lauki, karela, baingan, gobhi and palak are vegetables. Vegetables help us grow strong.",
    sumHi: "आलू, टमाटर, प्याज़, गाजर, भिंडी, लौकी, करेला, बैंगन, गोभी और पालक सब्ज़ियाँ हैं। सब्ज़ियाँ हमें मज़बूत बनाती हैं।",
    goalEn: "Names ten Indian vegetables in English and Hindi, knows their colours, and knows which grow under the soil.", goalHi: "दस भारतीय सब्ज़ियों के नाम अंग्रेज़ी और हिंदी में बताना, उनके रंग जानना, और यह जानना कि कौन-सी मिट्टी के नीचे उगती हैं।",
    tapEn: (it) => "Tap the " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      sayAct(ALL.bhindi),
      sortAct("Under or above the soil?", "मिट्टी के नीचे या ऊपर?", "Tap a vegetable. Does it grow under the soil or above the soil?", "एक सब्ज़ी पर टैप करो। यह मिट्टी के नीचे उगती है या ऊपर?", [
        { id: "under", okEn: "Yes! {n} is a vegetable that grows under the soil.", okHi: "हाँ! {n} मिट्टी के नीचे उगने वाली सब्ज़ी है।", en: "Under the soil", hi: "मिट्टी के नीचे", items: [chip(ALL.aloo), chip(ALL.gajar), chip(ALL.pyaaz)] },
        { id: "above", okEn: "Yes! {n} grows above the soil.", okHi: "हाँ! {n} मिट्टी के ऊपर उगने वाली सब्ज़ी है।", en: "Above the soil", hi: "मिट्टी के ऊपर", items: [chip(ALL.bhindi), chip(ALL.baingan), chip(ALL.palak)] }]),
      matchAct("Vegetable and colour", "सब्ज़ी और रंग", "Match each vegetable to its colour.", "हर सब्ज़ी को उसके रंग से मिलाओ।", [
        { key: "tamatar", leftEn: short(ALL.tamatar), leftHi: ALL.tamatar.hi, leftHtml: pic(ALL.tamatar), rightEn: "Red", rightHi: "लाल", rightHtml: swatch("col-red"), okEn: "Yes! Tamatar is red.", okHi: "हाँ! टमाटर लाल होता है।" },
        { key: "gajar", leftEn: short(ALL.gajar), leftHi: ALL.gajar.hi, leftHtml: pic(ALL.gajar), rightEn: "Orange", rightHi: "नारंगी", rightHtml: swatch("col-orange"), okEn: "Yes! Gajar is orange.", okHi: "हाँ! गाजर नारंगी होती है।" },
        { key: "palak", leftEn: short(ALL.palak), leftHi: ALL.palak.hi, leftHtml: pic(ALL.palak), rightEn: "Green", rightHi: "हरा", rightHtml: swatch("col-green"), okEn: "Yes! Palak is green.", okHi: "हाँ! पालक हरा होता है।" },
        { key: "baingan", leftEn: short(ALL.baingan), leftHi: ALL.baingan.hi, leftHtml: pic(ALL.baingan), rightEn: "Purple", rightHi: "बैंगनी", rightHtml: swatch("col-purple"), okEn: "Yes! Baingan is purple.", okHi: "हाँ! बैंगन बैंगनी होता है।" }])
    ],
    extra: () => ({
      odd: [
        oddQ("Which one is NOT a vegetable?", "कौन-सा सब्ज़ी नहीं है?", ["aloo", "gajar", "mango"], "mango", "Yes! Mango is a fruit, not a vegetable.", "हाँ! आम सब्ज़ी नहीं, फल है।"),
        oddQ("Which one is NOT a vegetable?", "कौन-सा सब्ज़ी नहीं है? (दूसरा)", ["bhindi", "lauki", "banana"], "banana", "Yes! Banana is a fruit, not a vegetable.", "हाँ! केला सब्ज़ी नहीं, फल है।"),
        oddQ("Which one is NOT a vegetable? Tap it.", "कौन-सा सब्ज़ी नहीं है? उस पर टैप करो।", ["baingan", "palak", "apple"], "apple", "Yes! Apple is a fruit, not a vegetable.", "हाँ! सेब सब्ज़ी नहीं, फल है।")
      ]
    }),
    pool: [["ask", 10], ["odd", 3], ["tap", 7]]
  });

  // 3 Animals
  const SND = D.animals.filter((a) => a.sound), HOME = [["fish", "water", "पानी"], ["duck", "pond", "तालाब"], ["monkey", "tree", "पेड़"], ["elephant", "forest", "जंगल"], ["cow", "cowshed", "गौशाला"], ["dog", "kennel", "कुत्ते का घर"]];
  def.push({
    key: "animals", n: 3, items: D.animals, scene: "home",
    titleEn: "Know the Animals", titleHi: "जानवरों को जानो", shortEn: "Farm, wild, pet, bird and sea animals, their sounds and homes.", shortHi: "खेत, जंगल, पालतू, पक्षी और समुद्र के जानवर, उनकी आवाज़ें और घर।",
    objEn: "know animals, their sounds and where they live 🐄", objHi: "जानवरों, उनकी आवाज़ों और उनके घर को जानना 🐄",
    sumEn: "Cows, goats and hens live on farms. Lions, tigers and elephants are wild. Dogs and cats are pets. Fish and whales live in water.",
    sumHi: "गाय, बकरी और मुर्गी खेत में रहती हैं। शेर, बाघ और हाथी जंगली हैं। कुत्ता और बिल्ली पालतू हैं। मछली और व्हेल पानी में रहती हैं।",
    goalEn: "Names fifteen animals and birds in English and Hindi, matches animals to their sounds and homes, and knows farm, wild, pet and sea animals.", goalHi: "पंद्रह जानवरों और पक्षियों के नाम अंग्रेज़ी और हिंदी में बताना, उन्हें उनकी आवाज़ और घर से मिलाना, और खेत, जंगल, पालतू व समुद्र के जानवर पहचानना।",
    tapEn: (it) => "Tap the " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      matchAct("Animal and sound", "जानवर और आवाज़", "Match each animal to the sound it makes.", "हर जानवर को उसकी आवाज़ से मिलाओ।",
        ["cow", "dog", "cat", "duck"].map((id) => ({ key: id, leftEn: short(ALL[id]), leftHi: ALL[id].hi, leftHtml: pic(ALL[id]), rightEn: "🔊 " + ALL[id].sound[0], rightHi: "🔊 " + ALL[id].sound[1], okEn: "Yes! " + short(ALL[id]) + " says " + ALL[id].sound[0] + "!", okHi: "हाँ! " + ALL[id].hi + " कहता है, " + ALL[id].sound[1] + "!" }))),
      sortAct("Where do they live?", "वे कहाँ रहते हैं?", "Tap an animal. Then tap its home: farm, jungle or water.", "एक जानवर पर टैप करो। फिर उसके घर पर टैप करो: खेत, जंगल या पानी।", [
        { id: "farm", okEn: "Yes! {n} is a farm animal.", okHi: "हाँ! {n} खेत का जानवर है।", en: "🌾 Farm", hi: "🌾 खेत", items: [chip(ALL.cow), chip(ALL.hen)] },
        { id: "jungle", okEn: "Yes! {n} is a jungle animal.", okHi: "हाँ! {n} जंगल का जानवर है।", en: "🌳 Jungle", hi: "🌳 जंगल", items: [chip(ALL.lion), chip(ALL.elephant)] },
        { id: "water", okEn: "Yes! {n} lives in water.", okHi: "हाँ! {n} पानी का जीव है।", en: "🌊 Water", hi: "🌊 पानी", items: [chip(ALL.fish), chip(ALL.crab)] }]),
      sayAct(ALL.cow, "- moo!", "- मूँ!")
    ],
    extra: () => ({
      sound: SND.map((a) => Qx({
        qEn: "Which animal says " + a.sound[0] + "?", qHi: "कौन-सा जानवर " + a.sound[1] + " करता है?", speakHi: "कौन-सा जानवर " + a.sound[1] + " करता है?",
        options: shuf([optOf(a)].concat(distract(a, D.animals.filter((x) => x.sound), rng(a.id + "s"), 2).map(optOf)), rng(a.id + "s2")), answer: a.id,
        hintEn: "Say each animal's sound in your head. Which one says " + a.sound[0] + "?", hintHi: "हर जानवर की आवाज़ सोचो। कौन " + a.sound[1] + " करता है?",
        okEn: "Yes! " + short(a) + " says " + a.sound[0] + "!", okHi: "हाँ! " + a.hi + " कहता है, " + a.sound[1] + "!", wid: a.id + "-snd"
      })),
      baby: ["dog", "cat", "hen", "lion", "duck"].map((id) => {
        const a = ALL[id]; const others = ["dog", "cat", "hen", "lion", "duck"].filter((x) => x !== id);
        const w = shuf(others, rng(id + "b")).slice(0, 2).map((x) => [ALL[x].baby[0], ALL[x].baby[1]]);
        return textQ("A baby " + short(a).toLowerCase() + " is called a…", a.hi + " के बच्चे को क्या कहते हैं?", [a.baby[0], a.baby[1]], w,
          "Yes! A baby " + short(a).toLowerCase() + " is a " + a.baby[0] + ".", "हाँ! " + a.hi + " के बच्चे को " + a.baby[1] + " कहते हैं।", "Think of a tiny baby " + short(a).toLowerCase() + ".", "सोचो, छोटा-सा " + a.hi + " का बच्चा।");
      }),
      home: HOME.map(([id, home, homeHi]) => {
        const a = ALL[id]; const wrongSet = { fish: [["forest", "जंगल"], ["tree", "पेड़"]], duck: [["forest", "जंगल"], ["kennel", "कुत्ते का घर"]], monkey: [["water", "पानी"], ["pond", "तालाब"]], elephant: [["tree", "पेड़"], ["pond", "तालाब"]], cow: [["tree", "पेड़"], ["water", "पानी"]], dog: [["water", "पानी"], ["forest", "जंगल"]] }[id];
        return textQ("Where does a " + short(a).toLowerCase() + " live?", a.hi + " कहाँ रहता है?", [home, homeHi], wrongSet,
          "Yes! A " + short(a).toLowerCase() + " lives in the " + home + ".", "हाँ! " + a.hi + " " + homeHi + " में रहता है।", "Think about where you see a " + short(a).toLowerCase() + ".", "सोचो, " + a.hi + " तुम्हें कहाँ दिखता है?");
      })
    }),
    pool: [["ask", 15], ["sound", 2], ["baby", 1], ["home", 2]]
  });

  // 4 Spices
  def.push({
    key: "spices", n: 4, items: D.spices.concat([D.spiceNote]), scene: "home", realItems: D.spices,
    titleEn: "Know the Spices", titleHi: "मसालों को जानो", shortEn: "Haldi, jeera, mirch, dhaniya, elaichi, laung, dalchini, rai. Be safe!", shortHi: "हल्दी, जीरा, मिर्च, धनिया, इलायची, लौंग, दालचीनी, राई। सुरक्षित रहो!",
    objEn: "know the spices in our kitchen, and be safe with them 🌶️", objHi: "रसोई के मसालों को पहचानना और उनके साथ सुरक्षित रहना 🌶️",
    sumEn: "Haldi, jeera, mirch, dhaniya, elaichi, laung, dalchini and rai make our food tasty. Never taste spices alone. Ask an adult first!",
    sumHi: "हल्दी, जीरा, मिर्च, धनिया, इलायची, लौंग, दालचीनी और राई हमारे खाने को स्वादिष्ट बनाते हैं। अकेले कभी मसाले मत चखो। पहले किसी बड़े से पूछो!",
    goalEn: "Names eight kitchen spices in English and Hindi, knows their colour and use, and follows the rule: never taste spices alone, ask an adult.", goalHi: "रसोई के आठ मसालों के नाम अंग्रेज़ी और हिंदी में बताना, उनका रंग और उपयोग जानना, और नियम मानना: अकेले मसाले न चखो, बड़ों से पूछो।",
    tapEn: (it) => "Tap the " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      sayAct(ALL.haldi),
      matchAct("Spice and colour", "मसाला और रंग", "Match each spice to its colour.", "हर मसाले को उसके रंग से मिलाओ।", [
        { key: "haldi", leftEn: short(ALL.haldi), leftHi: ALL.haldi.hi, leftHtml: pic(ALL.haldi), rightEn: "Yellow", rightHi: "पीला", rightHtml: swatch("col-yellow"), okEn: "Yes! Haldi is yellow.", okHi: "हाँ! हल्दी पीली होती है।" },
        { key: "mirch", leftEn: short(ALL.mirch), leftHi: ALL.mirch.hi, leftHtml: pic(ALL.mirch), rightEn: "Red", rightHi: "लाल", rightHtml: swatch("col-red"), okEn: "Yes! Mirch is red.", okHi: "हाँ! मिर्च लाल होती है।" },
        { key: "elaichi", leftEn: short(ALL.elaichi), leftHi: ALL.elaichi.hi, leftHtml: pic(ALL.elaichi), rightEn: "Green", rightHi: "हरा", rightHtml: swatch("col-green"), okEn: "Yes! Elaichi is green.", okHi: "हाँ! इलायची हरी होती है।" },
        { key: "dalchini", leftEn: short(ALL.dalchini), leftHi: ALL.dalchini.hi, leftHtml: pic(ALL.dalchini), rightEn: "Brown", rightHi: "भूरा", rightHtml: swatch("col-brown"), okEn: "Yes! Dalchini is brown.", okHi: "हाँ! दालचीनी भूरी होती है।" }]),
      mcqAct(textQ("Safety first! Should we taste spices alone?", "सुरक्षा पहले! क्या हमें अकेले मसाले चखने चाहिए?", ["No, ask an adult first", "नहीं, पहले बड़ों से पूछो", "🙋"], [["Yes, taste a little", "हाँ, थोड़ा चखो"], ["Yes, taste a lot", "हाँ, बहुत चखो"]],
        "Yes! Never taste spices alone. Ask an adult first!", "हाँ! अकेले कभी मसाले मत चखो। पहले किसी बड़े से पूछो!", "Spices can be very strong and hot. Who should we ask?", "मसाले बहुत तेज़ और तीखे हो सकते हैं। हमें किससे पूछना चाहिए?"), "Spice safety", "मसालों की सुरक्षा")
    ],
    extra: () => ({
      safety: [
        textQ("Should we taste spices alone?", "क्या हमें अकेले मसाले चखने चाहिए?", ["No, ask an adult first", "नहीं, पहले बड़ों से पूछो"], [["Yes, taste a little", "हाँ, थोड़ा चखो"], ["Yes, taste a lot", "हाँ, बहुत चखो"]], "Yes! Never taste spices alone. Ask an adult!", "हाँ! अकेले कभी मसाले मत चखो। बड़ों से पूछो!"),
        textQ("You touched a chilli. What should you do?", "तुमने मिर्च छू ली। अब क्या करना चाहिए?", ["Wash my hands", "हाथ धोना"], [["Rub my eyes", "आँखें मलना"], ["Lick my fingers", "उँगलियाँ चाटना"]], "Yes! Wash your hands. Chilli can sting your eyes!", "हाँ! हाथ धोओ। मिर्च से आँखों में जलन हो सकती है!"),
        textQ("You find a jar of spice. What do you do?", "तुम्हें मसाले का डिब्बा मिला। तुम क्या करोगे?", ["Ask mummy or papa", "मम्मी या पापा से पूछना"], [["Eat it", "उसे खा लेना"], ["Throw it", "उसे फेंक देना"]], "Yes! Ask mummy or papa first.", "हाँ! पहले मम्मी या पापा से पूछो।")
      ]
    }),
    pool: [["ask", 8], ["tap", 6], ["safety", 3], ["name", 3]]
  });

  // 5 Relationships
  def.push({
    key: "family", n: 5, items: D.family, scene: "home",
    titleEn: "Know the Relationships", titleHi: "रिश्तों को जानो", shortEn: "Mummy, papa, dadi, dada, nani, nana, chacha, chachi, mama, mami, bua, masi, bhaiya, didi.", shortHi: "मम्मी, पापा, दादी, दादा, नानी, नाना, चाचा, चाची, मामा, मामी, बुआ, मौसी, भैया, दीदी।",
    objEn: "know the people in our family, with their Indian names 👨‍👩‍👧", objHi: "परिवार के लोगों को उनके भारतीय नामों से जानना 👨‍👩‍👧",
    sumEn: "Papa's side: dadi, dada, chacha, chachi and bua. Mummy's side: nani, nana, mama, mami and masi. Bhaiya and didi are our big brother and sister.",
    sumHi: "पापा की तरफ़: दादी, दादा, चाचा, चाची और बुआ। मम्मी की तरफ़: नानी, नाना, मामा, मामी और मौसी। भैया और दीदी हमारे बड़े भाई-बहन हैं।",
    goalEn: "Names fourteen family members with their Indian terms in English and Hindi, and knows who is on papa's side and who is on mummy's side.", goalHi: "परिवार के चौदह सदस्यों को उनके भारतीय नामों से अंग्रेज़ी और हिंदी में बताना, और पापा व मम्मी की तरफ़ के रिश्ते पहचानना।",
    tapEn: (it) => "Tap " + short(it) + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      matchAct("Who is who?", "कौन क्या है?", "Match each person to who they are.", "हर व्यक्ति को उसके रिश्ते से मिलाओ।",
        ["dadi", "nani", "chacha", "mama"].map((id) => ({ key: id, leftEn: short(ALL[id]), leftHi: ALL[id].hi, leftHtml: pic(ALL[id]), rightEn: ALL[id].rel[0], rightHi: ALL[id].rel[1], okEn: okEnOf(ALL[id]), okHi: okHiOf(ALL[id]) }))),
      sortAct("Papa's side or mummy's side?", "पापा की तरफ़ या मम्मी की तरफ़?", "Tap a person. Then tap papa's side or mummy's side.", "एक व्यक्ति पर टैप करो। फिर पापा की तरफ़ या मम्मी की तरफ़ टैप करो।", [
        { id: "papa", okEn: "Yes! {n} is on papa's side.", okHi: "हाँ! {n} पापा की तरफ़ के रिश्तेदार हैं।", en: "Papa's side", hi: "पापा की तरफ़", items: [chip(ALL.dadi), chip(ALL.dada), chip(ALL.chacha), chip(ALL.bua)] },
        { id: "mummy", okEn: "Yes! {n} is on mummy's side.", okHi: "हाँ! {n} मम्मी की तरफ़ के रिश्तेदार हैं।", en: "Mummy's side", hi: "मम्मी की तरफ़", items: [chip(ALL.nani), chip(ALL.nana), chip(ALL.mama), chip(ALL.masi)] }]),
      sayAct(ALL.dadi)
    ],
    extra: () => ({
      rel: ["mami", "masi", "bhaiya", "didi", "bua", "chachi"].map((id) => {
        const a = ALL[id]; const others = D.family.filter((x) => x.id !== id);
        const w = shuf(others, rng(id + "r")).slice(0, 2);
        return Qx({
          qEn: short(a) + " is…", qHi: a.hi + " कौन हैं?", showEmoji: pic(a), options: shuf([txtOpt(a.rel[0], a.rel[1])].concat(w.map((x) => txtOpt(x.rel[0], x.rel[1]))), rng(id + "r2")), answer: a.rel[0],
          hintEn: "Look at her. " + a.sEn, hintHi: "उन्हें देखो। " + a.sHi, okEn: okEnOf(a), okHi: okHiOf(a), wid: id + "-rel"
        });
      })
    }),
    pool: [["ask", 14], ["rel", 6]]
  });

  // 6 Transport
  def.push({
    key: "transport", n: 6, items: D.transport.concat(D.transportNotes), scene: "market", realItems: D.transport,
    titleEn: "Know the Transport", titleHi: "सवारियों को जानो", shortEn: "Auto-rickshaw, bus, train, metro, bullock cart, boat, aeroplane and road safety.", shortHi: "ऑटो-रिक्शा, बस, रेलगाड़ी, मेट्रो, बैलगाड़ी, नाव, हवाई जहाज़ और सड़क सुरक्षा।",
    objEn: "know vehicles on land, water and in the air, and road safety 🚌", objHi: "ज़मीन, पानी और आसमान की सवारियों और सड़क सुरक्षा को जानना 🚌",
    sumEn: "Bus, auto-rickshaw, train and metro go on land. Boat and ship go on water. Aeroplane and helicopter fly in the sky. Hold an adult's hand to cross the road.",
    sumHi: "बस, ऑटो-रिक्शा, रेलगाड़ी और मेट्रो ज़मीन पर चलती हैं। नाव और जहाज़ पानी में चलते हैं। हवाई जहाज़ और हेलीकॉप्टर आसमान में उड़ते हैं। सड़क पार करते समय बड़ों का हाथ पकड़ो।",
    goalEn: "Names eleven vehicles in English and Hindi, sorts them into land, water and air, and follows road safety rules.", goalHi: "ग्यारह सवारियों के नाम अंग्रेज़ी और हिंदी में बताना, उन्हें ज़मीन, पानी और हवा में छाँटना, और सड़क सुरक्षा के नियम मानना।",
    tapEn: (it) => "Tap the " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      sortAct("Land, water or air?", "ज़मीन, पानी या हवा?", "Tap a vehicle. Then tap where it goes: land, water or air.", "एक सवारी पर टैप करो। फिर टैप करो कि वह कहाँ चलती है: ज़मीन, पानी या हवा।", [
        { id: "land", okEn: "Yes! {n} goes on land.", okHi: "हाँ! {n} ज़मीन पर चलने वाली सवारी है।", en: "🛣️ Land", hi: "🛣️ ज़मीन", items: [chip(ALL.bus), chip(ALL.auto)] },
        { id: "water", okEn: "Yes! {n} goes on water.", okHi: "हाँ! {n} पानी में चलने वाली सवारी है।", en: "🌊 Water", hi: "🌊 पानी", items: [chip(ALL.boat), chip(ALL.ship)] },
        { id: "air", okEn: "Yes! {n} flies in the air.", okHi: "हाँ! {n} हवा में उड़ने वाली सवारी है।", en: "☁️ Air", hi: "☁️ हवा", items: [chip(ALL.aeroplane), chip(ALL.helicopter)] }]),
      matchAct("Vehicle clues", "सवारी की पहचान", "Match each vehicle to its clue.", "हर सवारी को उसके संकेत से मिलाओ।", [
        { key: "auto", leftEn: short(ALL.auto), leftHi: ALL.auto.hi, leftHtml: pic(ALL.auto), rightEn: "3 wheels", rightHi: "3 पहिये", okEn: "Yes! Auto-rickshaw has three wheels.", okHi: "हाँ! ऑटो-रिक्शा में तीन पहिये होते हैं।" },
        { key: "bicycle", leftEn: short(ALL.bicycle), leftHi: ALL.bicycle.hi, leftHtml: pic(ALL.bicycle), rightEn: "2 wheels", rightHi: "2 पहिये", okEn: "Yes! Bicycle has two wheels.", okHi: "हाँ! साइकिल में दो पहिये होते हैं।" },
        { key: "boat", leftEn: short(ALL.boat), leftHi: ALL.boat.hi, leftHtml: pic(ALL.boat), rightEn: "Floats on water", rightHi: "पानी पर तैरती है", okEn: "Yes! Boat floats on water.", okHi: "हाँ! नाव पानी पर तैरती है।" },
        { key: "aeroplane", leftEn: short(ALL.aeroplane), leftHi: ALL.aeroplane.hi, leftHtml: pic(ALL.aeroplane), rightEn: "Flies in the sky", rightHi: "आसमान में उड़ता है", okEn: "Yes! Aeroplane flies in the sky.", okHi: "हाँ! हवाई जहाज़ आसमान में उड़ता है।" }]),
      mcqAct(textQ("We want to cross the road. What do we do?", "हमें सड़क पार करनी है। हम क्या करें?", ["Hold an adult's hand", "बड़ों का हाथ पकड़ना", "🤝"], [["Run across", "भागकर पार करना", "🏃"], ["Close our eyes", "आँखें बंद करना", "🙈"]],
        "Yes! Hold an adult's hand. Look both ways!", "हाँ! बड़ों का हाथ पकड़ो। दोनों तरफ़ देखो!"), "Road safety", "सड़क सुरक्षा")
    ],
    extra: () => ({
      safety: [
        textQ("How do we cross the road?", "हम सड़क कैसे पार करते हैं?", ["Hold an adult's hand", "बड़ों का हाथ पकड़कर"], [["Run across", "भागकर"], ["Close our eyes", "आँखें बंद करके"]], "Yes! Hold an adult's hand. Look both ways!", "हाँ! बड़ों का हाथ पकड़ो। दोनों तरफ़ देखो!"),
        textQ("What do we wear in a car?", "कार में हम क्या बाँधते हैं?", ["Seat belt", "सीट बेल्ट"], [["Raincoat", "रेनकोट"], ["Sandals", "चप्पल"]], "Yes! We wear a seat belt in a car.", "हाँ! कार में हम सीट बेल्ट बाँधते हैं।"),
        textQ("What do we wear on a bike or scooter?", "बाइक या स्कूटर पर हम क्या पहनते हैं?", ["Helmet", "हेलमेट"], [["Sandals", "चप्पल"], ["Raincoat", "रेनकोट"]], "Yes! We wear a helmet on a bike.", "हाँ! बाइक पर हम हेलमेट पहनते हैं।"),
        textQ("At the metro station, where do we stand?", "मेट्रो स्टेशन पर हम कहाँ खड़े होते हैं?", ["Behind the yellow line", "पीली रेखा के पीछे"], [["On the yellow line", "पीली रेखा पर"], ["Near the track", "पटरी के पास"]], "Yes! Stand behind the yellow line.", "हाँ! पीली रेखा के पीछे खड़े रहो।")
      ]
    }),
    pool: [["ask", 9], ["safety", 4], ["tap", 7]]
  });

  // 7 Colours
  def.push({
    key: "colours", n: 7, items: D.colours, scene: "diwali",
    titleEn: "Colours", titleHi: "रंग", shortEn: "Red, yellow, blue, green, orange, pink, white, black, brown, purple.", shortHi: "लाल, पीला, नीला, हरा, नारंगी, गुलाबी, सफ़ेद, काला, भूरा, बैंगनी।",
    objEn: "know ten colours in English and Hindi 🎨", objHi: "दस रंगों को अंग्रेज़ी और हिंदी में पहचानना 🎨",
    sumEn: "Red, yellow, blue, green, orange, pink, white, black, brown and purple are colours. We see colours everywhere!", sumHi: "लाल, पीला, नीला, हरा, नारंगी, गुलाबी, सफ़ेद, काला, भूरा और बैंगनी रंग हैं। रंग हर जगह दिखते हैं!",
    goalEn: "Names ten colours in English and Hindi and links each colour to something familiar, like a tomato or the sky.", goalHi: "दस रंगों के नाम अंग्रेज़ी और हिंदी में बताना और हर रंग को किसी जानी-पहचानी चीज़ से जोड़ना, जैसे टमाटर या आसमान।",
    tapEn: (it) => "Tap the colour " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " रंग पर टैप करो।", hintName: (it) => "the colour " + short(it).toLowerCase(),
    acts: () => [
      sayAct(ALL["col-red"]),
      matchAct("Colour and thing", "रंग और चीज़", "Match each colour to something of that colour.", "हर रंग को उसी रंग की चीज़ से मिलाओ।", [
        { key: "col-red", leftEn: "Red", leftHi: "लाल", leftHtml: swatch("col-red"), rightEn: "Tomato", rightHi: "टमाटर", rightHtml: "🍅", okEn: "Yes! A tomato is red.", okHi: "हाँ! टमाटर लाल होता है।" },
        { key: "col-yellow", leftEn: "Yellow", leftHi: "पीला", leftHtml: swatch("col-yellow"), rightEn: "Banana", rightHi: "केला", rightHtml: "🍌", okEn: "Yes! A banana is yellow.", okHi: "हाँ! केला पीला होता है।" },
        { key: "col-green", leftEn: "Green", leftHi: "हरा", leftHtml: swatch("col-green"), rightEn: "Leaf", rightHi: "पत्ता", rightHtml: "🌿", okEn: "Yes! A leaf is green.", okHi: "हाँ! पत्ता हरा होता है।" },
        { key: "col-white", leftEn: "White", leftHi: "सफ़ेद", leftHtml: swatch("col-white"), rightEn: "Milk", rightHi: "दूध", rightHtml: "🥛", okEn: "Yes! Milk is white.", okHi: "हाँ! दूध सफ़ेद होता है।" }]),
      mcqAct(askQ(ALL["col-yellow"]), "Which colour?", "कौन-सा रंग?")
    ],
    extra: () => ({}),
    pool: [["ask", 10], ["tap", 10]]
  });

  // 8 My Body
  def.push({
    key: "body", n: 8, items: D.body, scene: "school",
    titleEn: "My Body", titleHi: "मेरा शरीर", shortEn: "Eyes, ears, nose, mouth, tongue, teeth, hands, legs and feet.", shortHi: "आँखें, कान, नाक, मुँह, जीभ, दाँत, हाथ, टाँगें और पैर।",
    objEn: "know the parts of my body and what they do 👀", objHi: "शरीर के अंगों और उनके काम को जानना 👀",
    sumEn: "We see with our eyes, hear with our ears, smell with our nose, taste with our tongue, and clap with our hands.", sumHi: "हम आँखों से देखते हैं, कानों से सुनते हैं, नाक से सूँघते हैं, जीभ से स्वाद चखते हैं और हाथों से ताली बजाते हैं।",
    goalEn: "Names nine body parts in English and Hindi and tells what each one does.", goalHi: "शरीर के नौ अंगों के नाम अंग्रेज़ी और हिंदी में बताना और हर अंग का काम बताना।",
    tapEn: (it) => "Tap the " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      matchAct("Body part and job", "अंग और उसका काम", "Match each body part to what it does.", "हर अंग को उसके काम से मिलाओ।",
        ["eyes", "ears", "nose", "tongue"].map((id) => ({ key: id, leftEn: short(ALL[id]), leftHi: ALL[id].hi, leftHtml: pic(ALL[id]), rightEn: "We " + ALL[id].job[0], rightHi: ALL[id].job[1], okEn: okEnOf(ALL[id]), okHi: okHiOf(ALL[id]) }))),
      sortAct("Face or body?", "चेहरा या शरीर?", "Tap a body part. Is it on our face, or on our body?", "एक अंग पर टैप करो। यह हमारे चेहरे पर है या शरीर पर?", [
        { id: "face", okEn: "Yes! On my face: {n}.", okHi: "हाँ! चेहरे पर: {n}।", en: "🙂 On my face", hi: "🙂 मेरे चेहरे पर", items: [chip(ALL.eyes), chip(ALL.ears), chip(ALL.nose), chip(ALL.mouth)] },
        { id: "body", okEn: "Yes! On my body: {n}.", okHi: "हाँ! शरीर पर: {n}।", en: "🧍 On my body", hi: "🧍 मेरे शरीर पर", items: [chip(ALL.hands), chip(ALL.legs), chip(ALL.feet)] }]),
      sayAct(ALL.nose, "(touch your nose)", "(अपनी नाक छुओ)")
    ],
    extra: () => ({}),
    pool: [["ask", 9], ["tap", 8], ["name", 3]]
  });

  // 9 Shapes
  def.push({
    key: "shapes", n: 9, items: D.shapes, scene: "school",
    titleEn: "Shapes Around Us", titleHi: "हमारे आस-पास के आकार", shortEn: "Circle, square, triangle, rectangle, star, heart, oval, diamond.", shortHi: "गोला, वर्ग, त्रिकोण, आयत, तारा, दिल, अंडाकार, डायमंड।",
    objEn: "know shapes and find them around us ⭐", objHi: "आकारों को पहचानना और अपने आस-पास ढूँढना ⭐",
    sumEn: "A circle is round. A square has four equal sides. A triangle has three sides. A rectangle is long like a door.", sumHi: "गोला गोल होता है। वर्ग की चारों भुजाएँ बराबर होती हैं। त्रिकोण की तीन भुजाएँ होती हैं। आयत दरवाज़े जैसा लंबा होता है।",
    goalEn: "Names eight shapes in English and Hindi and finds them in everyday things like a ball, a door and an egg.", goalHi: "आठ आकारों के नाम अंग्रेज़ी और हिंदी में बताना और उन्हें गेंद, दरवाज़े और अंडे जैसी रोज़ की चीज़ों में ढूँढना।",
    tapEn: (it) => "Tap the " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      sayAct(ALL["sh-circle"]),
      matchAct("Shape and thing", "आकार और चीज़", "Match each shape to a thing that looks like it.", "हर आकार को उसी जैसी चीज़ से मिलाओ।", [
        { key: "sh-circle", leftEn: "Circle", leftHi: "गोला", leftHtml: swatch("shape-circle"), rightEn: "Ball", rightHi: "गेंद", rightHtml: "⚽", okEn: "Yes! A ball is a circle.", okHi: "हाँ! गेंद गोल होती है।" },
        { key: "sh-rectangle", leftEn: "Rectangle", leftHi: "आयत", leftHtml: swatch("shape-rectangle"), rightEn: "Door", rightHi: "दरवाज़ा", rightHtml: "🚪", okEn: "Yes! A door is a rectangle.", okHi: "हाँ! दरवाज़ा आयत जैसा होता है।" },
        { key: "sh-triangle", leftEn: "Triangle", leftHi: "त्रिकोण", leftHtml: swatch("shape-triangle"), rightEn: "Pizza slice", rightHi: "पिज़्ज़ा का टुकड़ा", rightHtml: "🍕", okEn: "Yes! A pizza slice is a triangle.", okHi: "हाँ! पिज़्ज़ा का टुकड़ा त्रिकोण जैसा होता है।" },
        { key: "sh-oval", leftEn: "Oval", leftHi: "अंडाकार", leftHtml: swatch("shape-oval"), rightEn: "Egg", rightHi: "अंडा", rightHtml: "🥚", okEn: "Yes! An egg is an oval.", okHi: "हाँ! अंडा अंडाकार होता है।" }]),
      sortAct("Round or corners?", "गोल या कोनों वाले?", "Tap a shape. Is it round, or does it have corners?", "एक आकार पर टैप करो। यह गोल है या इसमें कोने हैं?", [
        { id: "round", okEn: "Yes! {n} is round.", okHi: "हाँ! {n} गोल है।", en: "Round", hi: "गोल", items: [chip(ALL["sh-circle"]), chip(ALL["sh-oval"])] },
        { id: "corners", okEn: "Yes! {n} has corners.", okHi: "हाँ! {n} में कोने होते हैं।", en: "Has corners", hi: "कोनों वाले", items: [chip(ALL["sh-square"]), chip(ALL["sh-triangle"])] }])
    ],
    extra: () => ({}),
    pool: [["ask", 8], ["tap", 6], ["name", 6]]
  });

  // 10 Days, Months and Seasons
  const DAYS = D.days, SEAS = D.seasons;
  const MONTH_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const MONTH_HI = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
  const mo = (i) => [MONTH_EN[i], MONTH_HI[i]];
  const mq = (qEn, qHi, ans, w, okEn, okHi) => textQ(qEn, qHi, mo(ans), w.map(mo), okEn, okHi, "Say the months in order: January, February, March…", "महीने क्रम से बोलो: जनवरी, फ़रवरी, मार्च…");
  def.push({
    key: "time", n: 10, items: DAYS.concat([D.months], SEAS), scene: "monsoon", realItems: DAYS.concat(SEAS),
    titleEn: "Days, Months & Seasons", titleHi: "दिन, महीने और मौसम", shortEn: "Seven days, twelve months, and summer, monsoon, winter and spring.", shortHi: "सात दिन, बारह महीने, और गर्मी, बरसात, सर्दी और बसंत।",
    objEn: "know the days, the months and the seasons of India 🌧️", objHi: "भारत के दिन, महीने और मौसम को जानना 🌧️",
    sumEn: "A week has seven days. A year has twelve months. In India we have summer, monsoon, winter and spring.", sumHi: "एक हफ़्ते में सात दिन होते हैं। एक साल में बारह महीने होते हैं। भारत में गर्मी, बरसात, सर्दी और बसंत के मौसम आते हैं।",
    goalEn: "Names the seven days in order, knows there are twelve months, links some months to festivals, and knows the Indian seasons including monsoon.", goalHi: "सात दिनों के नाम क्रम से बताना, जानना कि बारह महीने होते हैं, कुछ महीनों को त्योहारों से जोड़ना, और बरसात सहित भारतीय मौसम पहचानना।",
    tapEn: (it) => "Tap " + short(it) + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      sayAct(ALL["day-mon"]),
      matchAct("Season and thing", "मौसम और चीज़", "Match each season to something we use or enjoy in it.", "हर मौसम को उसमें काम आने वाली चीज़ से मिलाओ।", [
        { key: "se-summer", leftEn: "Summer", leftHi: "गर्मी", leftHtml: pic(ALL["se-summer"]), rightEn: "Ice cream", rightHi: "आइसक्रीम", rightHtml: "🍦", okEn: "Yes! We eat ice cream in summer.", okHi: "हाँ! गर्मी में हम आइसक्रीम खाते हैं।" },
        { key: "se-monsoon", leftEn: "Monsoon", leftHi: "बरसात", leftHtml: pic(ALL["se-monsoon"]), rightEn: "Umbrella", rightHi: "छाता", rightHtml: "☂️", okEn: "Yes! We use an umbrella in the monsoon.", okHi: "हाँ! बरसात में हम छाता लेते हैं।" },
        { key: "se-winter", leftEn: "Winter", leftHi: "सर्दी", leftHtml: pic(ALL["se-winter"]), rightEn: "Sweater", rightHi: "स्वेटर", rightHtml: "🧥", okEn: "Yes! We wear a sweater in winter.", okHi: "हाँ! सर्दी में हम स्वेटर पहनते हैं।" },
        { key: "se-spring", leftEn: "Spring", leftHi: "बसंत", leftHtml: pic(ALL["se-spring"]), rightEn: "Flowers", rightHi: "फूल", rightHtml: "🌷", okEn: "Yes! Flowers bloom in spring.", okHi: "हाँ! बसंत में फूल खिलते हैं।" }]),
      mcqAct(askQ(ALL["day-sun"]), "Which day?", "कौन-सा दिन?")
    ],
    extra: () => ({
      time: [
        textQ("How many days are in a week?", "एक हफ़्ते में कितने दिन होते हैं?", ["7", "7"], [["5", "5"], ["10", "10"]], "Yes! A week has seven days.", "हाँ! एक हफ़्ते में सात दिन होते हैं।", "Count: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.", "गिनो: सोमवार, मंगलवार, बुधवार, गुरुवार, शुक्रवार, शनिवार, रविवार।"),
        textQ("How many months are in a year?", "एक साल में कितने महीने होते हैं?", ["12", "12"], [["7", "7"], ["10", "10"]], "Yes! A year has twelve months.", "हाँ! एक साल में बारह महीने होते हैं।", "Say the months: January, February, March…", "महीने बोलो: जनवरी, फ़रवरी, मार्च…"),
        mq("Which month comes first in the year?", "साल का पहला महीना कौन-सा है?", 0, [5, 8], "Yes! January is the first month.", "हाँ! जनवरी पहला महीना है।"),
        mq("Which month comes last in the year?", "साल का आख़िरी महीना कौन-सा है?", 11, [2, 6], "Yes! December is the last month.", "हाँ! दिसंबर आख़िरी महीना है।"),
        mq("Republic Day is on 26 January. Which month is it?", "गणतंत्र दिवस 26 जनवरी को होता है। यह कौन-सा महीना है?", 0, [6, 9], "Yes! Republic Day is in January.", "हाँ! गणतंत्र दिवस जनवरी में होता है।"),
        mq("Holi is in March. Which month is Holi?", "होली मार्च में होती है। होली कौन-से महीने में है?", 2, [7, 10], "Yes! Holi is in March. Colours everywhere!", "हाँ! होली मार्च में होती है। चारों तरफ़ रंग!"),
        mq("Independence Day is on 15 August. Which month is it?", "स्वतंत्रता दिवस 15 अगस्त को होता है। यह कौन-सा महीना है?", 7, [3, 11], "Yes! Independence Day is in August.", "हाँ! स्वतंत्रता दिवस अगस्त में होता है।"),
        mq("Teachers' Day is on 5 September. Which month is it?", "शिक्षक दिवस 5 सितंबर को होता है। यह कौन-सा महीना है?", 8, [0, 4], "Yes! Teachers' Day is in September.", "हाँ! शिक्षक दिवस सितंबर में होता है।"),
        mq("Children's Day is on 14 November. Which month is it?", "बाल दिवस 14 नवंबर को होता है। यह कौन-सा महीना है?", 10, [1, 5], "Yes! Children's Day is in November.", "हाँ! बाल दिवस नवंबर में होता है।")
      ]
    }),
    pool: [["ask", 11], ["time", 9]]
  });

  // 11 Good Habits and Safety
  const dd = (en, hi) => [en, hi];
  def.push({
    key: "habits", n: 11, items: D.habits, scene: "home",
    titleEn: "Good Habits & Safety", titleHi: "अच्छी आदतें और सुरक्षा", shortEn: "Wash hands, brush teeth, say thank you, and stay safe.", shortHi: "हाथ धोना, दाँत साफ़ करना, धन्यवाद कहना और सुरक्षित रहना।",
    objEn: "learn good habits and how to stay safe 🧼", objHi: "अच्छी आदतें और सुरक्षित रहना सीखना 🧼",
    sumEn: "Wash your hands, brush your teeth, drink water and say thank you. Stay away from fire, hold an adult's hand on the road, and never go with a stranger.", sumHi: "हाथ धोओ, दाँत साफ़ करो, पानी पियो और धन्यवाद कहो। आग से दूर रहो, सड़क पर बड़ों का हाथ पकड़ो और अजनबी के साथ कभी मत जाओ।",
    goalEn: "Follows seven good habits and four safety rules: road, fire, strangers and medicine.", goalHi: "सात अच्छी आदतें अपनाना और चार सुरक्षा नियम मानना: सड़क, आग, अजनबी और दवाई।",
    tapEn: (it) => "Tap: " + short(it).toLowerCase() + ".", tapHi: (it) => "टैप करो: " + it.hi + "।",
    acts: () => [
      sortAct("Do or don't?", "करना है या नहीं?", "Tap a picture. Is it a DO or a DON'T?", "एक चित्र पर टैप करो। यह करना है या नहीं करना?", [
        { id: "do", okEn: "Yes! {n}. That is a good thing to do!", okHi: "हाँ! {n}। यह अच्छी बात है!", en: "✅ Do", hi: "✅ करो", items: [{ en: "Wash hands", hi: "हाथ धोना", html: "🧼" }, { en: "Brush teeth", hi: "दाँत साफ़ करना", html: "🦷" }, { en: "Say thank you", hi: "धन्यवाद कहना", html: "🙏" }] },
        { id: "dont", okEn: "Yes! {n}. We don't do that!", okHi: "हाँ! {n}। यह हम नहीं करते!", en: "❌ Don't", hi: "❌ नहीं", items: [{ en: "Touch fire", hi: "आग छूना", html: "🔥" }, { en: "Go with a stranger", hi: "अजनबी के साथ जाना", html: "🙅" }, { en: "Eat tablets alone", hi: "अकेले गोली खाना", html: "💊" }] }]),
      matchAct("When do we do it?", "यह कब करते हैं?", "Match each habit to when we do it.", "हर आदत को उसके समय से मिलाओ।", [
        { key: "wash", leftEn: "Wash hands", leftHi: "हाथ धोना", leftHtml: "🧼", rightEn: "Before eating", rightHi: "खाने से पहले", okEn: "Yes! Wash your hands before you eat.", okHi: "हाँ! खाने से पहले हाथ धोओ।" },
        { key: "brush", leftEn: "Brush teeth", leftHi: "दाँत साफ़ करना", leftHtml: "🦷", rightEn: "Morning and night", rightHi: "सुबह और रात", okEn: "Yes! Brush in the morning and at night.", okHi: "हाँ! सुबह और रात को दाँत साफ़ करो।" },
        { key: "bath", leftEn: "Take a bath", leftHi: "नहाना", leftHtml: "🛁", rightEn: "Every day", rightHi: "रोज़", okEn: "Yes! Take a bath every day.", okHi: "हाँ! रोज़ नहाओ।" },
        { key: "sleep", leftEn: "Sleep", leftHi: "सोना", leftHtml: "😴", rightEn: "At night", rightHi: "रात को", okEn: "Yes! Sleep early at night.", okHi: "हाँ! रात को जल्दी सोओ।" }]),
      sayAct(ALL.polite)
    ],
    extra: () => ({
      scen: [
        textQ("A stranger offers you a toffee. What do you do?", "एक अजनबी तुम्हें टॉफ़ी दे रहा है। तुम क्या करोगे?", dd("Say no and tell an adult", "मना करो और बड़ों को बताओ"), [dd("Take it and go with him", "टॉफ़ी लेकर उसके साथ जाना"), dd("Eat it", "उसे खा लेना")], "Yes! Say no and tell an adult.", "हाँ! मना करो और बड़ों को बताओ।"),
        textQ("You find tablets on the table. What do you do?", "तुम्हें मेज़ पर गोलियाँ मिलीं। तुम क्या करोगे?", dd("Ask an adult", "बड़ों से पूछना"), [dd("Eat one", "एक खा लेना"), dd("Share with a friend", "दोस्त को देना")], "Yes! Never eat tablets alone. Ask an adult.", "हाँ! अकेले गोली कभी मत खाओ। बड़ों से पूछो।"),
        textQ("You see a burning candle. What do you do?", "तुम्हें जलती मोमबत्ती दिखी। तुम क्या करोगे?", dd("Stay away", "दूर रहना"), [dd("Touch the flame", "लौ को छूना"), dd("Put my hand over it", "उस पर हाथ रखना")], "Yes! Stay away from fire.", "हाँ! आग से दूर रहो।"),
        textQ("Mummy is cooking. The pan is hot. What do you do?", "मम्मी खाना बना रही हैं। कड़ाही गरम है। तुम क्या करोगे?", dd("Do not touch it", "उसे नहीं छूना"), [dd("Touch it", "उसे छूना"), dd("Pick it up", "उसे उठाना")], "Yes! Do not touch hot things.", "हाँ! गरम चीज़ों को मत छुओ।"),
        textQ("You want to cross the road. What do you do?", "तुम्हें सड़क पार करनी है। तुम क्या करोगे?", dd("Hold an adult's hand", "बड़ों का हाथ पकड़ना"), [dd("Run across", "भागकर पार करना"), dd("Close my eyes", "आँखें बंद करना")], "Yes! Hold an adult's hand.", "हाँ! बड़ों का हाथ पकड़ो।"),
        textQ("Your hands are dirty before lunch. What do you do?", "खाने से पहले तुम्हारे हाथ गंदे हैं। तुम क्या करोगे?", dd("Wash with soap", "साबुन से धोना"), [dd("Wipe on my shirt", "कमीज़ से पोंछना"), dd("Eat anyway", "ऐसे ही खा लेना")], "Yes! Wash your hands with soap.", "हाँ! साबुन से हाथ धोओ।"),
        textQ("Someone helps you. What do you say?", "किसी ने तुम्हारी मदद की। तुम क्या कहोगे?", dd("Thank you", "धन्यवाद"), [dd("Nothing", "कुछ नहीं"), dd("Go away", "जाओ यहाँ से")], "Yes! Say thank you.", "हाँ! धन्यवाद कहो।"),
        textQ("You want a toy. What do you say?", "तुम्हें खिलौना चाहिए। तुम क्या कहोगे?", dd("Please", "कृपया"), [dd("Give it now!", "अभी दो!"), dd("Nothing", "कुछ नहीं")], "Yes! Say please.", "हाँ! कृपया कहो।"),
        textQ("It is bedtime. What do you do?", "सोने का समय हो गया। तुम क्या करोगे?", dd("Go to sleep", "सो जाना"), [dd("Stay up all night", "रात भर जागना"), dd("Run around", "इधर-उधर दौड़ना")], "Yes! Sleep early at night.", "हाँ! रात को जल्दी सोओ।")
      ]
    }),
    pool: [["ask", 11], ["scen", 9]]
  });

  // 12 Community helpers
  def.push({
    key: "helpers", n: 12, items: D.helpers, scene: "market",
    titleEn: "Community Helpers", titleHi: "हमारे सहायक", shortEn: "Doctor, teacher, police, firefighter, farmer, cook, postman and cleaner.", shortHi: "डॉक्टर, शिक्षक, पुलिस, दमकलकर्मी, किसान, रसोइया, डाकिया और सफ़ाई कर्मचारी।",
    objEn: "know the people who help us 👮", objHi: "हमारी मदद करने वाले लोगों को जानना 👮",
    sumEn: "Doctors, teachers, police, firefighters, farmers, cooks, postmen and cleaners all help us every day.", sumHi: "डॉक्टर, शिक्षक, पुलिस, दमकलकर्मी, किसान, रसोइया, डाकिया और सफ़ाई कर्मचारी रोज़ हमारी मदद करते हैं।",
    goalEn: "Names eight community helpers in English and Hindi and tells how each one helps us.", goalHi: "आठ सहायकों के नाम अंग्रेज़ी और हिंदी में बताना और यह बताना कि हर कोई हमारी कैसे मदद करता है।",
    tapEn: (it) => "Tap the " + short(it).toLowerCase() + ".", tapHi: (it) => it.hi + " पर टैप करो।",
    acts: () => [
      matchAct("Helper and tool", "सहायक और उनकी चीज़", "Match each helper to what they use or bring.", "हर सहायक को उसकी चीज़ से मिलाओ।",
        ["doctor", "teacher", "firefighter", "postman"].map((id) => ({ key: id, leftEn: short(ALL[id]), leftHi: ALL[id].hi, leftHtml: pic(ALL[id]), rightEn: ALL[id].tool[0], rightHi: ALL[id].tool[1], okEn: okEnOf(ALL[id]), okHi: okHiOf(ALL[id]) }))),
      sayAct(ALL.doctor),
      mcqAct(askQ(ALL.police), "Who helps us?", "हमारी मदद कौन करता है?")
    ],
    extra: () => ({
      tool: [
        ["doctor", "Who gives us medicine?", "दवाई कौन देता है?"],
        ["teacher", "Who writes on the board in class?", "कक्षा में बोर्ड पर कौन लिखता है?"],
        ["firefighter", "Who rides the big red fire engine?", "बड़ी लाल दमकल गाड़ी में कौन आता है?"],
        ["postman", "Who brings letters and parcels to our home?", "हमारे घर चिट्ठियाँ और पार्सल कौन लाता है?"],
        ["farmer", "Who grows wheat in the field?", "खेत में गेहूँ कौन उगाता है?"]
      ].map(([id, qEn, qHi]) => {
        const a = ALL[id]; const w = shuf(["doctor", "teacher", "firefighter", "postman", "farmer", "cook", "police"].filter((x) => x !== id && !(id === "postman" && x === "cook")), rng(id + "t")).slice(0, 2);
        return Qx({
          qEn, qHi, options: shuf([optOf(a)].concat(w.map((x) => optOf(ALL[x]))), rng(id + "t2")), answer: id,
          hintEn: "Think about what each helper does.", hintHi: "सोचो, हर सहायक क्या काम करता है।", okEn: okEnOf(a), okHi: okHiOf(a), wid: id + "-tool"
        });
      })
    }),
    pool: [["ask", 8], ["tool", 5], ["tap", 7]]
  });

  // ------------------------------------------------------------------ assemble the units
  const QUOTA = { practiceCount: 8, masteryCount: 5, masteryNeed: 4 };
  def.forEach((cfg) => {
    const real = (cfg.realItems || cfg.items).filter((x) => !x.note && !x.month);
    const r = rng("world-" + cfg.key);
    const extra = cfg.extra();
    const bank = {
      ask: real.map(askQ).filter(Boolean),
      tap: shuf(real, r).map((it) => tapQ(it, real, r, cfg)),
      name: shuf(real, r).map((it) => nameQ(it, real, r))
    };
    Object.keys(extra).forEach((k) => { bank[k] = extra[k]; });
    let pool = [];
    cfg.pool.forEach(([kind, n]) => {
      const src = (bank[kind] || []).filter((q) => !pool.some((p) => p.qEn === q.qEn && p.answer === q.answer && p.showEmoji === q.showEmoji));
      pool = pool.concat(spread(src, n));
    });
    // top up to exactly 20 from whatever is left (never a repeat)
    const keyOf = (q) => [q.qEn, q.qHi, q.answer, q.showEmoji || ""].join("|");
    const have = new Set(pool.map(keyOf));
    if (pool.length < 20) {
      Object.keys(bank).forEach((k) => bank[k].forEach((q) => { if (pool.length < 20 && !have.has(keyOf(q))) { have.add(keyOf(q)); pool.push(q); } }));
    }
    pool = pool.slice(0, 20);
    pool.forEach((q, i) => { q.id = "lkg-world-" + cfg.n + "-q" + (i + 1); });
    const teachItems = cfg.items;
    const unit = Object.assign({
      id: "lkg-world-" + cfg.n, level: "lkg", subject: "world", n: cfg.n, premium: false, logic: false, world: true, worldKey: cfg.key,
      titleEn: cfg.titleEn, titleHi: cfg.titleHi, shortEn: cfg.shortEn, shortHi: cfg.shortHi,
      objEn: cfg.objEn, objHi: cfg.objHi, sumEn: cfg.sumEn, sumHi: cfg.sumHi, goalEn: cfg.goalEn, goalHi: cfg.goalHi,
      scene: cfg.scene,
      teach: { pose: "point", anim: "wave", capEn: cfg.objEn, capHi: cfg.objHi, speakEn: cfg.objEn, speakHi: cfg.objHi },
      worldItems: teachItems.map((it) => ({ id: it.id, en: it.en, hi: it.hi, sEn: it.sEn, sHi: it.sHi, note: !!it.note, month: !!it.month, html: pic(it) })),
      activities: cfg.acts(), practice: pool, mastery: []
    }, QUOTA);
    // never leave an old copy behind (script reload safety)
    const at = UNITS.findIndex((x) => x.id === unit.id);
    if (at >= 0) UNITS.splice(at, 1);
    UNITS.push(unit);
  });

  window.ChotuWorld = Object.assign(window.ChotuWorld || {}, {
    ALL, short, spokenEn, lastSentence, MONTH_EN, MONTH_HI,
    unitIds: def.map((c) => "lkg-world-" + c.n)
  });

  // ================================================================== teach carousel
  // One item at a time: big picture, the name in English AND Hindi, ONE sentence about it (text + voice).
  const Ch = () => window.Chotu;
  const esc = (t) => (window.ChotuUI && window.ChotuUI.esc ? window.ChotuUI.esc(t) : String(t));
  function chain(parts, alive) {
    let i = 0;
    (function next() {
      if (i >= parts.length || !alive()) return;
      const p = parts[i++];
      Ch().speakRaw(p[0], p[1], { remember: false, onDone: next, split: p[2] === false ? false : undefined });
    })();
  }
  function partsFor(it) {
    const hi = Ch().state.lang === "hi";
    const nameEn = spokenEn(it);
    let parts;
    if (it.note) parts = [[hi ? it.sHi : it.sEn, hi ? "hi-IN" : "en-IN"]];
    else if (hi) parts = [[it.hi, "hi-IN"], [nameEn, "en-IN"], [it.sHi, "hi-IN"]];
    else parts = [[nameEn, "en-IN"], [it.hi, "hi-IN"], [it.sEn, "en-IN"]];
    if (it.month) parts.push([(hi ? MONTH_HI : MONTH_EN).join(hi ? "। " : ", ") + (hi ? "।" : "."), hi ? "hi-IN" : "en-IN"]);
    return parts;
  }
  function drawTeach(stage, u, H) {
    const C = Ch(), cur = H.current();
    const items = u.worldItems, n = items.length;
    if (cur.slide == null) cur.slide = 0;
    function render(speakNow) {
      if (!cur || cur.step !== "teach" || C.state.screen !== "unit") return;
      const idx = cur.slide, it = items[idx], hi = C.state.lang === "hi";
      const first = hi ? it.hi : it.en, second = it.note ? "" : (hi ? it.en : it.hi);
      const mgrid = it.month ? '<div class="wd-months">' + MONTH_EN.map((m, i) => "<span><b>" + (hi ? MONTH_HI[i] : m) + "</b><i>" + (hi ? m : MONTH_HI[i]) + "</i></span>").join("") + "</div>" : "";
      stage.innerHTML = '<div class="wd-teach' + (it.note ? " is-note" : "") + '" data-slide="' + idx + '" data-item="' + esc(it.id) + '">' +
        '<div class="wd-top"><span class="wd-count">' + (idx + 1) + " / " + n + "</span></div>" +
        '<div class="wd-pic">' + it.html + "</div>" +
        '<div class="wd-names"><div class="wd-n1">' + esc(first) + "</div>" + (second ? '<div class="wd-n2">' + esc(second) + "</div>" : "") + "</div>" +
        mgrid +
        '<div class="wd-bubble"><img src="assets/chotu-point.png" alt="Chotu"><p class="wd-line">' + esc(hi ? it.sHi : it.sEn) + "</p></div>" +
        '<div class="wd-nav"><button type="button" class="wd-back"' + (idx === 0 ? " disabled" : "") + ">◀ " + esc(C.txt("Back", "पीछे")) + "</button>" +
        '<button type="button" class="say-again wd-again"><span class="sa-ico">🔁</span> ' + esc(C.txt("Say again", "फिर से सुनो")) + "</button></div></div>";
      const say = () => { C.stopSpeak(); chain(partsFor(it), () => cur.step === "teach" && cur.slide === idx && C.state.screen === "unit"); };
      stage.querySelector(".wd-again").addEventListener("click", () => { if (window.ChotuSfx) window.ChotuSfx.pop(); say(); });
      stage.querySelector(".wd-back").addEventListener("click", () => { if (cur.slide > 0) { cur.slide -= 1; render(true); } });
      H.setBar(idx + 1, n, ["Learn", "सीखो"]);
      H.nextBtn(idx < n - 1 ? C.txt("Next ▶", "आगे ▶") : C.txt("Let's play", "चलो खेलें"), true);
      if (speakNow !== false) setTimeout(say, 60);
    }
    cur._renderTeach = render;
    render(true);
  }
  function teachNext(cur, H) {
    const n = (cur.unit.worldItems || []).length;
    if (cur.slide == null) cur.slide = 0;
    if (cur.slide < n - 1) { cur.slide += 1; if (cur._renderTeach) cur._renderTeach(true); return true; }
    return false;
  }

  // ================================================================== home tile, home list, parent report row
  const WORLD_IDS = def.map((c) => "lkg-world-" + c.n);
  function doneCount() {
    try { const sv = window.ChotuCourse && window.ChotuCourse.save && window.ChotuCourse.save(); return WORLD_IDS.filter((id) => sv && sv.progress[id] && sv.progress[id].done).length; } catch (e) { return 0; }
  }
  function onLkg() { return Ch() && Ch().state && Ch().state.age === "lkg"; }
  function refreshTile() {
    const tile = document.getElementById("card-world");
    if (!tile || !Ch()) return;
    tile.classList.toggle("hidden", !onLkg());
    const l = document.getElementById("world-tile-label"); if (l) l.textContent = Ch().txt("Know My World", "मेरी दुनिया");
    const sb = document.getElementById("world-card-sub");
    if (sb) sb.textContent = Ch().txt("Fruits, animals, family, transport and more · " + doneCount() + " / 12", "फल, जानवर, परिवार, सवारियाँ और बहुत कुछ · " + doneCount() + " / 12");
  }
  function homeBlock() {
    const list = document.getElementById("unit-list");
    if (!list || !Ch()) return;
    list.querySelectorAll("[data-world]").forEach((x) => x.remove());
    if (!onLkg()) return;
    const C = Ch(), frag = document.createDocumentFragment();
    const head = document.createElement("p"); head.className = "subject-chip"; head.setAttribute("data-world", "1");
    head.textContent = C.txt("Know My World · Basic", "मेरी दुनिया · बेसिक"); frag.appendChild(head);
    def.forEach((c) => {
      const row = document.createElement("div"); row.className = "unit-item"; row.setAttribute("data-world", "1");
      row.innerHTML = '<span class="unit-n">' + c.n + '</span><div class="unit-text"></div><span class="pill pill-basic"></span>';
      row.querySelector(".unit-text").textContent = C.txt(c.titleEn, c.titleHi);
      row.querySelector(".pill").textContent = C.t("basicTag");
      frag.appendChild(row);
    });
    const premium = Array.from(list.querySelectorAll(".subject-chip")).find((x) => !x.getAttribute("data-world") && /Premium|प्रीमियम/.test(x.textContent));
    list.insertBefore(frag, premium || null);
  }
  function reportRow() {
    const row = document.getElementById("row-world"); if (!row || !Ch()) return;
    row.classList.toggle("hidden", !onLkg());
    const C = Ch(), d = doneCount();
    const label = document.getElementById("report-world-label"); if (label) label.textContent = C.txt("Know My World", "मेरी दुनिया");
    const v = document.getElementById("report-world");
    if (v) {
      const sv = window.ChotuCourse && window.ChotuCourse.save && window.ChotuCourse.save();
      const next = def.find((c) => !(sv && sv.progress["lkg-world-" + c.n] && sv.progress["lkg-world-" + c.n].done));
      v.textContent = C.txt(d + " of 12 units done" + (next ? ". Next: " + next.titleEn : ". All done!"), d + " / 12 इकाई पूरी" + (next ? "। अगली: " + next.titleHi : "। सब पूरा!"));
    }
  }
  function refreshAll() { refreshTile(); homeBlock(); reportRow(); }
  window.ChotuHooks = window.ChotuHooks || [];
  window.ChotuHooks.push({
    onHome() { refreshTile(); setTimeout(refreshAll, 0); }, // renderHome rebuilds the list right after this hook
    onI18n() { refreshAll(); setTimeout(refreshAll, 0); },
    onScreen(id) { if (id === "home" || id === "report" || id === "map") refreshAll(); }
  });
  const tile = document.getElementById("card-world");
  if (tile) tile.addEventListener("click", () => { if (window.ChotuCourse) window.ChotuCourse.openMap("world"); });
  Object.assign(window.ChotuWorld, { drawTeach, teachNext, refreshAll, doneCount });
})();
