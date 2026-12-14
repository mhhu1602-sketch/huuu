/* ============================================================
   كل النصوص هنا بالعربي والإنجليزي، وتقدر تعدل أي نص.
   All the text is here in Arabic and English. Edit freely.
   ============================================================ */

// تاريخ ميلاد ابنتك يُستخدم فقط لحساب عمرها
const DAUGHTER_BIRTH = new Date(2026, 0, 7);

const CONTENT = {
  ar: {
    ui: {
      heroEyebrow: "قصة حياتي في أربع مدن",
      heroName: "حسين عبدالله علي",
      heroTag: "طالب هندسة برمجيات · زوج · أب",
      heroBtn: "ابدأ الحكاية",
      aboutTitle: "نبذة عني",
      aboutText: "أنا حسين عبدالله علي، طالب هندسة برمجيات. وُلدت في مدينة البيضاء في اليمن، وكبرت وعشت حياتي في الرياض بالسعودية، وتعلّمت اللغة وتعرّفت على الثقافات في كوالالمبور بماليزيا، وأدرس اليوم في الجامعة في إربد بالأردن. هذه قصتي في أربع مدن، ثم كلمات لمن أحبّهم: أبي وأمي وزوجتي وابنتي.",
      chaptersTitle: "فصول حياتي الأربعة",
      chaptersHint: "اضغط على أي مدينة لتبدأ الحكاية",
      open: "افتح الفصل ←",
      chapter: "الفصل",
      prev: "→ الفصل السابق",
      next: "الفصل التالي ←",
      fatherTitle: "أبي",
      motherTitle: "أمي",
      marriageTitle: "زواجي",
      marriageDate: "٢٥ نوفمبر ٢٠٢٤",
      daughterTitle: "ابنتي، فرحة عمري",
      ageLabel: "عمرها الآن",
      footer: "حسين عبدالله علي · والحكاية مستمرة",
      close: "إغلاق",
      stat1: "مدن", stat2: "دول", stat3: "في الآيلتس", stat4: "شغف التعلّم",
      albumTitle: "ألبوم الذكريات",
      meTitle: "عني أكثر",
      meLead: "أنا شخص يحب التعلّم، وفضوله موجّه إلى الأمور المهمة. لا أكتفي بأن أعرف ما يحدث، بل أريد أن أفهم لماذا يحدث، وكيف، وماذا أستطيع أن أصنع بما تعلّمته.",
      wishTitle: "دعوة",
      amen: "آمين 🤲",
      credit: "صور المدن: ويكيميديا كومنز"
    },
    chapters: [
      { city: "البيضاء", country: "اليمن", sub: "البداية", kicker: "حيث وُلدت",
        lines: [
          "في اليمن، في مدينة البيضاء، كانت البداية. هناك وُلدت، وهناك فتحت عيني على الدنيا لأول مرة، ومن هناك بدأت حكايتي.",
          "البيضاء مدينة الجبال والبيوت العالية، وهي الأرض التي تحمل جذوري وأصلي. ومهما ابتعدت عنها وتنقّلت بين المدن والبلدان، يبقى فيّ منها شيء لا يفارقني: الأصل، والهوية، وطيبة أهلها.",
          "أنا ابن اليمن وإن لم أكبر بين جبالها، وأحمل اسمها في قلبي أينما ذهبت. فمنها تعلّمت أن الإنسان مهما سافر وابتعد، تبقى جذوره في المكان الذي بدأ منه.",
          "وهي الفصل الأول الذي بنيت عليه كل الفصول بعده. كل خطوة خطوتها بعد ذلك بدأت من هناك، وكل نجاح أتمناه أهديه لتلك الأرض التي منها جئت.",
          "أسأل الله أن يحفظ اليمن وأهلها، وأن يعمّها بالأمن والسلام والخير."
        ]},
      { city: "الرياض", country: "السعودية", sub: "النشأة", kicker: "حيث كبرت وعشت حياتي",
        lines: [
          "في السعودية، في مدينة الرياض، كبرت وعشت أغلب حياتي. فيها تفتّح وعيي، وفيها تشكّلت شخصيتي وذكرياتي وصداقاتي.",
          "الرياض هي المدينة التي عرفتني طفلًا ثم شابًا. بين شوارعها وأيامها نشأت، وتعلّمت كيف أكون مسؤولًا وأعتمد على نفسي، حتى صارت جزءًا من هويتي لا ينفصل عني.",
          "وإلى السعودية عدت بعد سنة قضيتها في ماليزيا، وفيها خطوت أجمل خطواتي: تزوجت في ٢٥ نوفمبر ٢٠٢٤، وهي أعظم وأجمل خطوة في حياتي، وبعدها بأشهر رزقني الله بابنتي. فصارت هذه المدينة عندي مدينة البدايات الجميلة.",
          "أشكر هذه البلاد التي احتضنتني وأعطتني الكثير من الأمان والفرص والذكريات، وسأبقى أحمل لها الوفاء والمحبة أينما كنت.",
          "ومن الرياض انطلقت إلى حلمي الجديد، وفي قلبي منها دعاء أمي وحنان بيتي."
        ]},
      { city: "كوالالمبور", country: "ماليزيا", sub: "لغة وثقافات", kicker: "رحلة تعلّم اللغة",
        lines: [
          "التحقت بمعهد EMS لتعليم اللغة الإنجليزية، وكوّنت فيه أصدقاء كثيرين وتعرّفت على ثقافات متنوعة. وإذا سألني أحد عن أفضل شيء فعلته في حياتي من ناحية التعلّم، فسأقول: تعلّم اللغة الإنجليزية.",
          "في الأشهر الأولى كنت انطوائيًا، ثم أدركت أن أبي يتعب ويصرف المال ليدعمني، فقررت أن أنفتح على الناس. حتى كنت أسأل حرّاس محطة القطار عن موعد القطار القادم وأنا أعرف الجواب، فقط من أجل التعلّم.",
          "وبحمد الله حصلت على 6 في اختبار IELTS، وهو أصعب اختبار مررت به، بعد ثلاثة أشهر من المذاكرة من السادسة صباحًا إلى العاشرة ليلًا. وحين اتصلت بأبي فرحًا ظنّها درجة ضعيفة، ثم فرح حين عرف أنها جيدة. وأجمل ما في التجربة: ثقافات جديدة وصداقات باقية."
        ]},
      { city: "إربد", country: "الأردن", sub: "الجامعة", kicker: "هندسة البرمجيات",
        lines: [
          "في ٧ مارس ٢٠٢٥ وصلت إلى الأردن لأدرس هندسة البرمجيات في الجامعة. كانت خطوة كبيرة: بلد جديد، وجامعة جديدة، وحلم أريد أن أحققه.",
          "أعيش في مدينة إربد، حيث الشتاء بارد بشكل مخيف، لكنه يزيد دفء الإصرار في قلبي. ومع كل صباح بارد أفتح لابتوبي وأكتب سطرًا جديدًا من الكود، وأقترب خطوة من هدفي.",
          "أنا الآن أُنهي سنتي الأولى في الجامعة. تعلّمت فيها أن النجاح يحتاج إلى صبر وانضباط وسهر، وأن الطريق الطويل يُقطع خطوة خطوة. ودفتري وقلمي ولابتوبي رفاقي في هذه الرحلة.",
          "وخلف كل ما أفعله عائلتي التي أحملها في قلبي: أبي الذي تعب، وأمي التي دعت، وزوجتي وابنتي اللتان هما سبب إصراري على النجاح.",
          "أسأل الله التوفيق، وأن أتخرج مهندسًا يفتخر به أهله، وأن أكتب بكودي قصة نجاح تليق بمن أحب."
        ],
        extraCaption: "جلسة مذاكرة" }
    ],
    father: {
      lines: [
        "أبي هو السند الذي لا يميل، والجبل الذي أتكئ عليه. تعب وسهر وأنفق من ماله وعمره حتى أصل إلى ما أحلم به، ولولا فضل الله ثم دعمه ما وصلت إلى ماليزيا ولا إلى الجامعة.",
        "علّمني أن الرجولة عمل صامت وتضحية بلا منّة، وأن الأب الحقيقي يعطي دون أن ينتظر الشكر. كلما نجحت في شيء رأيت فيه ثمرة تعبه.",
        "لك مني يا أبي كل الحب والتقدير والاحترام، ومهما كتبت لن أوفّيك حقك."
      ],
      dua: "اللهم احفظ أبي وأطل في عمره على طاعتك، وأسبغ عليه الصحة والعافية، وبارك له في رزقه وأهله، واجعل تعبه في ميزان حسناته، وارزقني برّه ما حييت. اللهم أسعده كما أسعدني، واجمعني به في الدنيا على خير وفي الآخرة في جنات النعيم."
    },
    mother: {
      lines: [
        "أمي غالية عليّ، وهي كل ما أملك في هذه الدنيا. أسأل الله أن يمنحها من السعادة بقدر ما منحتني.",
        "هي سبب كل ما وصلت إليه في حياتي، ولولاها لما كنت شيئًا.",
        "ربّتنا بقلبها قبل يديها، وسهرت لننام، وجاعت لنشبع، وتعبت لنرتاح. زرعت فينا القيم بصبر وحنان، وكانت دعواتها لنا نورًا في كل طريق. كم من ليلة صبرت فيها بلا شكوى، وكم من حلم أجّلته لتتحقق أحلامنا.",
        "يا أمي، أنتِ الحنان الذي لا ينتهي، والدعاء الذي يسبقني حيث أذهب، والبيت الذي أعود إليه مهما ابتعدت. لو كتبت عمري كله شكرًا ما أوفّيتك."
      ],
      dua: "اللهم أسعد أمي سعادة لا تنقطع، وألبسها ثوب الصحة والعافية، وأطل عمرها في طاعتك، وأقرّ عينها بنا. اللهم اجزها عنّا خير الجزاء، واجعل ما قدّمته لنا في ميزان حسناتها، وارزقها الجنة بغير حساب."
    },
    marriage: {
      lines: [
        "تزوجت في ٢٥ نوفمبر ٢٠٢٤، وهي أعظم وأجمل خطوة خطوتها في حياتي. تزوجت امرأة أحبّها قلبي قبل أن يعرفها عقلي، حفظها الله لي.",
        "الزواج بيتٌ من السكينة، وشراكةٌ في الفرح والتعب. بعد الزواج صار لأيامي معنى أعمق، ولقلبي مكان يطمئن فيه. صارت التفاصيل الصغيرة أجمل، وصارت الصعاب أخفّ لأن معي من يشاركني حملها.",
        "شكرًا لكِ يا شريكة عمري على صبرك ودعمك وحنانك. أنتِ نعمة من الله لا أستحقها، وأحمده عليها كل يوم."
      ],
      dua: "اللهم بارك لنا في زواجنا، واجمع بيننا في خير، واجعل بيتنا عامرًا بالمودة والرحمة والسكينة، وارزقنا ذرية صالحة، وألّف بين قلوبنا إلى آخر العمر."
    },
    daughter: {
      lines: [
        "ابنتي فرحة عمري، وُلدت في بداية عام ٢٠٢٦، وسمّيتها على اسم أعظم نعمة في حياتي: أمي.",
        "منذ جاءت تبدّلت الدنيا؛ ضحكتها تمحو التعب، ونظرتها تذكّرني لماذا أجتهد. هي أجمل هدية، وأعظم دافع، وأحلى فصل في كتابي.",
        "أراها تكبر يومًا بعد يوم، وأدعو أن أكون لها الأب الذي يستحق ثقتها، وأن أرى فيها يومًا ما أحلم به."
      ],
      dua: "اللهم بارك في ابنتي، واجعلها قرّة عين لنا، وأنبتها نباتًا حسنًا، وارزقها العلم والحكمة والصحة والسعادة، واحفظها من كل سوء، واجعل مستقبلها أجمل من أحلامنا."
    },
    me: { traits: [
      ["📚", "حبّ التعلّم", "أحب أن أتعلّم كل يوم شيئًا جديدًا. تعلّمت الإنجليزية بالممارسة والجرأة قبل الكتب، وأؤمن أن العلم أغلى ما يملكه الإنسان، وأنه استثمار لا يضيع."],
      ["🔍", "الفضول فيما يهمّ", "لا يشدّني الضجيج ولا كل ما يمرّ على الشاشة، بل الأمور المهمة: كيف تعمل الأشياء، ولماذا تحدث، وكيف أبني ما ينفع الناس. أسأل كثيرًا ولا أرتاح حتى أفهم."],
      ["💻", "شغف البرمجة", "هندسة البرمجيات عندي ليست مجرد تخصص، بل طريقة تفكير: أن أحوّل المشكلة الكبيرة إلى خطوات صغيرة، والفكرة إلى شيء يعمل فعلًا."],
      ["🤝", "الانفتاح على الناس", "من تجربة ماليزيا تعلّمت أن الحديث مع الناس ومعرفة ثقافاتهم يفتحان من الأبواب ما لا تفتحه الكتب."],
      ["🔥", "الإصرار والانضباط", "ثلاثة أشهر من المذاكرة من الفجر حتى العاشرة ليلًا علّمتني أن الهدف الكبير يحتاج إلى التزام يومي وصبر طويل."],
      ["🌍", "ابن أكثر من مكان", "اليمن أصلي، والسعودية نشأتي، وماليزيا والأردن اتّسعت بهما رؤيتي. هذا التنقّل علّمني أن أتأقلم وأرى الأمور من أكثر من زاوية."],
      ["❤️", "الوفاء للعائلة", "عائلتي دافعي الأول: أبي بتعبه، وأمي بدعائها، وزوجتي وابنتي بحبّهما. ما أنجزه أهديه لهم قبل أي أحد."]
    ] },
    wish: {
      lines: [
        "في ختام قصتي أرفع يدي بالدعاء، فما نجاحٌ إلا بتوفيق الله وفضله:",
      ],
      dua: "اللهم وفّقني في دراستي وحياتي، وسدّد خطاي، وافتح لي أبواب العلم والرزق، وارزقني الفهم والإتقان والصبر على الطريق. اللهم اجعلني نافعًا لنفسي وأهلي وللناس، وارزقني الإخلاص في القول والعمل، وبلّغني التخرّج بتفوّق، وأقرّ عيني بنجاحي ونجاح أحبّتي. اللهم يسّر لي كل عسير، وبارك لي في وقتي وجهدي وعمري، واحفظ لي أبي وأمي وزوجتي وابنتي، ولا تجعل الدنيا أكبر همّي ولا مبلغ علمي. آمين.",
      after: "وإن قرأتَ هذه الكلمات، فلك مني دعوة بالتوفيق مثلها."
    },
    age: (m) => {
      const y = Math.floor(m / 12), r = m % 12, parts = [];
      if (y === 1) parts.push("سنة");
      else if (y === 2) parts.push("سنتان");
      else if (y >= 3 && y <= 10) parts.push(y + " سنوات");
      else if (y > 10) parts.push(y + " سنة");
      if (r === 1) parts.push("شهر");
      else if (r === 2) parts.push("شهران");
      else if (r >= 3 && r <= 10) parts.push(r + " أشهر");
      else if (r > 10) parts.push(r + " شهرًا");
      return parts.length ? parts.join(" و") : "أيام معدودة";
    }
  },

  en: {
    ui: {
      heroEyebrow: "My life story in four cities",
      heroName: "Hussein Abdullah Ali",
      heroTag: "Software engineering student · Husband · Father",
      heroBtn: "Start the story",
      aboutTitle: "About me",
      aboutText: "I am Hussein Abdullah Ali, a software engineering student. I was born in Al-Bayda, Yemen, grew up and built my life in Riyadh, Saudi Arabia, learned a language and met new cultures in Kuala Lumpur, Malaysia, and today I study at university in Irbid, Jordan. This is my story in four cities, followed by words for the people I love: my father, my mother, my wife and my daughter.",
      chaptersTitle: "The four chapters of my life",
      chaptersHint: "Tap a city to begin the story",
      open: "Open chapter →",
      chapter: "Chapter",
      prev: "← Previous chapter",
      next: "Next chapter →",
      fatherTitle: "My Father",
      motherTitle: "My Mother",
      marriageTitle: "My Marriage",
      marriageDate: "November 25, 2024",
      daughterTitle: "My Daughter, the Joy of My Life",
      ageLabel: "Her age now",
      footer: "Hussein Abdullah Ali · and the story goes on",
      close: "Close",
      stat1: "cities", stat2: "countries", stat3: "on the IELTS", stat4: "love of learning",
      albumTitle: "Memory album",
      meTitle: "More about me",
      meLead: "I am someone who loves to learn, and my curiosity is aimed at what matters. I am not satisfied with knowing what happens; I want to understand why it happens, how, and what I can build with what I have learned.",
      wishTitle: "A Prayer",
      amen: "Ameen 🤲",
      credit: "City photos: Wikimedia Commons"
    },
    chapters: [
      { city: "Al-Bayda", country: "Yemen", sub: "The Beginning", kicker: "Where I was born",
        lines: [
          "In Yemen, in the city of Al-Bayda, it all began. I was born there, I opened my eyes to the world there for the first time, and my story started there.",
          "Al-Bayda is a city of mountains and tall houses, and it is the land that holds my roots. However far I go and however many cities and countries I pass through, something of it never leaves me: my origin, my identity, and the kindness of its people.",
          "I am a son of Yemen even though I did not grow up among its mountains, and I carry its name in my heart wherever I go. From it I learned that no matter how far a person travels, their roots remain where they began.",
          "It is the first chapter on which every later chapter was built. Every step I took afterwards started from there, and every success I hope for, I dedicate to the land I came from.",
          "I ask God to protect Yemen and its people, and to bless it with security, peace and goodness."
        ]},
      { city: "Riyadh", country: "Saudi Arabia", sub: "Growing Up", kicker: "Where I grew up and built my life",
        lines: [
          "In Saudi Arabia, in the city of Riyadh, I grew up and lived most of my life. There my awareness bloomed, and there my character, my memories and my friendships were formed.",
          "Riyadh knew me as a child and then as a young man. Between its streets and its days I grew up and learned to be responsible and to depend on myself, until it became an inseparable part of who I am.",
          "I returned to Saudi Arabia after a year in Malaysia, and there I took my most beautiful steps: I got married on November 25, 2024, the greatest and most wonderful step of my life, and a few months later God blessed me with my daughter. To me, it became the city of beautiful beginnings.",
          "I am grateful to this country that embraced me and gave me so much safety, opportunity and so many memories, and I will carry loyalty and love for it wherever I am.",
          "From Riyadh I set out toward my new dream, carrying my mother's prayers and the warmth of my home."
        ]},
      { city: "Kuala Lumpur", country: "Malaysia", sub: "Language & Cultures", kicker: "A journey of learning English",
        lines: [
          "I enrolled at the EMS English Language Institute, where I made many friends and learned about various cultures. If anyone asked me the best thing I have ever done in terms of learning, I would say it is learning English.",
          "During my first few months I was quite introverted. Then I realized my father was working hard and spending money to support me, so I decided to become more outgoing. I would even ask the security guards at the train station when the next train was arriving, though I already knew, purely for the sake of learning.",
          "Thank God, I scored a 6 on the IELTS, the hardest test I have ever faced, after three months of studying from 6 AM until 10 PM. When I called my father, happy about it, he thought it was a poor score, then he was pleased once he understood it was good. The best part: new cultures and lasting friendships."
        ]},
      { city: "Irbid", country: "Jordan", sub: "University", kicker: "Software engineering",
        lines: [
          "On March 7, 2025, I arrived in Jordan to study software engineering at university. It was a big step: a new country, a new university, and a dream I want to achieve.",
          "I live in the city of Irbid, where the winter is frighteningly cold, yet it only warms the determination in my heart. Every cold morning I open my laptop, write another line of code, and get one step closer to my goal.",
          "I am now wrapping up my first year at university. I learned that success takes patience, discipline and late nights, and that a long road is travelled one step at a time. My notebook, my pen and my laptop are my companions on this journey.",
          "Behind everything I do is the family I carry in my heart: my father who worked so hard, my mother who prayed for me, and my wife and daughter, who are the reason I am determined to succeed.",
          "I ask God for success, that I graduate as an engineer my family can be proud of, and that I write, with my code, a success story worthy of the people I love."
        ],
        extraCaption: "Study session" }
    ],
    father: {
      lines: [
        "My father is the support that never wavers, the mountain I lean on. He worked, stayed up late and spent his money and his years so I could reach my dreams. Without God's grace and then his support, I would never have reached Malaysia or university.",
        "He taught me that manhood is quiet work and sacrifice without reproach, and that a true father gives without waiting for thanks. Every success of mine is a fruit of his effort.",
        "Dad, you have all my love, respect and gratitude, and no words will ever repay what I owe you."
      ],
      dua: "O God, protect my father and prolong his life in Your obedience. Grant him health and wellbeing, bless his provision and his family, and place his hard work on the scale of his good deeds. Make me dutiful to him as long as I live. Make him as happy as he has made me, and unite us in goodness in this life and in the gardens of bliss in the next."
    },
    mother: {
      lines: [
        "My mother is precious to me; she is everything I have in this world. May God bring her as much happiness as she has brought into my life.",
        "She is the reason for everything I have achieved. Without her, I would be nothing.",
        "She raised us with her heart before her hands. She stayed awake so we could sleep, went hungry so we could eat, and tired herself so we could rest. She planted values in us with patience and tenderness, and her prayers were a light on every road. How many nights she endured without complaint, and how many dreams she postponed so ours could come true.",
        "Mom, you are endless tenderness, the prayer that goes ahead of me wherever I go, and the home I return to however far I travel. If I spent my whole life saying thank you, it would not be enough."
      ],
      dua: "O God, grant my mother happiness that never ends. Clothe her in health and wellbeing, prolong her life in Your obedience, and bring joy to her eyes through us. Reward her on our behalf with the best of rewards, place all she gave us on the scale of her good deeds, and grant her Paradise without reckoning."
    },
    marriage: {
      lines: [
        "I got married on November 25, 2024, the most significant and wonderful step I have ever taken in my life. I married a woman whom my heart loved even before my mind did; may God preserve her for me.",
        "Marriage is a home of peace and a partnership in joy and in hardship. After it my days gained deeper meaning and my heart found a place of rest. Small things became more beautiful, and difficulties grew lighter because I have someone to share the load.",
        "Thank you, my life partner, for your patience, support and tenderness. You are a blessing from God that I do not deserve, and I thank Him for you every day."
      ],
      dua: "O God, bless our marriage, keep us together in goodness, fill our home with love, mercy and tranquility, grant us righteous children, and keep our hearts united until the end of our lives."
    },
    daughter: {
      lines: [
        "My daughter is the joy of my life. She was born at the start of 2026, and I named her after the greatest blessing in my life: my mother.",
        "Since she arrived, the world has changed. Her laughter erases my tiredness, and her gaze reminds me why I work so hard. She is the most beautiful gift, my greatest motivation, and the sweetest chapter in my book.",
        "I watch her grow day by day, and I pray to be the father who deserves her trust, and that one day I see in her everything I dream of."
      ],
      dua: "O God, bless my daughter and make her the delight of our eyes. Let her grow in goodness, grant her knowledge, wisdom, health and happiness, protect her from every harm, and make her future more beautiful than our dreams."
    },
    me: { traits: [
      ["📚", "Love of learning", "I like to learn something new every day. I learned English by practicing and being bold before I learned it from books, and I believe knowledge is the most valuable thing a person owns, an investment that is never lost."],
      ["🔍", "Curious about what matters", "I am not drawn to noise or to everything that passes across a screen, but to what matters: how things work, why they happen, and how to build what benefits people. I ask a lot of questions and I am not at ease until I understand."],
      ["💻", "A passion for programming", "To me software engineering is not just a major but a way of thinking: turning a big problem into small steps, and an idea into something that actually works."],
      ["🤝", "Open to people", "From my time in Malaysia I learned that talking to people and learning about their cultures opens doors that books alone do not."],
      ["🔥", "Determination and discipline", "Three months of studying from dawn until ten at night taught me that a big goal demands daily commitment and long patience."],
      ["🌍", "A son of more than one place", "Yemen is my origin, Saudi Arabia is where I grew up, and Malaysia and Jordan widened my view. All this moving taught me to adapt and to see things from more than one angle."],
      ["❤️", "Loyal to family", "My family is my first motivation: my father with his hard work, my mother with her prayers, and my wife and daughter with their love. Whatever I achieve, I dedicate to them first."]
    ] },
    wish: {
      lines: [
        "At the close of my story I raise my hands in prayer, for no success comes except by God's grace:",
      ],
      dua: "O God, grant me success in my studies and my life, guide my steps, open for me the doors of knowledge and provision, and grant me understanding, mastery and patience on the road. O God, make me beneficial to myself, my family and people, grant me sincerity in word and deed, let me graduate with distinction, and bring joy to my eyes with my success and the success of my loved ones. O God, ease every difficulty for me, bless my time, my effort and my life, protect my father, my mother, my wife and my daughter, and do not make this world my greatest concern or the limit of my knowledge. Ameen.",
      after: "And if you are reading these words, may you receive a prayer for success, too."
    },
    age: (m) => {
      const y = Math.floor(m / 12), r = m % 12, parts = [];
      if (y) parts.push(y + (y === 1 ? " year" : " years"));
      if (r) parts.push(r + (r === 1 ? " month" : " months"));
      return parts.length ? parts.join(" and ") : "just a few days";
    }
  }
};

