# Chotu Teacher — clickable demo

A mobile-first English and Maths app for Indian children from Nursery (age 3) to Class 1 (age 6). The aim is to turn time already spent on phones into learning that feels like entertainment.

Live demo: [https://bizconsultant.github.io/chotu-teacher-demo/](https://bizconsultant.github.io/chotu-teacher-demo/). Best in Chrome or Safari, with the volume up so you can hear Chotu.

```bash
python3 -m http.server 4173
```

## What this demo includes

- **Full Nursery course** (age 3), **full LKG course** (age 4), **full UKG course** (age 5) and **full Class 1 course** (age 6): each has all 10 English and 10 Maths Basic units from the Age-wise Syllabus, plus Premium units (5 in Nursery and LKG, 6 in UKG and Class 1). Each unit has a Chotu-voiced teach segment, 2 or 3 activities (tap, match, clap, ten-frame, word building, compare, sort, trace, and more), a shuffled practice pool of 10+ questions, and a star-check that unlocks the next unit. Progress is saved in the browser. Thinking & Logic and Hindi-to-English bridging sit inside Basic units.
- A course map on the home screen, a 7-day trial, Basic ₹249/month or ₹949/year, Premium ₹349/month or ₹1,949/year, Family Premium ₹2,999/year (demo only — no payment). A toggle on the plans screen unlocks Premium units for this demo.
- **Chotu Reels**: 5 shorter, higher-quality clips per level (Nursery, LKG, UKG and Class 1), with scene backgrounds (market, home, school, Diwali, monsoon), animated Chotu poses, captions, sound effects, and a tap-along beat or quiz in every reel. Each reel is tied to a unit.
- English / Hindi toggle, Chotu's voice (`speechSynthesis`, pitch 1.6, `en-IN` / `hi-IN`)
- Stars, stickers, unlockable outfits, daily streak, and a parent screen-time limit

## Round H: clarity pass (Nursery first)

- **Subject routing fixed.** English, Maths and Thinking & Logic each open their own subject map (tabs: All, English, Maths, Logic). Before, all three tiles opened the same English-first map.
- **Slow voice.** Chotu speaks at rate 0.7 (pitch 1.4), one short sentence at a time with pauses. Parents can switch Slow or Normal (default Slow) on the plans screen and on the Screen time screen. Saved in `localStorage` (`chotuVoiceSpeed`).
- **Clear interaction.** Every activity starts with one spoken and written instruction, a big 🔁 *Say again* button, a pointing hand on tap tasks, and a glowing *Tap and say* mic on voice tasks. A first-time *How to play with Chotu* intro (tap, mic, stars) is also on the map under ❓.
- **Hints and retries.** Wrong: gentle hint and retry. After 2 wrong tries the right answer glows. Right: cheer and a star.
- **No repeats.** Each lesson draws its practice and star-check questions from one shuffled, de-duplicated deck without replacement, and the correct answer never sits in the same position twice in a row.
- **Objective and summary.** Every unit opens with "Today we will learn…", shows progress dots ("3 of 6"), and ends with "You learnt…" plus stars. The parent report lists each unit's learning goal and status.
- **Quality-checked Nursery units:** English 1 (sounds around us), English 2 (rhymes and claps), Maths 1 (sort and odd one out), in English and Hindi. The other Nursery units and the other levels use the new player but still have the older question text.
- **Rhymes** (Nursery and LKG): Twinkle Twinkle, Baa Baa Black Sheep, Johny Johny, Humpty Dumpty, Jack and Jill, Machli Jal Ki Rani Hai and Chanda Mama Door Ke, with karaoke highlighting, a simple tune, *Sing with me* and a fun check.

## Round U: UKG pass

- **Syllabus alignment.** All 26 UKG units (10 English, 10 Maths, 6 Premium) now carry the unit titles and goals from the *Chotu Teacher: Age-wise Syllabus* Page (UKG, age 5), and the Thinking & Logic thread is flagged on Maths 1, 2, 4, 8, 9 and 10. See `js/ukg-v2.js` and the home unit list in `js/app.js`.
- **Reworked to the Nursery standard** (picture-led, English and Hindi, objective card, one instruction per task, hints, "You learnt" summary, parent goal): English 1 (Phase 2 fluency, then Phase 3 sh, ch, th, ng, plus j, v, w, x, y, z, qu), English 2 (vowel digraphs ai, ee, igh, oa, oo) and Maths 1 (bonds to 10 and make-10 talk). Each has a 20-item pool: 8 for practice and 5 for the star check, with a star-check retry drawn from the unused items first.
- **New UKG rhymes** (traditional, public domain): Rain, Rain, Go Away; Hickory Dickory Dock (time); One, Two, Buckle My Shoe (counting); Five Currant Buns (take away 1); Aloo Kachaloo (Hindi folk rhyme). Rhymes are now listed per level (Nursery and LKG keep their 7).
- The other 23 UKG units have the syllabus title and goal but still the older question text.

## Round C: Class 1 pass

- **Syllabus alignment.** All 26 Class 1 units (10 English, 10 Maths, 6 Premium) now carry the unit titles and goals from the *Chotu Teacher: Age-wise Syllabus* Page (Class 1, age 6; NCERT *Mridang* & *Joyful Mathematics*, NIPUN Bharat aligned), and the Thinking & Logic thread is flagged on Maths 1, 3, 4, 5, 7 and 10. See `js/class1-v2.js` and `js/app.js`.
- **Reworked to the Nursery/UKG standard** (picture-led, English and Hindi, objective card, one instruction per task, hints, "You learnt" summary, parent goal): English 1 (*Mridang, Two Little Hands*: action words, body-part labels, sentence reading, and Phase 3–4 phonics revisit), English 2 (*Greetings, including Namaste, and a written greeting*: social/time situations, polite words, capital letter & punctuation checks) and Maths 1 (*Shape properties and a logic sort, from What is Long? What is Round?*: rolling/sliding/stacking reasons, counting faces and corners, shape logic puzzles). Each has a 20-item pool: 8 for practice and 5 for the star check, with a star-check retry drawn from the unused items first.
- **New Class 1 rhymes** (traditional, public domain): *Once I Saw a Little Bird* (also in NCERT Class 1 *Marigold*), *Here We Go Round the Mulberry Bush*, *Old MacDonald Had a Farm*, *Thirty Days Hath September*, and *Haathi Raja Kahan Chale* (traditional Hindi folk rhyme).
- The other 23 Class 1 units have the syllabus title and goal but still the older question text.

## Round K: LKG "Know My World" (मेरी दुनिया)

- **New subject** with its own home tile (LKG only) and its own map tab, 12 units: Know the Fruits (10 items), Vegetables (10), Animals (15), Spices (8 + a safety note), Relationships (14), Transport (11 + 3 safety notes), Colours (10), My Body (9), Shapes Around Us (8), Days, Months & Seasons (7 days, 12 months, 4 seasons incl. monsoon), Good Habits & Safety (11) and Community Helpers (8). Units unlock in order and show in the parent report and goals.
- **Every item** shows its English and Hindi name, a big picture, and ONE short sentence (text + voice): Chotu says the name (English then Hindi in English mode, Hindi then English in Hindi mode), then the sentence, all through the central cover-voice `speak()`. Right answers in activities and practice reuse the same line ("Yes! Banana. Monkeys love bananas!").
- **Pictures:** emoji where one is clearly right; otherwise flat 2D drawings in `js/world-art.js` (guava, chikoo, papaya, jamun, litchi, bhindi, lauki, karela, baingan, gobhi, palak, 7 spices, 14 relatives, 8 helpers, auto-rickshaw, bullock cart, colour swatches, shapes, day tiles, safety signs).
- Content lives in `js/world-data.js`, the unit builder and teach carousel in `js/world.js`. Each unit: objective card, teach carousel, 3 activities (say-it, sort, match with pictures, or a tap question), a 20-question no-repeat pool (8 practice, 5 star check, 7 fresh for a retry), "You learnt" card, parent goal, full Hindi mode.

## Limits

- This is a front-end web prototype, not a native Play Store or App Store app. Nothing is billed. Parent reports use clearly labelled sample data.
- Speech voices depend on the device. Recognition works best in Chrome or Edge on Android, and Safari on newer iPhones, on a secure (HTTPS) page.
- Stars, stickers, outfits, streaks, time limits and course progress are stored in the browser (`localStorage`).
