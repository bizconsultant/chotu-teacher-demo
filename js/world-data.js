/* Chotu Teacher "Know My World" (LKG, age 4): the content for the 12 units.
   Every item has: English name, Hindi name, a picture, and ONE short spoken sentence (EN + HI) about it.
   pic: "e:<emoji>" (only emoji that are clearly right) or "s:<key>" (a ChotuArt drawing).
   ask: [questionEn, questionHi, wrongId1, wrongId2]  -> a "who/which is it?" question whose answer is this item.
   sim: items with the same sim tag are never put side by side (they look alike). */
(function () {
  "use strict";
  const I = (id, en, hi, pic, sEn, sHi, o) => Object.assign({ id, en, hi, pic, sEn, sHi }, o || {});

  const fruits = [
    I("mango", "Mango", "आम", "e:🥭", "Mango is the king of fruits. It is sweet and yellow!", "आम फलों का राजा है। यह मीठा और पीला होता है!",
      { ask: ["Which fruit is the king of fruits?", "कौन-सा फल फलों का राजा है?", "apple", "litchi"] }),
    I("banana", "Banana", "केला", "e:🍌", "Banana is yellow and soft. Monkeys love bananas!", "केला पीला और मुलायम होता है। बंदरों को केले बहुत पसंद हैं!",
      { ask: ["Which fruit do monkeys love?", "बंदरों को कौन-सा फल बहुत पसंद है?", "apple", "papaya"] }),
    I("apple", "Apple", "सेब", "e:🍎", "Apple is crunchy and sweet. It is red or green.", "सेब कुरकुरा और मीठा होता है। यह लाल या हरा होता है।",
      { ask: ["Which fruit is crunchy and red?", "कौन-सा फल कुरकुरा और लाल है?", "chikoo", "jamun"] }),
    I("guava", "Guava", "अमरूद", "s:guava", "Guava is green outside. Some guavas are pink inside!", "अमरूद बाहर से हरा होता है। कुछ अमरूद अंदर से गुलाबी होते हैं!",
      { ask: ["Which fruit is green outside and pink inside?", "कौन-सा फल बाहर से हरा और अंदर से गुलाबी है?", "chikoo", "jamun"] }),
    I("chikoo", "Chikoo", "चीकू", "s:chikoo", "Chikoo is brown and very sweet. It is soft inside.", "चीकू भूरा और बहुत मीठा होता है। यह अंदर से नरम होता है।",
      { ask: ["Which fruit is brown and very sweet?", "कौन-सा फल भूरा और बहुत मीठा है?", "apple", "grapes"] }),
    I("papaya", "Papaya", "पपीता", "s:papaya", "Papaya is orange inside. It has tiny black seeds.", "पपीता अंदर से नारंगी होता है। इसमें छोटे काले बीज होते हैं।",
      { ask: ["Which fruit is orange inside with tiny black seeds?", "कौन-सा फल अंदर से नारंगी है और उसमें छोटे काले बीज हैं?", "banana", "litchi"] }),
    I("jamun", "Jamun", "जामुन", "s:jamun", "Jamun is a small purple fruit. It turns your tongue purple!", "जामुन छोटा बैंगनी फल है। इसे खाने से जीभ बैंगनी हो जाती है!",
      { ask: ["Which fruit turns your tongue purple?", "कौन-सा फल जीभ को बैंगनी कर देता है?", "mango", "apple"] }),
    I("litchi", "Litchi", "लीची", "s:litchi", "Litchi has a rough red skin. Inside it is white and juicy.", "लीची का छिलका लाल और खुरदुरा होता है। अंदर से यह सफ़ेद और रसीली होती है।",
      { ask: ["Which fruit has a rough red skin and is white inside?", "कौन-सा फल खुरदुरे लाल छिलके वाला है और अंदर से सफ़ेद है?", "banana", "chikoo"] }),
    I("grapes", "Grapes", "अंगूर", "e:🍇", "Grapes grow in bunches. They are small and juicy.", "अंगूर गुच्छों में लगते हैं। ये छोटे और रसीले होते हैं।",
      { ask: ["Which fruit grows in bunches?", "कौन-सा फल गुच्छों में लगता है?", "apple", "chikoo"] }),
    I("watermelon", "Watermelon", "तरबूज़", "e:🍉", "Watermelon is green outside and red inside. It has lots of water!", "तरबूज़ बाहर से हरा और अंदर से लाल होता है। इसमें बहुत पानी होता है!",
      { ask: ["Which fruit is green outside, red inside and full of water?", "कौन-सा फल बाहर से हरा, अंदर से लाल और पानी से भरा है?", "mango", "jamun"] })
  ];

  const vegetables = [
    I("aloo", "Potato (Aloo)", "आलू", "e:🥔", "Aloo grows under the soil. A samosa has aloo inside!", "आलू मिट्टी के अंदर उगता है। समोसे में आलू भरा होता है!",
      { ask: ["Which vegetable is inside a samosa?", "समोसे के अंदर कौन-सी सब्ज़ी होती है?", "palak", "karela"] }),
    I("tamatar", "Tomato (Tamatar)", "टमाटर", "e:🍅", "Tamatar is red and round. We put it in chutney and sabzi.", "टमाटर लाल और गोल होता है। हम इसे चटनी और सब्ज़ी में डालते हैं।",
      { ask: ["Which vegetable is red and round?", "कौन-सी सब्ज़ी लाल और गोल है?", "baingan", "lauki"] }),
    I("pyaaz", "Onion (Pyaaz)", "प्याज़", "e:🧅", "Pyaaz has many layers. It can make us cry!", "प्याज़ में कई परतें होती हैं। इसे काटने पर आँखों में आँसू आ जाते हैं!",
      { ask: ["Which vegetable makes us cry when we cut it?", "कौन-सी सब्ज़ी काटने पर हमें रुला देती है?", "gajar", "bhindi"] }),
    I("gajar", "Carrot (Gajar)", "गाजर", "e:🥕", "Gajar is orange and crunchy. Rabbits love carrots!", "गाजर नारंगी और कुरकुरी होती है। खरगोश को गाजर बहुत पसंद है!",
      { ask: ["Which vegetable do rabbits love?", "खरगोश को कौन-सी सब्ज़ी बहुत पसंद है?", "karela", "baingan"] }),
    I("bhindi", "Okra (Bhindi)", "भिंडी", "s:bhindi", "Bhindi is green with a pointy end. It is also called lady finger.", "भिंडी हरी होती है और उसका सिरा नुकीला होता है। इसे लेडी फ़िंगर भी कहते हैं।",
      { sim: "g", ask: ["Which vegetable is called lady finger?", "किस सब्ज़ी को लेडी फ़िंगर भी कहते हैं?", "gobhi", "tamatar"] }),
    I("lauki", "Bottle gourd (Lauki)", "लौकी", "s:lauki", "Lauki is long and light green. It has a lot of water.", "लौकी लंबी और हल्की हरी होती है। इसमें बहुत पानी होता है।",
      { sim: "g", ask: ["Which vegetable is long and light green like a bottle?", "कौन-सी सब्ज़ी बोतल जैसी लंबी और हल्की हरी है?", "baingan", "tamatar"] }),
    I("karela", "Bitter gourd (Karela)", "करेला", "s:karela", "Karela is green and bumpy. It tastes bitter!", "करेला हरा और खुरदुरा होता है। यह स्वाद में कड़वा होता है!",
      { sim: "g", ask: ["Which vegetable tastes bitter?", "कौन-सी सब्ज़ी स्वाद में कड़वी है?", "aloo", "gajar"] }),
    I("baingan", "Brinjal (Baingan)", "बैंगन", "s:baingan", "Baingan is shiny and purple. It has a green hat!", "बैंगन चमकदार और बैंगनी होता है। उसके ऊपर हरी टोपी होती है!",
      { ask: ["Which vegetable is purple with a green hat?", "कौन-सी सब्ज़ी बैंगनी है और उस पर हरी टोपी है?", "tamatar", "palak"] }),
    I("gobhi", "Cauliflower (Gobhi)", "गोभी", "s:gobhi", "Gobhi looks like white flowers. We make aloo gobhi!", "गोभी सफ़ेद फूलों जैसी दिखती है। हम आलू-गोभी की सब्ज़ी बनाते हैं!",
      { ask: ["Which vegetable looks like white flowers?", "कौन-सी सब्ज़ी सफ़ेद फूलों जैसी दिखती है?", "gajar", "bhindi"] }),
    I("palak", "Spinach (Palak)", "पालक", "s:palak", "Palak is green and leafy. It helps us grow strong!", "पालक हरा और पत्तेदार होता है। यह हमें मज़बूत बनाता है!",
      { ask: ["Which vegetable is green and leafy?", "कौन-सी सब्ज़ी हरी और पत्तेदार है?", "aloo", "tamatar"] })
  ];

  const animals = [
    I("cow", "Cow", "गाय", "e:🐄", "Cow gives us milk. She says moo!", "गाय हमें दूध देती है। वह कहती है, मूँ!",
      { grp: "farm", sound: ["moo", "मूँ-मूँ"], home: ["cowshed", "गौशाला"], baby: ["calf", "बछड़ा"], ask: ["Which animal gives us milk and says moo?", "कौन-सा जानवर दूध देता है और मूँ-मूँ करता है?", "elephant", "lion"] }),
    I("goat", "Goat", "बकरी", "e:🐐", "Goat jumps and climbs. She says meh-meh!", "बकरी कूदती और चढ़ती है। वह कहती है, में-में!",
      { grp: "farm", sound: ["meh-meh", "में-में"], ask: ["Which animal says meh-meh?", "कौन-सा जानवर में-में करता है?", "cow", "dog"] }),
    I("hen", "Hen", "मुर्गी", "e:🐔", "Hen lays eggs. She says cluck-cluck!", "मुर्गी अंडे देती है। वह कहती है, कुक-कुक!",
      { grp: "farm", sound: ["cluck-cluck", "कुक-कुक"], home: ["coop", "दड़बा"], baby: ["chick", "चूज़ा"], ask: ["Which animal lays eggs and says cluck-cluck?", "कौन-सा जानवर अंडे देता है और कुक-कुक करता है?", "cow", "monkey"] }),
    I("dog", "Dog", "कुत्ता", "e:🐕", "Dog is our best friend. He says bow-wow!", "कुत्ता हमारा सबसे अच्छा दोस्त है। वह कहता है, भौं-भौं!",
      { grp: "pet", sound: ["bow-wow", "भौं-भौं"], home: ["kennel", "कुत्ते का घर"], baby: ["puppy", "पिल्ला"], ask: ["Which animal says bow-wow?", "कौन-सा जानवर भौं-भौं करता है?", "cat", "cow"] }),
    I("cat", "Cat", "बिल्ली", "e:🐈", "Cat drinks milk. She says meow!", "बिल्ली दूध पीती है। वह कहती है, म्याऊँ!",
      { grp: "pet", sim: "cat", sound: ["meow", "म्याऊँ"], baby: ["kitten", "बिल्ली का बच्चा"], ask: ["Which animal drinks milk and says meow?", "कौन-सा जानवर दूध पीता है और म्याऊँ करता है?", "dog", "elephant"] }),
    I("elephant", "Elephant", "हाथी", "e:🐘", "Elephant is the biggest animal on land. It has a long trunk!", "हाथी ज़मीन का सबसे बड़ा जानवर है। उसकी लंबी सूँड़ होती है!",
      { grp: "wild", home: ["forest", "जंगल"], baby: ["calf", "बछड़ा"], ask: ["Which animal has a long trunk?", "किस जानवर की लंबी सूँड़ होती है?", "dog", "cow"] }),
    I("lion", "Lion", "शेर", "e:🦁", "Lion is the king of the jungle. He roars loudly!", "शेर जंगल का राजा है। वह ज़ोर से दहाड़ता है!",
      { grp: "wild", sim: "cat", sound: ["roar", "दहाड़"], home: ["den", "माँद"], baby: ["cub", "शावक"], ask: ["Which animal is the king of the jungle?", "कौन-सा जानवर जंगल का राजा है?", "monkey", "goat"] }),
    I("tiger", "Tiger", "बाघ", "e:🐅", "Tiger has orange and black stripes. It is India's national animal!", "बाघ के शरीर पर नारंगी और काली धारियाँ होती हैं। यह भारत का राष्ट्रीय पशु है!",
      { grp: "wild", sim: "cat", ask: ["Which animal has stripes and is India's national animal?", "किस जानवर पर धारियाँ हैं और जो भारत का राष्ट्रीय पशु है?", "cow", "monkey"] }),
    I("monkey", "Monkey", "बंदर", "e:🐒", "Monkey jumps from tree to tree. It loves bananas!", "बंदर पेड़ों पर कूदता है। उसे केले बहुत पसंद हैं!",
      { grp: "wild", home: ["tree", "पेड़"], ask: ["Which animal jumps from tree to tree?", "कौन-सा जानवर पेड़ पर कूदता है?", "elephant", "fish"] }),
    I("peacock", "Peacock", "मोर", "e:🦚", "Peacock is India's national bird. It dances in the rain!", "मोर भारत का राष्ट्रीय पक्षी है। यह बारिश में नाचता है!",
      { grp: "bird", ask: ["Which bird is India's national bird?", "कौन-सा पक्षी भारत का राष्ट्रीय पक्षी है?", "parrot", "duck"] }),
    I("parrot", "Parrot", "तोता", "e:🦜", "Parrot is green. It can say words like you!", "तोता हरा होता है। वह तुम्हारी तरह बोल सकता है!",
      { grp: "bird", ask: ["Which bird is green and can say words?", "कौन-सा पक्षी हरा है और शब्द बोल सकता है?", "peacock", "hen"] }),
    I("duck", "Duck", "बत्तख", "e:🦆", "Duck swims in the pond. She says quack-quack!", "बत्तख तालाब में तैरती है। वह कहती है, क्वैक-क्वैक!",
      { grp: "bird", sound: ["quack-quack", "क्वैक-क्वैक"], home: ["pond", "तालाब"], baby: ["duckling", "बत्तख का बच्चा"], ask: ["Which bird swims in the pond and says quack-quack?", "कौन-सा पक्षी तालाब में तैरता है और क्वैक-क्वैक करता है?", "parrot", "peacock"] }),
    I("fish", "Fish", "मछली", "e:🐟", "Fish lives in water. It swims with its fins.", "मछली पानी में रहती है। वह पंखों से तैरती है।",
      { grp: "sea", home: ["water", "पानी"], ask: ["Which animal lives in water and swims with fins?", "कौन-सा जानवर पानी में रहता है और पंखों से तैरता है?", "dog", "hen"] }),
    I("whale", "Whale", "व्हेल", "e:🐋", "Whale is the biggest animal in the sea!", "व्हेल समुद्र का सबसे बड़ा जानवर है!",
      { grp: "sea", ask: ["Which animal is the biggest in the sea?", "समुद्र का सबसे बड़ा जानवर कौन-सा है?", "crab", "duck"] }),
    I("crab", "Crab", "केकड़ा", "e:🦀", "Crab walks sideways. It has two big claws!", "केकड़ा बगल की ओर चलता है। उसके दो बड़े पंजे होते हैं!",
      { grp: "sea", ask: ["Which animal walks sideways and has two big claws?", "कौन-सा जानवर बगल की ओर चलता है और उसके दो बड़े पंजे हैं?", "whale", "fish"] })
  ];

  const spices = [
    I("haldi", "Turmeric (Haldi)", "हल्दी", "s:haldi", "Haldi is yellow. Mummy puts it in dal.", "हल्दी पीली होती है। मम्मी इसे दाल में डालती हैं।",
      { ask: ["Which spice is yellow?", "कौन-सा मसाला पीला है?", "jeera", "dalchini"] }),
    I("jeera", "Cumin (Jeera)", "जीरा", "s:jeera", "Jeera is a small brown seed. It makes dal smell yummy.", "जीरा छोटा भूरा बीज होता है। इससे दाल की खुशबू बढ़ जाती है।",
      { sim: "seed", ask: ["Which spice is a small brown seed that makes dal smell yummy?", "कौन-सा मसाला छोटा भूरा बीज है जिससे दाल की खुशबू बढ़ती है?", "haldi", "elaichi"] }),
    I("mirch", "Chilli (Mirch)", "मिर्च", "e:🌶️", "Mirch is red and hot! It makes food spicy.", "मिर्च लाल और तीखी होती है! इससे खाना तीखा हो जाता है।",
      { ask: ["Which spice is red and hot?", "कौन-सा मसाला लाल और तीखा है?", "haldi", "jeera"] }),
    I("dhaniya", "Coriander (Dhaniya)", "धनिया", "s:dhaniya", "Dhaniya seeds are round and light brown. The green leaves are dhaniya too!", "धनिये के बीज गोल और हल्के भूरे होते हैं। हरी पत्तियाँ भी धनिया कहलाती हैं!",
      { sim: "seed", ask: ["Which spice has round light-brown seeds?", "कौन-सा मसाला गोल हल्के भूरे बीजों वाला है?", "haldi", "dalchini"] }),
    I("elaichi", "Cardamom (Elaichi)", "इलायची", "s:elaichi", "Elaichi is small and green. It makes chai smell nice.", "इलायची छोटी और हरी होती है। इससे चाय की खुशबू अच्छी हो जाती है।",
      { ask: ["Which spice is small and green, and goes in chai?", "कौन-सा मसाला छोटा और हरा है, और चाय में डलता है?", "haldi", "rai"] }),
    I("laung", "Clove (Laung)", "लौंग", "s:laung", "Laung looks like a tiny brown nail. It has a strong smell.", "लौंग छोटी भूरी कील जैसी दिखती है। इसकी खुशबू तेज़ होती है।",
      { sim: "seed", ask: ["Which spice looks like a tiny nail?", "कौन-सा मसाला छोटी कील जैसा दिखता है?", "dalchini", "haldi"] }),
    I("dalchini", "Cinnamon (Dalchini)", "दालचीनी", "s:dalchini", "Dalchini is a brown stick from a tree. It smells sweet.", "दालचीनी पेड़ की छाल की भूरी डंडी होती है। इसकी खुशबू मीठी होती है।",
      { ask: ["Which spice is a brown stick from a tree?", "कौन-सा मसाला पेड़ की छाल की भूरी डंडी है?", "haldi", "rai"] }),
    I("rai", "Mustard seeds (Rai)", "राई", "s:rai", "Rai is a tiny round black seed. It pops in hot oil!", "राई छोटा गोल काला बीज होता है। गर्म तेल में यह चटकता है!",
      { sim: "seed", ask: ["Which spice is a tiny round black seed that pops in hot oil?", "कौन-सा मसाला छोटा गोल काला बीज है जो गर्म तेल में चटकता है?", "haldi", "dalchini"] })
  ];
  const spiceNote = I("spice-safety", "Safety first!", "पहले सुरक्षा!", "s:note-warn",
    "Spices are strong. Never taste spices alone. Ask an adult first!", "मसाले तेज़ होते हैं। अकेले कभी मसाले मत चखो। पहले किसी बड़े से पूछो!", { note: true });

  const R = (en, hi) => [en, hi];
  const family = [
    I("mummy", "Mummy", "मम्मी", "s:fam-mummy", "Mummy is my mother. She gives me lots of hugs!", "मम्मी मेरी माँ हैं। वे मुझे ढेर सारा प्यार करती हैं!",
      { rel: R("my mother", "मेरी माँ"), ask: ["Who is your mother?", "तुम्हारी माँ कौन हैं?", "papa", "chacha"] }),
    I("papa", "Papa", "पापा", "s:fam-papa", "Papa is my father. He plays with me.", "पापा मेरे पिता हैं। वे मेरे साथ खेलते हैं।",
      { rel: R("my father", "मेरे पिता"), ask: ["Who is your father?", "तुम्हारे पिता कौन हैं?", "mummy", "mama"] }),
    I("dadi", "Dadi", "दादी", "s:fam-dadi", "Dadi is papa's mummy. She tells lovely stories!", "दादी पापा की मम्मी हैं। वे सुंदर कहानियाँ सुनाती हैं!",
      { rel: R("papa's mummy", "पापा की मम्मी"), ask: ["Who is papa's mummy?", "पापा की मम्मी कौन हैं?", "nani", "chachi"] }),
    I("dada", "Dada", "दादा", "s:fam-dada", "Dada is papa's papa. He takes me for walks!", "दादा पापा के पापा हैं। वे मुझे सैर पर ले जाते हैं!",
      { rel: R("papa's papa", "पापा के पापा"), ask: ["Who is papa's papa?", "पापा के पापा कौन हैं?", "nana", "chacha"] }),
    I("nani", "Nani", "नानी", "s:fam-nani", "Nani is mummy's mummy. She makes yummy food!", "नानी मम्मी की मम्मी हैं। वे स्वादिष्ट खाना बनाती हैं!",
      { rel: R("mummy's mummy", "मम्मी की मम्मी"), ask: ["Who is mummy's mummy?", "मम्मी की मम्मी कौन हैं?", "dadi", "mami"] }),
    I("nana", "Nana", "नाना", "s:fam-nana", "Nana is mummy's papa. He tells funny jokes!", "नाना मम्मी के पापा हैं। वे मज़ेदार चुटकुले सुनाते हैं!",
      { rel: R("mummy's papa", "मम्मी के पापा"), ask: ["Who is mummy's papa?", "मम्मी के पापा कौन हैं?", "dada", "mama"] }),
    I("chacha", "Chacha", "चाचा", "s:fam-chacha", "Chacha is papa's brother. He loves to play!", "चाचा पापा के भाई हैं। उन्हें खेलना बहुत पसंद है!",
      { rel: R("papa's brother", "पापा के भाई"), ask: ["Who is papa's brother?", "पापा के भाई कौन हैं?", "mama", "bhaiya"] }),
    I("chachi", "Chachi", "चाची", "s:fam-chachi", "Chachi is chacha's wife. She is very kind!", "चाची चाचा की पत्नी हैं। वे बहुत दयालु हैं!",
      { rel: R("chacha's wife", "चाचा की पत्नी"), ask: ["Who is chacha's wife?", "चाचा की पत्नी कौन हैं?", "mami", "bua"] }),
    I("mama", "Mama", "मामा", "s:fam-mama", "Mama is mummy's brother. He brings me toffees!", "मामा मम्मी के भाई हैं। वे मेरे लिए टॉफ़ी लाते हैं!",
      { rel: R("mummy's brother", "मम्मी के भाई"), ask: ["Who is mummy's brother?", "मम्मी के भाई कौन हैं?", "chacha", "dada"] }),
    I("mami", "Mami", "मामी", "s:fam-mami", "Mami is mama's wife. She gives me big hugs!", "मामी मामा की पत्नी हैं। वे मुझे गले लगाती हैं!",
      { rel: R("mama's wife", "मामा की पत्नी"), ask: ["Who is mama's wife?", "मामा की पत्नी कौन हैं?", "chachi", "masi"] }),
    I("bua", "Bua", "बुआ", "s:fam-bua", "Bua is papa's sister. She loves me a lot!", "बुआ पापा की बहन हैं। वे मुझे बहुत प्यार करती हैं!",
      { rel: R("papa's sister", "पापा की बहन"), ask: ["Who is papa's sister?", "पापा की बहन कौन हैं?", "masi", "didi"] }),
    I("masi", "Masi", "मौसी", "s:fam-masi", "Masi is mummy's sister. She plays with me!", "मौसी मम्मी की बहन हैं। वे मेरे साथ खेलती हैं!",
      { rel: R("mummy's sister", "मम्मी की बहन"), ask: ["Who is mummy's sister?", "मम्मी की बहन कौन हैं?", "bua", "nani"] }),
    I("bhaiya", "Bhaiya", "भैया", "s:fam-bhaiya", "Bhaiya is my big brother. We play together!", "भैया मेरे बड़े भाई हैं। हम साथ खेलते हैं!",
      { rel: R("my big brother", "मेरे बड़े भाई"), ask: ["Who is your big brother?", "तुम्हारे बड़े भाई कौन हैं?", "didi", "chacha"] }),
    I("didi", "Didi", "दीदी", "s:fam-didi", "Didi is my big sister. She helps me!", "दीदी मेरी बड़ी बहन हैं। वे मेरी मदद करती हैं!",
      { rel: R("my big sister", "मेरी बड़ी बहन"), ask: ["Who is your big sister?", "तुम्हारी बड़ी बहन कौन हैं?", "bhaiya", "bua"] })
  ];

  const transport = [
    I("auto", "Auto-rickshaw", "ऑटो-रिक्शा", "s:auto", "Auto-rickshaw has three wheels. It goes beep beep!", "ऑटो-रिक्शा में तीन पहिये होते हैं। यह पीं-पीं करता है!",
      { grp: "land", ask: ["Which vehicle has three wheels and goes beep beep?", "किस सवारी में तीन पहिये होते हैं और वह पीं-पीं करती है?", "bus", "bicycle"] }),
    I("bus", "Bus", "बस", "e:🚌", "Bus is big. Many people ride in it to school and work.", "बस बड़ी होती है। इसमें बहुत लोग स्कूल और काम पर जाते हैं।",
      { grp: "land", ask: ["Which big vehicle carries many people to school?", "कौन-सी बड़ी सवारी बहुत लोगों को स्कूल ले जाती है?", "bicycle", "boat"] }),
    I("car", "Car", "कार", "e:🚗", "Car has four wheels. We sit with a seat belt on!", "कार में चार पहिये होते हैं। हम सीट बेल्ट बाँधकर बैठते हैं!",
      { grp: "land", ask: ["Which vehicle has four wheels and a seat belt?", "किस सवारी में चार पहिये और सीट बेल्ट होती है?", "bicycle", "boat"] }),
    I("bicycle", "Bicycle", "साइकिल", "e:🚲", "Bicycle has two wheels. We pedal to make it go!", "साइकिल में दो पहिये होते हैं। पैडल मारने से यह चलती है!",
      { grp: "land", ask: ["Which vehicle do we pedal?", "किस सवारी को हम पैडल मारकर चलाते हैं?", "car", "bus"] }),
    I("bullockcart", "Bullock cart", "बैलगाड़ी", "s:bullockcart", "Bullock cart is pulled by bullocks. We see it in villages.", "बैलगाड़ी को बैल खींचते हैं। यह गाँव में दिखती है।",
      { grp: "land", ask: ["Which vehicle is pulled by bullocks?", "किस सवारी को बैल खींचते हैं?", "car", "train"] }),
    I("train", "Train", "रेलगाड़ी", "e:🚆", "Train runs on tracks. It goes chuk-chuk!", "रेलगाड़ी पटरी पर चलती है। यह छुक-छुक करती है!",
      { grp: "land", ask: ["Which vehicle runs on tracks and goes chuk-chuk?", "कौन-सी सवारी पटरी पर चलती है और छुक-छुक करती है?", "bus", "boat"] }),
    I("metro", "Metro", "मेट्रो", "e:🚇", "Metro runs fast in big cities. Some metros go under the ground!", "मेट्रो बड़े शहरों में तेज़ चलती है। कुछ मेट्रो ज़मीन के नीचे चलती हैं!",
      { grp: "land", ask: ["Which vehicle can run under the ground in a big city?", "कौन-सी सवारी बड़े शहर में ज़मीन के नीचे भी चलती है?", "bus", "aeroplane"] }),
    I("boat", "Boat", "नाव", "e:⛵", "Boat floats on water. Some boats have a sail!", "नाव पानी पर तैरती है। कुछ नावों में पाल होता है!",
      { grp: "water", ask: ["Which vehicle floats on water and can have a sail?", "कौन-सी सवारी पानी पर तैरती है और उसमें पाल हो सकता है?", "bus", "helicopter"] }),
    I("ship", "Ship", "पानी का जहाज़", "e:🚢", "Ship is a very big boat. It carries many people and things.", "जहाज़ बहुत बड़ी नाव जैसा होता है। यह बहुत लोग और सामान ले जाता है।",
      { grp: "water", ask: ["Which vehicle is a very big boat?", "कौन-सी सवारी बहुत बड़ी नाव जैसी है?", "bus", "bicycle"] }),
    I("aeroplane", "Aeroplane", "हवाई जहाज़", "e:✈️", "Aeroplane flies high in the sky. It goes zoom!", "हवाई जहाज़ आसमान में ऊँचा उड़ता है। यह ज़ूम करके जाता है!",
      { grp: "air", ask: ["Which vehicle flies high in the sky and goes zoom?", "कौन-सी सवारी आसमान में ऊँची उड़ती है और ज़ूम करती है?", "ship", "car"] }),
    I("helicopter", "Helicopter", "हेलीकॉप्टर", "e:🚁", "Helicopter has a big fan on top. It can go up and down!", "हेलीकॉप्टर के ऊपर बड़ा पंखा होता है। यह सीधे ऊपर-नीचे जा सकता है!",
      { grp: "air", ask: ["Which vehicle has a big fan on top?", "किस सवारी के ऊपर बड़ा पंखा होता है?", "car", "ship"] })
  ];
  const transportNotes = [
    I("tnote-road", "Road safety", "सड़क सुरक्षा", "s:note-warn", "Hold an adult's hand to cross the road. Look both ways first!", "सड़क पार करते समय किसी बड़े का हाथ पकड़ो। पहले दोनों तरफ़ देखो!", { note: true }),
    I("tnote-belt", "Seat belt and helmet", "सीट बेल्ट और हेलमेट", "s:note-warn", "Wear a seat belt in a car. Wear a helmet on a bike!", "कार में सीट बेल्ट बाँधो। बाइक पर हेलमेट पहनो!", { note: true }),
    I("tnote-line", "Yellow line", "पीली रेखा", "s:note-warn", "At the metro or train station, stand behind the yellow line.", "मेट्रो या रेलवे स्टेशन पर पीली रेखा के पीछे खड़े रहो।", { note: true })
  ];

  const colours = [
    I("col-red", "Red", "लाल", "s:col-red", "Red is the colour of a tomato.", "लाल रंग टमाटर जैसा होता है।", { ex: "🍅", sim: "r", ask: ["Which colour is a tomato?", "टमाटर किस रंग का होता है?", "col-blue", "col-green"] }),
    I("col-yellow", "Yellow", "पीला", "s:col-yellow", "Yellow is the colour of a banana and the sun.", "पीला रंग केले और सूरज जैसा होता है।", { ex: "🍌", sim: "o", ask: ["Which colour is a banana?", "केला किस रंग का होता है?", "col-blue", "col-red"] }),
    I("col-blue", "Blue", "नीला", "s:col-blue", "Blue is the colour of the sky.", "नीला रंग आसमान जैसा होता है।", { ex: "🌊", sim: "b", ask: ["Which colour is the sky?", "आसमान किस रंग का होता है?", "col-red", "col-brown"] }),
    I("col-green", "Green", "हरा", "s:col-green", "Green is the colour of leaves and grass.", "हरा रंग पत्तियों और घास जैसा होता है।", { ex: "🌿", ask: ["Which colour are leaves?", "पत्ते किस रंग के होते हैं?", "col-red", "col-blue"] }),
    I("col-orange", "Orange", "नारंगी", "s:col-orange", "Orange is the colour of an orange fruit.", "नारंगी रंग संतरे जैसा होता है।", { ex: "🍊", sim: "o", ask: ["Which colour is an orange fruit?", "संतरा किस रंग का होता है?", "col-green", "col-blue"] }),
    I("col-pink", "Pink", "गुलाबी", "s:col-pink", "Pink is the colour of a pretty flower.", "गुलाबी रंग सुंदर फूल जैसा होता है।", { ex: "🌸", sim: "r", ask: ["Which colour is a pretty pink flower?", "सुंदर गुलाबी फूल किस रंग का होता है?", "col-black", "col-brown"] }),
    I("col-white", "White", "सफ़ेद", "s:col-white", "White is the colour of milk.", "सफ़ेद रंग दूध जैसा होता है।", { ex: "🥛", ask: ["Which colour is milk?", "दूध किस रंग का होता है?", "col-black", "col-green"] }),
    I("col-black", "Black", "काला", "s:col-black", "Black is the colour of the night sky.", "काला रंग रात के आसमान जैसा होता है।", { ex: "🌑", sim: "k", ask: ["Which colour is the night sky?", "रात का आसमान किस रंग का होता है?", "col-white", "col-yellow"] }),
    I("col-brown", "Brown", "भूरा", "s:col-brown", "Brown is the colour of chocolate.", "भूरा रंग चॉकलेट जैसा होता है।", { ex: "🍫", sim: "k", ask: ["Which colour is chocolate?", "चॉकलेट किस रंग की होती है?", "col-blue", "col-green"] }),
    I("col-purple", "Purple", "बैंगनी", "s:col-purple", "Purple is the colour of grapes and jamun.", "बैंगनी रंग अंगूर और जामुन जैसा होता है।", { ex: "🍇", sim: "b", ask: ["Which colour is a jamun?", "जामुन किस रंग का होता है?", "col-yellow", "col-orange"] })
  ];

  const body = [
    I("eyes", "Eyes", "आँखें", "e:👀", "We see with our eyes. Eyes can open and close.", "हम आँखों से देखते हैं। आँखें खुलती और बंद होती हैं।", { job: ["see", "देखना"], ask: ["What do we use to see?", "हम देखने के लिए क्या इस्तेमाल करते हैं?", "ears", "nose"] }),
    I("ears", "Ears", "कान", "e:👂", "We hear with our ears. We hear songs and stories!", "हम कानों से सुनते हैं। हम गाने और कहानियाँ सुनते हैं!", { job: ["hear", "सुनना"], ask: ["What do we use to hear?", "हम सुनने के लिए क्या इस्तेमाल करते हैं?", "eyes", "hands"] }),
    I("nose", "Nose", "नाक", "e:👃", "We smell with our nose. Flowers smell lovely!", "हम नाक से सूँघते हैं। फूलों की खुशबू बहुत अच्छी लगती है!", { job: ["smell", "सूँघना"], ask: ["What do we use to smell?", "हम सूँघने के लिए क्या इस्तेमाल करते हैं?", "ears", "hands"] }),
    I("mouth", "Mouth", "मुँह", "e:👄", "We eat and talk with our mouth.", "हम मुँह से खाते और बोलते हैं।", { job: ["eat and talk", "खाना और बोलना"], ask: ["What do we use to eat and talk?", "हम खाने और बोलने के लिए क्या इस्तेमाल करते हैं?", "nose", "eyes"] }),
    I("tongue", "Tongue", "जीभ", "e:👅", "We taste with our tongue. Sweet, sour and spicy!", "हम जीभ से स्वाद चखते हैं। मीठा, खट्टा और तीखा!", { job: ["taste", "स्वाद चखना"], ask: ["What do we use to taste sweet and sour?", "हम मीठा और खट्टा चखने के लिए क्या इस्तेमाल करते हैं?", "ears", "hands"] }),
    I("teeth", "Teeth", "दाँत", "e:🦷", "We chew food with our teeth. Brush them every day!", "हम दाँतों से खाना चबाते हैं। इन्हें रोज़ साफ़ करो!", { job: ["chew", "चबाना"], ask: ["What do we use to chew food?", "हम खाना चबाने के लिए क्या इस्तेमाल करते हैं?", "hands", "eyes"] }),
    I("hands", "Hands", "हाथ", "e:🖐️", "We hold things with our hands. We clap and wave!", "हम हाथों से चीज़ें पकड़ते हैं। हम ताली बजाते और हाथ हिलाते हैं!", { job: ["clap", "ताली बजाना"], ask: ["What do we use to clap?", "हम ताली बजाने के लिए क्या इस्तेमाल करते हैं?", "legs", "nose"] }),
    I("legs", "Legs", "टाँगें", "e:🦵", "We walk and run with our legs.", "हम टाँगों से चलते और दौड़ते हैं।", { job: ["run", "दौड़ना"], ask: ["What do we use to run?", "हम दौड़ने के लिए क्या इस्तेमाल करते हैं?", "hands", "ears"] }),
    I("feet", "Feet", "पैर", "e:🦶", "Our feet help us stand. We wear chappals on our feet.", "हमारे पैर हमें खड़ा रखते हैं। हम पैरों में चप्पल पहनते हैं।", { ask: ["Where do we wear chappals?", "हम चप्पल कहाँ पहनते हैं?", "hands", "ears"] })
  ];

  const shapes = [
    I("sh-circle", "Circle", "गोला", "s:shape-circle", "Circle is round like a ball. It has no corners!", "गोला गेंद की तरह गोल होता है। इसमें कोई कोना नहीं होता!", { ex: "⚽", sim: "c", ask: ["Which shape is round with no corners?", "कौन-सा आकार गोल है और उसमें कोई कोना नहीं है?", "sh-triangle", "sh-star"] }),
    I("sh-square", "Square", "वर्ग", "s:shape-square", "Square has four sides that are all the same.", "वर्ग की चारों भुजाएँ एक जैसी होती हैं।", { sim: "q", ask: ["Which shape has four sides that are all the same?", "किस आकार की चारों भुजाएँ एक जैसी हैं?", "sh-circle", "sh-triangle"] }),
    I("sh-triangle", "Triangle", "त्रिकोण", "s:shape-triangle", "Triangle has three sides. A samosa looks like a triangle!", "त्रिकोण की तीन भुजाएँ होती हैं। समोसा त्रिकोण जैसा दिखता है!", { ask: ["Which shape has three sides, like a samosa?", "किस आकार की तीन भुजाएँ हैं, समोसे जैसा?", "sh-circle", "sh-heart"] }),
    I("sh-rectangle", "Rectangle", "आयत", "s:shape-rectangle", "Rectangle has two long sides and two short sides. A door is a rectangle!", "आयत की दो भुजाएँ लंबी और दो छोटी होती हैं। दरवाज़ा आयत जैसा होता है!", { ex: "🚪", sim: "q", ask: ["Which shape is long like a door?", "कौन-सा आकार दरवाज़े जैसा लंबा है?", "sh-circle", "sh-star"] }),
    I("sh-star", "Star", "तारा", "s:shape-star", "Star twinkles in the sky at night!", "तारे रात को आसमान में टिमटिमाते हैं!", { ex: "⭐", ask: ["Which shape twinkles in the night sky?", "कौन-सा आकार रात में आसमान में टिमटिमाता है?", "sh-square", "sh-circle"] }),
    I("sh-heart", "Heart", "दिल", "s:shape-heart", "Heart is the shape of love. Our heart goes dhak-dhak!", "दिल प्यार का निशान है। हमारा दिल धक-धक करता है!", { ex: "❤️", ask: ["Which shape means love?", "कौन-सा आकार प्यार का निशान है?", "sh-square", "sh-triangle"] }),
    I("sh-oval", "Oval", "अंडाकार", "s:shape-oval", "Oval is like a stretched circle. An egg is an oval!", "अंडाकार खिंचे हुए गोले जैसा होता है। अंडा अंडाकार होता है!", { ex: "🥚", sim: "c", ask: ["Which shape is like an egg?", "कौन-सा आकार अंडे जैसा है?", "sh-square", "sh-triangle"] }),
    I("sh-diamond", "Diamond", "डायमंड", "s:shape-diamond", "Diamond looks like a kite. It has four sides.", "डायमंड पतंग जैसा दिखता है। इसकी चार भुजाएँ होती हैं।", { sim: "q", ask: ["Which shape looks like a kite?", "कौन-सा आकार पतंग जैसा दिखता है?", "sh-circle", "sh-heart"] })
  ];

  const days = [
    I("day-mon", "Monday", "सोमवार", "s:day-mon", "Monday comes after Sunday. School starts!", "सोमवार रविवार के बाद आता है। स्कूल शुरू होता है!", { ask: ["Which day comes after Sunday?", "रविवार के बाद कौन-सा दिन आता है?", "day-wed", "day-fri"] }),
    I("day-tue", "Tuesday", "मंगलवार", "s:day-tue", "Tuesday comes after Monday.", "मंगलवार सोमवार के बाद आता है।", { ask: ["Which day comes after Monday?", "सोमवार के बाद कौन-सा दिन आता है?", "day-thu", "day-sat"] }),
    I("day-wed", "Wednesday", "बुधवार", "s:day-wed", "Wednesday comes after Tuesday. It is the middle of the school week.", "बुधवार मंगलवार के बाद आता है। यह स्कूल के हफ़्ते के बीच में आता है।", { ask: ["Which day comes after Tuesday?", "मंगलवार के बाद कौन-सा दिन आता है?", "day-mon", "day-sat"] }),
    I("day-thu", "Thursday", "गुरुवार", "s:day-thu", "Thursday comes after Wednesday.", "गुरुवार बुधवार के बाद आता है।", { ask: ["Which day comes after Wednesday?", "बुधवार के बाद कौन-सा दिन आता है?", "day-mon", "day-sun"] }),
    I("day-fri", "Friday", "शुक्रवार", "s:day-fri", "Friday comes after Thursday. The week is almost over!", "शुक्रवार गुरुवार के बाद आता है। हफ़्ता लगभग ख़त्म हो गया!", { ask: ["Which day comes after Thursday?", "गुरुवार के बाद कौन-सा दिन आता है?", "day-tue", "day-sun"] }),
    I("day-sat", "Saturday", "शनिवार", "s:day-sat", "Saturday comes after Friday.", "शनिवार शुक्रवार के बाद आता है।", { ask: ["Which day comes after Friday?", "शुक्रवार के बाद कौन-सा दिन आता है?", "day-mon", "day-wed"] }),
    I("day-sun", "Sunday", "रविवार", "s:day-sun", "Sunday is a holiday. We play and rest!", "रविवार छुट्टी का दिन है। हम खेलते और आराम करते हैं!", { ask: ["Which day is a holiday when we play and rest?", "कौन-सा दिन छुट्टी का है जब हम खेलते और आराम करते हैं?", "day-tue", "day-thu"] })
  ];
  const months = I("months", "12 Months", "12 महीने", "e:🗓️", "A year has twelve months. January is first and December is last.", "एक साल में बारह महीने होते हैं। जनवरी पहला और दिसंबर आख़िरी महीना है।",
    { month: true });
  const seasons = [
    I("se-summer", "Summer", "गर्मी", "e:☀️", "Summer is hot and sunny. We eat mangoes and kulfi!", "गर्मी में तेज़ धूप और गर्मी होती है। हम आम और कुल्फ़ी खाते हैं!", { ask: ["In which season do we eat lots of mangoes?", "किस मौसम में हम ढेर सारे आम खाते हैं?", "se-winter", "se-monsoon"] }),
    I("se-monsoon", "Monsoon", "बरसात", "e:🌧️", "Monsoon is the rainy season. We see rainbows and splash in puddles!", "बरसात में बहुत बारिश होती है। हम इंद्रधनुष देखते हैं और पानी में छप-छप करते हैं!", { ask: ["In which season does it rain a lot?", "किस मौसम में बहुत बारिश होती है?", "se-summer", "se-winter"] }),
    I("se-winter", "Winter", "सर्दी", "e:❄️", "Winter is cold. We wear sweaters and drink hot milk.", "सर्दी में ठंड होती है। हम स्वेटर पहनते हैं और गरम दूध पीते हैं।", { ask: ["In which season do we wear sweaters?", "किस मौसम में हम स्वेटर पहनते हैं?", "se-summer", "se-monsoon"] }),
    I("se-spring", "Spring", "बसंत", "e:🌸", "Spring is a lovely season. Flowers bloom and the weather is nice.", "बसंत सुहावना मौसम है। फूल खिलते हैं और मौसम अच्छा होता है।", { ask: ["In which season do flowers bloom?", "किस मौसम में फूल खिलते हैं?", "se-winter", "se-summer"] })
  ];

  const habits = [
    I("wash", "Wash hands", "हाथ धोना", "e:🧼", "Wash your hands with soap before you eat. Germs go away!", "खाने से पहले साबुन से हाथ धोओ। कीटाणु भाग जाते हैं!", { ask: ["What should we do before we eat?", "खाने से पहले हमें क्या करना चाहिए?", "sleep", "bath"] }),
    I("brush", "Brush teeth", "दाँत साफ़ करना", "e:🦷", "Brush your teeth in the morning and at night.", "सुबह और रात को दाँत साफ़ करो।", { ask: ["Which habit keeps our teeth clean?", "कौन-सी आदत हमारे दाँत साफ़ रखती है?", "bath", "water"] }),
    I("bath", "Take a bath", "नहाना", "e:🛁", "Take a bath every day. You feel fresh and clean!", "रोज़ नहाओ। तुम ताज़ा और साफ़ महसूस करोगे!", { ask: ["Which habit makes us fresh and clean all over?", "कौन-सी आदत हमें पूरी तरह ताज़ा और साफ़ करती है?", "sleep", "water"] }),
    I("water", "Drink water", "पानी पीना", "e:💧", "Drink water to stay healthy and strong.", "स्वस्थ और मज़बूत रहने के लिए पानी पियो।", { ask: ["What should we do when we are thirsty?", "प्यास लगने पर हमें क्या करना चाहिए?", "sleep", "bath"] }),
    I("food", "Eat healthy food", "सेहतमंद खाना", "e:🥗", "Eat fruits, vegetables and dal. They make you strong!", "फल, सब्ज़ियाँ और दाल खाओ। इनसे तुम मज़बूत बनते हो!", { ask: ["Which habit is about eating fruits, vegetables and dal?", "कौन-सी आदत फल, सब्ज़ी और दाल खाने की है?", "wash", "sleep"] }),
    I("sleep", "Sleep early", "जल्दी सोना", "e:😴", "Sleep early at night. Your body needs rest.", "रात को जल्दी सोओ। शरीर को आराम चाहिए।", { ask: ["What do we do at night to rest our body?", "रात को शरीर को आराम देने के लिए हम क्या करते हैं?", "wash", "water"] }),
    I("polite", "Say please and thank you", "कृपया और धन्यवाद कहना", "e:🙏", "Say please and thank you. Be polite and kind!", "कृपया और धन्यवाद कहो। विनम्र और दयालु बनो!", { ask: ["Which habit is about saying please and thank you?", "कौन-सी आदत कृपया और धन्यवाद कहने की है?", "bath", "sleep"] }),
    I("road", "Cross the road safely", "सड़क सुरक्षित पार करना", "e:🚦", "Cross the road with an adult. Hold their hand.", "बड़ों के साथ सड़क पार करो। उनका हाथ पकड़ो।", { sf: 1, ask: ["Which safety rule is about the road?", "कौन-सा सुरक्षा नियम सड़क के बारे में है?", "fire", "medicine"] }),
    I("fire", "Stay away from fire", "आग से दूर रहना", "e:🔥", "Do not touch fire, matches or hot things. They can burn you!", "आग, माचिस या गरम चीज़ों को मत छुओ। इनसे जल सकते हो!", { sf: 1, ask: ["Which safety rule is about matches and hot things?", "कौन-सा सुरक्षा नियम माचिस और गरम चीज़ों के बारे में है?", "road", "stranger"] }),
    I("stranger", "Do not go with strangers", "अजनबी के साथ न जाना", "e:🙅", "Never go with a stranger. Tell mummy or papa.", "किसी अजनबी के साथ कभी मत जाओ। मम्मी या पापा को बताओ।", { sf: 1, ask: ["Which safety rule is about people we do not know?", "कौन-सा सुरक्षा नियम अनजान लोगों के बारे में है?", "road", "fire"] }),
    I("medicine", "Ask before medicine", "दवाई से पहले बड़ों से पूछना", "e:💊", "Never eat medicine or tablets alone. Ask an adult.", "दवाई या गोली कभी अकेले मत खाओ। किसी बड़े से पूछो।", { sf: 1, ask: ["Which safety rule is about tablets?", "कौन-सा सुरक्षा नियम गोलियों के बारे में है?", "road", "fire"] })
  ];

  const helpers = [
    I("doctor", "Doctor", "डॉक्टर", "s:helper-doctor", "Doctor helps us when we are sick. Doctors give us medicine.", "डॉक्टर बीमार होने पर हमारी मदद करते हैं। वे हमें दवाई देते हैं।", { tool: ["💊 medicine", "💊 दवाई"], ask: ["Who helps us when we are sick?", "बीमार होने पर हमारी मदद कौन करता है?", "teacher", "farmer"] }),
    I("teacher", "Teacher", "शिक्षक", "s:helper-teacher", "Teacher teaches us at school. We learn new things!", "शिक्षक स्कूल में हमें पढ़ाते हैं। हम नई चीज़ें सीखते हैं!", { tool: ["📚 books", "📚 किताबें"], ask: ["Who teaches us at school?", "स्कूल में हमें कौन पढ़ाता है?", "police", "cook"] }),
    I("police", "Police", "पुलिस", "s:helper-police", "Police keep us safe. They help us when we are lost.", "पुलिस हमें सुरक्षित रखती है। खो जाने पर वे हमारी मदद करते हैं।", { ask: ["Who keeps us safe and helps us when we are lost?", "हमें सुरक्षित कौन रखता है और खो जाने पर मदद करता है?", "doctor", "farmer"] }),
    I("firefighter", "Firefighter", "दमकलकर्मी", "s:helper-firefighter", "Firefighters put out fires. They ride a big red fire engine!", "दमकलकर्मी आग बुझाते हैं। वे बड़ी लाल गाड़ी में आते हैं!", { tool: ["🚒 fire engine", "🚒 दमकल गाड़ी"], ask: ["Who puts out fires?", "आग कौन बुझाता है?", "cook", "postman"] }),
    I("farmer", "Farmer", "किसान", "s:helper-farmer", "Farmer grows rice, wheat and vegetables for us.", "किसान हमारे लिए चावल, गेहूँ और सब्ज़ियाँ उगाते हैं।", { tool: ["🌾 wheat", "🌾 गेहूँ"], ask: ["Who grows rice, wheat and vegetables?", "चावल, गेहूँ और सब्ज़ियाँ कौन उगाता है?", "teacher", "firefighter"] }),
    I("cook", "Cook", "रसोइया", "s:helper-cook", "Cook makes tasty food for us.", "रसोइया हमारे लिए स्वादिष्ट खाना बनाते हैं।", { ask: ["Who makes tasty food for us?", "हमारे लिए स्वादिष्ट खाना कौन बनाता है?", "police", "postman"] }),
    I("postman", "Postman", "डाकिया", "s:helper-postman", "Postman brings letters and parcels to our home.", "डाकिया हमारे घर चिट्ठियाँ और पार्सल लाते हैं।", { tool: ["✉️ letters", "✉️ चिट्ठियाँ"], ask: ["Who brings letters to our home?", "हमारे घर चिट्ठियाँ कौन लाता है?", "doctor", "farmer"] }),
    I("cleaner", "Cleaner", "सफ़ाई कर्मचारी", "s:helper-cleaner", "Cleaners keep our streets and school clean. Thank you, cleaners!", "सफ़ाई कर्मचारी हमारी गलियाँ और स्कूल साफ़ रखते हैं। उन्हें धन्यवाद!", { ask: ["Who keeps our streets and school clean?", "हमारी गलियाँ और स्कूल साफ़ कौन रखता है?", "teacher", "cook"] })
  ];

  window.ChotuWorldData = {
    fruits, vegetables, animals, spices, spiceNote, family, transport, transportNotes, colours, body, shapes, days, months, seasons, habits, helpers
  };
})();