const META = [
  { id: "yemen",    color: "#e0795a", photo: "images/me-yemen.jpg",
    city: ["images/city-yemen.jpg"] },
  { id: "saudi",    color: "#5fbf8f", photo: "images/me-saudi.jpg",
    city: ["images/city-saudi.jpg", ] },
  { id: "malaysia", color: "#4fc3d9", photo: "images/me-malaysia.jpg",
    city: ["images/city-malaysia.jpg", ] },
  { id: "jordan",   color: "#b79cf0", photo: "images/me-jordan.jpg",
    city: ["images/city-jordan.jpg", ] }
];

/* ============================================================
   City scenes (inline SVG, animated with CSS)
   ============================================================ */
function R(seed){ let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; }

const pats = (u) => `
  <pattern id="wa${u}" width="9" height="12" patternUnits="userSpaceOnUse"><rect x="2" y="3" width="4" height="6" rx="1" fill="#ffd98a"/></pattern>
  <pattern id="wb${u}" width="9" height="12" patternUnits="userSpaceOnUse" patternTransform="translate(4 6)"><rect x="2" y="3" width="4" height="6" rx="1" fill="#ffe9b0"/></pattern>`;
const sky = (u, stops) => `<linearGradient id="sk${u}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="360">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const svgWrap = (u, defs, body) => `<svg class="scn" viewBox="0 0 800 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${defs}${pats(u)}</defs><rect x="-700" y="-400" width="2200" height="1200" fill="url(#sk${u})"/>${body}</svg>`;
const bld = (u, x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/><rect class="wa" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#wa${u})"/><rect class="wb" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#wb${u})"/>`;
const palm = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="sway"><path d="M0 0 Q8 -45 0 -88" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><g stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M0 -88 q-22 -16 -46 4"/><path d="M0 -88 q-14 -26 -36 -10"/><path d="M0 -88 q22 -16 46 4"/><path d="M0 -88 q14 -26 36 -10"/><path d="M0 -88 q-2 -24 -6 -4"/></g></g></g>`;
const cloud = (y, dur, delay, op = .5) => `<g class="cloud" style="animation-duration:${dur}s;animation-delay:${delay}s" opacity="${op}"><ellipse cx="0" cy="${y}" rx="46" ry="11" fill="#fff"/><ellipse cx="-22" cy="${y + 5}" rx="30" ry="9" fill="#fff"/><ellipse cx="26" cy="${y + 4}" rx="34" ry="10" fill="#fff"/></g>`;

const lightsOn=(u,x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#wa${u})" class="wl"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#wb${u})" class="wl2"/>`;
/* ---- Al-Bayda: highland city at dawn (detailed tower-houses) ---- */
function sceneYemen(u) {
  const r = R(19);
  const glass = ["#e0a040", "#4a78c2", "#c24a4a", "#3aa07a"];
  const pal = [["#c9925f", "#9a6a43"], ["#d3a06c", "#a4744b"], ["#bd8456", "#8d5c3a"], ["#caa072", "#9c7650"]];
  const house = (x, base, w, f, depth) => {
    const [c, d] = pal[(r() * 4) | 0], fh = 26, hh = f * fh + 10, y = base - hh;
    let s = `<g><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}"/><rect x="${x + w * .68}" y="${y}" width="${w * .32}" height="${hh}" fill="${d}"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="url(#stn${u})"/>`;
    for (let k = 0; k < f; k++) {
      const fy = y + 10 + k * fh;
      s += `<rect x="${x}" y="${fy - 3}" width="${w}" height="3" fill="#f3e8d6" opacity=".92"/>`;
      const n = w > 56 ? 3 : 2, gap = w / n;
      for (let j = 0; j < n; j++) {
        const wx = x + gap * j + gap / 2 - 5.5, lit = r() > .45, gc = glass[(r() * 4) | 0];
        s += `<path d="M${(wx - 1.5).toFixed(1)} ${fy + 7} a7.2 6 0 0 1 14.4 0Z" fill="${gc}" stroke="#f6eddc" stroke-width="1.3"/><rect x="${(wx - 1.5).toFixed(1)}" y="${fy + 8}" width="14.4" height="13" rx="2" fill="#f6eddc"/><rect x="${(wx + .8).toFixed(1)}" y="${fy + 10}" width="9.8" height="10" rx="1.6" class="${lit ? "lit" : ""}" fill="${lit ? "#ffcf6a" : "#2a170e"}" style="animation-delay:${(r() * 3).toFixed(1)}s"/>`;
      }
    }
    s += `<rect x="${x - 1.5}" y="${y - 2}" width="${w + 3}" height="5" fill="#f3e8d6"/>`;
    for (let k = 0; k < Math.floor(w / 9); k++) s += `<rect x="${x + 1 + k * 9}" y="${y - 8}" width="4.5" height="6" fill="#f3e8d6"/>`;
    s += `</g>`;
    if (depth) s += `<rect x="${x - 2}" y="${y - 10}" width="${w + 4}" height="${hh + 12}" fill="url(#hz${u})" opacity="${depth}"/>`;
    return s;
  };
  let back = "", front = "";
  for (let x = -10; x < 830;) { const w = 40 + r() * 24; back += house(x, 304, w, 3 + ((r() * 4) | 0), .6); x += w + 2 + r() * 6; }
  for (let x = -20; x < 830;) { const w = 52 + r() * 24; front += house(x, 334, w, 2 + ((r() * 5) | 0), 0); x += w + 4 + r() * 10; }
  const minaret = `<g transform="translate(618 0)"><rect x="0" y="84" width="17" height="236" fill="#efe3cf"/><rect x="11" y="84" width="6" height="236" fill="#c9b79a"/><rect x="-4" y="130" width="25" height="6" fill="#f6eddc"/><rect x="-4" y="190" width="25" height="5" fill="#f6eddc"/><path d="M-3 84 Q8.5 40 20 84Z" fill="#e6d6bc"/><rect x="8" y="22" width="1.6" height="26" fill="#d8c8a8"/><circle cx="8.8" cy="20" r="3.2" fill="#e8b24a"/><path d="M5 100 a3.5 6 0 0 1 7 0v10h-7Z" fill="#2a170e"/></g>`;
  let rays = "";
  [[-300, -230], [-190, -130], [-70, -20], [30, 90], [150, 215], [260, 330]].forEach(([a, b], i) => rays += `<polygon class="pulse" style="animation-delay:-${i * .7}s" points="400,170 ${400 + a},360 ${400 + b},360" fill="#fff0c8" opacity=".12"/>`);
  let trees = "";
  for (let i = 0; i < 40; i++) trees += `<circle cx="${(r() * 800) | 0}" cy="${336 + ((r() * 18) | 0)}" r="${(3 + r() * 6).toFixed(1)}" fill="${["#2f4a26", "#3d5a2c", "#274020"][(r() * 3) | 0]}"/>`;
  const bird = (y, dur, d) => `<g class="fly" style="animation-duration:${dur}s;animation-delay:${d}s"><path d="M0 ${y} q6 -7 12 0 q6 -7 12 0" stroke="#2b1a2e" stroke-width="2" fill="none"/></g>`;
  const defs = sky(u, [[0, "#14205a"], [0.35, "#5a3f86"], [0.62, "#d2606a"], [0.82, "#f7a560"], [1, "#ffe0a0"]]) + `
    <radialGradient id="sg${u}"><stop offset="0" stop-color="#fffbe0"/><stop offset=".22" stop-color="#ffe6a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient>
    <linearGradient id="hz${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".1"/><stop offset="1" stop-color="#ffc890" stop-opacity=".75"/></linearGradient>
    <linearGradient id="tr${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b8a3c"/><stop offset="1" stop-color="#2d3d1c"/></linearGradient>
    <pattern id="stn${u}" width="14" height="8" patternUnits="userSpaceOnUse"><path d="M0 4H14M7 0V4M0 4V8" stroke="#2a160c" stroke-width=".6" opacity=".3" fill="none"/></pattern>
    <filter id="bl${u}" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>`;
  const body = `
    <g class="sunrise"><circle cx="400" cy="170" r="130" fill="url(#sg${u})"/><circle cx="400" cy="170" r="28" fill="#fffbe6"/></g>
    ${cloud(60, 70, -10, .4)}${cloud(105, 90, -40, .3)}${cloud(30, 120, -70, .25)}
    <path d="M-50 330 L-50 215 L40 160 L120 205 L230 130 L330 210 L450 150 L560 205 L690 120 L800 200 L860 170 L860 330Z" fill="#8d6aa0" opacity=".75"/>
    <path d="M-50 330 L-50 250 L80 200 L190 245 L310 190 L430 250 L550 195 L670 250 L790 205 L860 240 L860 330Z" fill="#7a4f78"/>
    <path d="M-50 250 L80 200 L190 245 L310 190 L430 250 L550 195 L670 250 L790 205 L860 240" fill="none" stroke="#ffd29a" stroke-width="2" opacity=".5"/>
    <ellipse class="mist" cx="250" cy="288" rx="300" ry="20" fill="#ffe1c8" opacity=".4" filter="url(#bl${u})"/>
    ${back}${minaret}
    <ellipse class="mist" style="animation-delay:-7s" cx="560" cy="310" rx="320" ry="18" fill="#ffe8d0" opacity=".35" filter="url(#bl${u})"/>
    ${front}
    ${rays}
    ${bird(60, 18, 0)}${bird(90, 24, -8)}${bird(40, 30, -15)}${bird(75, 22, -4)}
    <path d="M-50 336 Q120 322 300 334 T620 330 T860 326 L860 400 L-50 400Z" fill="url(#tr${u})"/>
    <path d="M-50 346 Q150 336 330 346 T860 340" fill="none" stroke="#8aa650" stroke-width="1.5" opacity=".55"/>
    <path d="M-50 354 Q200 346 380 354 T860 350" fill="none" stroke="#8aa650" stroke-width="1.5" opacity=".45"/>
    ${trees}
    <rect class="dawn" x="-700" y="-400" width="2200" height="1200" fill="#0a1030"/>`;
  return svgWrap(u, defs, body);
}

/* ---- Riyadh: golden hour to night, Kingdom Centre front and centre ---- */
function kingdomCentre(u) {
  return `<g transform="translate(285 10) scale(.37)">
    <path d="M207 862 L243 432 Q262 440 300 405 L385 128 L410 118 L414 862Z" fill="url(#kg${u})"/>
    <path d="M207 862 L243 432 Q262 440 300 405 L385 128 L410 118 L414 862Z" fill="url(#kw${u})" class="wl"/>
    <path d="M207 862 L243 432 Q262 440 300 405 L385 128 L410 118 L414 862Z" fill="url(#kv${u})"/>
    <path d="M388 130 L410 118 L414 862 L390 862Z" fill="#0b1c26" opacity=".22"/>
    <g stroke="#fff" stroke-width="2" opacity=".14"><path d="M300 840 L318 470"/><path d="M345 840 L352 330"/><path d="M262 800 L278 520"/></g>
    <g fill="#12222b" opacity=".85"><rect x="395" y="420" width="13" height="13"/><rect x="395" y="530" width="13" height="13"/><rect x="395" y="685" width="13" height="13"/></g>
    <path d="M243 432 L243 255 L268 238 Q300 330 300 405 Q272 440 243 432Z" fill="url(#kp${u})"/>
    <path d="M243 432 L243 255 L268 238 Q300 330 300 405 Q272 440 243 432Z" fill="#ff7ac0" opacity=".5" filter="url(#kb${u})" class="pulse"/>
    <path d="M243 255 L262 222 L372 106 L388 126 L282 262Z" fill="#d7c8b6"/>
    <path d="M264 238 L372 118 L376 130 L272 250Z" fill="#35503f"/>
    <g class="ledcycle"><path d="M278 258 L354 184" stroke="#ff5fd2" stroke-width="12" stroke-linecap="round" opacity=".4" filter="url(#kb${u})"/><path d="M278 258 L354 184" stroke="#ff9be6" stroke-width="4" stroke-linecap="round"/></g>
  </g>`;
}
function sceneRiyadh(u) {
  const r = R(23); let far = "", mid = "", trees = "", stars = "";
  for (let x = -20; x < 820; x += 24 + r() * 16) { const hh = 40 + r() * 80; far += `<rect x="${x}" y="${330 - hh}" width="${20 + r() * 14}" height="${hh}" fill="#6a5a8a" opacity=".6"/>`; }
  for (let x = 0; x < 800;) {
    const w = 32 + r() * 24, hh = 55 + r() * 95;
    if (!((x + w > 262 && x < 400) || (x + w > 530 && x < 740))) mid += lightsOn(u, x, 330 - hh, w, hh, "#3a3260");
    x += w + 4 + r() * 10;
  }
  for (let i = 0; i < 34; i++) stars += `<circle class="star" cx="${(r() * 800) | 0}" cy="${(r() * 140) | 0}" r="${(.6 + r() * 1.1).toFixed(1)}" fill="#fff" opacity="0" style="animation-delay:${(5 + r() * 4).toFixed(1)}s"/>`;
  for (let i = 0; i < 46; i++) { const x = (r() * 820) | 0, y = 318 + ((r() * 22) | 0), rr = 9 + r() * 11; trees += `<circle cx="${x}" cy="${y}" r="${rr.toFixed(1)}" fill="${["#1f3a28", "#27482f", "#18301f"][(r() * 3) | 0]}"/><circle cx="${x - 3}" cy="${(y - rr * .35).toFixed(1)}" r="${(rr * .55).toFixed(1)}" fill="#3a6a3c" opacity=".55"/>`; }
  const trail = (d, y, c, dir) => `<g class="car" style="animation-duration:${d}s;animation-delay:-${d / 2}s${dir ? ";animation-direction:reverse" : ""}"><rect x="0" y="${y}" width="46" height="2.4" rx="1.2" fill="url(#tl${u})"/><circle cx="${dir ? 2 : 44}" cy="${y + 1.2}" r="2.6" fill="${c}"/></g>`;
  const defs = sky(u, [[0, "#34467f"], [0.5, "#7f8fc2"], [0.8, "#e3b3b6"], [1, "#ffd9ae"]]) + `
    <linearGradient id="kg${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6c91a8"/><stop offset=".5" stop-color="#9ebfcd"/><stop offset=".9" stop-color="#d4e6e4"/><stop offset="1" stop-color="#eef6ee"/></linearGradient>
    <linearGradient id="kv${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1b2d36" stop-opacity=".35"/></linearGradient>
    <linearGradient id="kp${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc9dc"/><stop offset="1" stop-color="#e9739f"/></linearGradient>
    <linearGradient id="tl${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#ffe9b0"/></linearGradient>
    <pattern id="kw${u}" width="16" height="20" patternUnits="userSpaceOnUse"><rect x="4" y="5" width="8" height="11" fill="#ffe9b8"/></pattern>
    <filter id="kb${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>`;
  const body = `
    <g class="sunset"><circle cx="690" cy="215" r="100" fill="#ffd0a0" opacity=".28"/><circle cx="690" cy="215" r="34" fill="#fff0c8"/></g>
    <rect class="dusk" x="-700" y="-400" width="2200" height="1200" fill="#0b0a2a"/>
    ${stars}${cloud(58, 70, -20, .3)}${cloud(100, 95, -50, .22)}
    ${far}${mid}
    <g transform="translate(560 70)"><circle cx="22" cy="52" r="32" fill="#ffd98a" opacity=".22" class="pulse"/><path d="M0 256 L13 70 L31 70 L44 256Z" fill="#a8916b"/><path d="M0 256 L13 70 L31 70 L44 256Z" fill="url(#wa${u})" class="wl"/><circle cx="22" cy="52" r="19" fill="#ffd98a"/><ellipse cx="22" cy="52" rx="19" ry="6" fill="none" stroke="#b8862f" stroke-width="2"/><circle cx="16" cy="45" r="5" fill="#fff" opacity=".5"/><rect x="21" y="0" width="2" height="34" fill="#e8d6a0"/></g>
    <g transform="translate(655 60)"><path d="M0 270 L0 50 L18 0 L36 50 L36 270Z" fill="#7d93c8"/><path d="M0 270 L0 50 L18 0 L36 50 L36 270Z" fill="url(#wa${u})" class="wl"/><path d="M18 0 L36 50 L36 270 L18 270Z" fill="#fff" opacity=".12"/></g>
    ${kingdomCentre(u)}
    <rect x="-50" y="330" width="900" height="40" fill="#161026"/><rect x="-50" y="332" width="900" height="2" fill="#ffd98a" opacity=".35"/>
    ${trail(7, 338, "#ff5a5a", 0)}${trail(9, 344, "#fff", 1)}${trail(12, 350, "#ff5a5a", 0)}${trail(8, 356, "#fff", 1)}
    ${trees}
    ${palm(36, 340, 1.1, "#0d1a0f")}${palm(770, 340, 1, "#0d1a0f")}${palm(720, 340, .8, "#0d1a0f")}`;
  return svgWrap(u, defs, body);
}

/* ---- Kuala Lumpur: rainy night, Petronas Towers with reflection pool ---- */
function sceneKL(u) {
  const r = R(41);
  const petronas = (cx) => {
    const tiers = [[24, 318, 210], [21, 210, 160], [18, 160, 122], [15, 122, 92], [12, 92, 72], [9, 72, 58]];
    let s = "";
    tiers.forEach(([hw, y1, y2]) => {
      const hh = y1 - y2;
      s += `<rect x="${cx - hw}" y="${y2}" width="${hw * 2}" height="${hh}" fill="url(#pt${u})"/><rect x="${cx - hw}" y="${y2}" width="${hw * 2}" height="${hh}" fill="url(#ln${u})"/><rect x="${cx - hw}" y="${y2}" width="${hw * 2}" height="${hh}" fill="url(#wa${u})" class="wa" opacity=".55"/>`;
      s += `<rect x="${cx - hw - 3}" y="${y2 + hh * .25}" width="3" height="${hh * .6}" fill="#c7d0f4"/><rect x="${cx + hw}" y="${y2 + hh * .25}" width="3" height="${hh * .6}" fill="#4f5a98"/>`;
    });
    return s + `<path d="M${cx - 9} 58 Q${cx} 42 ${cx + 9} 58Z" fill="#e4eaff"/><path d="M${cx - 2.4} 46 L${cx + 2.4} 46 L${cx + .6} 14 L${cx - .6} 14Z" fill="#e4eaff"/><circle class="blink" cx="${cx}" cy="13" r="2.4" fill="#ff4a4a"/>`;
  };
  let sk = "", sk2 = "", trees = "", ripples = "", lamps = "", jets = "";
  for (let x = -30; x < 830;) { const w = 24 + r() * 20, hh = 70 + r() * 120; if (!(x + w > 300 && x < 500)) { const top = (r() * 4) | 0; sk2 += lightsOn(u, x, 318 - hh, w, hh, "#232a6c"); if (top === 1) sk2 += `<polygon points="${x},${318 - hh} ${x + w},${318 - hh} ${x + w / 2},${318 - hh - 28}" fill="#232a6c"/>`; if (top === 2) sk2 += `<polygon points="${x},${318 - hh} ${x + w},${318 - hh - 14} ${x + w},${318 - hh}" fill="#232a6c"/>`; } x += w + 3 + r() * 8; }
  for (let x = -10; x < 830;) { const w = 28 + r() * 22, hh = 40 + r() * 90; if (!(x + w > 305 && x < 495)) sk += lightsOn(u, x, 318 - hh, w, hh, "#161a52"); x += w + 4 + r() * 10; }
  for (let i = 0; i < 10; i++) ripples += `<ellipse class="rip" cx="${(180 + r() * 440) | 0}" cy="${(326 + r() * 28) | 0}" rx="30" ry="4" fill="none" stroke="#bcd0ff" stroke-width="1" style="animation-delay:-${(r() * 4).toFixed(1)}s"/>`;
  for (let x = 40; x < 800; x += 90) lamps += `<circle cx="${x}" cy="322" r="3" fill="#ffe9b0"/><circle cx="${x}" cy="322" r="16" fill="#ffd98a" opacity=".25" class="pulse"/>`;
  for (let i = -3; i <= 3; i++) jets += `<path class="jet" d="M${400 + i * 9} 318 q${i * 5} -${26 - Math.abs(i) * 3} ${i * 10} 0" fill="none" stroke="#dbe8ff" stroke-width="1.6" stroke-dasharray="3 5"/>`;
  for (let i = 0; i < 30; i++) { const x = (r() * 820) | 0, rr = 7 + r() * 10; trees += `<circle cx="${x}" cy="${318 + ((r() * 14) | 0)}" r="${rr.toFixed(1)}" fill="${["#08142a", "#0b1c2c", "#061020"][(r() * 3) | 0]}"/>`; }
  const defs = sky(u, [[0, "#050722"], [0.55, "#27206a"], [0.85, "#8d3f86"], [1, "#d9689a"]]) + `
    <linearGradient id="pt${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f2f6ff"/><stop offset=".5" stop-color="#b9c5ef"/><stop offset="1" stop-color="#6874b6"/></linearGradient>
    <linearGradient id="wt${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27346e"/><stop offset="1" stop-color="#070a26"/></linearGradient>
    <linearGradient id="rf${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="rm${u}"><rect x="-100" y="318" width="1000" height="60" fill="url(#rf${u})"/></mask>
    <pattern id="ln${u}" width="6" height="5" patternUnits="userSpaceOnUse"><rect width="6" height=".9" fill="#fff" opacity=".35"/><rect width="1" height="5" fill="#fff" opacity=".12"/></pattern>
    <filter id="gl${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>`;
  const body = `
    <circle cx="700" cy="62" r="46" fill="#fff3cf" opacity=".14"/><circle cx="700" cy="62" r="22" fill="#fff3cf"/>
    ${cloud(48, 55, -20, .2)}${cloud(100, 75, -45, .16)}
    ${sk2}${sk}
    <polygon points="116,318 124,140 136,140 144,318" fill="#6f77ad"/><ellipse cx="130" cy="128" rx="17" ry="10" fill="#8c95cf"/><ellipse cx="130" cy="128" rx="17" ry="10" fill="none" stroke="#ffd98a" stroke-width="1.6" class="pulse"/><ellipse cx="130" cy="148" rx="10" ry="4" fill="#8c95cf"/><rect x="129" y="46" width="2" height="82" fill="#aab3e6"/><circle class="blink" cx="130" cy="44" r="2.6" fill="#ff4a4a"/>
    <ellipse cx="400" cy="190" rx="120" ry="170" fill="#8ea0ff" opacity=".22" filter="url(#gl${u})"/>
    <g id="tw${u}">${petronas(360)}${petronas(440)}<rect x="384" y="190" width="32" height="8" fill="#d9e2ff"/><rect x="384" y="190" width="32" height="2" fill="#fff" class="pulse"/><path d="M385 198 L400 214 L415 198 M385 214 L400 198 L415 214" stroke="#cfd9ff" stroke-width="1.6" fill="none"/></g>
    <rect x="-50" y="292" width="920" height="5" fill="#2a2d57"/>
    <g class="train" style="animation-delay:-2s"><g fill="#e8ecff"><rect x="0" y="274" width="54" height="17" rx="5"/><rect x="58" y="274" width="54" height="17" rx="5"/><rect x="116" y="274" width="54" height="17" rx="5"/></g><g fill="#ffd98a"><rect x="5" y="279" width="44" height="6" rx="2"/><rect x="63" y="279" width="44" height="6" rx="2"/><rect x="121" y="279" width="44" height="6" rx="2"/></g></g>
    <rect x="-50" y="318" width="900" height="60" fill="url(#wt${u})"/>
    <g mask="url(#rm${u})" opacity=".55"><use href="#tw${u}" transform="translate(0 636) scale(1 -1)"/></g>
    ${ripples}${jets}
    <rect x="-50" y="316" width="900" height="3" fill="#0a0d2c"/>${lamps}
    ${trees}
    ${palm(30, 322, 1.1, "#050a18")}${palm(772, 322, 1.2, "#050a18")}${palm(724, 322, .8, "#050a18")}`;
  return svgWrap(u, defs, body);
}

/* ---- Irbid: snowy winter night ---- */
function sceneIrbid(u) {
  const r = R(31); let houses = "", snow = "", smoke = "";
  for (let x = -10; x < 810;) {
    const w = 38 + r() * 24, hh = 36 + r() * 56;
    if (!(x + w > 530 && x < 650)) {
      const c = ["#4b4e6b", "#5a5878", "#3f4766"][(r() * 3) | 0];
      houses += bld(u, x, 330 - hh, w, hh, c) + `<rect x="${x - 2}" y="${330 - hh - 5}" width="${w + 4}" height="7" rx="3" fill="#f4f8ff"/>`;
      if (r() > .6) smoke += `<circle class="smoke" cx="${x + w * .7}" cy="${330 - hh - 8}" r="5" fill="#cdd6f2" style="animation-delay:-${(r() * 4).toFixed(1)}s"/>`;
    }
    x += w + 3 + r() * 8;
  }
  for (let i = 0; i < 70; i++) snow += `<circle class="snow" cx="${(r() * 800) | 0}" cy="-10" r="${(.8 + r() * 2.2).toFixed(1)}" fill="#fff" opacity=".9" style="--dx:${((r() * 60) - 30) | 0}px;animation-duration:${(5 + r() * 6).toFixed(1)}s;animation-delay:-${(r() * 9).toFixed(1)}s"/>`;
  const body = `
    <mask id="mm${u}"><rect x="0" y="0" width="800" height="360" fill="#fff"/><circle cx="116" cy="54" r="22" fill="#000"/></mask>
    <circle cx="100" cy="64" r="62" fill="#fff6d6" opacity=".12"/><circle cx="100" cy="64" r="30" fill="#fff6d6" mask="url(#mm${u})"/>
    ${cloud(40, 60, -15, .15)}
    <path d="M-20 250 Q120 190 260 235 T520 220 T820 240 L820 360 L-20 360Z" fill="#1a2547"/><path d="M-20 250 Q120 190 260 235 T520 220 T820 240" fill="none" stroke="#dfe9ff" stroke-width="3" opacity=".6"/>
    ${houses}
    <g transform="translate(540 0)">
      <rect x="0" y="250" width="80" height="80" fill="#5d6288"/><path d="M6 250 Q40 186 74 250Z" fill="#6f77a3"/><ellipse cx="40" cy="206" rx="9" ry="3.5" fill="#f4f8ff"/>
      <rect x="86" y="170" width="14" height="160" fill="#5d6288"/><rect x="82" y="196" width="22" height="5" fill="#7a82b0"/><path d="M86 170 L93 126 L100 170Z" fill="#6f77a3"/><circle cx="93" cy="120" r="4" fill="#ffd98a"/>
      <rect x="86" y="176" width="14" height="3" fill="#5fe0a0" class="pulse"/><rect x="86" y="188" width="14" height="3" fill="#5fe0a0" class="pulse"/>
      <g fill="#ffd98a" class="wa"><rect x="12" y="280" width="10" height="26" rx="5"/><rect x="35" y="280" width="10" height="26" rx="5"/><rect x="58" y="280" width="10" height="26" rx="5"/></g>
    </g>
    ${smoke}
    <rect x="250" y="268" width="3" height="62" fill="#20274a"/><circle cx="251.5" cy="266" r="4.5" fill="#ffe9a8"/><circle cx="251.5" cy="266" r="30" fill="#ffd98a" opacity=".14" class="pulse"/>
    <path d="M-20 330 Q100 318 220 330 T460 328 T700 332 T820 326 L820 400 L-20 400Z" fill="#eef4ff"/>
    ${snow}`;
  return svgWrap(u, sky(u, [[0, "#060a22"], [0.6, "#1f2f66"], [1, "#7088bb"]]), body);
}

const SCENES = { yemen: sceneYemen, saudi: sceneRiyadh, malaysia: sceneKL, jordan: sceneIrbid };

/* ---- real photo layer (with fallback to the drawn scene) ---- */
const photoCache = {};
function probe(id) {
  if (photoCache[id]) return photoCache[id];
  const list = META.find(m => m.id === id).city || [];
  photoCache[id] = new Promise(res => {
    let i = 0;
    const next = () => {
      if (i >= list.length) return res(null);
      const u = list[i++], im = new Image();
      const t = setTimeout(() => { im.onload = im.onerror = null; next(); }, 9000);
      im.onload = () => { clearTimeout(t); res(u); };
      im.onerror = () => { clearTimeout(t); next(); };
      im.referrerPolicy = "no-referrer";
      im.src = u;
    };
    next();
  });
  return photoCache[id];
}
function hydrate(root = document) {
  root.querySelectorAll(".sc[data-id]").forEach(el => {
    probe(el.dataset.id).then(u => {
      if (!u) return;
      const p = el.querySelector(".sc-photo");
      if (p) p.style.backgroundImage = `url("${u}")`;
      el.classList.add("has-photo");
    });
  });
}

/* ---- animated weather / light effects over the photo ---- */
function fx(id, n) {
  const r = R(id.length * 97 + n), rn = (a, b) => (a + r() * (b - a)).toFixed(1);
  let h = "";
  const spark = (k) => { let s = ""; for (let i = 0; i < k; i++) s += `<i class="f-spark" style="left:${rn(0, 100)}%;top:${rn(0, 100)}%;--s:${rn(6, 15)}px;animation-duration:${rn(1.6, 4)}s;animation-delay:-${rn(0, 4)}s"></i>`; return s; };
  const dust = (k) => { let s = ""; for (let i = 0; i < k; i++) s += `<i class="f-dust" style="left:${rn(0, 100)}%;--s:${rn(2, 5)}px;--dx:${rn(-6, 6)}cqw;animation-duration:${rn(6, 12)}s;animation-delay:-${rn(0, 12)}s"></i>`; return s; };
  if (id === "jordan") {
    for (let i = 0; i < Math.round(n * 1.4); i++) h += `<i class="f-snow" style="left:${rn(0, 100)}%;--s:${rn(2, 7)}px;--dx:${rn(-10, 10)}cqw;animation-duration:${rn(6, 13)}s;animation-delay:-${rn(0, 13)}s"></i>`;
    h += spark(Math.ceil(n / 3)) + `<div class="f-fog"></div>`;
  } else if (id === "malaysia") {
    for (let i = 0; i < Math.round(n * 1.3); i++) h += `<i class="f-rain" style="left:${rn(0, 105)}%;animation-duration:${rn(.7, 1.4)}s;animation-delay:-${rn(0, 2)}s"></i>`;
    for (let i = 0; i < Math.ceil(n / 4); i++) h += `<i class="f-bokeh" style="left:${rn(0, 95)}%;bottom:${rn(5, 45)}%;width:${rn(14, 40)}px;height:${rn(14, 40)}px;animation-duration:${rn(2.5, 5)}s;animation-delay:-${rn(0, 4)}s"></i>`;
    h += `<div class="f-flash"></div><div class="f-flash f2"></div>`;
  } else if (id === "saudi") {
    h += `<div class="f-rays" style="top:38%"></div>` + dust(n) + spark(Math.ceil(n / 4)) + `<i class="f-plane" style="top:${rn(8, 22)}%"></i>`;
  } else {
    h += `<div class="f-rays" style="top:40%"></div>`;
    for (let i = 0; i < 5; i++) h += `<svg class="f-bird" viewBox="0 0 24 10" style="top:${rn(8, 40)}%;animation-duration:${rn(12, 24)}s;animation-delay:-${rn(0, 20)}s"><path d="M0 5q6-7 12 0q6-7 12 0"/></svg>`;
    h += `<div class="f-mist"></div>` + dust(Math.ceil(n / 2)) + spark(Math.ceil(n / 5));
  }
  return h + `<div class="f-sheen"></div>`;
}
function sceneBox(id, u, n) {
  return `<div class="sc" data-id="${id}"><div class="sc-svg">${SCENES[id](u)}</div><div class="sc-photo"></div><div class="sc-grade"></div><div class="sc-fx">${fx(id, n)}</div></div>`;
}

/* ---- hero journey line ---- */
function journeySVG(C) {
  const rtl = lang === "ar";
  const xs = rtl ? [700, 500, 300, 100] : [100, 300, 500, 700], ys = [88, 40, 88, 40];
  let d = `M${xs[0]} ${ys[0]}`;
  for (let i = 1; i < 4; i++) { const mx = (xs[i - 1] + xs[i]) / 2; d += ` C${mx} ${ys[i - 1]} ${mx} ${ys[i]} ${xs[i]} ${ys[i]}`; }
  const dots = xs.map((x, i) => `<g class="jd" style="animation-delay:${.7 + i * 1}s"><circle class="jp" cx="${x}" cy="${ys[i]}" r="15" fill="${META[i].color}" opacity=".28"/><circle cx="${x}" cy="${ys[i]}" r="6.5" fill="${META[i].color}"/><text x="${x}" y="${ys[i] + (i % 2 ? -22 : 36)}" text-anchor="middle" fill="${META[i].color}" font-size="19" font-weight="700">${C.chapters[i].city}</text></g>`).join("");
  return `<svg viewBox="0 0 800 130" role="img" aria-label="${C.chapters.map(c => c.city).join(" → ")}">
    <defs><linearGradient id="jg" gradientUnits="userSpaceOnUse" x1="100" y1="0" x2="700" y2="0">${META.map((m, i) => `<stop offset="${i / 3}" stop-color="${m.color}"/>`).join("")}</linearGradient></defs>
    <path d="${d}" class="jt"/><path d="${d}" class="jl" pathLength="1" stroke="url(#jg)"/>
    ${dots}
    <text font-size="22" text-anchor="middle" dominant-baseline="middle" fill="#fff">✈<animateMotion dur="11s" begin="1.5s" repeatCount="indefinite" rotate="auto" path="${d}"/></text>
  </svg>`;
}

/* ============================================================
   App logic
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
let lang = "ar";
try { lang = localStorage.getItem("lang") || "ar"; } catch (e) {}
if (!CONTENT[lang]) lang = "ar";
let current = -1, lastFocus = null;

const paragraphs = (a) => a.map(t => `<p>${t}</p>`).join("");
const block = (o) => paragraphs(o.lines) + (o.dua ? `<div class="dua">${o.dua}</div>` : "");

function monthsOld() {
  const n = new Date();
  let m = (n.getFullYear() - DAUGHTER_BIRTH.getFullYear()) * 12 + n.getMonth() - DAUGHTER_BIRTH.getMonth();
  if (n.getDate() < DAUGHTER_BIRTH.getDate()) m--;
  return Math.max(0, m);
}

function render() {
  const C = CONTENT[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar" ? "حسين عبدالله علي | قصة حياتي" : "Hussein Abdullah Ali | My Life Story";
  $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
  $("#langBtn").setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = C.ui[el.dataset.i18n]; });

  $("#route").innerHTML = journeySVG(C);

  $("#chapterGrid").innerHTML = C.chapters.map((c, i) => {
    const m = META[i];
    return `<section class="chap" id="chap${i}" style="--c:${m.color}" data-i="${i}">
      <div class="chap-bg">${sceneBox(m.id, "c" + i, 40)}</div>
      <div class="chap-shade"></div>
      <div class="chap-inner">
        <span class="chap-num" aria-hidden="true">0${i + 1}</span>
        <h3 class="chap-city">${c.city}</h3>
        <p class="chap-country">${c.country} · ${c.sub}</p>
        <div class="chap-row">
          <figure class="polaroid" data-open="${i}"><img src="${m.photo}" alt="" loading="lazy"><figcaption>${c.city}</figcaption></figure>
          <div class="chap-text"><p class="chap-kick">${c.kicker}</p><p>${c.lines[0]}</p><button class="more" type="button" data-open="${i}">${C.ui.open}</button></div>
        </div>
      </div>
    </section>`;
  }).join("");
  $("#rail").innerHTML = C.chapters.map((c, i) => `<a href="#chap${i}" style="--c:${META[i].color}" data-r="${i}"><span>${c.city}</span><i></i></a>`).join("");
  layoutChaps(); observeChaps(); onScroll();

  $("#fatherText").innerHTML = block(C.father);
  $("#motherText").innerHTML = block(C.mother);
  $("#marriageText").innerHTML = block(C.marriage);
  $("#daughterText").innerHTML = block(C.daughter);
  $("#ageValue").textContent = C.age(monthsOld());
  $("#traits").innerHTML = C.me.traits.map(([ic, t, x], k) => `<article class="trait" style="--k:${k}"><span class="ti" aria-hidden="true">${ic}</span><h3>${t}</h3><p>${x}</p></article>`).join("");
  $("#wishText").innerHTML = paragraphs(C.wish.lines) + `<div class="dua big">${C.wish.dua}</div><p class="after">${C.wish.after}</p>`;
  const AL = lang === "ar"
    ? { fam: "عائلتي", fa: "أبي", da: "ابنتي", st: "جلسة مذاكرة" }
    : { fam: "My family", fa: "My father", da: "My daughter", st: "Study session" };
  const albumItems = [
    ["images/hero.jpg", AL.fam, "wide"], ["images/daughter.jpg", AL.da, ""], ["images/father-new.jpg", AL.fa, ""],
    [META[0].photo, C.chapters[0].city, ""], [META[1].photo, C.chapters[1].city, ""],
    [META[2].photo, C.chapters[2].city, ""], [META[3].photo, C.chapters[3].city, ""]
  ];
  $("#albumRow").innerHTML = albumItems.map(([s, c, w]) => `<figure class="polaroid ${w}"><img src="${s}" alt="" loading="lazy"><figcaption>${c}</figcaption></figure>`).join("");
  hydrate(document);
  $("#ovClose").setAttribute("aria-label", C.ui.close);
  if (current >= 0) fillOverlay(current, false);
}

function fillOverlay(i, animate) {
  const C = CONTENT[lang], c = C.chapters[i], m = META[i], ov = $("#overlay");
  ov.style.setProperty("--c", m.color);
  $("#ovScene").innerHTML = sceneBox(m.id, "o", 70); hydrate($("#ovScene"));
  $("#ovHead").innerHTML = `<small>${C.ui.chapter} ${i + 1} · ${c.kicker}</small><h3 id="ovTitle">${c.city}</h3><span>${c.sub} · ${c.country}</span>`;
  const extra = m.extra ? `<figure class="polaroid p2"><img src="${m.extra}" alt="" loading="lazy"><figcaption>${c.extraCaption || ""}</figcaption></figure>` : "";
  const lines = c.lines.map((t, k) => `<p class="line" style="--i:${k + 1}">${t}</p>`).join("");
  $("#ovMain").innerHTML =
    `<div class="ov-pics"><figure class="polaroid"><img src="${m.photo}" alt=""><figcaption>${c.city}</figcaption></figure>${extra}</div>
     <div class="ov-text"><p class="kick" style="--i:0">${c.country} · ${c.sub}</p>${lines}</div>`;
  const prev = $("#ovPrev"), next = $("#ovNext");
  prev.textContent = C.ui.prev; next.textContent = C.ui.next;
  prev.style.visibility = i > 0 ? "visible" : "hidden";
  next.style.visibility = i < C.chapters.length - 1 ? "visible" : "hidden";
  if (animate) { ov.classList.remove("open"); void ov.offsetWidth; ov.classList.add("open"); }
}

function openChapter(i, x, y) {
  const ov = $("#overlay");
  lastFocus = document.activeElement;
  ov.style.setProperty("--ox", x + "px"); ov.style.setProperty("--oy", y + "px");
  current = i; ov.hidden = false; ov.classList.remove("closing");
  document.body.style.overflow = "hidden";
  fillOverlay(i, true); ov.scrollTop = 0;
  setTimeout(() => $("#ovClose").focus(), 60);
}
function closeChapter() {
  const ov = $("#overlay");
  if (ov.hidden) return;
  ov.classList.remove("open"); ov.classList.add("closing");
  setTimeout(() => {
    ov.hidden = true; ov.classList.remove("closing");
    document.body.style.overflow = ""; current = -1;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }, 450);
}
function go(d) {
  const n = current + d;
  if (n < 0 || n >= CONTENT[lang].chapters.length) return;
  current = n; fillOverlay(n, true); $("#overlay").scrollTop = 0;
}

document.addEventListener("click", (e) => {
  const op = e.target.closest("[data-open]");
  if (op) { const r = op.getBoundingClientRect(); openChapter(+op.dataset.open, r.left + r.width / 2, r.top + r.height / 2); }
});
$("#ovClose").addEventListener("click", closeChapter);
$("#ovScene").addEventListener("pointermove", (e) => {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.style.setProperty("--nx", ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
  el.style.setProperty("--ny", ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
});
$("#overlay").addEventListener("scroll", () => { $("#ovScene").style.setProperty("--sy", $("#overlay").scrollTop); }, { passive: true });
$("#ovPrev").addEventListener("click", () => go(-1));
$("#ovNext").addEventListener("click", () => go(1));
document.addEventListener("keydown", (e) => {
  if ($("#overlay").hidden) return;
  if (e.key === "Escape") closeChapter();
  const rtl = document.documentElement.dir === "rtl";
  if (e.key === "ArrowRight") go(rtl ? -1 : 1);
  if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
});
$("#langBtn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  try { localStorage.setItem("lang", lang); } catch (e) {}
  render();
});

/* floating hearts / sparkles inside panels */
document.querySelectorAll(".floaty").forEach((el, k) => {
  const ch = el.dataset.float, r = R(5 + k);
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    s.className = "fl"; s.textContent = ch; s.setAttribute("aria-hidden", "true");
    s.style.left = (r() * 100).toFixed(0) + "%";
    s.style.fontSize = (12 + r() * 20).toFixed(0) + "px";
    s.style.animationDuration = (7 + r() * 8).toFixed(1) + "s";
    s.style.animationDelay = "-" + (r() * 12).toFixed(1) + "s";
    el.appendChild(s);
  }
});

/* progress bar + reveal on scroll */
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#prog").style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + "%";
}, { passive: true });

