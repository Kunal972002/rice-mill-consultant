// ============================================================
// PRODUCTS DATA — Add or edit products here.
// Photos go in /public/images/products/
// ============================================================

export type Category =
  | 'cleaning'
  | 'shelling'
  | 'whitening'
  | 'grading'
  | 'handling'

export type PartsCategory =
  | 'rubber-rolls'
  | 'emery'
  | 'sieves'
  | 'belts'
  | 'bearings'
  | 'elevator-parts'
  | 'motors'

export interface Product {
  id: string
  type: 'machine' | 'spare-part'
  category: Category | PartsCategory
  name: string
  nameHi: string
  nameMr: string
  oneLiner: string
  oneLinerHi: string
  oneLinerMr: string
  description: string
  capacity?: string
  keyPoints: string[]
  photo: string          // path under /public/
  photos?: string[]
}

export const MACHINES: Product[] = [
  {
    id: 'pre-cleaner',
    type: 'machine',
    category: 'cleaning',
    name: 'Pre-Cleaner (Paddy Cleaner)',
    nameHi: 'प्री-क्लीनर (धान सफाई मशीन)',
    nameMr: 'प्री-क्लीनर (धान स्वच्छ करण्याची मशीन)',
    oneLiner: 'Removes dust, straw and large impurities from paddy before milling.',
    oneLinerHi: 'मिलिंग से पहले धान से धूल, पुआल और बड़ी गंदगी निकालती है।',
    oneLinerMr: 'मिलिंगपूर्वी धानातून धूळ, काड व मोठ्या अशुद्धी काढते.',
    description: 'The pre-cleaner is the first step in every rice mill. It uses sieves and an air column to remove straw, dust, husk pieces, stones (large) and other foreign material. Clean paddy means less wear on later machines and better final rice quality.',
    capacity: '3–10 tonnes per hour (TPH)',
    keyPoints: [
      'Reduces wear on sheller and whitener',
      'Improves milling efficiency',
      'Double sieve for thorough cleaning',
      'Low power consumption',
    ],
    photo: '/images/products/pre-cleaner.jpg',
  },
  {
    id: 'destoner',
    type: 'machine',
    category: 'cleaning',
    name: 'Destoner',
    nameHi: 'डेस्टोनर (पत्थर निकालने की मशीन)',
    nameMr: 'डेस्टोनर (दगड काढण्याची मशीन)',
    oneLiner: 'Separates stones and heavy impurities from paddy by specific gravity.',
    oneLinerHi: 'धान से पत्थर और भारी अशुद्धियाँ विशिष्ट गुरुत्व से अलग करती है।',
    oneLinerMr: 'विशिष्ट गुरुत्वाकर्षणाने धानातून दगड व जड अशुद्धी वेगळ्या करते.',
    description: 'Even after pre-cleaning, small stones remain mixed with paddy. The destoner uses a vibrating deck and air suction to separate stones by weight difference. Stones left in paddy cause serious damage to sheller rolls and whiteners.',
    capacity: '3–8 TPH',
    keyPoints: [
      'Protects sheller rolls from stone damage',
      'Air-aspiration destoning table',
      'Easy stone discharge',
      'Must-have before the sheller',
    ],
    photo: '/images/products/destoner.jpg',
  },
  {
    id: 'rubber-roll-sheller',
    type: 'machine',
    category: 'shelling',
    name: 'Rubber Roll Sheller',
    nameHi: 'रबर रोल शेलर',
    nameMr: 'रबर रोल शेलर',
    oneLiner: 'Removes husk from paddy using two counter-rotating rubber rolls.',
    oneLinerHi: 'दो विपरीत दिशा में घूमते रबर रोल से धान की भूसी निकालती है।',
    oneLinerMr: 'दोन विरुद्ध दिशेने फिरणाऱ्या रबर रोलने धानाचा भुसा काढते.',
    description: 'The sheller is the heart of a rice mill. Two rubber rolls press against each other at high speed, cracking the husk off the paddy without breaking the grain. The gap between rolls is adjustable. Worn rolls reduce shelling efficiency and cause high broken rice. Proper selection of roll hardness and regular adjustment are key to good output.',
    capacity: '1.5–5 TPH',
    keyPoints: [
      'Adjustable roll gap for different paddy varieties',
      'Roll hardness selection important for variety',
      'Monitor roll wear — replace before output drops',
      'Husk aspirator removes husk after shelling',
    ],
    photo: '/images/products/sheller.jpg',
  },
  {
    id: 'paddy-separator',
    type: 'machine',
    category: 'shelling',
    name: 'Paddy Separator',
    nameHi: 'पैडी सेपरेटर',
    nameMr: 'पॅडी सेपरेटर',
    oneLiner: 'Separates unhusked paddy from brown rice after shelling.',
    oneLinerHi: 'शेलिंग के बाद बिना भूसी वाले धान को ब्राउन राइस से अलग करती है।',
    oneLinerMr: 'शेलिंगनंतर न सुटलेला धान तपकिरी तांदळापासून वेगळा करते.',
    description: 'After shelling, the mixture contains brown rice (shelled), unshelled paddy, and broken pieces. The paddy separator uses a tray-deck vibrating system: paddy grains rise to the top tray and return to the sheller inlet, while brown rice moves to the whitener. Proper adjustment prevents paddy from mixing in white rice.',
    capacity: '2–6 TPH',
    keyPoints: [
      'Returns unshelled paddy to sheller automatically',
      'Tray angle and vibration adjustable',
      'Key to reducing paddy in final rice',
      'Inspect regularly for worn tray surfaces',
    ],
    photo: '/images/products/destoner.jpg',
  },
  {
    id: 'whitener',
    type: 'machine',
    category: 'whitening',
    name: 'Whitener (Abrasive)',
    nameHi: 'व्हाइटनर (अब्रेसिव)',
    nameMr: 'व्हाइटनर (अब्रेसिव)',
    oneLiner: 'Removes the bran layer from brown rice to produce white rice.',
    oneLinerHi: 'ब्राउन राइस से चोकर की परत हटाकर सफेद चावल बनाती है।',
    oneLinerMr: 'तपकिरी तांदळावरचा कोंडा थर काढून पांढरा तांदूळ तयार करते.',
    description: 'The whitener uses an emery stone roller that rotates inside a perforated screen. Friction removes the bran layer. Whitener pressure is adjustable — too high causes breakage and heat, too low leaves bran on rice. Emery stones wear out and must be replaced when output quality drops.',
    capacity: '1–4 TPH',
    keyPoints: [
      'Emery stone grade and wear affects quality',
      'High pressure = more broken rice and heat',
      'Bran collects below — check discharge regularly',
      'Water mist option available on some models',
    ],
    photo: '/images/mill-hero.jpg',
  },
  {
    id: 'polisher',
    type: 'machine',
    category: 'whitening',
    name: 'Polisher (Friction / Water)',
    nameHi: 'पॉलिशर (फ्रिक्शन / वॉटर)',
    nameMr: 'पॉलिशर (फ्रिक्शन / वॉटर)',
    oneLiner: 'Gives white rice a bright, glossy finish and removes remaining bran.',
    oneLinerHi: 'सफेद चावल को चमकदार बनाती है और बचे हुए चोकर को हटाती है।',
    oneLinerMr: 'पांढऱ्या तांदळाला चकचकीत रूप देते आणि उरलेला कोंडा काढते.',
    description: 'After the whitener, rice still has a dull appearance. The polisher uses friction or a water mist to remove the last traces of bran and polish the surface. Water polishing improves shine but requires careful water control. Too much water causes clumping; too little gives poor shine.',
    capacity: '1–3 TPH',
    keyPoints: [
      'Water-mist amount must be calibrated carefully',
      'Polishing screens wear and must be replaced',
      'Overpolishing causes grain breakage',
      'Temperature check important — heat = bran sticking',
    ],
    photo: '/images/mill-walkthrough.jpg',
  },
  {
    id: 'grader',
    type: 'machine',
    category: 'grading',
    name: 'Grader / Sifter',
    nameHi: 'ग्रेडर / सिफ्टर',
    nameMr: 'ग्रेडर / सिफ्टर',
    oneLiner: 'Separates whole grains from broken and small pieces by size.',
    oneLinerHi: 'आकार के अनुसार साबुत अनाज को टूटे और छोटे टुकड़ों से अलग करती है।',
    oneLinerMr: 'आकारानुसार साबूत दाणे व तुटके वेगळे करते.',
    description: 'Rice is sold by grade — whole grain fetches the best price. The grader uses vibrating sieves of different mesh sizes to separate whole grains, half-broken, and small broken pieces. Proper sieve selection and regular cleaning of mesh is important for accurate separation.',
    capacity: '2–8 TPH',
    keyPoints: [
      'Sieve mesh selection determines grade accuracy',
      'Clean sieves regularly — blocked mesh causes mixing',
      'Broken percentage tracking shows whitener health',
      'Sieve frames must seal properly',
    ],
    photo: '/images/products/grader.jpg',
  },
  {
    id: 'colour-sorter',
    type: 'machine',
    category: 'grading',
    name: 'Colour Sorter',
    nameHi: 'कलर सॉर्टर',
    nameMr: 'कलर सॉर्टर',
    oneLiner: 'Removes discoloured, damaged and foreign grains using optical sensors.',
    oneLinerHi: 'ऑप्टिकल सेंसर से रंगीन, खराब और अलग अनाज को हटाती है।',
    oneLinerMr: 'ऑप्टिकल सेन्सरने रंगीत, खराब व परकीय दाणे काढते.',
    description: 'Even after grading, some discoloured or damaged grains remain. The colour sorter uses cameras and air jets to detect and remove them one by one. It is the last quality gate before packing. Sensitivity setting is a balance — too sensitive rejects good rice, too lenient passes bad grains.',
    capacity: '1–5 TPH',
    keyPoints: [
      'Camera lens must be kept clean',
      'Ejector nozzles require periodic cleaning',
      'Sensitivity calibration is critical',
      'Major quality requirement for export and premium rice',
    ],
    photo: '/images/products/colour-sorter.jpg',
  },
  {
    id: 'bucket-elevator',
    type: 'machine',
    category: 'handling',
    name: 'Bucket Elevator',
    nameHi: 'बकेट एलिवेटर',
    nameMr: 'बकेट एलिव्हेटर',
    oneLiner: 'Carries paddy or rice vertically from one level to the next.',
    oneLinerHi: 'धान या चावल को एक स्तर से दूसरे स्तर तक ऊपर ले जाती है।',
    oneLinerMr: 'धान किंवा तांदूळ एका स्तरावरून दुसऱ्या स्तरावर वर नेते.',
    description: 'Bucket elevators move material upward between floors in a rice mill. Buckets are attached to a belt or chain. If the elevator chokes, it usually means feed rate is too high, belt tension is wrong, or buckets are worn. Regular inspection prevents costly downtime.',
    capacity: '3–15 TPH',
    keyPoints: [
      'Check belt tension monthly',
      'Replace worn or cracked buckets promptly',
      'Choking often caused by overfeeding',
      'Boot section needs regular cleaning',
    ],
    photo: '/images/products/bucket-elevator.jpg',
  },
]