/* hero golden dust + parallax */
(function () {
  const r = R(77), rn = (a, b) => (a + r() * (b - a)).toFixed(1); let h = "";
  for (let i = 0; i < 36; i++) h += `<i class="f-dust" style="left:${rn(0, 100)}%;--s:${rn(2, 5)}px;--dx:${rn(-6, 6)}cqw;animation-duration:${rn(8, 16)}s;animation-delay:-${rn(0, 16)}s"></i>`;
  $("#heroFx").innerHTML = h;
  const img = $(".hero-photo img");
  addEventListener("scroll", () => { if (scrollY < innerHeight * 1.2) img.style.translate = "0 " + (scrollY * 0.12).toFixed(1) + "px"; }, { passive: true });
})();

/* ---- stacked chapter panels: sticky layout, parallax, rail, reveal ---- */
function layoutChaps() {
  document.querySelectorAll(".chap").forEach(el => { el.style.top = Math.min(0, innerHeight - el.offsetHeight) + "px"; });
}
const chapIO = "IntersectionObserver" in window
  ? new IntersectionObserver((es) => es.forEach(x => x.target.classList.toggle("on", x.isIntersecting)), { threshold: .3 })
  : null;
const chapRO = "ResizeObserver" in window ? new ResizeObserver(() => layoutChaps()) : null;
function observeChaps() {
  document.querySelectorAll(".chap").forEach(el => {
    if (chapIO) chapIO.observe(el); else el.classList.add("on");
    if (chapRO) chapRO.observe(el);
  });
}
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const vh = innerHeight; let active = -1;
    document.querySelectorAll(".chap").forEach((el, i) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--p", Math.max(-1, Math.min(1, r.top / vh)).toFixed(3));
      if (r.top < vh * .5 && r.bottom > vh * .5) active = i;
    });
    document.body.classList.toggle("in-chaps", active >= 0);
    document.querySelectorAll(".rail a").forEach((a, i) => a.classList.toggle("on", i === active));
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => { layoutChaps(); onScroll(); });
addEventListener("load", () => { layoutChaps(); onScroll(); });

/* cursor spotlight */
addEventListener("pointermove", (e) => {
  document.documentElement.style.setProperty("--mx", e.clientX + "px");
  document.documentElement.style.setProperty("--my", e.clientY + "px");
}, { passive: true });

/* 3D tilt on chapter cards */
document.addEventListener("pointermove", (e) => {
  const c = e.target.closest && e.target.closest(".card");
  document.querySelectorAll(".card.tilt").forEach(x => { if (x !== c) { x.classList.remove("tilt"); x.style.removeProperty("--rx"); x.style.removeProperty("--ry"); } });
  if (!c || e.pointerType === "touch") return;
  const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
  c.classList.add("tilt");
  c.style.setProperty("--rx", (-py * 8).toFixed(2) + "deg");
  c.style.setProperty("--ry", (px * 10).toFixed(2) + "deg");
});

/* "Ameen" burst */
$("#amenBtn").addEventListener("click", (e) => {
  const b = e.currentTarget.getBoundingClientRect();
  for (let i = 0; i < 34; i++) {
    const s = document.createElement("span");
    s.className = "burst"; s.textContent = ["✦", "✧", "★", "♥"][i % 4];
    const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 150;
    s.style.left = b.left + b.width / 2 + "px"; s.style.top = b.top + b.height / 2 + "px";
    s.style.setProperty("--x", Math.cos(a) * d + "px"); s.style.setProperty("--y", Math.sin(a) * d + "px");
    s.style.fontSize = 12 + Math.random() * 18 + "px";
    document.body.appendChild(s); setTimeout(() => s.remove(), 1500);
  }
});

/* stat counters */
if ("IntersectionObserver" in window) {
  const sio = new IntersectionObserver((es) => es.forEach(en => {
    if (!en.isIntersecting) return; sio.unobserve(en.target);
    en.target.querySelectorAll("[data-n]").forEach(el => {
      const n = +el.dataset.n; let t0 = null;
      const step = (ts) => { if (t0 === null) t0 = ts; const p = Math.min(1, (ts - t0) / 1400); el.textContent = Math.round(n * p); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }), { threshold: .5 });
  document.querySelectorAll(".stats").forEach(el => sio.observe(el));
}

render();
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver((en) => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}