export const SPARE_PARTS: Product[] = [
  {
    id: 'rubber-rolls',
    type: 'spare-part',
    category: 'rubber-rolls',
    name: 'Rubber Rolls (Sheller Rolls)',
    nameHi: 'रबर रोल (शेलर रोल)',
    nameMr: 'रबर रोल (शेलर रोल)',
    oneLiner: 'The main wearing part of the sheller — must be matched to paddy variety.',
    oneLinerHi: 'शेलर का मुख्य घिसने वाला हिस्सा — धान की किस्म के अनुसार चुनें।',
    oneLinerMr: 'शेलरचा मुख्य झिजणारा भाग — धानाच्या जातीनुसार निवडा.',
    description: 'Rubber rolls are the most replaced part in a rice mill. Available in various hardness grades (60–90 Shore). Soft rolls (60–70 Shore) suit long-grain paddy; harder rolls (75–90 Shore) suit short-grain. Wrong hardness means high broken rice or poor shelling.',
    keyPoints: [
      'Available in 60, 70, 75, 80, 85, 90 Shore hardness',
      'Replace as a pair — always both rolls together',
      'Diameter loss of 3mm signals time to replace',
      'Store away from sunlight and heat',
    ],
    photo: '/images/products/sheller.jpg',
  },
  {
    id: 'emery-stones',
    type: 'spare-part',
    category: 'emery',
    name: 'Emery Stones & Whitener Screens',
    nameHi: 'एमरी स्टोन और व्हाइटनर स्क्रीन',
    nameMr: 'एमरी स्टोन आणि व्हाइटनर स्क्रीन',
    oneLiner: 'The abrasive core of the whitener — worn stones mean poor whitening.',
    oneLinerHi: 'व्हाइटनर का घर्षण भाग — घिसे पत्थर मतलब कम चमक।',
    oneLinerMr: 'व्हाइटनरचा घर्षण भाग — झिजलेले दगड म्हणजे खराब पांढरेपणा.',
    description: 'Emery stones (also called grinding stones) are the roller core in abrasive whiteners. Available in coarse and fine grades. The perforated screen around it also wears and must be checked. Screen holes too large means bran mixes in white rice.',
    keyPoints: [
      'Coarse grade for first pass, fine for second',
      'Cracked stones must be replaced immediately',
      'Inspect screen holes — deformed holes pass bran',
      'Available in standard dimensions for most machines',
    ],
    photo: '/images/products/grader.jpg',
  },
  {
    id: 'sieves',
    type: 'spare-part',
    category: 'sieves',
    name: 'Sieves and Sieve Frames',
    nameHi: 'चलनी और चलनी फ्रेम',
    nameMr: 'चाळणी आणि चाळणी फ्रेम',
    oneLiner: 'Vibrating sieves for cleaners, destoners and graders — available in all mesh sizes.',
    oneLinerHi: 'क्लीनर, डेस्टोनर और ग्रेडर के लिए कंपन चलनी — सभी मेश साइज में।',
    oneLinerMr: 'क्लीनर, डेस्टोनर व ग्रेडरसाठी कंपन चाळण्या — सर्व मेश साइजमध्ये.',
    description: 'Wire mesh sieves separate material by size in cleaners and graders. Mesh sizes must match the paddy variety and machine. Broken wires or stretched mesh cause poor separation. Sieves are consumable items and must be inspected weekly.',
    keyPoints: [
      'Galvanised and stainless steel options',
      'Standard and custom hole sizes available',
      'Inspect for broken wires every week',
      'Proper tensioning in frame is critical',
    ],
    photo: '/images/products/pre-cleaner.jpg',
  },
  {
    id: 'v-belts',
    type: 'spare-part',
    category: 'belts',
    name: 'V-Belts and Pulleys',
    nameHi: 'वी-बेल्ट और पुली',
    nameMr: 'व्ही-बेल्ट आणि पुली',
    oneLiner: 'Power transmission belts and pulleys — wrong size causes slip and energy waste.',
    oneLinerHi: 'पावर ट्रांसमिशन बेल्ट और पुली — गलत साइज से फिसलन और बिजली की बर्बादी।',
    oneLinerMr: 'पॉवर ट्रान्समिशन बेल्ट आणि पुली — चुकीचा साइज म्हणजे घसरण आणि वीज वाया.',
    description: 'V-belts transmit power from motors to machines. A slipping or cracked belt means lost power and can cause the machine to underperform. Always replace a full set of belts together on multi-belt drives. Pulleys with worn grooves cause belt slip even with new belts.',
    keyPoints: [
      'Standard A, B, C, D, E and SPZ/SPA/SPB sections',
      'Replace all belts on a drive at the same time',
      'Check pulley groove wear — sharp groove edges cut belts',
      'Proper tension: deflect 10–15mm with moderate thumb pressure',
    ],
    photo: '/images/products/v-belts.jpg',
  },
  {
    id: 'bearings',
    type: 'spare-part',
    category: 'bearings',
    name: 'Bearings (Pillow Block & Insert)',
    nameHi: 'बेयरिंग (पिलो ब्लॉक और इन्सर्ट)',
    nameMr: 'बेअरिंग (पिलो ब्लॉक आणि इन्सर्ट)',
    oneLiner: 'Support rotating shafts — a failed bearing stops the whole machine.',
    oneLinerHi: 'घूमने वाले शाफ्ट को सहारा देते हैं — खराब बेयरिंग पूरी मशीन रोक देता है।',
    oneLinerMr: 'फिरणाऱ्या शाफ्टला आधार देतात — खराब बेअरिंग संपूर्ण मशीन थांबवते.',
    description: 'Bearings are in every rotating machine. Noisy or hot bearings signal failure. Early replacement prevents shaft damage and costly downtime. Always use bearings of the correct bore size, type and rating. Lubricate at the interval the machine maker recommends.',
    keyPoints: [
      'Unusual noise or heat = replace immediately',
      'Match bore size and housing exactly',
      'Standard sizes: 205 to 220 series most common in mills',
      'Lubricate with correct grease, not too much',
    ],
    photo: '/images/products/bearings.jpg',
  },
  {
    id: 'elevator-belts',
    type: 'spare-part',
    category: 'elevator-parts',
    name: 'Elevator Belts and Buckets',
    nameHi: 'एलिवेटर बेल्ट और बकेट',
    nameMr: 'एलिव्हेटर बेल्ट आणि बकेट',
    oneLiner: 'Carrying belt and plastic or metal buckets for bucket elevators.',
    oneLinerHi: 'बकेट एलिवेटर के लिए कैरी बेल्ट और प्लास्टिक या धातु बकेट।',
    oneLinerMr: 'बकेट एलिव्हेटरसाठी कॅरी बेल्ट आणि प्लास्टिक/धातू बकेट.',
    description: 'Elevator belts are flat fabric belts or chains with buckets bolted on. Worn or cracked buckets spill material, reducing throughput. Belt fraying or joint failure causes the elevator to choke. Inspect both belt and buckets every month.',
    keyPoints: [
      'Nylon, PVC and steel bucket options',
      'Check belt tension and joint condition monthly',
      'Replace cracked or bent buckets immediately',
      'Boot pulley alignment prevents belt wander',
    ],
    photo: '/images/products/elevator-parts.jpg',
  },
  {
    id: 'motors-blowers',
    type: 'spare-part',
    category: 'motors',
    name: 'Motors and Blowers',
    nameHi: 'मोटर और ब्लोअर',
    nameMr: 'मोटर आणि ब्लोअर',
    oneLiner: 'Electric motors and centrifugal blowers for rice mill machines.',
    oneLinerHi: 'राइस मिल मशीनों के लिए इलेक्ट्रिक मोटर और सेंट्रीफ्यूगल ब्लोअर।',
    oneLinerMr: 'राइस मिल मशीनांसाठी इलेक्ट्रिक मोटर आणि सेंट्रीफ्युगल ब्लोअर.',
    description: 'Motors drive every machine. Tripping motors often indicate overloading, single-phasing, or a bearing failure in the driven machine. Blowers evacuate husk and dust. Check motor insulation and blower impeller regularly for dust buildup.',
    keyPoints: [
      'Standard IE2 and IE3 efficiency motors available',
      'Check for single-phase condition after trips',
      'Clean blower impeller monthly — dust reduces airflow',
      'Motor frame size and speed must match driven machine',
    ],
    photo: '/images/products/v-belts.jpg',
  },
]

export const ALL_PRODUCTS: Product[] = [...MACHINES, ...SPARE_PARTS]

