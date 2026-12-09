/* Bilingual Category & Question Bank (1280 questions: 16 categories x 80 each, difficulty scaled 200-800) */
const CATS = [
  {
    "id": "movies",
    "group": "entertainment",
    "icon": "🎬",
    "ar": "الأفلام",
    "en": "Movies"
  },
  {
    "id": "series",
    "group": "entertainment",
    "icon": "📺",
    "ar": "المسلسلات",
    "en": "TV Series"
  },
  {
    "id": "actors",
    "group": "entertainment",
    "icon": "🌟",
    "ar": "الممثلون والنجوم",
    "en": "Actors & Stars"
  },
  {
    "id": "music",
    "group": "entertainment",
    "icon": "🎵",
    "ar": "الموسيقى والأغاني",
    "en": "Music & Hits"
  },
  {
    "id": "gaming",
    "group": "geek",
    "icon": "🎮",
    "ar": "ألعاب الفيديو",
    "en": "Video Games"
  },
  {
    "id": "anime",
    "group": "geek",
    "icon": "🎌",
    "ar": "الأنمي والمانجا",
    "en": "Anime & Manga"
  },
  {
    "id": "tech",
    "group": "geek",
    "icon": "💻",
    "ar": "التكنولوجيا",
    "en": "Technology"
  },
  {
    "id": "cars",
    "group": "geek",
    "icon": "🏎️",
    "ar": "السيارات والسرعة",
    "en": "Cars & Motorsport"
  },
  {
    "id": "geo",
    "group": "knowledge",
    "icon": "🌍",
    "ar": "الجغرافيا",
    "en": "Geography"
  },
  {
    "id": "sci",
    "group": "knowledge",
    "icon": "🚀",
    "ar": "العلوم والفضاء",
    "en": "Science & Space"
  },
  {
    "id": "animals",
    "group": "knowledge",
    "icon": "🦁",
    "ar": "عالم الحيوانات",
    "en": "Animals & Nature"
  },
  {
    "id": "islam",
    "group": "knowledge",
    "icon": "🕌",
    "ar": "الثقافة الإسلامية",
    "en": "Islamic Culture"
  },
  {
    "id": "football",
    "group": "lifestyle",
    "icon": "⚽",
    "ar": "كرة القدم",
    "en": "Football"
  },
  {
    "id": "food",
    "group": "lifestyle",
    "icon": "🍔",
    "ar": "الطعام والمطابخ",
    "en": "Food & Cuisine"
  },
  {
    "id": "riddle",
    "group": "lifestyle",
    "icon": "🧩",
    "ar": "ألغاز وذكاء",
    "en": "Riddles & Logic"
  },
  {
    "id": "gen",
    "group": "lifestyle",
    "icon": "💡",
    "ar": "ثقافة عامة",
    "en": "General Trivia"
  }
];

const QUESTIONS = {
  "movies": {
    "1": [
      {
        "ar": [
          "ما اسم الأسد الصغير بطل فيلم ديزني الشهير «The Lion King»؟",
          "سيمبا"
        ],
        "en": [
          "What is the name of the young lion protagonist in Disney's 'The Lion King'?",
          "Simba"
        ]
      },
      {
        "ar": [
          "ما اسم اللعبة التي تمثل راعي البقر في فيلم «Toy Story»؟",
          "وودي (Woody)"
        ],
        "en": [
          "What is the name of the cowboy doll in 'Toy Story'?",
          "Woody"
        ]
      },
      {
        "ar": [
          "ما القوة الخارقة التي تمتلكها الأميرة إلسا في فيلم «Frozen»؟",
          "التحكم بالجليد والثلج"
        ],
        "en": [
          "What magical power does Elsa have in 'Frozen'?",
          "Ice and snow manipulation"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية هاري بوتر في سلسلة الأفلام؟",
          "دانيال رادكليف"
        ],
        "en": [
          "Which actor played Harry Potter in the film series?",
          "Daniel Radcliffe"
        ]
      },
      {
        "ar": [
          "ما اسم السمكة الأب التي تبحث عن ابنها طوال فيلم «Finding Nemo»؟",
          "مارلن (Marlin)"
        ],
        "en": [
          "What is the name of the father clownfish searching for his son in 'Finding Nemo'?",
          "Marlin"
        ]
      },
      {
        "ar": [
          "ما الحيوان الذي يحلم بأن يصبح طاهياً في باريس بفيلم «Ratatouille»؟",
          "فأر (ريمي)"
        ],
        "en": [
          "What animal dreams of becoming a chef in Paris in 'Ratatouille'?",
          "A rat (Remy)"
        ]
      },
      {
        "ar": [
          "من بطل الفيلم المصري الكوميدي «همام في أمستردام»؟",
          "محمد هنيدي"
        ],
        "en": [
          "Who stars in the Egyptian comedy film 'Hamam fi Amsterdam'?",
          "Mohamed Henedy"
        ]
      },
      {
        "ar": [
          "ما اسم الغول الأخضر الذي يعيش في مستنقع بفيلم الرسوم المتحركة الشهير؟",
          "شريك (Shrek)"
        ],
        "en": [
          "What is the name of the green ogre who lives in a swamp in the hit animated film?",
          "Shrek"
        ]
      },
      {
        "ar": [
          "ما لون الحبة التي يختارها نيو ليعرف الحقيقة في فيلم «The Matrix»؟",
          "الحبة الحمراء"
        ],
        "en": [
          "Which color pill does Neo take to learn the truth in 'The Matrix'?",
          "The red pill"
        ]
      },
      {
        "ar": [
          "ما اسم الروبوت الصغير الذي ينظف كوكب الأرض في فيلم بيكسار؟",
          "وول-إي (WALL-E)"
        ],
        "en": [
          "What is the name of the small trash-compacting robot in the Pixar film?",
          "WALL-E"
        ]
      },
      {
        "ar": [
          "في أي سلسلة أفلام شهيرة يظهر الشرير دارث فيدر؟",
          "حرب النجوم (Star Wars)"
        ],
        "en": [
          "In which famous film franchise does Darth Vader appear?",
          "Star Wars"
        ]
      },
      {
        "ar": [
          "من بطل الفيلم المصري الشهير «الإرهاب والكباب»؟",
          "عادل إمام"
        ],
        "en": [
          "Who stars in the classic Egyptian film 'Terrorism and Kebab'?",
          "Adel Emam"
        ]
      },
      {
        "ar": [
          "ما اسم سيارة السباق الحمراء بطلة فيلم «Cars»؟",
          "لايتنينغ ماكوين"
        ],
        "en": [
          "What is the name of the red race car protagonist in 'Cars'?",
          "Lightning McQueen"
        ]
      },
      {
        "ar": [
          "كم عدد التذاكر الذهبية المخفية في ألواح شوكولاتة ويلي ونكا؟",
          "5 تذاكر"
        ],
        "en": [
          "How many Golden Tickets are hidden in Willy Wonka's chocolate bars?",
          "5"
        ]
      },
      {
        "ar": [
          "ما اسم المارد الأزرق الكوميدي في فيلم «Aladdin»؟",
          "الجني (Genie)"
        ],
        "en": [
          "What is the name of the blue comedic spirit in 'Aladdin'?",
          "Genie"
        ]
      },
      {
        "ar": [
          "من بطل فيلم الكوميديا المصري «الناظر»؟",
          "علاء ولي الدين"
        ],
        "en": [
          "Who starred as the lead in the Egyptian comedy 'El Nazer'?",
          "Alaa Wali El Din"
        ]
      },
      {
        "ar": [
          "ما اسم السفينة الشهيرة التي تدور عليها أحداث فيلم جيمس كاميرون عام 1997؟",
          "تيتانيك (Titanic)"
        ],
        "en": [
          "What is the name of the famous ship featured in James Cameron's 1997 film?",
          "Titanic"
        ]
      },
      {
        "ar": [
          "ما اسم الشخصية الرئيسية (دب الباندا) في سلسلة «Kung Fu Panda»؟",
          "بو (Po)"
        ],
        "en": [
          "What is the name of the main panda character in 'Kung Fu Panda'?",
          "Po"
        ]
      },
      {
        "ar": [
          "ما اسم البطل الخارق الذي يحمل درعاً دائرياً بنجمة في أفلام مارفل؟",
          "كابتن أمريكا"
        ],
        "en": [
          "Which Marvel superhero carries a circular shield with a star?",
          "Captain America"
        ]
      },
      {
        "ar": [
          "ما اسم المدينة الخيالية التي يحميها باتمان؟",
          "غوثام (Gotham City)"
        ],
        "en": [
          "What is the name of the fictional city protected by Batman?",
          "Gotham City"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "من أخرج فيلم «Jurassic Park» عام 1993؟",
          "ستيفن سبيلبرغ"
        ],
        "en": [
          "Who directed the 1993 blockbuster 'Jurassic Park'?",
          "Steven Spielberg"
        ]
      },
      {
        "ar": [
          "ما اسم القمر الخيالي الذي تدور عليه أحداث فيلم «Avatar»؟",
          "باندورا (Pandora)"
        ],
        "en": [
          "What is the name of the alien moon where 'Avatar' takes place?",
          "Pandora"
        ]
      },
      {
        "ar": [
          "ما اسم السيارة التي يسافر بها مارتي ماكفلاي عبر الزمن في «Back to the Future»؟",
          "ديلوريان (DeLorean)"
        ],
        "en": [
          "What car is used as a time machine in 'Back to the Future'?",
          "DeLorean"
        ]
      },
      {
        "ar": [
          "من بطل الفيلم المصري «الفيل الأزرق»؟",
          "كريم عبد العزيز"
        ],
        "en": [
          "Who played the lead role in the Egyptian thriller 'The Blue Elephant'?",
          "Karim Abdel Aziz"
        ]
      },
      {
        "ar": [
          "كم جائزة أوسكار حصدها فيلم «Titanic» (1997)؟",
          "11 جائزة"
        ],
        "en": [
          "How many Academy Awards did 'Titanic' (1997) win?",
          "11"
        ]
      },
      {
        "ar": [
          "في أي فيلم لتوم هانكس يقول: «الحياة مثل علبة شوكولاتة»؟",
          "فورست غامب (Forrest Gump)"
        ],
        "en": [
          "In which Tom Hanks film does he say, 'Life is like a box of chocolates'?",
          "Forrest Gump"
        ]
      },
      {
        "ar": [
          "من أخرج ثلاثية «The Lord of the Rings»؟",
          "بيتر جاكسون"
        ],
        "en": [
          "Who directed 'The Lord of the Rings' trilogy?",
          "Peter Jackson"
        ]
      },
      {
        "ar": [
          "ما اسم الفندق المعزول في فيلم الرعب «The Shining»؟",
          "فندق أوفرلوك (Overlook Hotel)"
        ],
        "en": [
          "What is the name of the isolated hotel in 'The Shining'?",
          "The Overlook Hotel"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «Joker» الصادر عام 2019؟",
          "تود فيليبس"
        ],
        "en": [
          "Who directed the 2019 film 'Joker'?",
          "Todd Phillips"
        ]
      },
      {
        "ar": [
          "ما اسم الشخصية الكوميدية التي اشتهر بها محمد هنيدي في «صعيدي في الجامعة الأمريكية»؟",
          "خلف الدهشوري خلف"
        ],
        "en": [
          "What is Mohamed Henedy's character name in 'An Upper Egyptian at AUC'?",
          "Khalaf El-Dahshouri Khalaf"
        ]
      },
      {
        "ar": [
          "ما اسم الروبوت الصديق الذي يرافق لوك سكاي ووكر مع R2-D2؟",
          "C-3PO"
        ],
        "en": [
          "Which golden protocol droid accompanies R2-D2 in 'Star Wars'?",
          "C-3PO"
        ]
      },
      {
        "ar": [
          "في فيلم «Finding Nemo»، ما اسم السمكة الزرقاء التي تعاني من فقدان الذاكرة؟",
          "دوري (Dory)"
        ],
        "en": [
          "In 'Finding Nemo', what is the name of the forgetful blue tang fish?",
          "Dory"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «Gladiator» الصادر عام 2000؟",
          "ريدلي سكوت"
        ],
        "en": [
          "Who directed the 2000 epic 'Gladiator'?",
          "Ridley Scott"
        ]
      },
      {
        "ar": [
          "ما اسم الطفل الذي تُرك وحيداً في المنزل بالخطأ في فيلم «Home Alone»؟",
          "كيفن ماكاليستر"
        ],
        "en": [
          "What is the name of the 8-year-old boy accidentally left behind in 'Home Alone'?",
          "Kevin McCallister"
        ]
      },
      {
        "ar": [
          "ما أول فيلم رسوم متحركة طويل أنتجته شركة بيكسار عام 1995؟",
          "حكاية لعبة (Toy Story)"
        ],
        "en": [
          "What was Pixar's very first feature-length animated film in 1995?",
          "Toy Story"
        ]
      },
      {
        "ar": [
          "من بطل الفيلم المصري «تيتو» (2004)؟",
          "أحمد السقا"
        ],
        "en": [
          "Who starred in the 2004 Egyptian action film 'Tito'?",
          "Ahmed El Sakka"
        ]
      },
      {
        "ar": [
          "ما اسم السفينة الفضائية التي يقودها هان سولو في «Star Wars»؟",
          "ميلينيوم فالكون (Millennium Falcon)"
        ],
        "en": [
          "What is the name of Han Solo's ship in 'Star Wars'?",
          "Millennium Falcon"
        ]
      },
      {
        "ar": [
          "أي فيلم للمخرج كريستوفر نولان تدور أحداثه داخل الأحلام؟",
          "استهلال (Inception)"
        ],
        "en": [
          "Which Christopher Nolan film takes place inside shared dreams?",
          "Inception"
        ]
      },
      {
        "ar": [
          "ما اسم المدرسة السحرية التي يدرس فيها هاري بوتر؟",
          "هوغوورتس (Hogwarts)"
        ],
        "en": [
          "What is the name of the wizarding school in 'Harry Potter'?",
          "Hogwarts"
        ]
      },
      {
        "ar": [
          "ما اسم الجزيرة التي تضم الديناصورات في فيلم «Jurassic Park»؟",
          "إيسلا نوبلار (Isla Nublar)"
        ],
        "en": [
          "What is the name of the island where the original Jurassic Park is built?",
          "Isla Nublar"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "أي فيلم فاز بأوسكار أفضل فيلم في حفل عام 2024؟",
          "أوبنهايمر (Oppenheimer)"
        ],
        "en": [
          "Which film won the Academy Award for Best Picture in 2024?",
          "Oppenheimer"
        ]
      },
      {
        "ar": [
          "ما اسم عائلة المافيا الرئيسية التي تدور حولها أحداث فيلم «The Godfather»؟",
          "عائلة كورليوني (Corleone)"
        ],
        "en": [
          "What is the surname of the crime family at the center of 'The Godfather'?",
          "Corleone"
        ]
      },
      {
        "ar": [
          "في فيلم «Inception»، ما اسم الأداة الصغيرة التي يستخدمها الفريق لمعرفة هل هم في حلم أم واقع؟",
          "الطوطم (Totem)"
        ],
        "en": [
          "In 'Inception', what object do extractors use to tell dreams from reality?",
          "A totem"
        ]
      },
      {
        "ar": [
          "من أخرج الفيلم المصري التاريخي «الناصر صلاح الدين» عام 1963؟",
          "يوسف شاهين"
        ],
        "en": [
          "Who directed the 1963 Egyptian historical epic 'Saladin the Victorious'?",
          "Youssef Chahine"
        ]
      },
      {
        "ar": [
          "ما اسم الطبيب النفسي القاتل في فيلم «The Silence of the Lambs»؟",
          "هانيبال ليكتر"
        ],
        "en": [
          "Who is the cannibalistic psychiatrist in 'The Silence of the Lambs'?",
          "Dr. Hannibal Lecter"
        ]
      },
      {
        "ar": [
          "ما اسم الكوكب الجليدي الأول الذي يزوره الفريق في فيلم «Interstellar»؟",
          "كوكب مان (Mann's Planet)"
        ],
        "en": [
          "What is the name of the icy planet visited in 'Interstellar'?",
          "Mann's Planet"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «Pulp Fiction» الصادر عام 1994؟",
          "كوينتن تارانتينو"
        ],
        "en": [
          "Who directed the 1994 crime classic 'Pulp Fiction'?",
          "Quentin Tarantino"
        ]
      },
      {
        "ar": [
          "في فيلم «The Shawshank Redemption»، ما الأداة التي استخدمها آندي لحفر نفق الهروب؟",
          "مطرقة جيولوجية صغيرة"
        ],
        "en": [
          "In 'The Shawshank Redemption', what tool did Andy use to dig his tunnel?",
          "A rock hammer"
        ]
      },
      {
        "ar": [
          "ما أول فيلم في سلسلة جيمس بوند صدر عام 1962؟",
          "دكتور نو (Dr. No)"
        ],
        "en": [
          "What was the very first James Bond film, released in 1962?",
          "Dr. No"
        ]
      },
      {
        "ar": [
          "من أخرج ثلاثية «The Dark Knight» الشهيرة لباتمان؟",
          "كريستوفر نولان"
        ],
        "en": [
          "Who directed 'The Dark Knight' trilogy?",
          "Christopher Nolan"
        ]
      },
      {
        "ar": [
          "أي فيلم فاز بأوسكار أفضل فيلم في حفل عام 2023؟",
          "Everything Everywhere All at Once"
        ],
        "en": [
          "Which film won Best Picture at the 2023 Oscars?",
          "Everything Everywhere All at Once"
        ]
      },
      {
        "ar": [
          "ما اسم الصحفي الذي يكرر عيش اليوم نفسه في فيلم «Groundhog Day»؟",
          "فيل كونورز"
        ],
        "en": [
          "What is the name of the weatherman trapped in a time loop in 'Groundhog Day'?",
          "Phil Connors"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «Schindler's List»؟",
          "ستيفن سبيلبرغ"
        ],
        "en": [
          "Who directed 'Schindler's List'?",
          "Steven Spielberg"
        ]
      },
      {
        "ar": [
          "ما اسم الوحش الفضائي في سلسلة أفلام «Alien» (1979)؟",
          "زينومورف (Xenomorph)"
        ],
        "en": [
          "What is the species name of the creature in the 1979 film 'Alien'?",
          "Xenomorph"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «Goodfellas» و«The Irishman»؟",
          "مارتن سكورسيزي"
        ],
        "en": [
          "Who directed both 'Goodfellas' and 'The Irishman'?",
          "Martin Scorsese"
        ]
      },
      {
        "ar": [
          "ما اسم القمر الذي يحمل اسم الكوكب المائي ذو الأمواج العملاقة في «Interstellar»؟",
          "كوكب ميلر (Miller's Planet)"
        ],
        "en": [
          "In 'Interstellar', which planet has massive tidal waves and extreme time dilation?",
          "Miller's Planet"
        ]
      },
      {
        "ar": [
          "ما أول فيلم رسوم متحركة طويل أصدرته ديزني عام 1937؟",
          "سنو وايت والأقزام السبعة"
        ],
        "en": [
          "What was Disney's first full-length animated feature in 1937?",
          "Snow White and the Seven Dwarfs"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد دور ريك بلين في الفيلم الكلاسيكي «Casablanca» (1942)؟",
          "همفري بوغارت"
        ],
        "en": [
          "Who played Rick Blaine in the 1942 classic 'Casablanca'?",
          "Humphrey Bogart"
        ]
      },
      {
        "ar": [
          "من ألّف الموسيقى التصويرية الشهيرة لفيلم «Interstellar» و«The Lion King»؟",
          "هانز زيمر"
        ],
        "en": [
          "Who composed the iconic scores for both 'Interstellar' and 'The Lion King'?",
          "Hans Zimmer"
        ]
      },
      {
        "ar": [
          "ما اسم السيف الضوئي الأرجواني الذي حمله ميس ويندو في «Star Wars»؟",
          "السيف الضوئي البنفسجي (Lightsaber)"
        ],
        "en": [
          "Which Jedi Master in 'Star Wars' famously wields a purple lightsaber?",
          "Mace Windu"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "في فيلم «The Shawshank Redemption»، ما اسم السجن الذي يقضي فيه آندي دوفرين عقوبته؟",
          "سجن شاوشانك (Shawshank State Penitentiary)"
        ],
        "en": [
          "In 'The Shawshank Redemption', what is the name of the prison?",
          "Shawshank State Penitentiary"
        ]
      },
      {
        "ar": [
          "في فيلم «The Godfather» (1972)، ما الفاكهة التي تظهر عادةً قبل تعرض الشخصيات الرئيسية لإطلاق نار أو محاولة اغتيال؟",
          "البرتقال"
        ],
        "en": [
          "In 'The Godfather' (1972), what fruit famously appears right before major characters are shot or attacked?",
          "Oranges"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «Citizen Kane» الصادر عام 1941؟",
          "أورسون ويلز"
        ],
        "en": [
          "Who directed and starred in the 1941 classic 'Citizen Kane'?",
          "Orson Welles"
        ]
      },
      {
        "ar": [
          "في فيلم «Citizen Kane»، ما الكلمة الأخيرة التي ينطقها تشارلز فوستر كين؟",
          "روزباد (Rosebud)"
        ],
        "en": [
          "In 'Citizen Kane', what is the mysterious final word spoken by Kane?",
          "Rosebud"
        ]
      },
      {
        "ar": [
          "في «The Lord of the Rings»، ما الكلمة الإلفية التي ينطقها غاندالف لفتح بوابات موريا؟",
          "ميلون (Mellon - وتعني صديق)"
        ],
        "en": [
          "In 'The Lord of the Rings', what Elvish word opens the Doors of Durin into Moria?",
          "Mellon (Friend)"
        ]
      },
      {
        "ar": [
          "في فيلم «Pulp Fiction»، ما اسم المطعم الكلاسيكي الذي يرقص فيه فينسنت فيغا وميا والاس؟",
          "جاك رابيت سليمز (Jack Rabbit Slim's)"
        ],
        "en": [
          "In 'Pulp Fiction', what is the name of the 1950s-themed diner where Vincent and Mia dance?",
          "Jack Rabbit Slim's"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «12 Angry Men» الصادر عام 1957؟",
          "سيدني لوميت"
        ],
        "en": [
          "Who directed the 1957 courtroom drama '12 Angry Men'?",
          "Sidney Lumet"
        ]
      },
      {
        "ar": [
          "في فيلم «Avatar»، ما اسم المعدن النادر الذي يحاول البشر استخراجه من قمر باندورا؟",
          "أنوبتاينيوم (Unobtainium)"
        ],
        "en": [
          "In 'Avatar', what is the name of the rare mineral humans try to mine on Pandora?",
          "Unobtainium"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «2001: A Space Odyssey» عام 1968؟",
          "ستانلي كوبريك"
        ],
        "en": [
          "Who directed the 1968 sci-fi landmark '2001: A Space Odyssey'?",
          "Stanley Kubrick"
        ]
      },
      {
        "ar": [
          "ما اسم الكمبيوتر الذكي المتمرد في فيلم «2001: A Space Odyssey»؟",
          "HAL 9000"
        ],
        "en": [
          "What is the name of the rogue AI computer in '2001: A Space Odyssey'?",
          "HAL 9000"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم «No Country for Old Men» الحائز أوسكار أفضل فيلم؟",
          "الأخوان كوين (جويل وإيثان كوين)"
        ],
        "en": [
          "Who directed the Oscar-winning thriller 'No Country for Old Men'?",
          "The Coen Brothers"
        ]
      },
      {
        "ar": [
          "في فيلم «Inception»، ما اسم الأغنية الفرنسية الشهيرة لإيديث بياف التي تُستخدم لإيقاظ الفريق من الحلم؟",
          "Non, je ne regrette rien"
        ],
        "en": [
          "In 'Inception', what famous French song by Édith Piaf is used as the wake-up kick?",
          "Non, je ne regrette rien"
        ]
      },
      {
        "ar": [
          "في فيلم «Blade Runner» (1982)، ما اسم الاختبار المستخدم لكشف الروبوتات البشرية (Replicants)؟",
          "اختبار فويغت-كامبف (Voight-Kampff)"
        ],
        "en": [
          "In 'Blade Runner' (1982), what test is used to identify Replicants?",
          "The Voight-Kampff test"
        ]
      },
      {
        "ar": [
          "من أخرج الفيلم المصري الشهير «الإرهاب والكباب» لعادل إمام؟",
          "شريف عرفة"
        ],
        "en": [
          "Who directed the iconic Egyptian comedy-drama 'Terrorism and Kebab'?",
          "Sherif Arafa"
        ]
      },
      {
        "ar": [
          "ما الفيلم الثلاثي الأبعاد الأول في التاريخ الذي يُرشح لجائزة أوسكار أفضل فيلم؟",
          "أفاتار (Avatar)"
        ],
        "en": [
          "Which film became the first 3D movie nominated for Best Picture at the Oscars?",
          "Avatar"
        ]
      },
      {
        "ar": [
          "في فيلم «Back to the Future»، ما السرعة الدقيقة بالميل في الساعة التي يجب أن تصل إليها سيارة الديلوريان للسفر عبر الزمن؟",
          "88 ميلاً في الساعة"
        ],
        "en": [
          "In 'Back to the Future', what exact speed in mph must the DeLorean reach to travel through time?",
          "88 mph"
        ]
      },
      {
        "ar": [
          "ما اسم الملحن الذي ألف موسيقى فيلم «Psycho» لألفريد هيتشكوك؟",
          "برنارد هيرمان"
        ],
        "en": [
          "Who composed the iconic score for Alfred Hitchcock's 'Psycho'?",
          "Bernard Herrmann"
        ]
      },
      {
        "ar": [
          "أي فيلم للمخرج كوينتن تارانتينو حصد أكبر عدد من الإيرادات في شباك التذاكر؟",
          "جانغو الحر (Django Unchained)"
        ],
        "en": [
          "Which Quentin Tarantino film is his highest-grossing movie at the box office?",
          "Django Unchained"
        ]
      },
      {
        "ar": [
          "في سلسلة «Harry Potter»، ما أسماء التعويذات الثلاث التي لا تُغتفر؟",
          "أفادا كيدافرا، كروشيو، إمبيريو"
        ],
        "en": [
          "In 'Harry Potter', what are the three Unforgivable Curses?",
          "Avada Kedavra, Crucio, and Imperio"
        ]
      },
      {
        "ar": [
          "في فيلم «The Matrix»، ما اسم السفينة الطائرة التي يقودها مورفيوس؟",
          "نيبوخذنصر (Nebuchadnezzar)"
        ],
        "en": [
          "In 'The Matrix', what is the name of Morpheus's hovercraft ship?",
          "The Nebuchadnezzar"
        ]
      }
    ]
  },
  "series": {
    "1": [
      {
        "ar": [
          "كم عدد الأصدقاء الرئيسيين في المسلسل الكوميدي الأمريكي «Friends»؟",
          "6 أصدقاء"
        ],
        "en": [
          "How many main friends are in the cast of 'Friends'?",
          "6"
        ]
      },
      {
        "ar": [
          "ما اسم المقهى الذي يجتمع فيه أبطال مسلسل «Friends»؟",
          "سنترال بيرك (Central Perk)"
        ],
        "en": [
          "What is the name of the coffee shop in 'Friends'?",
          "Central Perk"
        ]
      },
      {
        "ar": [
          "ما مهنة والتر وايت في بداية مسلسل «Breaking Bad»؟",
          "مدرس كيمياء"
        ],
        "en": [
          "What is Walter White's job at the start of 'Breaking Bad'?",
          "High school chemistry teacher"
        ]
      },
      {
        "ar": [
          "ما اسم المدينة البحرية التي يعيش فيها سبونج بوب؟",
          "قاع الهامور (Bikini Bottom)"
        ],
        "en": [
          "What underwater city does SpongeBob SquarePants live in?",
          "Bikini Bottom"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل الكوميدي السعودي الشهير بطولة ناصر القصبي وعبد الله السدحان؟",
          "طاش ما طاش"
        ],
        "en": [
          "What is the famous Saudi comedy series starring Nasser Al-Qasabi and Abdullah Al-Sadhan?",
          "Tash Ma Tash"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل الذي تدور أحداثه حول الممالك السبع في قارة ويستروس؟",
          "صراع العروش (Game of Thrones)"
        ],
        "en": [
          "Which series is set across the Seven Kingdoms of Westeros?",
          "Game of Thrones"
        ]
      },
      {
        "ar": [
          "من بطل المسلسل المصري «الكبير أوي»؟",
          "أحمد مكي"
        ],
        "en": [
          "Who stars in the Egyptian comedy series 'El Kebeer Awy'?",
          "Ahmed Mekky"
        ]
      },
      {
        "ar": [
          "ما اسم القط الذي يطارد الفأر جيري في المسلسل الكرتوني الكلاسيكي؟",
          "توم (Tom)"
        ],
        "en": [
          "What is the name of the cat who chases Jerry in the classic cartoon?",
          "Tom"
        ]
      },
      {
        "ar": [
          "ما اسم عائلة الرسوم المتحركة الصفراء الشهيرة التي تسكن مدينة سبرينغفيلد؟",
          "عائلة سيمبسون (The Simpsons)"
        ],
        "en": [
          "Which famous yellow animated family lives in Springfield?",
          "The Simpsons"
        ]
      },
      {
        "ar": [
          "ما اسم الدبدوب الصغير الذي يرافقه مستر بين دائماً في المسلسل الكوميدي البريطاني الشهير؟",
          "تيدي (Teddy)"
        ],
        "en": [
          "What is the name of Mr. Bean's beloved stuffed bear in the classic British comedy?",
          "Teddy"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل المصري الشهير الذي لعب بطولته نور الشريف بدور عبد الغفور البرعي؟",
          "لن أعيش في جلباب أبي"
        ],
        "en": [
          "In which classic Egyptian series did Nour El-Sherif play Abdel Ghafour El-Boraie?",
          "Lan A'ish Fi Gilbab Abi"
        ]
      },
      {
        "ar": [
          "ما اسم المحقق البريطاني العبقري الذي يسكن في 221B شارع بيكر؟",
          "شيرلوك هولمز"
        ],
        "en": [
          "Which brilliant British detective lives at 221B Baker Street?",
          "Sherlock Holmes"
        ]
      },
      {
        "ar": [
          "في مسلسل «Prison Break»، ماذا يرسم مايكل سكوفيلد كوشم على جسده لمساعدة أخيه؟",
          "خريطة ومخطط سجن فوكس ريفر"
        ],
        "en": [
          "In 'Prison Break', what does Michael Scofield have tattooed across his upper body?",
          "The blueprints of Fox River prison"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل الكوميدي الذي يدور داخل شركة ورق في سكرانتون بقيادة مايكل سكوت؟",
          "المكتب (The Office)"
        ],
        "en": [
          "Which comedy series is set at Dunder Mifflin paper company led by Michael Scott?",
          "The Office"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل السوري الشهير الذي تدور أحداثه في حارة الضبع الدمشقية؟",
          "باب الحارة"
        ],
        "en": [
          "Which famous Syrian drama is set in the old Damascene neighborhood of Haret Al-Daba'?",
          "Bab Al-Hara"
        ]
      },
      {
        "ar": [
          "ما اسم الشخصية الرئيسية ذات القدرات الذهنية الخارقة في «Stranger Things»؟",
          "إليفن (Eleven)"
        ],
        "en": [
          "What is the name of the girl with telekinetic powers in 'Stranger Things'?",
          "Eleven"
        ]
      },
      {
        "ar": [
          "من بطل المسلسل المصري الشهير «يوميات ونيس»؟",
          "محمد صبحي"
        ],
        "en": [
          "Who starred as Wanis in the beloved Egyptian series 'Yawmiyat Wanis'?",
          "Mohamed Sobhi"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل الكرتوني الذي يحاول فيه كايوتي الإمساك بطائر سريع جداً في الصحراء؟",
          "رود رانر (Road Runner)"
        ],
        "en": [
          "In the classic Looney Tunes cartoon, what fast bird does Wile E. Coyote chase?",
          "Road Runner"
        ]
      },
      {
        "ar": [
          "ما اسم العائلة في مسلسل «Peaky Blinders» التي تقود عصابة برمنغهام؟",
          "عائلة شيلبي (Shelby)"
        ],
        "en": [
          "What is the surname of the crime family in 'Peaky Blinders'?",
          "Shelby"
        ]
      },
      {
        "ar": [
          "ما نوع السيارة الصغيرة ذات اللون الأخضر الفاتح التي يقودها مستر بين في المسلسل البريطاني؟",
          "ميني كوبر (Mini)"
        ],
        "en": [
          "What iconic small green car does Mr. Bean drive in the British series?",
          "A Mini (British Leyland Mini 1000)"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما اسم شريك والتر وايت في مسلسل «Breaking Bad»؟",
          "جيسي بينكمان (Jesse Pinkman)"
        ],
        "en": [
          "What is the name of Walter White's partner in 'Breaking Bad'?",
          "Jesse Pinkman"
        ]
      },
      {
        "ar": [
          "كم موسماً عُرض لمسلسل «Friends»؟",
          "10 مواسم"
        ],
        "en": [
          "How many seasons did 'Friends' run?",
          "10"
        ]
      },
      {
        "ar": [
          "ما اسم البلدة الخيالية التي تدور فيها أحداث «Stranger Things»؟",
          "هوكينز (Hawkins)"
        ],
        "en": [
          "What is the name of the fictional town in 'Stranger Things'?",
          "Hawkins"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية تيريون لانيستر في «Game of Thrones»؟",
          "بيتر دينكليج"
        ],
        "en": [
          "Which actor played Tyrion Lannister in 'Game of Thrones'?",
          "Peter Dinklage"
        ]
      },
      {
        "ar": [
          "في مسلسل «Prison Break»، ما اسم شقيق مايكل سكوفيلد الذي يحاول تهريبه من السجن؟",
          "لينكون بوروز (Lincoln Burrows)"
        ],
        "en": [
          "In 'Prison Break', what is the name of the brother Michael tries to break out of prison?",
          "Lincoln Burrows"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل القصير الشهير عن كارثة المفاعل النووي عام 1986؟",
          "تشيرنوبل (Chernobyl)"
        ],
        "en": [
          "What is the title of the acclaimed 2019 miniseries about the 1986 nuclear disaster?",
          "Chernobyl"
        ]
      },
      {
        "ar": [
          "من الممثل البريطاني الذي أدى دور شيرلوك هولمز في مسلسل BBC الحديث؟",
          "بنديكت كومبرباتش"
        ],
        "en": [
          "Who played Sherlock Holmes in the modern BBC series 'Sherlock'?",
          "Benedict Cumberbatch"
        ]
      },
      {
        "ar": [
          "كم موسماً عُرض لمسلسل «Game of Thrones»؟",
          "8 مواسم"
        ],
        "en": [
          "How many seasons did 'Game of Thrones' air in total?",
          "8"
        ]
      },
      {
        "ar": [
          "من بطل المسلسل المصري الكلاسيكي «رأفت الهجان»؟",
          "محمود عبد العزيز"
        ],
        "en": [
          "Who starred as the lead in the classic Egyptian spy series 'Raafat El-Haggan'?",
          "Mahmoud Abdel Aziz"
        ]
      },
      {
        "ar": [
          "ما اسم الشخصية التي جسّدها جيم بارسونز في «The Big Bang Theory»؟",
          "شيلدون كوبر"
        ],
        "en": [
          "Which character did Jim Parsons play in 'The Big Bang Theory'?",
          "Sheldon Cooper"
        ]
      },
      {
        "ar": [
          "ما اسم المحامي الكوميدي في مسلسل البريكويل لـ«Breaking Bad»؟",
          "سول غودمان (جيمي ماكغيل)"
        ],
        "en": [
          "What is the name of the lawyer who leads the 'Breaking Bad' prequel 'Better Call Saul'?",
          "Saul Goodman (Jimmy McGill)"
        ]
      },
      {
        "ar": [
          "في مسلسل «The Mandalorian»، ما الاسم الحقيقي للشخصية الملقبة بـ«Baby Yoda»؟",
          "غروغو (Grogu)"
        ],
        "en": [
          "In 'The Mandalorian', what is the real name of the character nicknamed Baby Yoda?",
          "Grogu"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية حسن الصباح في مسلسل «الحشاشين»؟",
          "كريم عبد العزيز"
        ],
        "en": [
          "Who portrayed Hassan-i Sabbah in the Egyptian historical series 'El Hashashin'?",
          "Karim Abdel Aziz"
        ]
      },
      {
        "ar": [
          "ما اسم العالم الموازي المظلم في مسلسل «Stranger Things»؟",
          "العالم المقلوب (The Upside Down)"
        ],
        "en": [
          "What is the alternate dimension called in 'Stranger Things'?",
          "The Upside Down"
        ]
      },
      {
        "ar": [
          "في مسلسل «How I Met Your Mother»، ما الآلة الموسيقية ذات اللون الأزرق التي يسرقها تيد لروبن؟",
          "البوق الفرنسي الأزرق (Blue French Horn)"
        ],
        "en": [
          "In 'How I Met Your Mother', what blue object does Ted steal for Robin?",
          "A blue French horn"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل الذي يبدأ باستيقاظ الشرطي ريك غرايمز من غيبوبة ليجد العالم مليئاً بالزومبي؟",
          "The Walking Dead"
        ],
        "en": [
          "Which series begins with sheriff Rick Grimes waking from a coma in a zombie apocalypse?",
          "The Walking Dead"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل البريطاني الذي يروي سيرة الملكة إليزابيث الثانية؟",
          "التاج (The Crown)"
        ],
        "en": [
          "Which British drama chronicles the reign of Queen Elizabeth II?",
          "The Crown"
        ]
      },
      {
        "ar": [
          "من مؤلف سلسلة روايات «أغنية الجليد والنار» المقتبس عنها «Game of Thrones»؟",
          "جورج ر. ر. مارتن"
        ],
        "en": [
          "Who wrote 'A Song of Ice and Fire', the books behind 'Game of Thrones'?",
          "George R. R. Martin"
        ]
      },
      {
        "ar": [
          "ما اسم الحانة المفضلة التي يتردد عليها هومر سيمبسون في سبرينغفيلد؟",
          "حانة مو (Moe's Tavern)"
        ],
        "en": [
          "What is Homer Simpson's favorite hangout spot in Springfield?",
          "Moe's Tavern"
        ]
      },
      {
        "ar": [
          "ما اسم التنين الأكبر الذي تمتلكه دينيريس تارغاريان في «Game of Thrones»؟",
          "دروغون (Drogon)"
        ],
        "en": [
          "What is the name of Daenerys Targaryen's largest dragon in 'Game of Thrones'?",
          "Drogon"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "كم موسماً عُرض لمسلسل «Breaking Bad»؟",
          "5 مواسم"
        ],
        "en": [
          "How many seasons did 'Breaking Bad' run?",
          "5"
        ]
      },
      {
        "ar": [
          "ما اسم مسلسل البريكويل لـ«Game of Thrones» الذي يركز على آل تارغاريان؟",
          "آل التنين (House of the Dragon)"
        ],
        "en": [
          "What is the title of the 'Game of Thrones' prequel focusing on House Targaryen?",
          "House of the Dragon"
        ]
      },
      {
        "ar": [
          "ما المسلسل الأمريكي القصير عن لاعبة الشطرنج العبقرية بيث هارمون؟",
          "مناورة الملكة (The Queen's Gambit)"
        ],
        "en": [
          "Which hit miniseries follows chess prodigy Beth Harmon?",
          "The Queen's Gambit"
        ]
      },
      {
        "ar": [
          "ما اسم شركة الدجاج السريع التي يديرها غاس فرينغ في «Breaking Bad»؟",
          "لوس بولوس هيرمانوس (Los Pollos Hermanos)"
        ],
        "en": [
          "What is the name of Gus Fring's fast-food chicken chain in 'Breaking Bad'?",
          "Los Pollos Hermanos"
        ]
      },
      {
        "ar": [
          "من مؤلف المسلسل المصري الشهير «ليالي الحلمية»؟",
          "أسامة أنور عكاشة"
        ],
        "en": [
          "Who wrote the iconic Egyptian drama series 'Layali El Helmeya'?",
          "Osama Anwar Okasha"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل البريطاني الذي يقدم في كل حلقة قصة مستقلة عن مخاطر التكنولوجيا الحديثة؟",
          "المرآة السوداء (Black Mirror)"
        ],
        "en": [
          "Which British anthology series explores the dark side of modern technology?",
          "Black Mirror"
        ]
      },
      {
        "ar": [
          "ما اسم جزيرة السفر عبر الزمن والغموض في مسلسل «Lost» التي تحطمت عليها رحلة أوشيانيك 815؟",
          "الجزيرة (رحلة Oceanic 815)"
        ],
        "en": [
          "What was the flight number of the plane that crashed in 'Lost'?",
          "Oceanic Flight 815"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد زعيم المافيا توني سوبرانو في «The Sopranos»؟",
          "جيمس غاندولفيني"
        ],
        "en": [
          "Who portrayed mob boss Tony Soprano in 'The Sopranos'?",
          "James Gandolfini"
        ]
      },
      {
        "ar": [
          "في «Game of Thrones»، ما الشعار اللفظي الخاص بعائلة ستارك؟",
          "الشتاء قادم (Winter is Coming)"
        ],
        "en": [
          "In 'Game of Thrones', what are the house words of House Stark?",
          "Winter is Coming"
        ]
      },
      {
        "ar": [
          "في مسلسل «Suits»، ما اسم الشاب العبقري الذي يعمل محامياً دون شهادة جامعية؟",
          "مايك روس (Mike Ross)"
        ],
        "en": [
          "In 'Suits', what is the name of the brilliant college dropout who practices law without a degree?",
          "Mike Ross"
        ]
      },
      {
        "ar": [
          "في أي عام بدأ عرض مسلسل «Breaking Bad»؟",
          "2008"
        ],
        "en": [
          "In what year did 'Breaking Bad' premiere?",
          "2008"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية ديكستر مورغان في مسلسل «Dexter»؟",
          "مايكل سي هول"
        ],
        "en": [
          "Who played Dexter Morgan in the series 'Dexter'?",
          "Michael C. Hall"
        ]
      },
      {
        "ar": [
          "في مسلسل «The Office» الأمريكي، ما اسم مزرعة البنجر التي يمتلكها دوايت شروت؟",
          "مزرعة شروت (Schrute Farms)"
        ],
        "en": [
          "In 'The Office' (US), what is the name of Dwight Schrute's beet farm?",
          "Schrute Farms"
        ]
      },
      {
        "ar": [
          "في «Friends»، ما المهنة الحقيقية لتشاندلر بينغ التي لا يفهمها أصدقاؤه؟",
          "التحليل الإحصائي وإعادة تشكيل البيانات (Statistical Analysis and Data Reconfiguration)"
        ],
        "en": [
          "In 'Friends', what is Chandler Bing's actual job before he switches to advertising?",
          "Statistical analysis and data reconfiguration"
        ]
      },
      {
        "ar": [
          "ما اسم المسلسل الكوميدي الذي تدور أحداثه في قسم شرطة ببروكلين بقيادة القبطان هولت؟",
          "بروكلين ناين-ناين (Brooklyn Nine-Nine)"
        ],
        "en": [
          "Which comedy series is set in the 99th precinct of the NYPD?",
          "Brooklyn Nine-Nine"
        ]
      },
      {
        "ar": [
          "ما اسم مدينة الملاهي المستقبلية المليئة بالروبوتات في مسلسل «Westworld»؟",
          "ويست وورلد (Westworld)"
        ],
        "en": [
          "Which sci-fi series features a Wild West theme park populated by android hosts?",
          "Westworld"
        ]
      },
      {
        "ar": [
          "من الممثل الذي أدى دور فرانك أندروود في المواسم الخمسة الأولى من «House of Cards»؟",
          "كيفن سبيسي"
        ],
        "en": [
          "Who played Frank Underwood in 'House of Cards'?",
          "Kevin Spacey"
        ]
      },
      {
        "ar": [
          "من مخرج مسلسل «الحشاشين» (2024)؟",
          "بيتر ميمي"
        ],
        "en": [
          "Who directed the 2024 Arabic historical series 'El Hashashin'?",
          "Peter Mimi"
        ]
      },
      {
        "ar": [
          "ما اسم الكوكب الصحراوي في سلسلة «The Mandalorian» الذي يزوره دين جارين مراراً؟",
          "تاتوين (Tatooine) أو نيفارو (Nevarro)"
        ],
        "en": [
          "In 'The Mandalorian', what planet serves as the Bounty Hunters' Guild hub?",
          "Nevarro"
        ]
      },
      {
        "ar": [
          "في أي عام عُرضت الحلقة الأولى من مسلسل «Friends»؟",
          "1994"
        ],
        "en": [
          "In what year did 'Friends' first air?",
          "1994"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "من مبتكر مسلسلَي «Breaking Bad» و«Better Call Saul»؟",
          "فينس غيليغان (Vince Gilligan)"
        ],
        "en": [
          "Who created both 'Breaking Bad' and 'Better Call Saul'?",
          "Vince Gilligan"
        ]
      },
      {
        "ar": [
          "من المبتكر الرئيسي لمسلسل «The Wire» الذي تدور أحداثه في بالتيمور؟",
          "ديفيد سايمون (David Simon)"
        ],
        "en": [
          "Who created the acclaimed Baltimore crime drama 'The Wire'?",
          "David Simon"
        ]
      },
      {
        "ar": [
          "من ألّف الشارة الموسيقية الشهيرة لمسلسلَي «Game of Thrones» و«Westworld»؟",
          "رامين جوادي (Ramin Djawadi)"
        ],
        "en": [
          "Who composed the iconic theme music for both 'Game of Thrones' and 'Westworld'?",
          "Ramin Djawadi"
        ]
      },
      {
        "ar": [
          "من مبتكر مسلسل «The Sopranos»؟",
          "ديفيد تشيس (David Chase)"
        ],
        "en": [
          "Who created 'The Sopranos'?",
          "David Chase"
        ]
      },
      {
        "ar": [
          "في مسلسل «Friends»، ما اسم القرد الأليف الذي كان يربيه روس غيلر في الموسم الأول؟",
          "مارسيل (Marcel)"
        ],
        "en": [
          "In 'Friends', what is the name of Ross Geller's pet capuchin monkey?",
          "Marcel"
        ]
      },
      {
        "ar": [
          "في مسلسل «The Sopranos»، ما اسم الطبيبة النفسية التي تعالج توني سوبرانو؟",
          "الدكتورة جينيفر ميلفي"
        ],
        "en": [
          "In 'The Sopranos', what is the name of Tony Soprano's psychiatrist?",
          "Dr. Jennifer Melfi"
        ]
      },
      {
        "ar": [
          "من مخرج المسلسل السوري التاريخي «الزير سالم» (2000)؟",
          "حاتم علي"
        ],
        "en": [
          "Who directed the classic 2000 Syrian historical drama 'Al-Zeer Salem'?",
          "Hatem Ali"
        ]
      },
      {
        "ar": [
          "ما اسم المركبة الزمنية الزرقاء التي يسافر بها الطبيب في مسلسل «Doctor Who»؟",
          "تارديس (TARDIS)"
        ],
        "en": [
          "What is the name of the blue police-box time machine in 'Doctor Who'?",
          "The TARDIS"
        ]
      },
      {
        "ar": [
          "في «Game of Thrones»، ما اسم السيف المصنوع من الفولاذ الفاليري الذي يملكه جون سنو؟",
          "لونغ كلو (Longclaw)"
        ],
        "en": [
          "What is the name of Jon Snow's Valyrian steel sword in 'Game of Thrones'?",
          "Longclaw"
        ]
      },
      {
        "ar": [
          "ما رقم الحلقة الشهيرة في الموسم الخامس من «Breaking Bad» التي حصلت على تقييم 10/10 على IMDb؟",
          "أوزيماندياس (Ozymandias - الحلقة 14)"
        ],
        "en": [
          "What is the title of the Season 5 episode of 'Breaking Bad' rated 10/10 on IMDb?",
          "Ozymandias"
        ]
      },
      {
        "ar": [
          "في مسلسل «Breaking Bad»، ما اسم شركة الأبحاث الكيميائية التي شارك والتر وايت في تأسيسها قبل أن يغادرها؟",
          "غراي ماتر تكنولوجيز (Gray Matter Technologies)"
        ],
        "en": [
          "In 'Breaking Bad', what is the name of the company Walter White co-founded before leaving it?",
          "Gray Matter Technologies"
        ]
      },
      {
        "ar": [
          "في مسلسل «Succession»، ما اسم الإمبراطورية الإعلامية التي تملكها عائلة روي؟",
          "وايستار رويكو (Waystar Royco)"
        ],
        "en": [
          "What is the name of the media conglomerate owned by the Roy family in 'Succession'?",
          "Waystar Royco"
        ]
      },
      {
        "ar": [
          "في المسلسل البريطاني «Sherlock»، ما اسم الشقيق الأكبر لشرلوك هولمز الذي يعمل في الحكومة البريطانية؟",
          "مايكروفت هولمز (Mycroft Holmes)"
        ],
        "en": [
          "In BBC's 'Sherlock', what is the name of Sherlock's older brother?",
          "Mycroft Holmes"
        ]
      },
      {
        "ar": [
          "ما اسم المشروع البحثي الغامض في جزيرة «Lost» الذي أسس المحطات مثل «البجعة»؟",
          "مبادرة دارما (DHARMA Initiative)"
        ],
        "en": [
          "What is the name of the scientific research project on the island in 'Lost'?",
          "The DHARMA Initiative"
        ]
      },
      {
        "ar": [
          "في مسلسل «Better Call Saul»، ما اسم شقيق جيمي ماكغيل الذي يعاني من حساسية مزعومة للكهرباء؟",
          "تشاك ماكغيل (Chuck McGill)"
        ],
        "en": [
          "In 'Better Call Saul', what is the name of Jimmy's older brother?",
          "Chuck McGill"
        ]
      },
      {
        "ar": [
          "كم موسماً عُرض لمسلسل «The Sopranos»؟",
          "6 مواسم"
        ],
        "en": [
          "How many seasons did 'The Sopranos' air?",
          "6"
        ]
      },
      {
        "ar": [
          "في مسلسل «Game of Thrones»، ما اسم السيف الصغير الذي أهداه جون سنو لأختهِ آريا ستارك؟",
          "إبرة (Needle)"
        ],
        "en": [
          "In 'Game of Thrones', what is the name of Arya Stark's slender sword?",
          "Needle"
        ]
      },
      {
        "ar": [
          "في المسلسل البريطاني «Peaky Blinders»، ما اسم الحانة التي تمتلكها وتديرها عائلة شيلبي في برمنغهام؟",
          "حانة غاريسون (The Garrison)"
        ],
        "en": [
          "In 'Peaky Blinders', what is the name of the pub owned by the Shelby family?",
          "The Garrison Pub"
        ]
      },
      {
        "ar": [
          "من الممثل الكوميدي البريطاني الذي ابتكر النسخة البريطانية الأصلية من مسلسل «The Office» وأدى دور ديفيد برينت؟",
          "ريكي جيرفيز (Ricky Gervais)"
        ],
        "en": [
          "Who created and starred as David Brent in the original UK version of 'The Office'?",
          "Ricky Gervais"
        ]
      },
      {
        "ar": [
          "ما اسم الكوكب الأصلي الذي جاء منه المسافر في الزمن «Doctor Who»؟",
          "غاليفري (Gallifrey)"
        ],
        "en": [
          "What is the name of the Doctor's home planet in 'Doctor Who'?",
          "Gallifrey"
        ]
      }
    ]
  },
  "actors": {
    "1": [
      {
        "ar": [
          "من الممثل الذي جسّد القبطان جاك سبارو في «Pirates of the Caribbean»؟",
          "جوني ديب"
        ],
        "en": [
          "Which actor played Captain Jack Sparrow in 'Pirates of the Caribbean'?",
          "Johnny Depp"
        ]
      },
      {
        "ar": [
          "من الممثل الذي لعب دور آيرون مان (توني ستارك) في أفلام مارفل؟",
          "روبرت داوني جونيور"
        ],
        "en": [
          "Who played Iron Man (Tony Stark) in the Marvel Cinematic Universe?",
          "Robert Downey Jr."
        ]
      },
      {
        "ar": [
          "من الممثل الملقب بـ«ذا روك» (The Rock)؟",
          "دوين جونسون"
        ],
        "en": [
          "Which actor is famously known as 'The Rock'?",
          "Dwayne Johnson"
        ]
      },
      {
        "ar": [
          "من بطل الفيلم المصري الكوميدي «اللمبي»؟",
          "محمد سعد"
        ],
        "en": [
          "Who played the title role in the Egyptian comedy 'El Lemby'?",
          "Mohamed Saad"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد سبايدرمان في ثلاثية مارفل الحديثة (Homecoming)؟",
          "توم هولاند"
        ],
        "en": [
          "Who played Spider-Man in the MCU 'Homecoming' trilogy?",
          "Tom Holland"
        ]
      },
      {
        "ar": [
          "من الممثلة التي لعبت دور «بلاك ويدو» (الأرملة السوداء) في أفلام المنتقمون؟",
          "سكارليت جوهانسون"
        ],
        "en": [
          "Which actress played Black Widow in 'The Avengers'?",
          "Scarlett Johansson"
        ]
      },
      {
        "ar": [
          "من الممثل الكوميدي المصري بطل فيلم «عسل أسود»؟",
          "أحمد حلمي"
        ],
        "en": [
          "Who starred in the Egyptian comedy-drama 'Assal Eswed'?",
          "Ahmed Helmy"
        ]
      },
      {
        "ar": [
          "من الممثل الذي لعب دور ثور (Thor) في عالم مارفل؟",
          "كريس هيمسوورث"
        ],
        "en": [
          "Which actor plays Thor in the Marvel films?",
          "Chris Hemsworth"
        ]
      },
      {
        "ar": [
          "من الممثلة التي لعبت دور هيرميون غرينجر في سلسلة هاري بوتر؟",
          "إيما واتسون"
        ],
        "en": [
          "Who played Hermione Granger in the 'Harry Potter' films?",
          "Emma Watson"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد دور «المدمر» (The Terminator) في السلسلة الشهيرة؟",
          "أرنولد شوارزنيغر"
        ],
        "en": [
          "Who played the iconic role of the Terminator?",
          "Arnold Schwarzenegger"
        ]
      },
      {
        "ar": [
          "من الممثلة التي لعبت دور «ماليفسنت» في فيلم ديزني؟",
          "أنجلينا جولي"
        ],
        "en": [
          "Which actress starred as Maleficent in Disney's live-action films?",
          "Angelina Jolie"
        ]
      },
      {
        "ar": [
          "من الممثل الذي لعب دور كابتن أمريكا (ستيف روجرز)؟",
          "كريس إيفانز"
        ],
        "en": [
          "Who played Captain America (Steve Rogers) in the MCU?",
          "Chris Evans"
        ]
      },
      {
        "ar": [
          "من الممثل المصري بطل فيلم «الجزيرة» بدور منصور الحفني؟",
          "أحمد السقا"
        ],
        "en": [
          "Who played Mansour El-Hefny in the Egyptian film 'The Island' (El Gezira)?",
          "Ahmed El Sakka"
        ]
      },
      {
        "ar": [
          "من الممثل الذي أدى صوت شخصية وودي في «Toy Story» ولعب دور فورست غامب؟",
          "توم هانكس"
        ],
        "en": [
          "Who voiced Woody in 'Toy Story' and starred in 'Forrest Gump'?",
          "Tom Hanks"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية «مستر بين» (Mr. Bean)؟",
          "روان أتكينسون"
        ],
        "en": [
          "Which British actor created and played Mr. Bean?",
          "Rowan Atkinson"
        ]
      },
      {
        "ar": [
          "من الممثل الذي لعب دور مستر جاك في فيلم «تيتانيك»؟",
          "ليوناردو دي كابريو"
        ],
        "en": [
          "Who played Jack Dawson in 'Titanic'?",
          "Leonardo DiCaprio"
        ]
      },
      {
        "ar": [
          "من الممثلة التي لعبت دور «باربي» في فيلم 2023 الشهير؟",
          "مارغو روبي"
        ],
        "en": [
          "Who starred as Barbie in the 2023 blockbuster 'Barbie'?",
          "Margot Robbie"
        ]
      },
      {
        "ar": [
          "من الممثل المصري بطل فيلم «إسماعيلية رايح جاي»؟",
          "محمد فؤاد"
        ],
        "en": [
          "Who starred in the 1997 Egyptian hit film 'Ismailia Rayeh Gay'?",
          "Mohamed Fouad"
        ]
      },
      {
        "ar": [
          "من الممثل الذي أدى دور جون ويك (John Wick)؟",
          "كيانو ريفز"
        ],
        "en": [
          "Who stars as the title assassin in the 'John Wick' series?",
          "Keanu Reeves"
        ]
      },
      {
        "ar": [
          "من الممثل الصيني الشهير بأفلام الفنون القتالية الكوميدية مثل «Rush Hour»؟",
          "جاكي شان"
        ],
        "en": [
          "Which martial arts legend starred alongside Chris Tucker in 'Rush Hour'?",
          "Jackie Chan"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "من الممثل الذي جسّد الجوكر في فيلم «The Dark Knight» (2008)؟",
          "هيث ليدجر"
        ],
        "en": [
          "Who played the Joker in 'The Dark Knight' (2008)?",
          "Heath Ledger"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد باتمان في ثلاثية كريستوفر نولان؟",
          "كريستيان بيل"
        ],
        "en": [
          "Which actor played Batman in Christopher Nolan's Dark Knight trilogy?",
          "Christian Bale"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية وولفرين (Wolverine) في سلسلة X-Men؟",
          "هيو جاكمان"
        ],
        "en": [
          "Who portrayed Wolverine in the 'X-Men' film series?",
          "Hugh Jackman"
        ]
      },
      {
        "ar": [
          "من الممثلة المصرية الملقبة بـ«سندريلا الشاشة العربية»؟",
          "سعاد حسني"
        ],
        "en": [
          "Which Egyptian actress was nicknamed 'Cinderella of Arab Cinema'?",
          "Soad Hosny"
        ]
      },
      {
        "ar": [
          "من الممثل الذي لعب دور جيمس بوند في أفلام «Casino Royale» و«Skyfall»؟",
          "دانيال كريغ"
        ],
        "en": [
          "Who played James Bond in 'Casino Royale' and 'Skyfall'?",
          "Daniel Craig"
        ]
      },
      {
        "ar": [
          "من الممثل الذي أدى دور إيثان هانت في سلسلة «Mission: Impossible»؟",
          "توم كروز"
        ],
        "en": [
          "Who plays Ethan Hunt in the 'Mission: Impossible' franchise?",
          "Tom Cruise"
        ]
      },
      {
        "ar": [
          "من الممثلة التي جسّدت كاتنيس إيفردين في «The Hunger Games»؟",
          "جينيفر لورانس"
        ],
        "en": [
          "Who played Katniss Everdeen in 'The Hunger Games'?",
          "Jennifer Lawrence"
        ]
      },
      {
        "ar": [
          "من الممثل المصري الملقب بـ«الدنجوان» في السينما الكلاسيكية؟",
          "رشدي أباظة"
        ],
        "en": [
          "Which classic Egyptian star was nicknamed 'El Don Juan'?",
          "Rushdy Abaza"
        ]
      },
      {
        "ar": [
          "من الممثل الذي لعب دور إنديانا جونز وهان سولو؟",
          "هاريسون فورد"
        ],
        "en": [
          "Which actor famously played both Indiana Jones and Han Solo?",
          "Harrison Ford"
        ]
      },
      {
        "ar": [
          "من الممثلة التي أدت دور روز في فيلم «Titanic» (1997)؟",
          "كيت وينسلت"
        ],
        "en": [
          "Who played Rose DeWitt Bukater in 'Titanic'?",
          "Kate Winslet"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد روكي بالبوا ورامبو؟",
          "سيلفستر ستالون"
        ],
        "en": [
          "Who starred as both Rocky Balboa and John Rambo?",
          "Sylvester Stallone"
        ]
      },
      {
        "ar": [
          "من الممثل المصري بطل فيلم «الباشا تلميذ»؟",
          "كريم عبد العزيز"
        ],
        "en": [
          "Who starred in the Egyptian comedy 'El Basha Telmeez'?",
          "Karim Abdel Aziz"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية «ديدبول» (Deadpool)؟",
          "رايان رينولدز"
        ],
        "en": [
          "Who plays the title role in 'Deadpool'?",
          "Ryan Reynolds"
        ]
      },
      {
        "ar": [
          "من الممثلة التي فازت بجائزة إيمي عن دور الأميرة ديانا في الموسم السادس من «The Crown»؟",
          "إليزابيث ديبيكي"
        ],
        "en": [
          "Which actress won an Emmy playing Princess Diana in Season 6 of 'The Crown'?",
          "Elizabeth Debicki"
        ]
      },
      {
        "ar": [
          "من الممثل الكوميدي بطل فيلم «The Mask» و«Ace Ventura»؟",
          "جيم كاري"
        ],
        "en": [
          "Who starred in 'The Mask' and 'Ace Ventura'?",
          "Jim Carrey"
        ]
      },
      {
        "ar": [
          "من الممثل المصري الذي أدى دور الساحر منصور في فيلم «الساحر»؟",
          "محمود عبد العزيز"
        ],
        "en": [
          "Who starred in the 2001 Egyptian film 'El Saher' (The Magician)?",
          "Mahmoud Abdel Aziz"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية أوبنهايمر في فيلم 2023؟",
          "كيليان مورفي"
        ],
        "en": [
          "Who played J. Robert Oppenheimer in the 2023 film 'Oppenheimer'?",
          "Cillian Murphy"
        ]
      },
      {
        "ar": [
          "من الممثلة التي جسّدت دور البطولة مع رايان غوسلينغ في «La La Land»؟",
          "إيما ستون"
        ],
        "en": [
          "Who co-starred with Ryan Gosling in 'La La Land'?",
          "Emma Stone"
        ]
      },
      {
        "ar": [
          "من الممثل الذي لعب دور «دكتور سترينج» في أفلام مارفل؟",
          "بنديكت كومبرباتش"
        ],
        "en": [
          "Who plays Doctor Strange in the Marvel Cinematic Universe?",
          "Benedict Cumberbatch"
        ]
      },
      {
        "ar": [
          "من الممثل الذي أدى دور الملاكم أدونيس كريد في سلسلة «Creed»؟",
          "مايكل بي جوردان"
        ],
        "en": [
          "Who stars as Adonis Creed in the 'Creed' film series?",
          "Michael B. Jordan"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "من الممثل المصري الملقب بـ«النمر الأسود» والذي جسّد جمال عبد الناصر في «ناصر 56»؟",
          "أحمد زكي"
        ],
        "en": [
          "Which Egyptian actor, nicknamed 'The Black Tiger', starred in 'Nasser 56'?",
          "Ahmed Zaki"
        ]
      },
      {
        "ar": [
          "من الممثلة صاحبة الرقم القياسي بـ4 جوائز أوسكار في التمثيل؟",
          "كاثرين هيبورن"
        ],
        "en": [
          "Which actress holds the record with 4 Oscars for Best Actress?",
          "Katharine Hepburn"
        ]
      },
      {
        "ar": [
          "من الممثل الذي فاز بأوسكار أفضل ممثل عن فيلم «Gladiator»؟",
          "راسل كرو"
        ],
        "en": [
          "Who won the Best Actor Oscar for 'Gladiator'?",
          "Russell Crowe"
        ]
      },
      {
        "ar": [
          "من الممثل الذي فاز بأوسكار أفضل ممثل عن فيلم «The Revenant» بعد عدة ترشيحات؟",
          "ليوناردو دي كابريو"
        ],
        "en": [
          "For which actor did 'The Revenant' finally earn a Best Actor Oscar?",
          "Leonardo DiCaprio"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد ريد (Red) في فيلم «The Shawshank Redemption»؟",
          "مورغان فريمان"
        ],
        "en": [
          "Who played Red in 'The Shawshank Redemption'?",
          "Morgan Freeman"
        ]
      },
      {
        "ar": [
          "من الممثلة التي فازت بأوسكار عن دورها في فيلم «Erin Brockovich»؟",
          "جوليا روبرتس"
        ],
        "en": [
          "Who won an Oscar for playing Erin Brockovich?",
          "Julia Roberts"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد الجوكر في فيلم «Batman» (1989)؟",
          "جاك نيكلسون"
        ],
        "en": [
          "Who played the Joker in Tim Burton's 1989 'Batman'?",
          "Jack Nicholson"
        ]
      },
      {
        "ar": [
          "من الممثل الذي فاز بأوسكار عن تجسيد «الجوكر» في فيلم 2019؟",
          "خواكين فينيكس"
        ],
        "en": [
          "Who won Best Actor for playing the Joker in 2019?",
          "Joaquin Phoenix"
        ]
      },
      {
        "ar": [
          "من الممثلة التي أدت دور ميراندا بريستلي في «The Devil Wears Prada»؟",
          "ميريل ستريب"
        ],
        "en": [
          "Who played Miranda Priestly in 'The Devil Wears Prada'?",
          "Meryl Streep"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد الساحر غاندالف في «The Lord of the Rings»؟",
          "إيان ماكيلين"
        ],
        "en": [
          "Who portrayed Gandalf in 'The Lord of the Rings'?",
          "Ian McKellen"
        ]
      },
      {
        "ar": [
          "من الممثل الذي أدى دور جولز وينفيلد في «Pulp Fiction» ونيك فيوري في مارفل؟",
          "صامويل إل جاكسون"
        ],
        "en": [
          "Who played Jules Winnfield in 'Pulp Fiction' and Nick Fury in the MCU?",
          "Samuel L. Jackson"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد الطبيب هانيبال ليكتر في «The Silence of the Lambs»؟",
          "أنتوني هوبكنز"
        ],
        "en": [
          "Who played Dr. Hannibal Lecter in 'The Silence of the Lambs'?",
          "Anthony Hopkins"
        ]
      },
      {
        "ar": [
          "من الممثل الذي فاز بأوسكار أفضل ممثل عن فيلم «The Whale» (2022)؟",
          "بريندان فريزر"
        ],
        "en": [
          "Who won the Best Actor Oscar for 'The Whale' (2022)?",
          "Brendan Fraser"
        ]
      },
      {
        "ar": [
          "من الممثلة التي فازت بأوسكار أفضل ممثلة عن فيلم «Poor Things» (2023)؟",
          "إيما ستون"
        ],
        "en": [
          "Who won the Best Actress Oscar for 'Poor Things' (2023)?",
          "Emma Stone"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد الملاكم جيك لاموتا في فيلم «Raging Bull»؟",
          "روبرت دي نيرو"
        ],
        "en": [
          "Who played boxer Jake LaMotta in 'Raging Bull'?",
          "Robert De Niro"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد فريد ميركوري في فيلم «Bohemian Rhapsody»؟",
          "رامي مالك"
        ],
        "en": [
          "Who won an Oscar playing Freddie Mercury in 'Bohemian Rhapsody'?",
          "Rami Malek"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية والتر وايت في «Breaking Bad»؟",
          "براين كرانستون"
        ],
        "en": [
          "Who played Walter White in 'Breaking Bad'?",
          "Bryan Cranston"
        ]
      },
      {
        "ar": [
          "من الممثلة التي جسّدت «فوريوسا» في فيلم «Mad Max: Fury Road» (2015)؟",
          "تشارليز ثيرون"
        ],
        "en": [
          "Who played Imperator Furiosa in 'Mad Max: Fury Road' (2015)?",
          "Charlize Theron"
        ]
      },
      {
        "ar": [
          "من الممثل الكوميدي الذي أدى دور إيس فينتورا وترومان بوربانك في «The Truman Show»؟",
          "جيم كاري"
        ],
        "en": [
          "Who starred as Truman Burbank in 'The Truman Show'?",
          "Jim Carrey"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد ألبوس دمبلدور في أول فيلمين من هاري بوتر؟",
          "ريتشارد هاريس"
        ],
        "en": [
          "Who played Albus Dumbledore in the first two 'Harry Potter' films?",
          "Richard Harris"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "من الممثل الوحيد الذي فاز بثلاث جوائز أوسكار لأفضل ممثل في دور رئيسي؟",
          "دانيال دي لويس"
        ],
        "en": [
          "Who is the only actor to win three Oscars for Best Actor in a Leading Role?",
          "Daniel Day-Lewis"
        ]
      },
      {
        "ar": [
          "من الممثلة الفائزة بأوسكار أفضل ممثلة عن فيلم «Black Swan»؟",
          "ناتالي بورتمان"
        ],
        "en": [
          "Who won the Best Actress Oscar for 'Black Swan'?",
          "Natalie Portman"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد فيتو كورليوني الشاب في «The Godfather Part II» وفاز بالأوسكار؟",
          "روبرت دي نيرو"
        ],
        "en": [
          "Who won an Oscar playing young Vito Corleone in 'The Godfather Part II'?",
          "Robert De Niro"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد فيتو كورليوني في الجزء الأول من «The Godfather»؟",
          "مارلون براندو"
        ],
        "en": [
          "Who played Don Vito Corleone in the first 'Godfather' film?",
          "Marlon Brando"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد القاتل أنطون شيغور في «No Country for Old Men»؟",
          "خافيير بارديم"
        ],
        "en": [
          "Who played hitman Anton Chigurh in 'No Country for Old Men'?",
          "Javier Bardem"
        ]
      },
      {
        "ar": [
          "من الممثلة التي أدت دور كلاريس ستارلينغ في «The Silence of the Lambs»؟",
          "جودي فوستر"
        ],
        "en": [
          "Who played Clarice Starling in 'The Silence of the Lambs'?",
          "Jodie Foster"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد «لورنس العرب» في فيلم ديفيد لين عام 1962؟",
          "بيتر أوتول"
        ],
        "en": [
          "Who played T.E. Lawrence in the 1962 epic 'Lawrence of Arabia'?",
          "Peter O'Toole"
        ]
      },
      {
        "ar": [
          "من الممثل المصري الذي أدى دور «الشيخ حسني» في فيلم «الكيت كات»؟",
          "محمود عبد العزيز"
        ],
        "en": [
          "Who played the blind Sheikh Hosny in 'Kit Kat'?",
          "Mahmoud Abdel Aziz"
        ]
      },
      {
        "ar": [
          "من الممثل المصري الذي أدى دور «محمد علي سويلم» في فيلم «الأرض» (1970)؟",
          "محمود المليجي"
        ],
        "en": [
          "Who gave the legendary performance as Mohamed Abu Swelam in 'The Land' (1970)?",
          "Mahmoud El-Meliguy"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد توني مونتانا في فيلم «Scarface» (1983)؟",
          "آل باتشينو"
        ],
        "en": [
          "Who starred as Tony Montana in 'Scarface' (1983)?",
          "Al Pacino"
        ]
      },
      {
        "ar": [
          "من الممثلة التي لعبت دور هولي غولايتلي في «Breakfast at Tiffany's»؟",
          "أودري هيبورن"
        ],
        "en": [
          "Who played Holly Golightly in 'Breakfast at Tiffany's'?",
          "Audrey Hepburn"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد آندي دوفرين في «The Shawshank Redemption»؟",
          "تيم روبنز"
        ],
        "en": [
          "Who played Andy Dufresne in 'The Shawshank Redemption'?",
          "Tim Robbins"
        ]
      },
      {
        "ar": [
          "من الممثل المصري بطل فيلم «الزوجة الثانية» أمام سعاد حسني؟",
          "شكري سرحان"
        ],
        "en": [
          "Who starred opposite Soad Hosny in 'The Second Wife' (1967)?",
          "Shoukry Sarhan"
        ]
      },
      {
        "ar": [
          "من الممثلة الآسيوية التي فازت بأوسكار أفضل ممثلة عن «Everything Everywhere All at Once»؟",
          "ميشيل يوه"
        ],
        "en": [
          "Who became the first Asian woman to win Best Actress at the Oscars in 2023?",
          "Michelle Yeoh"
        ]
      },
      {
        "ar": [
          "من الممثل المصري الذي جسّد شخصية «محجوب عبد الدايم» في «القاهرة 30»؟",
          "حمدي أحمد"
        ],
        "en": [
          "Who played Mahgoub Abdel Dayem in 'Cairo 30'?",
          "Hamdy Ahmed"
        ]
      },
      {
        "ar": [
          "من الممثلة التي تحمل الرقم القياسي لأكثر عدد ترشيحات للأوسكار في التاريخ (21 ترشيحاً)؟",
          "ميريل ستريب"
        ],
        "en": [
          "Which actress holds the record for the most Oscar acting nominations (21)?",
          "Meryl Streep"
        ]
      },
      {
        "ar": [
          "من الممثل الذي أدى دور ترافيس بيكل في فيلم «Taxi Driver»؟",
          "روبرت دي نيرو"
        ],
        "en": [
          "Who played Travis Bickle in Martin Scorsese's 'Taxi Driver'?",
          "Robert De Niro"
        ]
      },
      {
        "ar": [
          "من الممثل الذي فاز بأوسكار أفضل ممثل مساعد عن «Inglourious Basterds» و«Django Unchained»؟",
          "كريستوف والتز"
        ],
        "en": [
          "Who won Best Supporting Actor Oscars for both 'Inglourious Basterds' and 'Django Unchained'?",
          "Christoph Waltz"
        ]
      },
      {
        "ar": [
          "من الممثلة التي أدت دور البطولة في فيلم «Arrival» (2016) بدور عالمة اللغويات لويز بانكس؟",
          "إيمي آدامز"
        ],
        "en": [
          "Who played linguist Louise Banks in the 2016 sci-fi film 'Arrival'?",
          "Amy Adams"
        ]
      },
      {
        "ar": [
          "من الممثل الذي جسّد شخصية «كيزر سوزي» (Keyser Soze) في «The Usual Suspects»؟",
          "كيفن سبيسي"
        ],
        "en": [
          "Who played Verbal Kint / Keyser Soze in 'The Usual Suspects'?",
          "Kevin Spacey"
        ]
      }
    ]
  },
  "music": {
    "1": [
      {
        "ar": [
          "من المطربة اللبنانية الملقبة بـ«جارة القمر»؟",
          "فيروز"
        ],
        "en": [
          "Which legendary Lebanese singer is nicknamed 'Neighbor of the Moon'?",
          "Fairuz"
        ]
      },
      {
        "ar": [
          "من المغني الأمريكي الملقب بـ«ملك البوب»؟",
          "مايكل جاكسون"
        ],
        "en": [
          "Which American singer is famously known as the 'King of Pop'?",
          "Michael Jackson"
        ]
      },
      {
        "ar": [
          "من المطربة المصرية الملقبة بـ«كوكب الشرق»؟",
          "أم كلثوم"
        ],
        "en": [
          "Which legendary Egyptian singer is nicknamed 'Star of the East'?",
          "Umm Kulthum"
        ]
      },
      {
        "ar": [
          "من المغنية البريطانية صاحبة الأغنية الشهيرة «Hello»؟",
          "أديل (Adele)"
        ],
        "en": [
          "Which British singer released the massive hit single 'Hello' in 2015?",
          "Adele"
        ]
      },
      {
        "ar": [
          "من المطرب المصري الملقب بـ«العندليب الأسمر»؟",
          "عبد الحليم حافظ"
        ],
        "en": [
          "Which beloved Egyptian singer was nicknamed 'The Dark-Skinned Nightingale'?",
          "Abdel Halim Hafez"
        ]
      },
      {
        "ar": [
          "من أي بلد انطلقت فرقة البيتلز (The Beatles)؟",
          "المملكة المتحدة (بريطانيا)"
        ],
        "en": [
          "Which country did The Beatles come from?",
          "The United Kingdom (England)"
        ]
      },
      {
        "ar": [
          "من المغنية الأمريكية صاحبة أغنية «Shake It Off»؟",
          "تايلور سويفت"
        ],
        "en": [
          "Which American pop superstar sang 'Shake It Off'?",
          "Taylor Swift"
        ]
      },
      {
        "ar": [
          "من المطرب المصري صاحب الأغنية الشهيرة «نور العين» (حبيبي يا نور العين)؟",
          "عمرو دياب"
        ],
        "en": [
          "Which Egyptian pop star sang the global hit 'Nour El Ein'?",
          "Amr Diab"
        ]
      },
      {
        "ar": [
          "من المغني الكندي صاحب أغنية «Blinding Lights»؟",
          "ذا ويكند (The Weeknd)"
        ],
        "en": [
          "Which Canadian artist released the record-breaking hit 'Blinding Lights'?",
          "The Weeknd"
        ]
      },
      {
        "ar": [
          "من المغنية الكولومبية صاحبة أغنية «Waka Waka» لكأس العالم 2010؟",
          "شاكيرا"
        ],
        "en": [
          "Which Colombian singer performed the 2010 World Cup anthem 'Waka Waka'?",
          "Shakira"
        ]
      },
      {
        "ar": [
          "ما الآلة الموسيقية ذات المفاتيح البيضاء والسوداء التي تُعزف بالأصابع؟",
          "البيانو"
        ],
        "en": [
          "Which large keyboard instrument has black and white keys?",
          "The piano"
        ]
      },
      {
        "ar": [
          "من المطرب العراقي الملقب بـ«القيصر»؟",
          "كاظم الساهر"
        ],
        "en": [
          "Which Iraqi singer is nicknamed 'The Caesar' of Arabic music?",
          "Kadim Al Sahir"
        ]
      },
      {
        "ar": [
          "ما الآلة الوترية العربية الشهيرة ذات العنق القصير والجسم الكمثري؟",
          "العود"
        ],
        "en": [
          "What pear-shaped stringed instrument is central to traditional Arabic music?",
          "The Oud"
        ]
      },
      {
        "ar": [
          "من المغني البريطاني صاحب أغنية «Shape of You»؟",
          "إد شيران"
        ],
        "en": [
          "Which British singer-songwriter released 'Shape of You'?",
          "Ed Sheeran"
        ]
      },
      {
        "ar": [
          "من المغني الأمريكي الملقب بـ«ملك الروك أند رول»؟",
          "إلفيس بريسلي"
        ],
        "en": [
          "Who is widely known as the 'King of Rock and Roll'?",
          "Elvis Presley"
        ]
      },
      {
        "ar": [
          "ما الاسم المختصر لنوع الموسيقى الكورية الشعبية التي اشتهرت بها فرق مثل BTS وBLACKPINK؟",
          "كي-بوب (K-Pop)"
        ],
        "en": [
          "What is the popular genre of South Korean pop music represented by BTS and BLACKPINK?",
          "K-Pop"
        ]
      },
      {
        "ar": [
          "من المطرب المصري الملقب بـ«الكينغ»؟",
          "محمد منير"
        ],
        "en": [
          "Which Nubian-Egyptian singer is famously nicknamed 'The King'?",
          "Mohamed Mounir"
        ]
      },
      {
        "ar": [
          "كم عدد أوتار الغيتار الكلاسيكي القياسي؟",
          "6 أوتار"
        ],
        "en": [
          "How many strings does a standard guitar have?",
          "6"
        ]
      },
      {
        "ar": [
          "من المغنية الكندية صاحبة أغنية فيلم تيتانيك «My Heart Will Go On»؟",
          "سيلين ديون"
        ],
        "en": [
          "Who sang 'My Heart Will Go On' for the film 'Titanic'?",
          "Celine Dion"
        ]
      },
      {
        "ar": [
          "ما اسم الجائزة الموسيقية السنوية الأشهر في الولايات المتحدة (على شكل غراموفون ذهبي)؟",
          "جائزة غرامي (Grammy)"
        ],
        "en": [
          "What prestigious American music award is shaped like a golden gramophone?",
          "The Grammy Award"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "من المغني الرئيسي الراحل لفرقة الروك البريطانية Queen؟",
          "فريدي ميركوري"
        ],
        "en": [
          "Who was the iconic lead vocalist of the British rock band Queen?",
          "Freddie Mercury"
        ]
      },
      {
        "ar": [
          "من الفرقة البريطانية صاحبة أغنيتي «Yellow» و«Viva La Vida»؟",
          "كولدبلاي (Coldplay)"
        ],
        "en": [
          "Which British band released 'Yellow' and 'Viva La Vida'?",
          "Coldplay"
        ]
      },
      {
        "ar": [
          "من المغني البورتوريكي الذي غنّى «Despacito» مع دادي يانكي؟",
          "لويس فونسي"
        ],
        "en": [
          "Which Puerto Rican singer teamed up with Daddy Yankee for 'Despacito'?",
          "Luis Fonsi"
        ]
      },
      {
        "ar": [
          "من المغنية الأمريكية صاحبة ألبوم «Lemonade» وعضوة فرقة Destiny's Child السابقة؟",
          "بيونسيه (Beyoncé)"
        ],
        "en": [
          "Which superstar released the visual album 'Lemonade'?",
          "Beyoncé"
        ]
      },
      {
        "ar": [
          "من الفنان المصري الراحل الملقب بـ«موسيقار الأجيال»؟",
          "محمد عبد الوهاب"
        ],
        "en": [
          "Which legendary Egyptian composer was titled 'Musician of the Generations'?",
          "Mohamed Abdel Wahab"
        ]
      },
      {
        "ar": [
          "من المغني الكندي صاحب أغنية «Hotline Bling» و«God's Plan»؟",
          "دريك (Drake)"
        ],
        "en": [
          "Which Canadian rapper released 'Hotline Bling' and 'God's Plan'?",
          "Drake"
        ]
      },
      {
        "ar": [
          "في أي مدينة كاليفورنية صحراوية يُقام مهرجان كوتشيلا (Coachella) الموسيقي الشهير؟",
          "إنديو (Indio)، كاليفورنيا"
        ],
        "en": [
          "In which California desert valley is the Coachella music festival held?",
          "Coachella Valley (Indio)"
        ]
      },
      {
        "ar": [
          "ما اسم الألبوم الشهير لفرقة البيتلز الذي يظهر فيه الأعضاء الأربعة يعبرون ممر المشاة؟",
          "آبي رود (Abbey Road)"
        ],
        "en": [
          "On which Beatles album cover are the four members walking across a zebra crossing?",
          "Abbey Road"
        ]
      },
      {
        "ar": [
          "من المغني الكوري الذي حقق رقماً قياسياً على يوتيوب عام 2012 بأغنية «Gangnam Style»؟",
          "ساي (PSY)"
        ],
        "en": [
          "Which South Korean artist went viral worldwide in 2012 with 'Gangnam Style'?",
          "PSY"
        ]
      },
      {
        "ar": [
          "ما الآلة الموسيقية النفخية النحاسية المنحنية الشهيرة في موسيقى الجاز؟",
          "الساكسفون"
        ],
        "en": [
          "Which curved brass-colored woodwind instrument is iconic in jazz music?",
          "The saxophone"
        ]
      },
      {
        "ar": [
          "من المغنية الأمريكية الملقبة بـ«ملكة البوب» صاحبة أغنية «Like a Virgin»؟",
          "مادونا"
        ],
        "en": [
          "Which pop icon is known as the 'Queen of Pop' for hits like 'Like a Virgin'?",
          "Madonna"
        ]
      },
      {
        "ar": [
          "من الملحن المصري الذي لحّن أغنية «ألف ليلة وليلة» لأم كلثوم؟",
          "بليغ حمدي"
        ],
        "en": [
          "Which Egyptian composer wrote the melody for Umm Kulthum's 'Alf Leila w Leila'?",
          "Baligh Hamdi"
        ]
      },
      {
        "ar": [
          "من المغنية الأمريكية صاحبة أغنية «Bad Guy» التي اكتسحت جوائز غرامي 2020؟",
          "بيلي إيليش (Billie Eilish)"
        ],
        "en": [
          "Which young American singer swept the 2020 Grammys with 'Bad Guy'?",
          "Billie Eilish"
        ]
      },
      {
        "ar": [
          "ما اسم الفرقة الكورية الجنوبية المكونة من 7 أعضاء والمشهورة بأغنية «Dynamite»؟",
          "بي تي إس (BTS)"
        ],
        "en": [
          "Which 7-member South Korean boy band released 'Dynamite' and 'Butter'?",
          "BTS"
        ]
      },
      {
        "ar": [
          "من المغني البريطاني صاحب أغنية «Rocket Man»؟",
          "إلتون جون"
        ],
        "en": [
          "Which British pop legend sang 'Rocket Man'?",
          "Elton John"
        ]
      },
      {
        "ar": [
          "من المطرب السعودي الملقب بـ«فنان العرب»؟",
          "محمد عبده"
        ],
        "en": [
          "Which iconic Saudi singer is widely titled 'Artist of the Arabs'?",
          "Mohammed Abdu"
        ]
      },
      {
        "ar": [
          "ما اسم الملحن الألماني الشهير الذي ألّف «السيمفونية التاسعة» وهو أصمّ؟",
          "لودفيغ فان بيتهوفن"
        ],
        "en": [
          "Which German composer wrote his Ninth Symphony while profoundly deaf?",
          "Ludwig van Beethoven"
        ]
      },
      {
        "ar": [
          "من الملحن النمساوي العبقري الذي ألّف أوبرا «الناي السحري» وبدأ التأليف في الخامسة من عمره؟",
          "فولفغانغ أماديوس موزارت"
        ],
        "en": [
          "Which Austrian prodigy composed 'The Magic Flute'?",
          "Wolfgang Amadeus Mozart"
        ]
      },
      {
        "ar": [
          "من المغنية الأمريكية صاحبة أغنية «Umbrella» ومؤسسة علامة Fenty؟",
          "ريهانا (Rihanna)"
        ],
        "en": [
          "Which Barbadian singer released 'Umbrella' and founded Fenty?",
          "Rihanna"
        ]
      },
      {
        "ar": [
          "كم عدد مفاتيح البيانو القياسي الحديث (الأبيض والأسود معاً)؟",
          "88 مفتاحاً"
        ],
        "en": [
          "How many keys does a standard full-size piano have?",
          "88"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "في أي عام صدر ألبوم «Thriller» لمايكل جاكسون، الأكثر مبيعاً في التاريخ؟",
          "1982"
        ],
        "en": [
          "In what year was Michael Jackson's 'Thriller', the best-selling album of all time, released?",
          "1982"
        ]
      },
      {
        "ar": [
          "من المغنية البريطانية الراحلة صاحبة ألبوم «Back to Black»؟",
          "إيمي واينهاوس"
        ],
        "en": [
          "Which late British soul singer released the acclaimed album 'Back to Black'?",
          "Amy Winehouse"
        ]
      },
      {
        "ar": [
          "من الفرقة الأمريكية الرائدة في موسيقى الغرانج صاحبة أغنية «Smells Like Teen Spirit»؟",
          "نيرفانا (Nirvana)"
        ],
        "en": [
          "Which Seattle grunge band released 'Smells Like Teen Spirit'?",
          "Nirvana"
        ]
      },
      {
        "ar": [
          "من الملحن المصري الراحل الملقب بـ«فنان الشعب» ومؤلف «الحلوة دي قامت تعجن»؟",
          "سيد درويش"
        ],
        "en": [
          "Which pioneering Egyptian composer is known as 'Artist of the People'?",
          "Sayed Darwish"
        ]
      },
      {
        "ar": [
          "ما اسم الألبوم الأيقوني لفرقة Pink Floyd الصادر عام 1973 والذي يظهر عليه منشور ضوئي؟",
          "The Dark Side of the Moon"
        ],
        "en": [
          "Which iconic 1973 Pink Floyd album features a prism dispersing light on its cover?",
          "The Dark Side of the Moon"
        ]
      },
      {
        "ar": [
          "من مؤلف مقطوعات الكمان الشهيرة «الفصول الأربعة» (The Four Seasons)؟",
          "أنطونيو فيفالدي"
        ],
        "en": [
          "Which Baroque Italian composer wrote 'The Four Seasons'?",
          "Antonio Vivaldi"
        ]
      },
      {
        "ar": [
          "من مؤلف موسيقى سلسلة أفلام «Star Wars» و«Harry Potter» و«Jurassic Park»؟",
          "جون ويليامز"
        ],
        "en": [
          "Which legendary film composer scored 'Star Wars', 'Jurassic Park', and 'Harry Potter'?",
          "John Williams"
        ]
      },
      {
        "ar": [
          "من المغني الرئيسي لفرقة الروك الأيرلندية U2؟",
          "بونو (Bono)"
        ],
        "en": [
          "Who is the lead singer of the Irish rock band U2?",
          "Bono"
        ]
      },
      {
        "ar": [
          "من الملحن المصري الذي لحّن «إنت عمري» لأم كلثوم في «لقاء السحاب» عام 1964؟",
          "محمد عبد الوهاب"
        ],
        "en": [
          "Who composed 'Enta Omri' for Umm Kulthum in 1964?",
          "Mohamed Abdel Wahab"
        ]
      },
      {
        "ar": [
          "ما اسم الألبوم الذي فازت به تايلور سويفت بجائزة ألبوم العام في غرامي 2024 لتصبح الأولى بأربع جوائز؟",
          "Midnights"
        ],
        "en": [
          "Which album earned Taylor Swift a record-breaking fourth Grammy for Album of the Year in 2024?",
          "Midnights"
        ]
      },
      {
        "ar": [
          "من المؤلف الموسيقي الروسي الذي لحّن باليه «بحيرة البجع» و«كسارة البندق»؟",
          "بيوتر إيليتش تشايكوفسكي"
        ],
        "en": [
          "Which Russian composer wrote the ballets 'Swan Lake' and 'The Nutcracker'?",
          "Pyotr Ilyich Tchaikovsky"
        ]
      },
      {
        "ar": [
          "من المغني وكاتب الأغاني الأمريكي الذي فاز بجائزة نوبل للأدب عام 2016؟",
          "بوب ديلان"
        ],
        "en": [
          "Which American singer-songwriter won the 2016 Nobel Prize in Literature?",
          "Bob Dylan"
        ]
      },
      {
        "ar": [
          "من الملحن الإيطالي الشهير بموسيقى أفلام الغرب الأمريكي مثل «The Good, the Bad and the Ugly»؟",
          "إينيو موريكوني"
        ],
        "en": [
          "Which Italian composer wrote the iconic score for 'The Good, the Bad and the Ugly'?",
          "Ennio Morricone"
        ]
      },
      {
        "ar": [
          "ما اسم الآلة الوترية الكلاسيكية ذات الأربع أوتار التي تُعزف بالقوس وهي الأصغر والأعلى طبقة؟",
          "الكمان (Violin)"
        ],
        "en": [
          "Which four-stringed bowed instrument is the smallest and highest-pitched in a standard orchestra?",
          "The violin"
        ]
      },
      {
        "ar": [
          "من الملحن المصري الراحل صاحب موسيقى فيلم «الكرنك» وبرنامج «غواص في بحر النغم»؟",
          "عمار الشريعي"
        ],
        "en": [
          "Which blind Egyptian composer wrote the score for 'Al-Karnak'?",
          "Ammar El Sherei"
        ]
      },
      {
        "ar": [
          "أي أغنية لفرقة Queen صدرت عام 1975 وتجمع بين الأوبرا والروك دون لازمة متكررة؟",
          "Bohemian Rhapsody"
        ],
        "en": [
          "Which 1975 Queen masterpiece blends rock and opera with no repeating chorus?",
          "Bohemian Rhapsody"
        ]
      },
      {
        "ar": [
          "من المغني الفرنسي من أصل أرمني صاحب الأغنية الكلاسيكية «La Bohème»؟",
          "شارل أزنافور"
        ],
        "en": [
          "Which legendary French-Armenian singer performed 'La Bohème'?",
          "Charles Aznavour"
        ]
      },
      {
        "ar": [
          "ما الاسم الفني للمنتج ومغني الراب الأمريكي أندريه روميل يونغ مكتشف إيمينيم؟",
          "دكتور دري (Dr. Dre)"
        ],
        "en": [
          "What is the stage name of producer and rapper Andre Romelle Young, who discovered Eminem?",
          "Dr. Dre"
        ]
      },
      {
        "ar": [
          "كم عدد الأوتار المزدوجة (أزواج الأوتار) في آلة العود العربية الحديثة غالباً؟",
          "5 أو 6 أوتار مزدوجة (11 أو 12 وتراً)"
        ],
        "en": [
          "How many courses (pairs) of strings does a standard modern Arabic Oud usually have?",
          "5 or 6 courses (11–12 strings)"
        ]
      },
      {
        "ar": [
          "من الأخوان اللبنانيان اللذان شكّلا أهم ثنائي موسيقي ومسرحي لصوت فيروز؟",
          "الأخوان رحباني (عاصي ومنصور)"
        ],
        "en": [
          "Which Lebanese brothers composed and wrote most of Fairuz's iconic repertoire?",
          "The Rahbani Brothers (Assi & Mansour)"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "من عازف البوق والملحن الأمريكي الرائد صاحب ألبوم الجاز الأشهر «Kind of Blue» (1959)؟",
          "مايلز ديفيس (Miles Davis)"
        ],
        "en": [
          "Which jazz trumpeter released the best-selling jazz album 'Kind of Blue' in 1959?",
          "Miles Davis"
        ]
      },
      {
        "ar": [
          "من المؤلف الموسيقي الألماني في عصر الباروك صاحب «حفلات براندنبورغ»؟",
          "يوهان سيباستيان باخ"
        ],
        "en": [
          "Which German Baroque composer wrote the 'Brandenburg Concertos'?",
          "Johann Sebastian Bach"
        ]
      },
      {
        "ar": [
          "في الموسيقى العربية، ما اسم النظام اللحني الذي يحدد السلالم والأبعاد الموسيقية (مثل البياتي والراست والحجاز)؟",
          "المقام الموسيقي (المقامات)"
        ],
        "en": [
          "What is the melodic mode system used in traditional Arabic music (such as Maqam Rast or Hijaz)?",
          "Maqam"
        ]
      },
      {
        "ar": [
          "في النظرية الموسيقية الغربية، كم نصف نغمة (Semitones) يوجد في الأوكتاف الكامل؟",
          "12 نصف نغمة"
        ],
        "en": [
          "In Western music theory, how many semitones (half steps) make up one octave?",
          "12"
        ]
      },
      {
        "ar": [
          "من الموسيقار الأندلسي المسلم في القرن التاسع الذي أضاف الوتر الخامس للعود وأسس أول معهد موسيقي في قرطبة؟",
          "زرياب"
        ],
        "en": [
          "Which 9th-century Andalusian polymath added a fifth string to the Oud in Cordoba?",
          "Ziryab"
        ]
      },
      {
        "ar": [
          "ما اسم المقطوعة الشهيرة لبيتهوفن التي تُعرف شعبياً بـ«من أجل إليز»؟",
          "Für Elise"
        ],
        "en": [
          "What is the German title of Beethoven's famous Bagatelle No. 25 in A minor?",
          "Für Elise"
        ]
      },
      {
        "ar": [
          "من المغنية الأسطورية التي لقبت بـ«الملكة الأولى للجاز» (First Lady of Song) وفازت بـ13 جائزة غرامي؟",
          "إيلا فيتزجيرالد (Ella Fitzgerald)"
        ],
        "en": [
          "Which jazz vocalist was famously known as the 'First Lady of Song'?",
          "Ella Fitzgerald"
        ]
      },
      {
        "ar": [
          "ما اسم الأداة الإيقاعية الخشبية أو النقرية ذات اللوحة المعدنية المتدرجة التي تُضرب بمطارق وتنتج نغمات موسيقية؟",
          "الزايلوفون / الماريمبا (أو الفيبرافون)"
        ],
        "en": [
          "Which orchestral percussion family features tuned wooden bars struck with mallets?",
          "Xylophone / Marimba"
        ]
      },
      {
        "ar": [
          "في عام 1969، ما اسم المهرجان الموسيقي الأسطوري الذي أُقيم في مزرعة بنيويورك وحضره أكثر من 400 ألف شخص؟",
          "وودستوك (Woodstock)"
        ],
        "en": [
          "What legendary 1969 music festival in New York drew over 400,000 attendees?",
          "Woodstock"
        ]
      },
      {
        "ar": [
          "من الملحن الفرنسي الانطباعي الذي ألّف «ضوء القمر» (Clair de Lune)؟",
          "كلود ديبوسي (Claude Debussy)"
        ],
        "en": [
          "Which French Impressionist composer wrote 'Clair de Lune'?",
          "Claude Debussy"
        ]
      },
      {
        "ar": [
          "ما اسم الألبوم الذي أصدرته فرقة البيتلز عام 1967 ويُعد من أوائل ألبومات «الكونسبت» في تاريخ الروك؟",
          "Sgt. Pepper's Lonely Hearts Club Band"
        ],
        "en": [
          "Which groundbreaking 1967 Beatles album is considered a landmark concept album?",
          "Sgt. Pepper's Lonely Hearts Club Band"
        ]
      },
      {
        "ar": [
          "ما اسم رمز العلامة الموسيقية الذي يرفع النغمة بمقدار نصف درجة (Half-step)؟",
          "الدييز / الشارب (Sharp ♯)"
        ],
        "en": [
          "What musical symbol raises a pitch by one semitone?",
          "Sharp (♯)"
        ]
      },
      {
        "ar": [
          "من عازف الغيتار الأسطوري الذي عزف النشيد الوطني الأمريكي مشوهاً بالروك في ختام مهرجان وودستوك 1969؟",
          "جيمي هندريكس (Jimi Hendrix)"
        ],
        "en": [
          "Which iconic left-handed guitarist closed Woodstock 1969 with a rendition of 'The Star-Spangled Banner'?",
          "Jimi Hendrix"
        ]
      },
      {
        "ar": [
          "في أي مدينة إيطالية تأسست دار الأوبرا التاريخية الشهيرة «لا سكالا» (La Scala)؟",
          "ميلانو"
        ],
        "en": [
          "In which Italian city is the world-famous opera house La Scala located?",
          "Milan"
        ]
      },
      {
        "ar": [
          "ما اسم الآلة الموسيقية الإلكترونية المبكرة التي تُعزف دون لمسها بتحريك اليدين في مجال كهرومغناطيسي؟",
          "الثيرمين (Theremin)"
        ],
        "en": [
          "Which early electronic instrument is played without physical contact by moving hands near antennas?",
          "The Theremin"
        ]
      },
      {
        "ar": [
          "من الملحن النرويجي الذي ألّف المقطوعة الشهيرة «في قاعة ملك الجبل» (In the Hall of the Mountain King)؟",
          "إدفارد غريغ (Edvard Grieg)"
        ],
        "en": [
          "Which Norwegian composer wrote 'In the Hall of the Mountain King'?",
          "Edvard Grieg"
        ]
      },
      {
        "ar": [
          "ما المصطلح الموسيقي الإيطالي الذي يعني العزف بصوت عالٍ جداً (Very Loud)؟",
          "فورتيسيمو (Fortissimo / ff)"
        ],
        "en": [
          "What Italian musical dynamic marking instructs musicians to play 'very loud'?",
          "Fortissimo (ff)"
        ]
      },
      {
        "ar": [
          "من المطربة المصرية الكلاسيكية التي غنت «الربيع» و«يا حبيبي تعالى الحقني» وهي شقيقة فريد الأطرش؟",
          "أسمهان"
        ],
        "en": [
          "Which Syrian-Egyptian classical singer was the sister of Farid al-Atrash?",
          "Asmahan"
        ]
      },
      {
        "ar": [
          "من الملحن الأمريكي الذي ألّف موسيقى «Rhapsody in Blue» التي جمعت بين الجاز والموسيقى الكلاسيكية؟",
          "جورج غيرشوين (George Gershwin)"
        ],
        "en": [
          "Which American composer fused jazz and classical music in 'Rhapsody in Blue'?",
          "George Gershwin"
        ]
      },
      {
        "ar": [
          "كم عدد السيمفونيات الكاملة التي ألّفها لودفيغ فان بيتهوفن؟",
          "9 سيمفونيات"
        ],
        "en": [
          "How many numbered symphonies did Ludwig van Beethoven complete?",
          "9"
        ]
      }
    ]
  },
  "gaming": {
    "1": [
      {
        "ar": [
          "ما اسم السباك الإيطالي الشهير ذي القبعة الحمراء في ألعاب نينتندو؟",
          "ماريو (Mario)"
        ],
        "en": [
          "Who is Nintendo's famous Italian plumber in a red cap?",
          "Mario"
        ]
      },
      {
        "ar": [
          "في لعبة «Minecraft»، ما شكل الكتل التي يتكون منها العالم؟",
          "مكعبات"
        ],
        "en": [
          "In 'Minecraft', what shape are the building blocks of the world?",
          "Cubes / Blocks"
        ]
      },
      {
        "ar": [
          "ما اسم القنفذ الأزرق السريع في ألعاب سيجا؟",
          "سونيك (Sonic)"
        ],
        "en": [
          "What is the name of Sega's super-fast blue hedgehog?",
          "Sonic the Hedgehog"
        ]
      },
      {
        "ar": [
          "ما اسم لعبة الباتل رويال الشهيرة التي ينزل فيها اللاعبون من حافلة طائرة؟",
          "فورتنايت (Fortnite)"
        ],
        "en": [
          "In which battle royale game do players drop from a Flying Battle Bus?",
          "Fortnite"
        ]
      },
      {
        "ar": [
          "ما اسم الشخصية الصفراء الدائرية التي تأكل النقاط وتهرب من الأشباح؟",
          "باك-مان (Pac-Man)"
        ],
        "en": [
          "What is the name of the yellow dot-eating arcade character?",
          "Pac-Man"
        ]
      },
      {
        "ar": [
          "ما اسم سلسلة ألعاب كرة القدم التي كانت تُعرف سابقاً باسم FIFA من شركة EA؟",
          "EA Sports FC"
        ],
        "en": [
          "What is EA's football game series formerly known as FIFA?",
          "EA Sports FC"
        ]
      },
      {
        "ar": [
          "ما الشركة اليابانية المصنّعة لجهاز «PlayStation»؟",
          "سوني (Sony)"
        ],
        "en": [
          "Which Japanese company makes the PlayStation console?",
          "Sony"
        ]
      },
      {
        "ar": [
          "ما الشركة المصنّعة لجهاز «Xbox»؟",
          "مايكروسوفت (Microsoft)"
        ],
        "en": [
          "Which company manufactures the Xbox console?",
          "Microsoft"
        ]
      },
      {
        "ar": [
          "في لعبة «Among Us»، ما اسم الشخصيات التي تحاول تخريب السفينة وقتل الطاقم؟",
          "المحتالون (Impostors)"
        ],
        "en": [
          "In 'Among Us', what are the players trying to sabotage the ship called?",
          "Impostors"
        ]
      },
      {
        "ar": [
          "ما اسم الكائن الأصفر الكهربائي الأشهر في عالم بوكيمون؟",
          "بيكاتشو (Pikachu)"
        ],
        "en": [
          "Who is the most famous yellow electric-type Pokémon?",
          "Pikachu"
        ]
      },
      {
        "ar": [
          "ما اسم لعبة البناء والمنصات التي يبتكر فيها اللاعبون ألعابهم بأشكال مكعبة على الإنترنت؟",
          "روبلوكس (Roblox)"
        ],
        "en": [
          "Which massive online platform lets users create and play games using blocky avatars?",
          "Roblox"
        ]
      },
      {
        "ar": [
          "في لعبة «GTA V»، كم عدد الشخصيات الرئيسية القابلة للعب في القصة؟",
          "3 شخصيات (مايكل، فرانكلين، تريفور)"
        ],
        "en": [
          "How many playable main protagonists are in 'Grand Theft Auto V'?",
          "3 (Michael, Franklin, Trevor)"
        ]
      },
      {
        "ar": [
          "ما اسم لعبة الألغاز الكلاسيكية التي ترتب فيها قطعاً متساقطة لإكمال صفوف أفقية؟",
          "تتريس (Tetris)"
        ],
        "en": [
          "What classic puzzle game involves rotating falling blocks to clear lines?",
          "Tetris"
        ]
      },
      {
        "ar": [
          "ما اسم الوحش الأخضر الصامت الذي ينفجر عندما يقترب منك في «Minecraft»؟",
          "كريبر (Creeper)"
        ],
        "en": [
          "What is the green explosive mob in 'Minecraft' called?",
          "Creeper"
        ]
      },
      {
        "ar": [
          "ما اسم جهاز نينتندو الهجين الذي يمكن اللعب به على التلفاز أو باليد؟",
          "نينتندو سويتش (Nintendo Switch)"
        ],
        "en": [
          "What is Nintendo's hybrid home-and-handheld console called?",
          "Nintendo Switch"
        ]
      },
      {
        "ar": [
          "ما اسم لعبة الباتل رويال الواقعية التي تبدأ بمئة لاعب يقفزون بالمظلات إلى جزيرة مثل Erangel؟",
          "ببجي (PUBG)"
        ],
        "en": [
          "Which battle royale game features maps like Erangel and Miramar?",
          "PUBG"
        ]
      },
      {
        "ar": [
          "في سلسلة «Super Mario»، ما اسم الديناصور الأخضر الذي يركبه ماريو؟",
          "يوشي (Yoshi)"
        ],
        "en": [
          "What is the name of Mario's green dinosaur companion?",
          "Yoshi"
        ]
      },
      {
        "ar": [
          "ما اسم لعبة السيارات الطائرة التي تلعب فيها كرة القدم بالسيارات؟",
          "روكيت ليغ (Rocket League)"
        ],
        "en": [
          "Which game combines soccer with rocket-powered cars?",
          "Rocket League"
        ]
      },
      {
        "ar": [
          "ما اسم الجندي الخارق ذو الدرع الأخضر بطل سلسلة «Halo»؟",
          "ماستر شيف (Master Chief)"
        ],
        "en": [
          "Who is the iconic green-armored Spartan protagonist of 'Halo'?",
          "Master Chief"
        ]
      },
      {
        "ar": [
          "ما اسم اللعبة التي تطلق فيها طيوراً غاضبة بالمقلاع نحو خنازير خضراء؟",
          "الطيور الغاضبة (Angry Birds)"
        ],
        "en": [
          "In which mobile game do you slingshot birds at green pigs?",
          "Angry Birds"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "في سلسلة «The Legend of Zelda»، ما اسم البطل الذي يرتدي الأخضر وليس الأميرة زيلدا؟",
          "لينك (Link)"
        ],
        "en": [
          "In 'The Legend of Zelda', what is the name of the hero you play as?",
          "Link"
        ]
      },
      {
        "ar": [
          "من هي البطلة عالمة الآثار في سلسلة «Tomb Raider»؟",
          "لارا كروفت (Lara Croft)"
        ],
        "en": [
          "Who is the archaeologist protagonist of 'Tomb Raider'?",
          "Lara Croft"
        ]
      },
      {
        "ar": [
          "من هو البطل الرئيسي في لعبة «Red Dead Redemption 2»؟",
          "آرثر مورغان (Arthur Morgan)"
        ],
        "en": [
          "Who is the main protagonist of 'Red Dead Redemption 2'?",
          "Arthur Morgan"
        ]
      },
      {
        "ar": [
          "ما اسم اللعبة التكتيكية 5 ضد 5 من شركة Riot Games التي تجمع التصويب بقدرات العملاء؟",
          "فالورانت (Valorant)"
        ],
        "en": [
          "What is Riot Games' 5v5 tactical hero shooter called?",
          "Valorant"
        ]
      },
      {
        "ar": [
          "من بطل سلسلة «God of War» الذي يلقب بشبح إسبرطة؟",
          "كريتوس (Kratos)"
        ],
        "en": [
          "Who is the Ghost of Sparta and protagonist of 'God of War'?",
          "Kratos"
        ]
      },
      {
        "ar": [
          "ما اسم المخلوقات في «Minecraft» التي تهاجمك فقط إذا نظرت إلى عينيها؟",
          "إندرمان (Enderman)"
        ],
        "en": [
          "Which tall black mob in 'Minecraft' attacks if you look directly at its eyes?",
          "Enderman"
        ]
      },
      {
        "ar": [
          "ما اسم خريطة لعبة «League of Legends» الأساسية ذات الممرات الثلاثة؟",
          "سامونرز ريفت (Summoner's Rift)"
        ],
        "en": [
          "What is the name of the main 5v5 map in 'League of Legends'?",
          "Summoner's Rift"
        ]
      },
      {
        "ar": [
          "في سلسلة «Call of Duty»، ما اسم وضع اللعب الشهير الذي تواجه فيه موجات من الموتى الأحياء؟",
          "طور الزومبي (Zombies)"
        ],
        "en": [
          "Which co-op survival mode in 'Call of Duty' pits players against waves of undead?",
          "Zombies"
        ]
      },
      {
        "ar": [
          "ما اسم المدينة الخيالية التي تدور فيها أحداث «GTA: San Andreas»؟",
          "لوس سانتوس (وسان فييرو ولاس فينتوراس)"
        ],
        "en": [
          "What is the starting city in 'GTA: San Andreas'?",
          "Los Santos"
        ]
      },
      {
        "ar": [
          "أي لعبة فازت بجائزة لعبة العام (Game of the Year) في حفل The Game Awards 2023؟",
          "بالدورز غيت 3 (Baldur's Gate 3)"
        ],
        "en": [
          "Which RPG won Game of the Year at The Game Awards 2023?",
          "Baldur's Gate 3"
        ]
      },
      {
        "ar": [
          "أي لعبة فازت بجائزة لعبة العام في حفل The Game Awards 2022؟",
          "إلدن رينغ (Elden Ring)"
        ],
        "en": [
          "Which FromSoftware game won Game of the Year in 2022?",
          "Elden Ring"
        ]
      },
      {
        "ar": [
          "ما اسم البطل الصياد للوحوش ذي الشعر الأبيض في «The Witcher 3»؟",
          "غيرالت من ريفيا (Geralt of Rivia)"
        ],
        "en": [
          "Who is the white-haired monster hunter in 'The Witcher 3'?",
          "Geralt of Rivia"
        ]
      },
      {
        "ar": [
          "في لعبة «Overwatch»، ما اسم الشخصية البريطانية السريعة التي تقفز عبر الزمن؟",
          "تريسر (Tracer)"
        ],
        "en": [
          "Which time-jumping British hero is the mascot of 'Overwatch'?",
          "Tracer"
        ]
      },
      {
        "ar": [
          "ما اسم اللعبة التي تتسلق فيها فتاة تدعى مادلين جبلاً وسط تحديات منصات صعبة؟",
          "سيليست (Celeste)"
        ],
        "en": [
          "Which acclaimed indie platformer follows Madeline climbing a mountain?",
          "Celeste"
        ]
      },
      {
        "ar": [
          "ما اسم القلعة أو العالم السفلي الناري في لعبة «Minecraft»؟",
          "النذر (The Nether)"
        ],
        "en": [
          "What is the fiery underworld dimension in 'Minecraft' called?",
          "The Nether"
        ]
      },
      {
        "ar": [
          "في «Counter-Strike»، ما اسم القنبلة أو الماب الصحراوي الأشهر في تاريخ اللعبة؟",
          "داست 2 (Dust II)"
        ],
        "en": [
          "What is the most iconic desert map in 'Counter-Strike' history?",
          "Dust II (de_dust2)"
        ]
      },
      {
        "ar": [
          "من مطور لعبة «Elden Ring» و«Dark Souls»؟",
          "فروم سوفتوير (FromSoftware)"
        ],
        "en": [
          "Which studio developed 'Dark Souls' and 'Elden Ring'?",
          "FromSoftware"
        ]
      },
      {
        "ar": [
          "ما اسم الشرير الرئيسي في سلسلة «Super Mario» الذي يختطف الأميرة بيتش؟",
          "باوزر (Bowser)"
        ],
        "en": [
          "Who is the main villain who kidnaps Princess Peach in 'Super Mario'?",
          "Bowser"
        ]
      },
      {
        "ar": [
          "ما اسم الفتاة التي يرافقها جويل عبر أمريكا الموبوءة في «The Last of Us»؟",
          "إيلي (Ellie)"
        ],
        "en": [
          "What is the name of the immune girl Joel escorts in 'The Last of Us'?",
          "Ellie"
        ]
      },
      {
        "ar": [
          "ما اسم الفطر الطفيلي الذي يتسبب في تحول البشر في «The Last of Us»؟",
          "كورديسيبس (Cordyceps)"
        ],
        "en": [
          "What real-world fungus inspires the infection in 'The Last of Us'?",
          "Cordyceps"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "في أي عام صدرت لعبة «Minecraft» بشكلها الكامل (الإصدار 1.0)؟",
          "2011"
        ],
        "en": [
          "In what year was 'Minecraft' officially released in full (Version 1.0)?",
          "2011"
        ]
      },
      {
        "ar": [
          "من مبتكر لعبتي «Metal Gear Solid» و«Death Stranding»؟",
          "هيديو كوجيما (Hideo Kojima)"
        ],
        "en": [
          "Who is the famed creator of 'Metal Gear Solid' and 'Death Stranding'?",
          "Hideo Kojima"
        ]
      },
      {
        "ar": [
          "ما اسم السيف الأسطوري الذي يحمله لينك في سلسلة «The Legend of Zelda»؟",
          "السيف الرئيسي (Master Sword)"
        ],
        "en": [
          "What is the name of Link's legendary blade in 'The Legend of Zelda'?",
          "The Master Sword"
        ]
      },
      {
        "ar": [
          "في سلسلة «Portal»، ما اسم الذكاء الاصطناعي الساخر الذي يدير المختبر؟",
          "غلادوس (GLaDOS)"
        ],
        "en": [
          "What is the name of the sarcastic AI antagonist in 'Portal'?",
          "GLaDOS"
        ]
      },
      {
        "ar": [
          "من هو مصمم الألعاب الياباني الذي ابتكر «Mario» و«Zelda» و«Donkey Kong»؟",
          "شيغيرو مياموتو (Shigeru Miyamoto)"
        ],
        "en": [
          "Which legendary Nintendo designer created Mario, Zelda, and Donkey Kong?",
          "Shigeru Miyamoto"
        ]
      },
      {
        "ar": [
          "ما اسم مملكة الحشرات السفلية التي تدور فيها أحداث «Hollow Knight»؟",
          "هالونست (Hallownest)"
        ],
        "en": [
          "What is the name of the fallen underground insect kingdom in 'Hollow Knight'?",
          "Hallownest"
        ]
      },
      {
        "ar": [
          "في لعبة «Grand Theft Auto: Vice City»، من هو البطل الرئيسي ذو القميص الهاواي؟",
          "تومي فيرسيتي (Tommy Vercetti)"
        ],
        "en": [
          "Who is the main protagonist of 'GTA: Vice City'?",
          "Tommy Vercetti"
        ]
      },
      {
        "ar": [
          "ما اسم العملة المستخدمة داخل لعبة «Fortnite»؟",
          "في-باكس (V-Bucks)"
        ],
        "en": [
          "What is the in-game currency of 'Fortnite' called?",
          "V-Bucks"
        ]
      },
      {
        "ar": [
          "ما اسم العالم الفضائي الذي تدور فيه أحداث لعبة «Subnautica» المائية؟",
          "كوكب 4546B"
        ],
        "en": [
          "What is the designation of the ocean planet in 'Subnautica'?",
          "Planet 4546B"
        ]
      },
      {
        "ar": [
          "أي لعبة أصبحت الأكثر مبيعاً في التاريخ بأكثر من 300 مليون نسخة؟",
          "ماينكرافت (Minecraft)"
        ],
        "en": [
          "Which video game is the best-selling of all time with over 300 million copies sold?",
          "Minecraft"
        ]
      },
      {
        "ar": [
          "في سلسلة «Resident Evil»، ما اسم الشركة الدوائية الشريرة المسؤولة عن الفيروس؟",
          "شركة أمبريلا (Umbrella Corporation)"
        ],
        "en": [
          "What is the name of the evil pharmaceutical company in 'Resident Evil'?",
          "Umbrella Corporation"
        ]
      },
      {
        "ar": [
          "ما اسم الجائزة التي فازت بها لعبة «Astro Bot» في حفل The Game Awards 2024؟",
          "لعبة العام (Game of the Year 2024)"
        ],
        "en": [
          "Which PlayStation platformer won Game of the Year at The Game Awards 2024?",
          "Astro Bot"
        ]
      },
      {
        "ar": [
          "في «Red Dead Redemption 2»، من هو قائد العصابة التي ينتمي إليها آرثر مورغان؟",
          "داتش فان دير ليند (Dutch van der Linde)"
        ],
        "en": [
          "Who is the charismatic leader of the gang in 'Red Dead Redemption 2'?",
          "Dutch van der Linde"
        ]
      },
      {
        "ar": [
          "ما اسم محرك الألعاب الشهير الذي طورته شركة Epic Games وتُبنى عليه ألعاب مثل Fortnite؟",
          "أنريل إنجن (Unreal Engine)"
        ],
        "en": [
          "What is the name of Epic Games' flagship game engine?",
          "Unreal Engine"
        ]
      },
      {
        "ar": [
          "في لعبة «Valorant»، كم عدد اللاعبين في كل فريق في المباراة التنافسية القياسية؟",
          "5 لاعبين"
        ],
        "en": [
          "How many players are on each team in a standard 'Valorant' match?",
          "5"
        ]
      },
      {
        "ar": [
          "ما اسم البطل الذي يقاتل الهارتلس (Heartless) بسلاح على شكل مفتاح في «Kingdom Hearts»؟",
          "سورا (Sora)"
        ],
        "en": [
          "Who is the Keyblade-wielding protagonist of 'Kingdom Hearts'?",
          "Sora"
        ]
      },
      {
        "ar": [
          "ما اسم اللعبة التي تدور أحداثها في قصر تحت الماء يُدعى «Rapture»؟",
          "بايوشوك (BioShock)"
        ],
        "en": [
          "Which acclaimed 2007 game is set in the underwater city of Rapture?",
          "BioShock"
        ]
      },
      {
        "ar": [
          "في لعبة «Cyberpunk 2077»، ما اسم الشخصية الرقمية التي يؤديها الممثل كيانو ريفز؟",
          "جوني سيلفرهاند (Johnny Silverhand)"
        ],
        "en": [
          "Which character does Keanu Reeves play in 'Cyberpunk 2077'?",
          "Johnny Silverhand"
        ]
      },
      {
        "ar": [
          "ما اسم لعبة المغامرات الصادرة عام 2022 التي تتحكم فيها بقطة برتقالية تتجول في مدينة روبوتات؟",
          "ستراي (Stray)"
        ],
        "en": [
          "Which 2022 adventure game lets you play as a lost orange cat in a cybercity?",
          "Stray"
        ]
      },
      {
        "ar": [
          "ما اسم أول جهاز ألعاب منزلي أنتجته شركة سوني عام 1994؟",
          "بلايستيشن 1 (PlayStation / PS1)"
        ],
        "en": [
          "In what year did Sony release the original PlayStation in Japan?",
          "1994"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "ما اسم أول لعبة فيديو تجارية ناجحة على الإطلاق صدرت عام 1972 على شكل تنس طاولة ثنائي الأبعاد؟",
          "بونغ (Pong)"
        ],
        "en": [
          "What 1972 table-tennis arcade game became the first commercially successful video game?",
          "Pong"
        ]
      },
      {
        "ar": [
          "ما اسم الكود السري الشهير لشركة كونامي (Konami Code) بالاتجاهات والأزرار؟",
          "فوق فوق تحت تحت يسار يمين يسار يمين B A"
        ],
        "en": [
          "What is the exact button sequence of the classic Konami Code?",
          "Up, Up, Down, Down, Left, Right, Left, Right, B, A"
        ]
      },
      {
        "ar": [
          "في لعبة «Elden Ring»، من هو الكاتب الشهير الذي شارك في بناء العالم والأساطير مع ميازاكي؟",
          "جورج ر. ر. مارتن"
        ],
        "en": [
          "Which fantasy author collaborated with Hidetaka Miyazaki on the lore of 'Elden Ring'?",
          "George R. R. Martin"
        ]
      },
      {
        "ar": [
          "ما اسم البطولة العالمية السنوية الأضخم للعبة «Dota 2»؟",
          "ذا إنترناشونال (The International)"
        ],
        "en": [
          "What is the name of 'Dota 2's massive annual world championship tournament?",
          "The International"
        ]
      },
      {
        "ar": [
          "في «The Legend of Zelda: Ocarina of Time»، ما اسم الحصان الوفي للينك؟",
          "إيبونا (Epona)"
        ],
        "en": [
          "What is the name of Link's loyal horse in 'The Legend of Zelda'?",
          "Epona"
        ]
      },
      {
        "ar": [
          "من مخترع لعبة «Tetris» عام 1984؟",
          "أليكسي باجيتنوف (Alexey Pajitnov)"
        ],
        "en": [
          "Who created 'Tetris' in the Soviet Union in 1984?",
          "Alexey Pajitnov"
        ]
      },
      {
        "ar": [
          "في سلسلة «Mass Effect»، ما اسم السفينة الفضائية التي يقودها القائد شيبرد؟",
          "نورماندي (SSV Normandy)"
        ],
        "en": [
          "What is the name of Commander Shepard's starship in 'Mass Effect'?",
          "SSV Normandy"
        ]
      },
      {
        "ar": [
          "من هو الزعيم الأخير الشهير في توسعة «Elden Ring: Shadow of the Erdtree»؟",
          "بروميسد كونسورت رادان (Promised Consort Radahn)"
        ],
        "en": [
          "Who is the final boss of the 'Elden Ring: Shadow of the Erdtree' expansion?",
          "Promised Consort Radahn"
        ]
      },
      {
        "ar": [
          "ما اسم الغلطة البرمجية الشهيرة في «GTA» التي تحولت لاحقاً لنظام مطاردة الشرطة في اللعبة؟",
          "تغير سلوك الشرطة في سباق 'Race'n'Chase'"
        ],
        "en": [
          "Which famous 1997 game began development as 'Race'n'Chase' before a bug made cops aggressive?",
          "Grand Theft Auto (GTA)"
        ]
      },
      {
        "ar": [
          "ما اسم أول شخصية نسائية رئيسية قابلة للعب في لعبة «Metroid» (1986) رغم أن كثيرين ظنوها رجلاً؟",
          "ساموس أران (Samus Aran)"
        ],
        "en": [
          "Who was the surprise female protagonist revealed at the end of 'Metroid' (1986)?",
          "Samus Aran"
        ]
      },
      {
        "ar": [
          "في لعبة «Half-Life»، ما اسم العالم الفيزيائي البطل الذي يحمل العتلة (Crowbar)؟",
          "غوردون فريمان (Gordon Freeman)"
        ],
        "en": [
          "Who is the crowbar-wielding physicist protagonist of 'Half-Life'?",
          "Gordon Freeman"
        ]
      },
      {
        "ar": [
          "في سلسلة «Castlevania»، لمن تعود القلعة الملعونة التي يقتحمها آل بلمونت باستمرار؟",
          "الكونت دراكولا"
        ],
        "en": [
          "In 'Castlevania', who owns the cursed castle that the Belmonts repeatedly storm?",
          "Count Dracula"
        ]
      },
      {
        "ar": [
          "كم عدد الـStars (النجوم) التي يمكن جمعها بالكامل في لعبة «Super Mario 64»؟",
          "120 نجمة"
        ],
        "en": [
          "How many Power Stars can be collected in total in 'Super Mario 64'?",
          "120"
        ]
      },
      {
        "ar": [
          "ما اسم اللغة الخيالية التي يتحدث بها السكان في سلسلة «The Sims»؟",
          "سيمليش (Simlish)"
        ],
        "en": [
          "What is the fictional gibberish language spoken by characters in 'The Sims'?",
          "Simlish"
        ]
      },
      {
        "ar": [
          "من المخرج الإبداعي للعبة «It Takes Two» الفائزة بلعبة العام 2021؟",
          "جوزيف فارس (Josef Fares)"
        ],
        "en": [
          "Who directed the 2021 Game of the Year 'It Takes Two'?",
          "Josef Fares"
        ]
      },
      {
        "ar": [
          "ما اسم المدينة الطائرة في السماء في لعبة «BioShock Infinite»؟",
          "كولومبيا (Columbia)"
        ],
        "en": [
          "What is the name of the floating sky city in 'BioShock Infinite'?",
          "Columbia"
        ]
      },
      {
        "ar": [
          "في لعبة «Pokémon Red/Blue»، ما اسم البوكيمون الرقم 151 الأسطوري الذي كان مخفياً في الكود؟",
          "ميو (Mew)"
        ],
        "en": [
          "Which mythical #151 Pokémon was famously hidden in 'Pokémon Red and Blue'?",
          "Mew"
        ]
      },
      {
        "ar": [
          "ما اسم الأداة التي تتيح لبورتال (Chell) إطلاق بوابات الانتقال في «Portal»؟",
          "بندقية البوابات (Aperture Science Handheld Portal Device)"
        ],
        "en": [
          "What organization built the Portal Gun in the 'Portal' series?",
          "Aperture Science"
        ]
      },
      {
        "ar": [
          "في «Metal Gear Solid»، ما الاسم الرمزي الحقيقي لـ«Big Boss» قبل أن يحصل على اللقب؟",
          "نيكيد سنيك / جون (Naked Snake / John)"
        ],
        "en": [
          "What was Big Boss's codename during Operation Snake Eater in 'Metal Gear Solid 3'?",
          "Naked Snake"
        ]
      },
      {
        "ar": [
          "أي جهاز ألعاب منزلي يُعد الأكثر مبيعاً في التاريخ بأكثر من 155 مليون وحدة؟",
          "بلايستيشن 2 (PS2)"
        ],
        "en": [
          "Which home video game console is the best-selling of all time with over 155 million units?",
          "PlayStation 2"
        ]
      }
    ]
  },
  "anime": {
    "1": [
      {
        "ar": [
          "ما اسم النينجا الأشقر الذي يحلم بأن يصبح «هوكاغي» في قريته؟",
          "ناروتو أوزوماكي"
        ],
        "en": [
          "Who is the blond ninja who dreams of becoming Hokage of his village?",
          "Naruto Uzumaki"
        ]
      },
      {
        "ar": [
          "ما اسم القرصان الذي يرتدي قبعة القش ويحلم بإيجاد الكنز الأسطوري في «One Piece»؟",
          "مونكي دي لوفي"
        ],
        "en": [
          "Who is the straw-hatted pirate captain searching for the ultimate treasure in 'One Piece'?",
          "Monkey D. Luffy"
        ]
      },
      {
        "ar": [
          "ما اسم الكائن الأصفر الكهربائي الذي يرافق آش كيتشام في «بوكيمون»؟",
          "بيكاتشو"
        ],
        "en": [
          "Who is Ash Ketchum's yellow electric companion in 'Pokémon'?",
          "Pikachu"
        ]
      },
      {
        "ar": [
          "من هو البطل الرئيسي في «Dragon Ball» الذي ينتمي إلى عرق السايان؟",
          "غوكو (سون غوكو)"
        ],
        "en": [
          "Who is the Saiyan main protagonist of 'Dragon Ball'?",
          "Goku (Son Goku)"
        ]
      },
      {
        "ar": [
          "في أنمي «المحقق كونان»، ما الاسم الحقيقي لكونان قبل أن يتقلص جسمه؟",
          "شينيتشي كودو"
        ],
        "en": [
          "In 'Detective Conan' (Case Closed), what is Conan's real teenage name?",
          "Shinichi Kudo"
        ]
      },
      {
        "ar": [
          "ما اسم الأنمي الذي يدافع فيه البشر عن أنفسهم داخل أسوار عملاقة ضد العمالقة؟",
          "هجوم العمالقة (Attack on Titan)"
        ],
        "en": [
          "In which hit anime do humans live behind giant walls to survive colossal humanoids?",
          "Attack on Titan"
        ]
      },
      {
        "ar": [
          "ما اسم الدفتر الخارق الذي يموت أي شخص يُكتب اسمه فيه؟",
          "مذكرة الموت (Death Note)"
        ],
        "en": [
          "What is the name of the supernatural notebook that kills anyone whose name is written in it?",
          "The Death Note"
        ]
      },
      {
        "ar": [
          "من بطل أنمي «قاتل الشياطين» (Demon Slayer) الذي يحاول إعادة أخته نيزوكو إلى إنسانة؟",
          "تانجيرو كامادو"
        ],
        "en": [
          "Who is the protagonist of 'Demon Slayer' trying to turn his sister Nezuko back into a human?",
          "Tanjiro Kamado"
        ]
      },
      {
        "ar": [
          "في أنمي «My Hero Academia»، ما اسم الفتى الذي يولد بلا قدرة خارقة ثم يرث قوة «One For All»؟",
          "إيزوكو ميدوريا (ديكو)"
        ],
        "en": [
          "Who is the quirkless boy who inherits 'One For All' in 'My Hero Academia'?",
          "Izuku Midoriya (Deku)"
        ]
      },
      {
        "ar": [
          "في أنمي «كابتن تسوباسا» (كابتن ماجد)، ما الرياضة التي تدور حولها القصة؟",
          "كرة القدم"
        ],
        "en": [
          "What sport is the focus of the classic anime 'Captain Tsubasa'?",
          "Football (Soccer)"
        ]
      },
      {
        "ar": [
          "ما لون شعر سوبر سايان (Super Saiyan) الكلاسيكي الأول لغوكو؟",
          "أشقر / ذهبي"
        ],
        "en": [
          "What color does Goku's hair turn in his classic Super Saiyan transformation?",
          "Blonde / Golden"
        ]
      },
      {
        "ar": [
          "ما اسم القطة الزرقاء الروبوتية الآتية من المستقبل في الأنمي الكلاسيكي الشهير؟",
          "دورايمون (Doraemon / عبقور)"
        ],
        "en": [
          "What is the name of the blue robotic cat from the future in the beloved classic anime?",
          "Doraemon"
        ]
      },
      {
        "ar": [
          "في «One Piece»، ما نوع القوة التي يحصل عليها الشخص عند أكل فاكهة غريبة ولكنها تمنعه من السباحة؟",
          "فاكهة الشيطان (Devil Fruit)"
        ],
        "en": [
          "What mysterious fruits grant superpowers in 'One Piece' at the cost of losing the ability to swim?",
          "Devil Fruits"
        ]
      },
      {
        "ar": [
          "من هو القرصان المقاتل الذي يستخدم ثلاثة سيوف في آنٍ واحد في أنمي «One Piece»؟",
          "رورونوا زورو"
        ],
        "en": [
          "Which swordsman in 'One Piece' fights using three swords at once?",
          "Roronoa Zoro"
        ]
      },
      {
        "ar": [
          "ما اسم العائلة أو الشينوبي الذي يرتدي عصابة رأس ويملك عين الشارينغان في فريق ناروتو؟",
          "ساسكي أوتشيها (أو كاكاشي)"
        ],
        "en": [
          "Who is Naruto's rival from the Uchiha clan?",
          "Sasuke Uchiha"
        ]
      },
      {
        "ar": [
          "كم عدد كرات التنين التي يجب جمعها لاستدعاء التنين شينرون في «Dragon Ball»؟",
          "7 كرات"
        ],
        "en": [
          "How many Dragon Balls must be gathered to summon Shenron?",
          "7"
        ]
      },
      {
        "ar": [
          "في أنمي «Death Note»، ما الفاكهة التي يعشقها الشينيغامي ريوك؟",
          "التفاح"
        ],
        "en": [
          "What fruit is the Shinigami Ryuk obsessed with in 'Death Note'?",
          "Apples"
        ]
      },
      {
        "ar": [
          "في أنمي «Hunter x Hunter» (القناص)، ما اسم الفتى الذي يبحث عن والده جين؟",
          "غون فريكس (Gon Freecss)"
        ],
        "en": [
          "Who is the young protagonist searching for his father Ging in 'Hunter x Hunter'?",
          "Gon Freecss"
        ]
      },
      {
        "ar": [
          "ما اسم القنفذ؟ لا: ما اسم الأنمي الشهير عن المبارز الأسود كيريتو المحبوس داخل لعبة واقع افتراضي؟",
          "سورد آرت أونلاين (Sword Art Online)"
        ],
        "en": [
          "Which anime traps 10,000 players, including Kirito, inside a virtual reality MMORPG?",
          "Sword Art Online"
        ]
      },
      {
        "ar": [
          "ما اسم المخلوق اللطيف الصغير الذي يشبه الرنة وهو طبيب طاقم قبعة القش؟",
          "توني توني تشوبر"
        ],
        "en": [
          "Who is the reindeer doctor of the Straw Hat Pirates in 'One Piece'?",
          "Tony Tony Chopper"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما الاسم المستعار الذي يستخدمه المحقق العبقري المنافس لياغامي لايت في «Death Note»؟",
          "إل (L)"
        ],
        "en": [
          "What single-letter alias does the eccentric genius detective use in 'Death Note'?",
          "L"
        ]
      },
      {
        "ar": [
          "في أنمي «هجوم العمالقة»، ما اسم القائد القصير القامة المعروف بأقوى جندي للبشرية؟",
          "ليفاي أكرمان"
        ],
        "en": [
          "Who is humanity's strongest soldier in 'Attack on Titan'?",
          "Levi Ackerman"
        ]
      },
      {
        "ar": [
          "في أنمي «Jujutsu Kaisen»، ما اسم المعلم ذو الشعر الأبيض وعصابة العينين؟",
          "ساتورو غوجو"
        ],
        "en": [
          "Who is the blindfolded, white-haired jujutsu sorcerer in 'Jujutsu Kaisen'?",
          "Satoru Gojo"
        ]
      },
      {
        "ar": [
          "ما اسم الأنمي الذي يتحول فيه إيتشيغو كوروساكي إلى «حاصد أرواح» (Soul Reaper)؟",
          "بليتش (Bleach)"
        ],
        "en": [
          "In which anime does Ichigo Kurosaki become a Soul Reaper?",
          "Bleach"
        ]
      },
      {
        "ar": [
          "في «Hunter x Hunter»، ما اسم الصديق المقرب لغون الذي ينتمي لعائلة القتلة المأجورين زولديك؟",
          "كيلوا زولديك"
        ],
        "en": [
          "Who is Gon's best friend from the famous Zoldyck assassin family?",
          "Killua Zoldyck"
        ]
      },
      {
        "ar": [
          "ما اسم الأنمي الذي يبتكر فيه الأخوان إدوارد وألفونس إلريك الكيمياء لاستعادة جسديهما؟",
          "الخيميائي الفولاذي (Fullmetal Alchemist)"
        ],
        "en": [
          "In which anime do brothers Edward and Alphonse Elric use alchemy to restore their bodies?",
          "Fullmetal Alchemist"
        ]
      },
      {
        "ar": [
          "ما اسم الأنمي الرياضي الشهير عن فريق كرة الطائرة في مدرسة كاراسونو؟",
          "هايكيو!! (Haikyu!!)"
        ],
        "en": [
          "Which hit sports anime follows the Karasuno High School volleyball team?",
          "Haikyu!!"
        ]
      },
      {
        "ar": [
          "في أنمي «Spy x Family»، ما القدرة السرية التي تمتلكها الطفلة آنيا فورجر؟",
          "قراءة الأفكار (التخاطر)"
        ],
        "en": [
          "What secret ability does young Anya Forger have in 'Spy x Family'?",
          "Telepathy (reading minds)"
        ]
      },
      {
        "ar": [
          "ما اسم الثعلب الأسطوري ذي التسعة الذيول المختوم داخل ناروتو؟",
          "كوراما (الكيوبي)"
        ],
        "en": [
          "What is the name of the Nine-Tailed Fox sealed inside Naruto?",
          "Kurama"
        ]
      },
      {
        "ar": [
          "من مؤلف مانجا «One Piece»؟",
          "إييتشيرو أودا (Eiichiro Oda)"
        ],
        "en": [
          "Who is the creator and author of 'One Piece'?",
          "Eiichiro Oda"
        ]
      },
      {
        "ar": [
          "في أنمي «Dragon Ball Z»، من هو أمير السايان ومنافس غوكو الأبرز؟",
          "فيجيتا (Vegeta)"
        ],
        "en": [
          "Who is the proud Prince of all Saiyans and Goku's main rival?",
          "Vegeta"
        ]
      },
      {
        "ar": [
          "ما اسم الأنمي الذي يمتلك فيه سايتاما القدرة على هزيمة أي خصم بضربة واحدة فقط؟",
          "ون بانش مان (One-Punch Man)"
        ],
        "en": [
          "Which satirical superhero anime stars Saitama, who defeats every foe with a single punch?",
          "One-Punch Man"
        ]
      },
      {
        "ar": [
          "في أنمي «Chainsaw Man»، ما اسم الشيطان الكلب اللطيف ذو المنشار على رأسه؟",
          "بوتشيتا (Pochita)"
        ],
        "en": [
          "What is the name of the adorable chainsaw devil dog in 'Chainsaw Man'?",
          "Pochita"
        ]
      },
      {
        "ar": [
          "ما اسم المنظمة الإجرامية الغامضة التي ترتدي معاطف سوداء بسحب حمراء في «ناروتو»؟",
          "الأكاتسوكي (Akatsuki)"
        ],
        "en": [
          "What is the name of the rogue ninja organization wearing black cloaks with red clouds in 'Naruto'?",
          "Akatsuki"
        ]
      },
      {
        "ar": [
          "في «المحقق كونان»، ما اسم المنظمة الإجرامية التي قلّصت شينيتشي بالعقار؟",
          "المنظمة السوداء (Black Organization)"
        ],
        "en": [
          "What secret syndicate shrunk Shinichi Kudo in 'Detective Conan'?",
          "The Black Organization"
        ]
      },
      {
        "ar": [
          "ما اسم الأستوديو الياباني الشهير الذي أخرج «Spirited Away» و«My Neighbor Totoro»؟",
          "ستوديو غيبلي (Studio Ghibli)"
        ],
        "en": [
          "Which legendary Japanese animation studio created 'Spirited Away' and 'My Neighbor Totoro'?",
          "Studio Ghibli"
        ]
      },
      {
        "ar": [
          "في «Fullmetal Alchemist»، ما المادة التي صُنع منها ذراع ورجل إدوارد الصناعيتان (الأوتوميل)؟",
          "الفولاذ / المعدن (Automail)"
        ],
        "en": [
          "Why is Edward Elric called the 'Fullmetal' Alchemist?",
          "Because of his metal Automail arm and leg"
        ]
      },
      {
        "ar": [
          "في أنمي «Tokyo Ghoul»، ما اسم الشاب الذي يتحول إلى نصف غول بعد حادثة مع ريزي؟",
          "كين كانيكي"
        ],
        "en": [
          "Who becomes a half-ghoul protagonist in 'Tokyo Ghoul'?",
          "Ken Kaneki"
        ]
      },
      {
        "ar": [
          "ما اسم فريق كرة السلة الذي ينضم إليه هاناميتشي ساكوراغي (حسان) في «سلام دانك»؟",
          "فريق شوهوكو (Shohoku)"
        ],
        "en": [
          "What is the name of the high school basketball team in 'Slam Dunk'?",
          "Shohoku"
        ]
      },
      {
        "ar": [
          "في «One Piece»، ما اسم السفينة الأولى لطاقم قبعة القش قبل «ثاوزند ساني»؟",
          "غوينغ ميري (Going Merry)"
        ],
        "en": [
          "What was the name of the Straw Hats' original pirate ship before the Thousand Sunny?",
          "Going Merry"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "من المبتكر والمؤلف لمانجا «Attack on Titan»؟",
          "هاجيمي إيساياما (Hajime Isayama)"
        ],
        "en": [
          "Who wrote and illustrated the 'Attack on Titan' manga?",
          "Hajime Isayama"
        ]
      },
      {
        "ar": [
          "في أنمي «Jujutsu Kaisen»، ما اسم ملك اللعنات الذي يبتلع يوجي إيتادوري أصابعه؟",
          "ريومين سوكونا"
        ],
        "en": [
          "Who is the King of Curses whose fingers Yuji Itadori swallows in 'Jujutsu Kaisen'?",
          "Ryomen Sukuna"
        ]
      },
      {
        "ar": [
          "في عالم «هجوم العمالقة»، ما أسماء الأسوار الثلاثة التي تحمي البشرية من الداخل للخارج؟",
          "سينا، روز، ماريا"
        ],
        "en": [
          "What are the names of the three concentric walls protecting humanity in 'Attack on Titan'?",
          "Maria, Rose, and Sina"
        ]
      },
      {
        "ar": [
          "من مؤلف مانجا «Dragon Ball» الراحل الذي أثّر في جيل كامل من المانجا؟",
          "أكيرا تورياما"
        ],
        "en": [
          "Who was the legendary creator of 'Dragon Ball'?",
          "Akira Toriyama"
        ]
      },
      {
        "ar": [
          "في أنمي «Code Geass»، ما الاسم الحقيقي لبطل القصة المعروف بـ«زيرو»؟",
          "لولوش لامبيروج (في بريطانيا)"
        ],
        "en": [
          "What is the true identity of 'Zero' in 'Code Geass'?",
          "Lelouch vi Britannia (Lamperouge)"
        ]
      },
      {
        "ar": [
          "ما اسم الأنمي الذي يدور حول العالم الافتراضي والسفر عبر الزمن بالرسائل النصية عبر الميكروويف؟",
          "ستاينز غيت (Steins;Gate)"
        ],
        "en": [
          "Which sci-fi anime centers on sending text messages back in time using a 'PhoneWave'?",
          "Steins;Gate"
        ]
      },
      {
        "ar": [
          "في «Hunter x Hunter»، ما اسم اختبار الطاقة الداخلية الذي يشمل ست فئات مثل التعزيز والتحويل؟",
          "النين (Nen)"
        ],
        "en": [
          "What is the life-energy aura system divided into six categories in 'Hunter x Hunter'?",
          "Nen"
        ]
      },
      {
        "ar": [
          "في أنمي «Death Note»، ما الاسم الحقيقي للمحقق إل (L)؟",
          "إل لوليت (L Lawliet)"
        ],
        "en": [
          "What is L's full real name in 'Death Note'?",
          "L Lawliet"
        ]
      },
      {
        "ar": [
          "ما اسم المانجا التاريخية المظلمة الشهيرة للمؤلف الراحل كينتارو ميورا وبطلها غاتس (Guts)؟",
          "بيرسيرك (Berserk)"
        ],
        "en": [
          "Which dark fantasy manga by Kentaro Miura follows the mercenary Guts?",
          "Berserk"
        ]
      },
      {
        "ar": [
          "في «One Piece»، ما اسم البنت التي تستطيع قراءة أحجار البونيغليف (Poneglyphs)؟",
          "نيكو روبين"
        ],
        "en": [
          "Which member of the Straw Hat crew can read the ancient Poneglyphs?",
          "Nico Robin"
        ]
      },
      {
        "ar": [
          "ما اسم الأنمي التاريخي الذي يتبع الشاب ثورفين في رحلة انتقامه خلال عصر الفايكنغ؟",
          "فينلاند ساغا (Vinland Saga)"
        ],
        "en": [
          "Which historical anime follows young Thorfinn on a quest for vengeance among Vikings?",
          "Vinland Saga"
        ]
      },
      {
        "ar": [
          "في أنمي «My Hero Academia»، ما الاسم الحقيقي للبطل الأول «All Might»؟",
          "توشينوري ياغي"
        ],
        "en": [
          "What is All Might's real name in 'My Hero Academia'?",
          "Toshinori Yagi"
        ]
      },
      {
        "ar": [
          "من هو عضو الفرقة ذو العيون القرمزية الذي يسعى للانتقام لعشيرته في «Hunter x Hunter»؟",
          "كورابيكا"
        ],
        "en": [
          "Who seeks vengeance for the Kurta Clan in 'Hunter x Hunter'?",
          "Kurapika"
        ]
      },
      {
        "ar": [
          "ما اسم فيلم الأنمي الرومانسي الخيالي للمخرج ماكوتو شينكاي عام 2016 الذي يتبادل فيه شابان جسديهما؟",
          "اسمك (Your Name / Kimi no Na wa)"
        ],
        "en": [
          "Which 2016 Makoto Shinkai film features two teenagers mysteriously swapping bodies?",
          "Your Name (Kimi no Na wa)"
        ]
      },
      {
        "ar": [
          "في «Demon Slayer»، ما لقب المحاربين النخبة التسعة في فيلق قتلة الشياطين؟",
          "الهاشيرا (الأعمدة / Hashira)"
        ],
        "en": [
          "What title is given to the nine highest-ranking swordsmen in the Demon Slayer Corps?",
          "Hashira"
        ]
      },
      {
        "ar": [
          "ما اسم المركبة العملاقة (Mecha) التي يقودها شينجي إيكاري في «Neon Genesis Evangelion»؟",
          "إيفا الوحدة 01 (EVA Unit-01)"
        ],
        "en": [
          "Which numbered Eva unit does Shinji Ikari pilot in 'Neon Genesis Evangelion'?",
          "EVA Unit-01"
        ]
      },
      {
        "ar": [
          "من مؤلف مانجا «Hunter x Hunter» و«Yu Yu Hakusho»؟",
          "يوشيهيرو توغاشي"
        ],
        "en": [
          "Who is the mangaka behind both 'Hunter x Hunter' and 'Yu Yu Hakusho'?",
          "Yoshihiro Togashi"
        ]
      },
      {
        "ar": [
          "في أنمي «Mob Psycho 100»، ما الاسم الحقيقي للفتى «موب» ذي القدرات النفسية الهائلة؟",
          "شيغيو كاغياما"
        ],
        "en": [
          "What is Mob's real name in 'Mob Psycho 100'?",
          "Shigeo Kageyama"
        ]
      },
      {
        "ar": [
          "ما اسم أنمي الخيال العلمي الكلاسيكي الصادر عام 1998 عن صائدي الجوائز على متن سفينة «Bebop»؟",
          "كاوبوي بيبوب (Cowboy Bebop)"
        ],
        "en": [
          "Which classic 1998 space-western anime follows bounty hunters Spike Spiegel and Jet Black?",
          "Cowboy Bebop"
        ]
      },
      {
        "ar": [
          "في «Naruto Shippuden»، ما اسم التقنية القتالية المميزة لعين إيتاشي أوتشيها التي تسبب وهماً زمنياً لا يُقاوم؟",
          "تسوكويومي (Tsukuyomi)"
        ],
        "en": [
          "What is Itachi Uchiha's signature genjutsu that traps victims in a 72-hour illusion?",
          "Tsukuyomi"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "في أنمي «Steins;Gate»، ما هي النسبة الرقمية لخط العالم (Divergence Number) الذي يسعى أوكابي للوصول إليه لإنقاذ الجميع؟",
          "1.048596% (خط عالم Steins Gate)"
        ],
        "en": [
          "In 'Steins;Gate', what is the exact divergence number of the Steins Gate worldline?",
          "1.048596"
        ]
      },
      {
        "ar": [
          "من أخرج فيلم الأنمي الفلسفي الكلاسيكي «Akira» الصادر عام 1988؟",
          "كاتسوهيرو أوتومو"
        ],
        "en": [
          "Who directed the landmark 1988 cyberpunk anime film 'Akira'?",
          "Katsuhiro Otomo"
        ]
      },
      {
        "ar": [
          "ما اسم أول مسلسل أنمي ياباني تلفزيوني أسبوعي شهير أُنتج عام 1963 من ابتكار أوسامو تيزوكا؟",
          "أسترو بوي (Astro Boy / Tetsuwan Atom)"
        ],
        "en": [
          "What 1963 Osamu Tezuka series is widely credited as the first major modern TV anime?",
          "Astro Boy"
        ]
      },
      {
        "ar": [
          "في «One Piece»، ما اسم السلاح الأسطوري أو الجزيرة الأخيرة في الغراند لاين التي وصل إليها غول دي روجر؟",
          "لافتيل (Laugh Tale)"
        ],
        "en": [
          "What is the name of the final island at the end of the Grand Line in 'One Piece'?",
          "Laugh Tale"
        ]
      },
      {
        "ar": [
          "في عالم «Monster» للكاتب ناوكي أوراساوا، ما اسم الطبيب الجراح الياباني الذي يطارد يوهان ليبرت؟",
          "الدكتور كينزو تينما"
        ],
        "en": [
          "Who is the Japanese neurosurgeon protagonist hunting Johan Liebert in 'Monster'?",
          "Dr. Kenzo Tenma"
        ]
      },
      {
        "ar": [
          "ما اسم الأستوديو الذي أنتج أنمي «Attack on Titan» في مواسمه الثلاثة الأولى قبل انتقاله إلى MAPPA؟",
          "ويت ستوديو (Wit Studio)"
        ],
        "en": [
          "Which animation studio produced the first three seasons of 'Attack on Titan'?",
          "Wit Studio"
        ]
      },
      {
        "ar": [
          "في «Fullmetal Alchemist: Brotherhood»، ما اسم الشخص الذي ابتكر حجر الفيلسوف في أمستريس والمعروف بـ«الوالد» في الأصل؟",
          "الهومونكولوس الأول (القزم في القارورة / Father)"
        ],
        "en": [
          "What was the main antagonist 'Father' originally called in 'Fullmetal Alchemist: Brotherhood'?",
          "The Dwarf in the Flask (Homunculus)"
        ]
      },
      {
        "ar": [
          "في «Neon Genesis Evangelion»، ما اسم المخرج المبدع الذي ابتكر السلسلة؟",
          "هيدياكي أنو (Hideaki Anno)"
        ],
        "en": [
          "Who created and directed 'Neon Genesis Evangelion'?",
          "Hideaki Anno"
        ]
      },
      {
        "ar": [
          "في أنمي «Death Note»، ما اسم دار الأيتام في إنجلترا التي نشأ فيها إل ونير وميلو؟",
          "دار وامي (Wammy's House)"
        ],
        "en": [
          "What is the name of the English orphanage that raised L, Near, and Mello in 'Death Note'?",
          "Wammy's House"
        ]
      },
      {
        "ar": [
          "في أنمي «Hunter x Hunter»، ما اسم ملك نمل الكيميرا الذي يواجه الرئيس نيتيرو؟",
          "ميرويم (Meruem)"
        ],
        "en": [
          "What is the name of the Chimera Ant King in 'Hunter x Hunter'?",
          "Meruem"
        ]
      },
      {
        "ar": [
          "ما اسم الملحن الياباني الشهير الذي ألّف موسيقى أفلام هاياو ميازاكي مثل «Spirited Away» و«Princess Mononoke»؟",
          "جو هيسايشي (Joe Hisaishi)"
        ],
        "en": [
          "Who composed the iconic soundtracks for almost all of Hayao Miyazaki's Studio Ghibli films?",
          "Joe Hisaishi"
        ]
      },
      {
        "ar": [
          "في «Bleach»، ما اسم التقنية النهائية أو الشكل الأعلى لتحرير سيف الـZanpakuto؟",
          "بانكاي (Bankai)"
        ],
        "en": [
          "What is the second and final upgraded release state of a Zanpakuto in 'Bleach'?",
          "Bankai"
        ]
      },
      {
        "ar": [
          "في «Naruto»، ما اسم القرية المخفية التي ينتمي إليها غارا (Gaara)؟",
          "قرية الرمل المخفية (سوناغاكوري)"
        ],
        "en": [
          "Which hidden village is Gaara the Kazekage of?",
          "Sunagakure (Hidden Sand Village)"
        ]
      },
      {
        "ar": [
          "أي فيلم أنمي أصبح في عام 2020 الأعلى إيراداً في تاريخ شباك التذاكر الياباني متجاوزاً «Spirited Away»؟",
          "قاتل الشياطين: قطار اللانهاية (Mugen Train)"
        ],
        "en": [
          "Which anime film dethroned 'Spirited Away' in 2020 as Japan's highest-grossing film of all time?",
          "Demon Slayer: Mugen Train"
        ]
      },
      {
        "ar": [
          "في «Code Geass»، ما لون عيني لولوش عند تفعيل قوة الغياس؟",
          "الأحمر (مع رمز طائر متوهج)"
        ],
        "en": [
          "What happens to Lelouch's left eye when he activates his Geass?",
          "A glowing red sigil appears"
        ]
      },
      {
        "ar": [
          "في «Cowboy Bebop»، ما اسم سفينة المقاتلة الحمراء الصغيرة التي يقودها سبايك سبيغل؟",
          "سوردفيش 2 (Swordfish II)"
        ],
        "en": [
          "What is the name of Spike Spiegel's red mono-racer spacecraft in 'Cowboy Bebop'?",
          "Swordfish II"
        ]
      },
      {
        "ar": [
          "ما اسم المانجا الكلاسيكية للخيال العلمي للمخرج مامورو أوشي عام 1995 بعنوان «شبح في...»؟",
          "شبح في القوقعة (Ghost in the Shell)"
        ],
        "en": [
          "Which 1995 cyberpunk anime film directed by Mamoru Oshii inspired 'The Matrix'?",
          "Ghost in the Shell"
        ]
      },
      {
        "ar": [
          "في «Dragon Ball»، ما اسم الكوكب الأصلي لشعب الناميك (بيكولو) الذي صُنعت فيه كرات التنين الأولى؟",
          "كوكب ناميك (Planet Namek)"
        ],
        "en": [
          "What is the home planet of Piccolo's race in 'Dragon Ball'?",
          "Planet Namek"
        ]
      },
      {
        "ar": [
          "في أنمي «Frieren: Beyond Journey's End»، كم عاماً استمرت رحلة فريرين مع فرقة البطل هيميل لهزيمة ملك الشياطين؟",
          "10 سنوات"
        ],
        "en": [
          "In 'Frieren: Beyond Journey's End', how many years did Frieren's original party spend defeating the Demon King?",
          "10 years"
        ]
      },
      {
        "ar": [
          "من مؤلف مانجا «Gintama» الكوميدية الشهيرة؟",
          "هيدياكي سوراتشي (Hideaki Sorachi)"
        ],
        "en": [
          "Who created the long-running comedy action manga 'Gintama'?",
          "Hideaki Sorachi"
        ]
      }
    ]
  },
  "tech": {
    "1": [
      {
        "ar": [
          "ما الشركة المصنّعة لهواتف آيفون؟",
          "آبل (Apple)"
        ],
        "en": [
          "Which company manufactures the iPhone?",
          "Apple"
        ]
      },
      {
        "ar": [
          "ما محرك البحث الأكثر استخداماً في العالم؟",
          "غوغل (Google)"
        ],
        "en": [
          "What is the most widely used search engine in the world?",
          "Google"
        ]
      },
      {
        "ar": [
          "ما اسم المساعد الصوتي الشهير في أجهزة آبل؟",
          "سيري (Siri)"
        ],
        "en": [
          "What is the name of Apple's voice assistant?",
          "Siri"
        ]
      },
      {
        "ar": [
          "من مؤسس شبكة فيسبوك (Meta)؟",
          "مارك زوكربيرغ"
        ],
        "en": [
          "Who founded Facebook?",
          "Mark Zuckerberg"
        ]
      },
      {
        "ar": [
          "ما نظام التشغيل الأشهر لأجهزة الحاسوب من شركة مايكروسوفت؟",
          "ويندوز (Windows)"
        ],
        "en": [
          "What is Microsoft's flagship desktop operating system?",
          "Windows"
        ]
      },
      {
        "ar": [
          "ما الاسم الحالي لمنصة التواصل الاجتماعي التي كانت تُعرف سابقاً بـ«تويتر»؟",
          "إكس (X)"
        ],
        "en": [
          "What is the current name of the platform formerly known as Twitter?",
          "X"
        ]
      },
      {
        "ar": [
          "ما تطبيق المراسلة الأخضر المملوك لشركة ميتا؟",
          "واتساب (WhatsApp)"
        ],
        "en": [
          "Which green messaging app is owned by Meta?",
          "WhatsApp"
        ]
      },
      {
        "ar": [
          "ما الشركة الكورية الجنوبية المصنّعة لهواتف غالاكسي؟",
          "سامسونج (Samsung)"
        ],
        "en": [
          "Which company makes Galaxy smartphones?",
          "Samsung"
        ]
      },
      {
        "ar": [
          "ما اسم متصفح الإنترنت الذي طورته شركة غوغل؟",
          "كروم (Google Chrome)"
        ],
        "en": [
          "What is the name of Google's web browser?",
          "Google Chrome"
        ]
      },
      {
        "ar": [
          "من مؤسس شركة مايكروسوفت المشارك مع بول ألين؟",
          "بيل غيتس"
        ],
        "en": [
          "Who co-founded Microsoft alongside Paul Allen?",
          "Bill Gates"
        ]
      },
      {
        "ar": [
          "ما نظام تشغيل هواتف آيفون؟",
          "iOS"
        ],
        "en": [
          "What operating system runs on iPhones?",
          "iOS"
        ]
      },
      {
        "ar": [
          "ما اسم المتجر الرسمي لتطبيقات أندرويد؟",
          "غوغل بلاي (Google Play)"
        ],
        "en": [
          "What is the official app store for Android devices?",
          "Google Play Store"
        ]
      },
      {
        "ar": [
          "ما الجهاز الصغير الذي نحركه باليد للتحكم بالمؤشر على شاشة الحاسوب؟",
          "الفأرة (Mouse)"
        ],
        "en": [
          "What handheld device moves the cursor on a computer screen?",
          "A mouse"
        ]
      },
      {
        "ar": [
          "ما المنصة الأشهر لمشاركة مقاطع الفيديو المملوكة لغوغل؟",
          "يوتيوب (YouTube)"
        ],
        "en": [
          "What is Google's video-sharing platform called?",
          "YouTube"
        ]
      },
      {
        "ar": [
          "ما الاختصار الشائع لتقنية الاتصال اللاسلكي قصيرة المدى بين الأجهزة مثل السماعات؟",
          "بلوتوث (Bluetooth)"
        ],
        "en": [
          "What short-range wireless technology connects headphones to phones?",
          "Bluetooth"
        ]
      },
      {
        "ar": [
          "ما اسم زر لوحة المفاتيح الذي ينشئ مسافة فارغة بين الكلمات؟",
          "مفتاح المسافة (Spacebar)"
        ],
        "en": [
          "What is the longest key on a standard keyboard used to insert spaces?",
          "The spacebar"
        ]
      },
      {
        "ar": [
          "ما الشركة التي تملك منصة «إنستغرام»؟",
          "ميتا (Meta)"
        ],
        "en": [
          "Which parent company owns Instagram?",
          "Meta"
        ]
      },
      {
        "ar": [
          "ما الرمز الذي يُستخدم في عناوين البريد الإلكتروني قبل اسم النطاق؟",
          "@ (علامة آت)"
        ],
        "en": [
          "What symbol is used in every email address to separate the user and domain?",
          "The @ symbol"
        ]
      },
      {
        "ar": [
          "ما اسم السيارة الكهربائية الشهيرة التي يرأسها إيلون ماسك؟",
          "تسلا (Tesla)"
        ],
        "en": [
          "Which electric car company is led by Elon Musk?",
          "Tesla"
        ]
      },
      {
        "ar": [
          "ما اسم منصة البث المباشر للألعاب الأشهر المملوكة لأمازون؟",
          "تويتش (Twitch)"
        ],
        "en": [
          "What is Amazon's popular live-streaming platform for gamers?",
          "Twitch"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ماذا يعني اختصار AI في عالم التكنولوجيا؟",
          "الذكاء الاصطناعي (Artificial Intelligence)"
        ],
        "en": [
          "What does the tech acronym AI stand for?",
          "Artificial Intelligence"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار WWW في عناوين الإنترنت؟",
          "الشبكة العنكبوتية العالمية (World Wide Web)"
        ],
        "en": [
          "What does WWW stand for in web addresses?",
          "World Wide Web"
        ]
      },
      {
        "ar": [
          "كم بت (Bit) يوجد في البايت (Byte) الواحد؟",
          "8 بت"
        ],
        "en": [
          "How many bits are in one byte?",
          "8"
        ]
      },
      {
        "ar": [
          "ما اسم نظام التشغيل مفتوح المصدر الذي يتخذ البطريق شعاراً له؟",
          "لينكس (Linux)"
        ],
        "en": [
          "Which open-source operating system has a penguin named Tux as its mascot?",
          "Linux"
        ]
      },
      {
        "ar": [
          "ما الشركة التي طورت روبوت الدردشة الشهير ChatGPT؟",
          "OpenAI"
        ],
        "en": [
          "Which company created ChatGPT?",
          "OpenAI"
        ]
      },
      {
        "ar": [
          "في أي عام أُطلق أول هاتف آيفون من شركة آبل؟",
          "2007"
        ],
        "en": [
          "In what year was the very first iPhone released?",
          "2007"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار CPU؟",
          "وحدة المعالجة المركزية (Central Processing Unit)"
        ],
        "en": [
          "What does CPU stand for?",
          "Central Processing Unit"
        ]
      },
      {
        "ar": [
          "ما لغة البرمجة الشهيرة التي تحمل اسم نوع من الأفاعي؟",
          "بايثون (Python)"
        ],
        "en": [
          "Which popular programming language is named after a comedy group (and shares a name with a snake)?",
          "Python"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار USB؟",
          "الناقل التسلسلي العالمي (Universal Serial Bus)"
        ],
        "en": [
          "What does USB stand for?",
          "Universal Serial Bus"
        ]
      },
      {
        "ar": [
          "ما أول عملة رقمية مشفرة في العالم ظهرت عام 2009؟",
          "بيتكوين (Bitcoin)"
        ],
        "en": [
          "What was the world's first decentralized cryptocurrency, launched in 2009?",
          "Bitcoin"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار PDF؟",
          "تنسيق المستندات المحمولة (Portable Document Format)"
        ],
        "en": [
          "What does PDF stand for?",
          "Portable Document Format"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار GPS؟",
          "نظام تحديد المواقع العالمي (Global Positioning System)"
        ],
        "en": [
          "What does GPS stand for?",
          "Global Positioning System"
        ]
      },
      {
        "ar": [
          "ما اسم لغة ترميز النصوص التشعبية الأساسية لبناء صفحات الويب؟",
          "HTML"
        ],
        "en": [
          "What markup language is the standard backbone of every web page?",
          "HTML"
        ]
      },
      {
        "ar": [
          "من مؤسس شركة أمازون؟",
          "جيف بيزوس"
        ],
        "en": [
          "Who founded Amazon?",
          "Jeff Bezos"
        ]
      },
      {
        "ar": [
          "ما الجهاز الشبكي الذي يوجّه حزم البيانات ويربط شبكتك المنزلية بالإنترنت؟",
          "الراوتر (الموجّه / Router)"
        ],
        "en": [
          "What networking device forwards data packets and connects your home to the internet?",
          "A router"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار Wi-Fi؟ (أو لأي غرض يُستخدم)",
          "الشبكة المحلية اللاسلكية (Wireless Networking)"
        ],
        "en": [
          "What is Wi-Fi used for?",
          "Wireless local area networking"
        ]
      },
      {
        "ar": [
          "ما اسم وضع التصفح الذي لا يحفظ سجل المواقع في متصفح كروم؟",
          "التصفح المتخفي (Incognito Mode)"
        ],
        "en": [
          "What is Chrome's private browsing mode called?",
          "Incognito mode"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار QR في رموز QR Code؟",
          "الاستجابة السريعة (Quick Response)"
        ],
        "en": [
          "What does QR stand for in QR code?",
          "Quick Response"
        ]
      },
      {
        "ar": [
          "ما الشركة التي تملك نظام التشغيل أندرويد (Android)؟",
          "غوغل (Google)"
        ],
        "en": [
          "Which company owns and develops the Android operating system?",
          "Google"
        ]
      },
      {
        "ar": [
          "ما الاختصار المستخدم لوصف بطاقة الرسوميات ومعالجتها؟",
          "GPU (وحدة معالجة الرسوميات)"
        ],
        "en": [
          "What does GPU stand for?",
          "Graphics Processing Unit"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "كم بايت يوجد في الكيلوبايت بالنظام الثنائي (KiB)؟",
          "1024 بايت"
        ],
        "en": [
          "How many bytes are in a binary kibibyte (KiB)?",
          "1024"
        ]
      },
      {
        "ar": [
          "في أي عام تأسست شركة غوغل؟",
          "1998"
        ],
        "en": [
          "In what year was Google founded?",
          "1998"
        ]
      },
      {
        "ar": [
          "في أي عام أُطلق موقع يوتيوب؟",
          "2005"
        ],
        "en": [
          "In what year was YouTube launched?",
          "2005"
        ]
      },
      {
        "ar": [
          "ما اسم نظام التحكم بالإصدارات (Version Control) الأشهر الذي ابتكره لينوس تورفالدس؟",
          "غيت (Git)"
        ],
        "en": [
          "What popular version-control system was created by Linus Torvalds?",
          "Git"
        ]
      },
      {
        "ar": [
          "ماذا تعني لغة CSS في تطوير الويب؟",
          "أوراق الأنماط المتتالية (Cascading Style Sheets)"
        ],
        "en": [
          "What does CSS stand for in web development?",
          "Cascading Style Sheets"
        ]
      },
      {
        "ar": [
          "ما البروتوكول الآمن الذي يضيف التشفير إلى بروتوكول تصفح الويب HTTP؟",
          "HTTPS"
        ],
        "en": [
          "What secure protocol adds SSL/TLS encryption to standard HTTP?",
          "HTTPS"
        ]
      },
      {
        "ar": [
          "ما اللغة القياسية المستخدمة للاستعلام عن قواعد البيانات العلائقية وإدارتها؟",
          "SQL"
        ],
        "en": [
          "What standard language is used to query and manage relational databases?",
          "SQL"
        ]
      },
      {
        "ar": [
          "ما نوع الذاكرة في الحاسوب التي تفقد محتواها فور انقطاع الكهرباء؟",
          "RAM (ذاكرة الوصول العشوائي)"
        ],
        "en": [
          "Which type of computer memory is volatile and loses data when powered off?",
          "RAM"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار IoT؟",
          "إنترنت الأشياء (Internet of Things)"
        ],
        "en": [
          "What does IoT stand for?",
          "Internet of Things"
        ]
      },
      {
        "ar": [
          "من شارك لاري بيج في تأسيس شركة غوغل؟",
          "سيرجي برين"
        ],
        "en": [
          "Who co-founded Google alongside Larry Page?",
          "Sergey Brin"
        ]
      },
      {
        "ar": [
          "من الشركة المنافسة لإنتل في صناعة المعالجات والتي تنتج سلسلة Ryzen؟",
          "AMD"
        ],
        "en": [
          "Which rival to Intel manufactures Ryzen processors?",
          "AMD"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار URL؟",
          "محدد موقع الموارد الموحد (Uniform Resource Locator)"
        ],
        "en": [
          "What does URL stand for?",
          "Uniform Resource Locator"
        ]
      },
      {
        "ar": [
          "ما اسم المنفذ أو التقنية الحديثة السريعة التي تنقل البيانات والشحن والفيديو بكابل واحد على شكل بيضاوي متماثل؟",
          "USB-C"
        ],
        "en": [
          "Which reversible oval-shaped USB connector supports power, data, and video?",
          "USB-C"
        ]
      },
      {
        "ar": [
          "ما اسم لغة البرمجة الأساسية التي تعمل داخل متصفحات الويب لجعل الصفحات تفاعلية؟",
          "جافا سكريبت (JavaScript)"
        ],
        "en": [
          "Which programming language runs natively in web browsers to make pages interactive?",
          "JavaScript"
        ]
      },
      {
        "ar": [
          "ما اسم الشركة التي طورت معمارية الرقائق المستخدمة في معظم الهواتف الذكية (وليس تصنيعها بنفسها)؟",
          "آرم (ARM)"
        ],
        "en": [
          "Which British company designs the chip architecture used in almost all smartphones?",
          "ARM"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار SSD في وحدات التخزين الحديثة؟",
          "محرك الأقراص ذو الحالة الصلبة (Solid State Drive)"
        ],
        "en": [
          "What does SSD stand for in computer storage?",
          "Solid State Drive"
        ]
      },
      {
        "ar": [
          "من شارك ستيف جوبز في تأسيس شركة آبل وبنى أول لوحة لحاسوب Apple I؟",
          "ستيف وزنياك"
        ],
        "en": [
          "Who co-founded Apple with Steve Jobs and engineered the Apple I?",
          "Steve Wozniak"
        ]
      },
      {
        "ar": [
          "ما نظام الأرقام الذي يعتمد عليه الحاسوب داخلياً والمكوّن من 0 و1 فقط؟",
          "النظام الثنائي (Binary)"
        ],
        "en": [
          "What base-2 number system do computers use at the hardware level?",
          "Binary"
        ]
      },
      {
        "ar": [
          "ما اسم البروتوكول الذي يترجم أسماء النطاقات مثل google.com إلى عناوين IP رقمية؟",
          "DNS (نظام أسماء النطاقات)"
        ],
        "en": [
          "What system translates human-readable domain names into IP addresses?",
          "DNS (Domain Name System)"
        ]
      },
      {
        "ar": [
          "ما اسم الشاشة ذات الدقة البالغة 3840 × 2160 بكسل؟",
          "4K (UHD)"
        ],
        "en": [
          "What resolution standard corresponds to 3840 × 2160 pixels?",
          "4K (Ultra HD)"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "من مخترع الشبكة العنكبوتية العالمية (World Wide Web) عام 1989 في CERN؟",
          "تيم بيرنرز لي (Tim Berners-Lee)"
        ],
        "en": [
          "Who invented the World Wide Web at CERN in 1989?",
          "Tim Berners-Lee"
        ]
      },
      {
        "ar": [
          "ما اسم المعمارية العصبية المعتمدة على آلية الانتباه التي نشرتها غوغل عام 2017 وقادت ثورة النماذج اللغوية؟",
          "ترانسفورمر (Transformer)"
        ],
        "en": [
          "What 2017 Google neural network architecture powers modern LLMs like GPT?",
          "The Transformer"
        ]
      },
      {
        "ar": [
          "من مبتكر لغة البرمجة بايثون (Python)؟",
          "غيدو فان روسم (Guido van Rossum)"
        ],
        "en": [
          "Who created the Python programming language?",
          "Guido van Rossum"
        ]
      },
      {
        "ar": [
          "كم عدد البتات في عنوان IPv4، وكم في عنوان IPv6؟",
          "32 بت لـ IPv4 و128 بت لـ IPv6"
        ],
        "en": [
          "How many bits are in an IPv4 address versus an IPv6 address?",
          "32 bits (IPv4) and 128 bits (IPv6)"
        ]
      },
      {
        "ar": [
          "ما رقم المنفذ القياسي (Port) لبروتوكول الويب المشفر HTTPS؟",
          "443"
        ],
        "en": [
          "What is the standard TCP port number for HTTPS?",
          "443"
        ]
      },
      {
        "ar": [
          "ما اسم أول حاسوب إلكتروني رقمي عام الأغراض أُعلن عنه عام 1946 في جامعة بنسلفانيا؟",
          "إينياك (ENIAC)"
        ],
        "en": [
          "What was the name of the 1946 general-purpose electronic computer built at UPenn?",
          "ENIAC"
        ]
      },
      {
        "ar": [
          "ما اسم الحاسوب الفائق من شركة IBM الذي هزم بطل العالم في الشطرنج غاري كاسباروف عام 1997؟",
          "ديب بلو (Deep Blue)"
        ],
        "en": [
          "What IBM supercomputer defeated chess world champion Garry Kasparov in 1997?",
          "Deep Blue"
        ]
      },
      {
        "ar": [
          "ما اسم البروتوكول الذي يوزع عناوين IP تلقائياً على الأجهزة المتصلة بالشبكة؟",
          "DHCP"
        ],
        "en": [
          "Which network protocol automatically assigns IP addresses to devices?",
          "DHCP"
        ]
      },
      {
        "ar": [
          "ماذا يعني اختصار API في البرمجة؟",
          "واجهة برمجة التطبيقات (Application Programming Interface)"
        ],
        "en": [
          "What does API stand for in software engineering?",
          "Application Programming Interface"
        ]
      },
      {
        "ar": [
          "من مبتكر نواة نظام التشغيل لينكس (Linux Kernel) عام 1991؟",
          "لينوس تورفالدس (Linus Torvalds)"
        ],
        "en": [
          "Who created the Linux kernel in 1991?",
          "Linus Torvalds"
        ]
      },
      {
        "ar": [
          "ما نظام الملفات الافتراضي الحديث المستخدم في أنظمة ويندوز؟",
          "NTFS"
        ],
        "en": [
          "What is the default modern file system used by Windows?",
          "NTFS"
        ]
      },
      {
        "ar": [
          "ما اسم أول رسالة أُرسلت عبر شبكة ARPANET عام 1969 قبل أن ينهار النظام بعد حرفين فقط؟",
          "LO (من كلمة LOGIN)"
        ],
        "en": [
          "What two letters were transmitted in the very first ARPANET message before it crashed?",
          "LO (attempted LOGIN)"
        ]
      },
      {
        "ar": [
          "ما اسم المبرمجة البريطانية في القرن التاسع عشر التي تُعد أول مبرمجة حاسوب في التاريخ؟",
          "آدا لوفلايس (Ada Lovelace)"
        ],
        "en": [
          "Which 19th-century mathematician is widely considered the world's first computer programmer?",
          "Ada Lovelace"
        ]
      },
      {
        "ar": [
          "في لغة C وC++، ما اسم المؤشر الذي يخزن عنواناً في الذاكرة لا يشير إلى أي كائن صالح؟",
          "NULL / nullptr"
        ],
        "en": [
          "In C/C++, what pointer value represents pointing to nothing?",
          "NULL / nullptr"
        ]
      },
      {
        "ar": [
          "ما التعقيد الزمني (Big O) لخوارزمية البحث الثنائي (Binary Search) في مصفوفة مرتبة؟",
          "O(log n)"
        ],
        "en": [
          "What is the time complexity of Binary Search on a sorted array?",
          "O(log n)"
        ]
      },
      {
        "ar": [
          "ما اسم الاختبار الذي اقترحه آلان تورينغ عام 1950 لقياس قدرة الآلة على إظهار سلوك ذكي لا يُميَّز عن الإنسان؟",
          "اختبار تورينغ (Turing Test)"
        ],
        "en": [
          "What 1950 test evaluates a machine's ability to exhibit human-like intelligence?",
          "The Turing Test"
        ]
      },
      {
        "ar": [
          "ما رقم المنفذ القياسي لبروتوكول الاتصال الآمن SSH؟",
          "22"
        ],
        "en": [
          "What is the default TCP port number for SSH?",
          "22"
        ]
      },
      {
        "ar": [
          "ما اسم لغة البرمجة التي طورتها شركة جيت برينز (JetBrains) وأصبحت اللغة الرسمية المفضلة لتطبيقات أندرويد؟",
          "كوتلن (Kotlin)"
        ],
        "en": [
          "Which JetBrains-created language is Google's preferred language for Android development?",
          "Kotlin"
        ]
      },
      {
        "ar": [
          "ما اسم القانون الذي ينص على أن عدد الترانزستورات في الدوائر المتكاملة يتضاعف تقريباً كل عامين؟",
          "قانون مور (Moore's Law)"
        ],
        "en": [
          "What observation states that transistor density on microchips doubles roughly every two years?",
          "Moore's Law"
        ]
      },
      {
        "ar": [
          "ما اسم خوارزمية التوافق اللامركزية التي تعتمد عليها عملة بيتكوين للتحقق من المعاملات؟",
          "إثبات العمل (Proof of Work)"
        ],
        "en": [
          "Which consensus mechanism does Bitcoin use to validate transactions?",
          "Proof of Work"
        ]
      }
    ]
  },
  "cars": {
    "1": [
      {
        "ar": [
          "من أي بلد تنحدر شركة السيارات الشهيرة «تويوتا» (Toyota)؟",
          "اليابان"
        ],
        "en": [
          "Which country is the automaker Toyota from?",
          "Japan"
        ]
      },
      {
        "ar": [
          "ما العلامة التجارية الإيطالية الفاخرة التي يتخذ شعارها حصاناً أسود واثباً على خلفية صفراء؟",
          "فيراري (Ferrari)"
        ],
        "en": [
          "Which Italian sports car brand has a prancing black horse on a yellow shield as its logo?",
          "Ferrari"
        ]
      },
      {
        "ar": [
          "ما اسم شركة السيارات الكهربائية التي يرأسها إيلون ماسك؟",
          "تسلا (Tesla)"
        ],
        "en": [
          "Which electric vehicle manufacturer is led by Elon Musk?",
          "Tesla"
        ]
      },
      {
        "ar": [
          "ما عدد الحلقات المتشابكة في شعار شركة «أودي» (Audi) الألمانية؟",
          "4 حلقات"
        ],
        "en": [
          "How many interlocking rings are in the Audi logo?",
          "4"
        ]
      },
      {
        "ar": [
          "من أي بلد تنحدر شركة «بي إم دبليو» (BMW) و«مرسيدس-بنز»؟",
          "ألمانيا"
        ],
        "en": [
          "Which country is home to both BMW and Mercedes-Benz?",
          "Germany"
        ]
      },
      {
        "ar": [
          "ما نوع الوقود الذي تستخدمه السيارات الكهربائية بالكامل بدلاً من البنزين؟",
          "الكهرباء (البطاريات)"
        ],
        "en": [
          "What powers a pure battery electric vehicle (BEV) instead of gasoline?",
          "Electricity"
        ]
      },
      {
        "ar": [
          "ما اسم الشركة الإيطالية التي تتخذ ثوراً هائجاً شعاراً لها؟",
          "لامبورغيني (Lamborghini)"
        ],
        "en": [
          "Which Italian supercar maker features a charging bull on its emblem?",
          "Lamborghini"
        ]
      },
      {
        "ar": [
          "ما اسم السيارة الرياضية الأمريكية الشهيرة من فورد التي يتخذ شعارها حصاناً يركض؟",
          "فورد موستانغ (Mustang)"
        ],
        "en": [
          "Which iconic Ford muscle car features a galloping horse logo?",
          "Ford Mustang"
        ]
      },
      {
        "ar": [
          "أي سيارة يابانية اقتصادية من تويوتا تُعد الأكثر مبيعاً في تاريخ السيارات بأكثر من 50 مليون سيارة؟",
          "تويوتا كورولا (Corolla)"
        ],
        "en": [
          "Which Toyota model is the best-selling car nameplate in history with over 50 million sold?",
          "Toyota Corolla"
        ]
      },
      {
        "ar": [
          "ما اللون التقليدي الأشهر الذي اشتهرت به سيارات فيراري في السباقات؟",
          "الأحمر (Rosso Corsa)"
        ],
        "en": [
          "What color is Ferrari most famously associated with?",
          "Red"
        ]
      },
      {
        "ar": [
          "ما اسم الشركة الكورية الجنوبية المصنّعة لسيارات «سوناتا» و«إلنترا»؟",
          "هيونداي (Hyundai)"
        ],
        "en": [
          "Which South Korean automaker produces the Sonata and Elantra?",
          "Hyundai"
        ]
      },
      {
        "ar": [
          "ما اسم الشركة الأمريكية التي أسسها هنري فورد واشتهرت بإنتاج موديل T؟",
          "فورد (Ford)"
        ],
        "en": [
          "Which automaker did Henry Ford found in 1903?",
          "Ford"
        ]
      },
      {
        "ar": [
          "ما اسم سلسلة سباقات السيارات الأسرع والأشهر في العالم بمقعد واحد وعجلات مكشوفة؟",
          "فورمولا 1 (Formula 1)"
        ],
        "en": [
          "What is the highest class of international single-seater auto racing?",
          "Formula 1"
        ]
      },
      {
        "ar": [
          "أي مكون في السيارة يُستخدم لإيقافها عبر الضغط على الأقراص أو الأسطوانات؟",
          "المكابح (الفرامل)"
        ],
        "en": [
          "What system slows or stops a car using friction against rotors or drums?",
          "Brakes"
        ]
      },
      {
        "ar": [
          "ما اسم المكون الدائري الذي يستخدمه السائق لتوجيه السيارة يميناً ويساراً؟",
          "عجلة القيادة (المقود / الدركسون)"
        ],
        "en": [
          "What does the driver turn to steer a car?",
          "The steering wheel"
        ]
      },
      {
        "ar": [
          "من أي بلد تنحدر شركة «رولز رويس» (Rolls-Royce) الفاخرة؟",
          "المملكة المتحدة (بريطانيا)"
        ],
        "en": [
          "Which country is luxury automaker Rolls-Royce originally from?",
          "The United Kingdom (England)"
        ]
      },
      {
        "ar": [
          "ما اسم سيارة الجيب الوعرة الشهيرة من شركة مرسيدس ذات الشكل الصندوقي؟",
          "جي كلاس (G-Class / G-Wagon)"
        ],
        "en": [
          "What is Mercedes-Benz's iconic boxy luxury off-road SUV called?",
          "G-Class (G-Wagon)"
        ]
      },
      {
        "ar": [
          "ما اسم نظام الدفع الذي يرسل قوة المحرك إلى العجلات الأربع جميعاً؟",
          "الدفع الرباعي (AWD / 4WD)"
        ],
        "en": [
          "What drivetrain sends engine power to all four wheels?",
          "All-Wheel Drive / Four-Wheel Drive"
        ]
      },
      {
        "ar": [
          "ما اسم الشركة اليابانية المصنّعة لسيارة «سيفيك» (Civic) و«أكورد» (Accord)؟",
          "هوندا (Honda)"
        ],
        "en": [
          "Which Japanese automaker builds the Civic and Accord?",
          "Honda"
        ]
      },
      {
        "ar": [
          "ما اسم السيارة الأيقونية الصغيرة من فولكس فاجن التي شُبّه شكلها بالخنفساء؟",
          "بيتل (Beetle / الخنفساء)"
        ],
        "en": [
          "What classic Volkswagen car was nicknamed after an insect due to its rounded shape?",
          "The Beetle"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ماذا تعني حروف BMW باللغة العربية (أو الإنجليزية)؟",
          "مصانع بافاريا للمحركات (Bavarian Motor Works)"
        ],
        "en": [
          "What does the acronym BMW stand for in English?",
          "Bavarian Motor Works"
        ]
      },
      {
        "ar": [
          "من أي بلد تنحدر شركة «فولفو» (Volvo) الشهيرة بمعايير السلامة؟",
          "السويد"
        ],
        "en": [
          "Which country is safety-focused automaker Volvo from?",
          "Sweden"
        ]
      },
      {
        "ar": [
          "ما اسم سيارة الدفع الرباعي اليابانية الأسطورية من تويوتا المشهورة في صحاري الخليج؟",
          "لاند كروزر (Land Cruiser)"
        ],
        "en": [
          "Which rugged Toyota SUV has been a desert icon across the Gulf for decades?",
          "Land Cruiser"
        ]
      },
      {
        "ar": [
          "ما اسم الطراز الرياضي الأشهر والأطول عمراً من شركة بورش الألمانية؟",
          "بورش 911"
        ],
        "en": [
          "What is Porsche's most iconic, long-running rear-engine sports car model?",
          "Porsche 911"
        ]
      },
      {
        "ar": [
          "ما اسم أول سيارة خارقة من بوغاتي كسرت حاجز 400 كم/س في العصر الحديث؟",
          "بوغاتي فيرون (Veyron)"
        ],
        "en": [
          "Which Bugatti hypercar famously broke the 400 km/h (250 mph) barrier in 2005?",
          "Bugatti Veyron"
        ]
      },
      {
        "ar": [
          "من الشركة المصنّعة لسيارة «باترول» (Patrol) و«GT-R» الأسطورية؟",
          "نيسان (Nissan)"
        ],
        "en": [
          "Which Japanese automaker makes both the Patrol SUV and the GT-R sports car?",
          "Nissan"
        ]
      },
      {
        "ar": [
          "ما اسم السائقين اللذين يتقاسمان الرقم القياسي بـ7 ألقاب عالم في الفورمولا 1؟",
          "مايكل شوماخر ولويس هاميلتون"
        ],
        "en": [
          "Which two drivers hold the joint record of 7 Formula 1 World Championships?",
          "Michael Schumacher and Lewis Hamilton"
        ]
      },
      {
        "ar": [
          "في أي مدينة ألمانية يقع المقر الرئيسي ومتحف شركة بورش؟",
          "شتوتغارت (Stuttgart)"
        ],
        "en": [
          "In which German city are both Porsche and Mercedes-Benz headquartered?",
          "Stuttgart"
        ]
      },
      {
        "ar": [
          "ما اسم السيارة الإنجليزية التي اشتهر بقيادتها العميل السري جيمس بوند في «Goldfinger»؟",
          "أستون مارتن DB5"
        ],
        "en": [
          "Which British luxury car brand is famously driven by James Bond?",
          "Aston Martin (DB5)"
        ]
      },
      {
        "ar": [
          "ما اسم التقنية التي تجعل السيارة تجمع بين محرك بنزين ومحرك كهربائي في آنٍ واحد؟",
          "السيارة الهجينة (Hybrid)"
        ],
        "en": [
          "What do you call a car that combines both an internal combustion engine and an electric motor?",
          "A hybrid"
        ]
      },
      {
        "ar": [
          "ما اسم الشركة الإيطالية التي أسسها فيروتشيو لامبورغيني بعدما بدأ بصناعة الجرارات الزراعية؟",
          "لامبورغيني (Lamborghini)"
        ],
        "en": [
          "Which supercar founder originally built farm tractors before challenging Ferrari?",
          "Ferruccio Lamborghini"
        ]
      },
      {
        "ar": [
          "في عالم السيارات، ماذا يعني اختصار RPM في عداد المحرك؟",
          "عدد دورات المحرك في الدقيقة (Revolutions Per Minute)"
        ],
        "en": [
          "On a car's tachometer, what does RPM stand for?",
          "Revolutions Per Minute"
        ]
      },
      {
        "ar": [
          "ما اسم أول سيارة هجينة أنتجتها تويوتا بكميات تجارية كبيرة عام 1997؟",
          "تويوتا بريوس (Prius)"
        ],
        "en": [
          "What was the world's first mass-produced hybrid car, launched by Toyota in 1997?",
          "Toyota Prius"
        ]
      },
      {
        "ar": [
          "ما اسم سيارة العضلات الأمريكية الشهيرة من شيفروليه التي ظهرت في أفلام Transformers باسم «بامبلبي»؟",
          "شيفروليه كامارو (Camaro)"
        ],
        "en": [
          "Which Chevrolet muscle car transformed into Bumblebee in the 'Transformers' movies?",
          "Chevrolet Camaro"
        ]
      },
      {
        "ar": [
          "ما اسم الإمارة الأوروبية الصغيرة التي تستضيف أشهر سباق شوارع في الفورمولا 1؟",
          "موناكو"
        ],
        "en": [
          "Which tiny principality hosts Formula 1's most famous street race?",
          "Monaco"
        ]
      },
      {
        "ar": [
          "ما اسم الجهاز في المحرك الذي يستخدم غازات العادم لتدوير توربين وضخ هواء أكثر للمحرك لزيادة القوة؟",
          "التوربو (الشاحن التوربيني / Turbocharger)"
        ],
        "en": [
          "What forced-induction device uses exhaust gases to spin a turbine and boost engine power?",
          "A turbocharger"
        ]
      },
      {
        "ar": [
          "ما اسم الشركة الأمريكية المصنّعة لسيارات «تشالنجر» و«تشارجر»؟",
          "دودج (Dodge)"
        ],
        "en": [
          "Which American automaker builds the Charger and Challenger?",
          "Dodge"
        ]
      },
      {
        "ar": [
          "ماذا تعني حروف SUV في تصنيف السيارات؟",
          "سيارة رياضية متعددة الاستخدامات (Sport Utility Vehicle)"
        ],
        "en": [
          "What does the vehicle class acronym SUV stand for?",
          "Sport Utility Vehicle"
        ]
      },
      {
        "ar": [
          "في أي دولة تقع حلبة «سيلفرستون» التاريخية التي استضافت أول سباق فورمولا 1 عام 1950؟",
          "المملكة المتحدة (إنجلترا)"
        ],
        "en": [
          "In which country is the historic Silverstone Circuit located?",
          "The United Kingdom (England)"
        ]
      },
      {
        "ar": [
          "ما اسم التعديل الرياضي الرسمي لشركة مرسيدس-بنز؟",
          "إيه إم جي (AMG)"
        ],
        "en": [
          "What is the three-letter high-performance division of Mercedes-Benz?",
          "AMG"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "ماذا تعني كلمة «فولكس فاجن» (Volkswagen) باللغة الألمانية؟",
          "سيارة الشعب"
        ],
        "en": [
          "What does the German name 'Volkswagen' literally translate to in English?",
          "People's car"
        ]
      },
      {
        "ar": [
          "ما اسم الحلبة الألمانية الأسطورية الشهيرة بـ«الجحيم الأخضر» في سباقات السيارات واختبارات السرعة؟",
          "نوربورغرينغ (Nürburgring Nordschleife)"
        ],
        "en": [
          "Which legendary German racetrack is nicknamed 'The Green Hell'?",
          "The Nürburgring (Nordschleife)"
        ]
      },
      {
        "ar": [
          "ما اسم الحلبة البحرينية الدولية التي استضافت أول سباق فورمولا 1 في الشرق الأوسط عام 2004؟",
          "حلبة البحرين الدولية (الصخير)"
        ],
        "en": [
          "Which circuit hosted the first-ever Formula 1 Grand Prix in the Middle East in 2004?",
          "Bahrain International Circuit (Sakhir)"
        ]
      },
      {
        "ar": [
          "ما اسم سباق التحمل الفرنسي الأسطوري الذي يستمر 24 ساعة متواصلة كل عام؟",
          "لو مان 24 ساعة (24 Hours of Le Mans)"
        ],
        "en": [
          "What famous French endurance race runs continuously for 24 hours?",
          "24 Hours of Le Mans"
        ]
      },
      {
        "ar": [
          "ما اسم السيارة البريطانية الخارقة ذات الثلاثة مقاعد (السائق في المنتصف) من التسعينيات التي كانت الأسرع عالمياً آنذاك؟",
          "ماكلارين F1"
        ],
        "en": [
          "Which iconic 1990s British supercar featured a central driver's seat flanked by two passenger seats?",
          "McLaren F1"
        ]
      },
      {
        "ar": [
          "في محركات البنزين، ما المكون الذي يطلق شرارة كهربائية لإشعال خليط الهواء والوقود؟",
          "شمعة الاحتراق (البواجي / Spark Plug)"
        ],
        "en": [
          "What component in a gasoline engine creates the spark to ignite the air-fuel mixture?",
          "Spark plug"
        ]
      },
      {
        "ar": [
          "ما اسم الشركة السويدية الصغيرة الشهيرة بصناعة أسرع سيارات الهايبركار مثل «Agera» و«Jesko»؟",
          "كوينيجسيغ (Koenigsegg)"
        ],
        "en": [
          "Which Swedish hypercar manufacturer builds the Agera and Jesko?",
          "Koenigsegg"
        ]
      },
      {
        "ar": [
          "في الفورمولا 1، ما اسم الجهاز أو القوس الواقي من التيتانيوم فوق قمرة السائق لحماية رأسه؟",
          "الهالو (Halo)"
        ],
        "en": [
          "What titanium cockpit protection bar sits above the driver's head in modern Formula 1 cars?",
          "The Halo"
        ]
      },
      {
        "ar": [
          "ما اسم النظام الميكانيكي الذي يمنع انغلاق العجلات أثناء الفرملة الشديدة للحفاظ على التوجيه؟",
          "ABS (نظام منع انغلاق المكابح)"
        ],
        "en": [
          "What safety acronym stands for Anti-lock Braking System?",
          "ABS"
        ]
      },
      {
        "ar": [
          "من مؤسس شركة فيراري الإيطالية؟",
          "إنزو فيراري"
        ],
        "en": [
          "Who founded the Ferrari automotive company?",
          "Enzo Ferrari"
        ]
      },
      {
        "ar": [
          "ما اسم السيارة الرياضية اليابانية الأسطورية من تويوتا المزودة بمحرك 2JZ الشهير؟",
          "تويوتا سوبرا (Supra)"
        ],
        "en": [
          "Which iconic Toyota sports car of the 1990s is famed for its 2JZ engine?",
          "Toyota Supra"
        ]
      },
      {
        "ar": [
          "من أي بلد تنحدر شركة «بوغاتي» (Bugatti) تاريخياً وأين يقع مصنعها الحالي في مولشيم؟",
          "فرنسا"
        ],
        "en": [
          "In which country is Bugatti's factory in Molsheim located?",
          "France"
        ]
      },
      {
        "ar": [
          "ما اسم التمثال الصغير الفضي لامرأة تميل للأمام على مقدمة سيارات رولز رويس؟",
          "روح النشوة (Spirit of Ecstasy)"
        ],
        "en": [
          "What is the name of the hood ornament figurine on a Rolls-Royce?",
          "Spirit of Ecstasy"
        ]
      },
      {
        "ar": [
          "ما اسم سائق الفورمولا 1 الهولندي الذي فاز بأربع بطولات عالم متتالية من 2021 إلى 2024؟",
          "ماكس فيرستابين"
        ],
        "en": [
          "Which Dutch driver won four consecutive F1 World Championships from 2021 to 2024?",
          "Max Verstappen"
        ]
      },
      {
        "ar": [
          "ما اسم أول طراز سيارات أنتجته شركة لامبورغيني واعتبرته الصحافة أول «سوبركار» بمحرك وسطي في التاريخ عام 1966؟",
          "لامبورغيني ميورا (Miura)"
        ],
        "en": [
          "Which 1966 Lamborghini is widely regarded as the first mid-engine supercar?",
          "Lamborghini Miura"
        ]
      },
      {
        "ar": [
          "ما معنى اختصار GT الشائع في أسماء السيارات الرياضية مثل Ford GT؟",
          "جران توريزمو (Grand Tourer)"
        ],
        "en": [
          "In car naming, what does 'GT' stand for?",
          "Grand Tourer (Gran Turismo)"
        ]
      },
      {
        "ar": [
          "أي شركة يابانية استخدمت محرك فانكل الدوار (Rotary Engine) في سيارتها الشهيرة RX-7؟",
          "مازدا (Mazda)"
        ],
        "en": [
          "Which Japanese automaker famously used the Wankel rotary engine in the RX-7?",
          "Mazda"
        ]
      },
      {
        "ar": [
          "في سباقات الفورمولا 1، ما اسم النظام الذي يفتح الجناح الخلفي لتقليل السحب وزيادة السرعة عند التجاوز؟",
          "DRS (نظام تقليل السحب)"
        ],
        "en": [
          "What F1 acronym stands for Drag Reduction System, opening the rear wing flap for overtaking?",
          "DRS"
        ]
      },
      {
        "ar": [
          "أي علامة تجارية إيطالية فاخرة للسيارات الخارقة أسسها هوراشيو باغاني عام 1992؟",
          "باغاني (Pagani)"
        ],
        "en": [
          "Which boutique Italian hypercar maker builds the Zonda and Huayra?",
          "Pagani"
        ]
      },
      {
        "ar": [
          "ما اسم السيارة الخارقة من نيسان التي لُقبت بـ«غودزيلا» في سباقات السيارات الأسترالية؟",
          "نيسان سكايلاين GT-R"
        ],
        "en": [
          "Which Nissan performance icon earned the nickname 'Godzilla' on the racetrack?",
          "Nissan Skyline GT-R"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "من كان أول بطل عالم في تاريخ الفورمولا 1 عام 1950؟",
          "جوزيبي فارينا (Nino Farina) مع ألفا روميو"
        ],
        "en": [
          "Who won the inaugural Formula 1 Drivers' World Championship in 1950?",
          "Giuseppe 'Nino' Farina"
        ]
      },
      {
        "ar": [
          "ما اسم الطيار والميكانيكي الفرنسي الذي استلهمت فيراري شعار الحصان الواثب من طائرته في الحرب العالمية الأولى؟",
          "فرانشيسكو باراكا (Francesco Baracca)"
        ],
        "en": [
          "From which WWI Italian fighter ace's plane did Enzo Ferrari adopt the Prancing Horse emblem?",
          "Francesco Baracca"
        ]
      },
      {
        "ar": [
          "كم عدد الأسطوانات في محرك سيارة «بوغاتي شيرون» (Chiron) ذي الشكل W؟",
          "16 أسطوانة (W16)"
        ],
        "en": [
          "How many cylinders are in the Bugatti Chiron's W16 engine?",
          "16"
        ]
      },
      {
        "ar": [
          "ما اسم سيارة «بوغاتي» التي سجّلت سرعة قياسية تجاوزت 490 كم/س (304 ميل/س) عام 2019؟",
          "بوغاتي شيرون سوبر سبورت 300+"
        ],
        "en": [
          "Which Bugatti model broke the 300 mph barrier in 2019 at Ehra-Lessien?",
          "Bugatti Chiron Super Sport 300+"
        ]
      },
      {
        "ar": [
          "في محرك رباعي الأشواط (4-Stroke)، ما هي الأشواط الأربعة بالترتيب؟",
          "السحب، الانضغاط، القدرة (الاحتراق)، العادم"
        ],
        "en": [
          "What are the four strokes of a standard four-stroke internal combustion engine in order?",
          "Intake, Compression, Power (Combustion), Exhaust"
        ]
      },
      {
        "ar": [
          "من المخترع الألماني الذي حصل عام 1886 على براءة اختراع أول سيارة تعمل بمحرك احتراق داخلي؟",
          "كارل بنز (Karl Benz)"
        ],
        "en": [
          "Who patented the Benz Patent-Motorwagen in 1886, widely regarded as the first modern automobile?",
          "Karl Benz"
        ]
      },
      {
        "ar": [
          "أي سباق سيارات أمريكي شهير يتضمن 200 لفة لمسافة إجمالية تبلغ 500 ميل على حلبة بيضاوية، ويحتفل الفائز بشرب الحليب؟",
          "إندي 500 (Indianapolis 500)"
        ],
        "en": [
          "In which famous 500-mile American race does the winner traditionally drink a bottle of milk?",
          "The Indianapolis 500 (Indy 500)"
        ]
      },
      {
        "ar": [
          "ما اسم سائق الفورمولا 1 البرازيلي الأسطوري الفائز بـ3 بطولات عالم مع ماكلارين والذي توفي في إيمولا 1994؟",
          "أيرتون سينا (Ayrton Senna)"
        ],
        "en": [
          "Which three-time F1 World Champion tragically died at the 1994 San Marino Grand Prix?",
          "Ayrton Senna"
        ]
      },
      {
        "ar": [
          "في عام 1966، كسر هنري فورد الثاني احتكار فيراري في سباق لو مان بفوز 1-2-3 بأي سيارة؟",
          "فورد GT40"
        ],
        "en": [
          "Which Ford race car famously swept 1-2-3 at the 1966 24 Hours of Le Mans?",
          "Ford GT40"
        ]
      },
      {
        "ar": [
          "ما اسم الآلية الميكانيكية التي تسمح للعجلتين اليمنى واليسرى بالدوران بسرعتين مختلفتين أثناء الانعطاف؟",
          "الترس التفاضلي (Differential)"
        ],
        "en": [
          "What mechanical gear assembly allows a car's left and right wheels to spin at different speeds around corners?",
          "The differential"
        ]
      },
      {
        "ar": [
          "من سائق الفورمولا 1 الذي حقق لقب العالم عام 1976 في منافسة دراماتيكية شهيرة ضد نيكي لاودا (وُثّقت في فيلم Rush)؟",
          "جيمس هانت (James Hunt)"
        ],
        "en": [
          "Which British driver narrowly beat Niki Lauda to the 1976 F1 title, as depicted in 'Rush'?",
          "James Hunt"
        ]
      },
      {
        "ar": [
          "أي شركة سيارات صممت أول حزام أمان ثلاثي النقاط الحديث عام 1959 وقدمت براءة اختراعه مجاناً لإنقاذ الأرواح؟",
          "فولفو (نيلس بولين)"
        ],
        "en": [
          "Which automaker invented the modern three-point seatbelt in 1959 and opened the patent for free?",
          "Volvo (Nils Bohlin)"
        ]
      },
      {
        "ar": [
          "ما اسم الطراز الكهربائي الفائق من شركة «ريماك» الكرواتية الذي يمتلك 1,914 حصاناً؟",
          "ريماك نيفيرا (Rimac Nevera)"
        ],
        "en": [
          "What is the name of the Croatian all-electric hypercar producing over 1,900 horsepower?",
          "Rimac Nevera"
        ]
      },
      {
        "ar": [
          "كم تبلغ سعة محرك سيارة الفورمولا 1 الهجين الحديثة (V6 Turbo-Hybrid) باللتر؟",
          "1.6 لتر"
        ],
        "en": [
          "What is the engine displacement in liters of a modern F1 V6 turbo-hybrid power unit?",
          "1.6 liters"
        ]
      },
      {
        "ar": [
          "من مصمم السيارات الإيطالي الأسطوري الذي صمّم سيارات مثل دي لوريان DMC-12 وفولكس فاجن غولف Mk1؟",
          "جورجيتو جوجيارو (Giorgetto Giugiaro)"
        ],
        "en": [
          "Which Italian designer penned both the DeLorean DMC-12 and the original Volkswagen Golf?",
          "Giorgetto Giugiaro"
        ]
      },
      {
        "ar": [
          "ما اسم الحلبة اليابانية الفريدة على شكل رقم 8 (تتقاطع فوق بعضها بجسر) التي تستضيف جائزة اليابان الكبرى؟",
          "حلبة سوزوكا (Suzuka)"
        ],
        "en": [
          "Which Japanese Formula 1 circuit is famous for its unique figure-eight layout?",
          "Suzuka Circuit"
        ]
      },
      {
        "ar": [
          "من السائق الأرجنتيني الأسطوري في الخمسينيات الذي فاز بـ5 بطولات عالم فورمولا 1 مع 4 فرق مختلفة؟",
          "خوان مانويل فانجيو (Juan Manuel Fangio)"
        ],
        "en": [
          "Which Argentine legend won five F1 World Championships in the 1950s with four different teams?",
          "Juan Manuel Fangio"
        ]
      },
      {
        "ar": [
          "ما اسم السباق الجبلي الخطير في كولورادو بالولايات المتحدة الذي ينتهي على ارتفاع 4,302 متراً وتُلقب فيه السيارة بالصعود إلى السحاب؟",
          "بايكس بيك (Pikes Peak International Hill Climb)"
        ],
        "en": [
          "What famous Colorado mountain hill climb race is nicknamed 'The Race to the Clouds'?",
          "Pikes Peak"
        ]
      },
      {
        "ar": [
          "في تصميم المحركات، ماذا يعني الحرف «V» في تسمية محركات مثل V8 أو V12؟",
          "ترتيب الأسطوانات على شكل حرف V بزاوية مائلة"
        ],
        "en": [
          "What does the 'V' represent in engine names like V6, V8, or V12?",
          "The V-shaped arrangement of the two cylinder banks"
        ]
      },
      {
        "ar": [
          "أي سيارة يابانية من لكزس صُممت لمدة 10 سنوات تقريباً وتشتهر بمحركها V10 الذي ضبطت صوته شركة ياماها للموسيقى؟",
          "لكزس LFA (Lexus LFA)"
        ],
        "en": [
          "Which limited-edition Lexus supercar features a screaming V10 engine tuned with Yamaha?",
          "Lexus LFA"
        ]
      }
    ]
  },
  "geo": {
    "1": [
      {
        "ar": [
          "ما عاصمة مملكة البحرين؟",
          "المنامة"
        ],
        "en": [
          "What is the capital of Bahrain?",
          "Manama"
        ]
      },
      {
        "ar": [
          "ما أكبر محيط على وجه الأرض؟",
          "المحيط الهادئ"
        ],
        "en": [
          "What is the largest ocean on Earth?",
          "The Pacific Ocean"
        ]
      },
      {
        "ar": [
          "في أي قارة تقع البرازيل؟",
          "أمريكا الجنوبية"
        ],
        "en": [
          "On which continent is Brazil located?",
          "South America"
        ]
      },
      {
        "ar": [
          "ما أطول نهر في العالم؟",
          "نهر النيل"
        ],
        "en": [
          "What is the longest river in the world?",
          "The Nile River"
        ]
      },
      {
        "ar": [
          "ما أكبر دولة في العالم من حيث المساحة؟",
          "روسيا"
        ],
        "en": [
          "What is the largest country in the world by land area?",
          "Russia"
        ]
      },
      {
        "ar": [
          "ما أصغر دولة في العالم من حيث المساحة؟",
          "الفاتيكان"
        ],
        "en": [
          "What is the smallest country in the world by area?",
          "Vatican City"
        ]
      },
      {
        "ar": [
          "ما عاصمة اليابان؟",
          "طوكيو"
        ],
        "en": [
          "What is the capital of Japan?",
          "Tokyo"
        ]
      },
      {
        "ar": [
          "ما أعلى قمة جبلية في العالم؟",
          "قمة إيفرست"
        ],
        "en": [
          "What is the highest mountain peak in the world?",
          "Mount Everest"
        ]
      },
      {
        "ar": [
          "في أي دولة يقع برج إيفل؟",
          "فرنسا"
        ],
        "en": [
          "In which country is the Eiffel Tower located?",
          "France"
        ]
      },
      {
        "ar": [
          "ما عاصمة المملكة العربية السعودية؟",
          "الرياض"
        ],
        "en": [
          "What is the capital of Saudi Arabia?",
          "Riyadh"
        ]
      },
      {
        "ar": [
          "ما القارة التي لا يسكنها سكان دائمون باستثناء العلماء والباحثين؟",
          "أنتاركتيكا (القارة القطبية الجنوبية)"
        ],
        "en": [
          "Which continent has no permanent residents, only rotating scientists?",
          "Antarctica"
        ]
      },
      {
        "ar": [
          "ما عاصمة إيطاليا؟",
          "روما"
        ],
        "en": [
          "What is the capital of Italy?",
          "Rome"
        ]
      },
      {
        "ar": [
          "أي بحر يقع بين أوروبا وأفريقيا؟",
          "البحر الأبيض المتوسط"
        ],
        "en": [
          "Which sea lies between Europe and Africa?",
          "The Mediterranean Sea"
        ]
      },
      {
        "ar": [
          "ما عاصمة دولة الإمارات العربية المتحدة؟",
          "أبوظبي"
        ],
        "en": [
          "What is the capital of the United Arab Emirates?",
          "Abu Dhabi"
        ]
      },
      {
        "ar": [
          "كم عدد قارات العالم السبع؟",
          "7 قارات"
        ],
        "en": [
          "How many continents are there on Earth?",
          "7"
        ]
      },
      {
        "ar": [
          "ما عاصمة مصر؟",
          "القاهرة"
        ],
        "en": [
          "What is the capital of Egypt?",
          "Cairo"
        ]
      },
      {
        "ar": [
          "في أي دولة تقع مدينة دبي؟",
          "الإمارات العربية المتحدة"
        ],
        "en": [
          "In which country is the city of Dubai located?",
          "United Arab Emirates"
        ]
      },
      {
        "ar": [
          "ما عاصمة كوريا الجنوبية؟",
          "سيول"
        ],
        "en": [
          "What is the capital of South Korea?",
          "Seoul"
        ]
      },
      {
        "ar": [
          "ما عاصمة المملكة المتحدة؟",
          "لندن"
        ],
        "en": [
          "What is the capital of the United Kingdom?",
          "London"
        ]
      },
      {
        "ar": [
          "ما القارة التي تضم أكبر عدد من السكان في العالم؟",
          "آسيا"
        ],
        "en": [
          "Which continent has the largest human population?",
          "Asia"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما العاصمة الرسمية لأستراليا؟",
          "كانبيرا"
        ],
        "en": [
          "What is the official capital city of Australia?",
          "Canberra"
        ]
      },
      {
        "ar": [
          "ما العاصمة الرسمية لكندا؟",
          "أوتاوا"
        ],
        "en": [
          "What is the official capital city of Canada?",
          "Ottawa"
        ]
      },
      {
        "ar": [
          "ما عاصمة تركيا؟",
          "أنقرة"
        ],
        "en": [
          "What is the capital of Turkey?",
          "Ankara"
        ]
      },
      {
        "ar": [
          "ما أكبر جزيرة في العالم؟ (ليست قارة)",
          "غرينلاند"
        ],
        "en": [
          "What is the largest island in the world (not a continent)?",
          "Greenland"
        ]
      },
      {
        "ar": [
          "ما أطول سلسلة جبال على اليابسة في العالم؟",
          "جبال الأنديز"
        ],
        "en": [
          "What is the longest continental mountain range in the world?",
          "The Andes"
        ]
      },
      {
        "ar": [
          "ما القناة المائية التي تربط البحر الأحمر بالبحر المتوسط؟",
          "قناة السويس"
        ],
        "en": [
          "Which canal connects the Red Sea to the Mediterranean Sea?",
          "The Suez Canal"
        ]
      },
      {
        "ar": [
          "ما عاصمة البرازيل؟",
          "برازيليا"
        ],
        "en": [
          "What is the capital of Brazil?",
          "Brasília"
        ]
      },
      {
        "ar": [
          "في أي دولة تقع شلالات نياغارا؟ (تشترك بها دولتان)",
          "كندا والولايات المتحدة"
        ],
        "en": [
          "Which two countries share Niagara Falls?",
          "Canada and the United States"
        ]
      },
      {
        "ar": [
          "ما أكبر صحراء حارة في العالم؟",
          "الصحراء الكبرى"
        ],
        "en": [
          "What is the largest hot desert in the world?",
          "The Sahara Desert"
        ]
      },
      {
        "ar": [
          "ما عاصمة المغرب؟",
          "الرباط"
        ],
        "en": [
          "What is the capital of Morocco?",
          "Rabat"
        ]
      },
      {
        "ar": [
          "ما عاصمة سويسرا الفعلية (مقر الحكومة)؟",
          "برن"
        ],
        "en": [
          "What is the de facto capital city of Switzerland?",
          "Bern"
        ]
      },
      {
        "ar": [
          "ما النهر الذي يمر عبر مدينة بغداد؟",
          "نهر دجلة"
        ],
        "en": [
          "Which river flows through the city of Baghdad?",
          "The Tigris River"
        ]
      },
      {
        "ar": [
          "ما عاصمة سلطنة عُمان؟",
          "مسقط"
        ],
        "en": [
          "What is the capital of Oman?",
          "Muscat"
        ]
      },
      {
        "ar": [
          "أي مضيق يفصل بين إسبانيا والمغرب؟",
          "مضيق جبل طارق"
        ],
        "en": [
          "Which strait separates Spain from Morocco?",
          "The Strait of Gibraltar"
        ]
      },
      {
        "ar": [
          "ما أكبر دولة عربية من حيث المساحة؟",
          "الجزائر"
        ],
        "en": [
          "What is the largest Arab country by land area?",
          "Algeria"
        ]
      },
      {
        "ar": [
          "ما عاصمة تايلاند؟",
          "بانكوك"
        ],
        "en": [
          "What is the capital of Thailand?",
          "Bangkok"
        ]
      },
      {
        "ar": [
          "في أي دولة تقع مدينة البتراء الأثرية؟",
          "الأردن"
        ],
        "en": [
          "In which country is the ancient rock-cut city of Petra?",
          "Jordan"
        ]
      },
      {
        "ar": [
          "ما المحيط الذي يفصل بين الأمريكتين وأوروبا وأفريقيا؟",
          "المحيط الأطلسي"
        ],
        "en": [
          "Which ocean separates the Americas from Europe and Africa?",
          "The Atlantic Ocean"
        ]
      },
      {
        "ar": [
          "ما عاصمة الأرجنتين؟",
          "بوينس آيرس"
        ],
        "en": [
          "What is the capital of Argentina?",
          "Buenos Aires"
        ]
      },
      {
        "ar": [
          "ما أكبر دولة في أمريكا الجنوبية؟",
          "البرازيل"
        ],
        "en": [
          "What is the largest country in South America?",
          "Brazil"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "في أي دولة يقع جبل كليمنجارو، أعلى قمة في أفريقيا؟",
          "تنزانيا"
        ],
        "en": [
          "In which country is Mount Kilimanjaro, Africa's highest peak, located?",
          "Tanzania"
        ]
      },
      {
        "ar": [
          "ما عاصمة نيوزيلندا؟",
          "ويلنغتون"
        ],
        "en": [
          "What is the capital of New Zealand?",
          "Wellington"
        ]
      },
      {
        "ar": [
          "ما أعمق بحيرة للمياه العذبة في العالم؟",
          "بحيرة بايكال (في روسيا)"
        ],
        "en": [
          "What is the deepest freshwater lake in the world?",
          "Lake Baikal (Russia)"
        ]
      },
      {
        "ar": [
          "ما أكبر بحيرة في العالم من حيث المساحة السطحية؟",
          "بحر قزوين"
        ],
        "en": [
          "What is the largest inland body of water (lake) by surface area?",
          "The Caspian Sea"
        ]
      },
      {
        "ar": [
          "أي مضيق يقع بين إيران وسلطنة عُمان؟",
          "مضيق هرمز"
        ],
        "en": [
          "Which strategic strait lies between Iran and Oman?",
          "The Strait of Hormuz"
        ]
      },
      {
        "ar": [
          "ما أطول نهر في قارة أوروبا؟",
          "نهر الفولغا"
        ],
        "en": [
          "What is the longest river in Europe?",
          "The Volga River"
        ]
      },
      {
        "ar": [
          "ما عاصمة البرتغال؟",
          "لشبونة"
        ],
        "en": [
          "What is the capital of Portugal?",
          "Lisbon"
        ]
      },
      {
        "ar": [
          "ما عاصمة فنلندا؟",
          "هلسنكي"
        ],
        "en": [
          "What is the capital of Finland?",
          "Helsinki"
        ]
      },
      {
        "ar": [
          "ما أكبر بحيرة في قارة أفريقيا؟",
          "بحيرة فيكتوريا"
        ],
        "en": [
          "What is the largest lake in Africa?",
          "Lake Victoria"
        ]
      },
      {
        "ar": [
          "أي دولة تمتلك أكبر عدد من الجزر في العالم (أكثر من 267 ألف جزيرة)؟",
          "السويد"
        ],
        "en": [
          "Which country has the most islands in the world (over 267,000)?",
          "Sweden"
        ]
      },
      {
        "ar": [
          "ما القناة التي تربط المحيط الأطلسي بالمحيط الهادئ؟",
          "قناة بنما"
        ],
        "en": [
          "Which canal connects the Atlantic Ocean to the Pacific Ocean?",
          "The Panama Canal"
        ]
      },
      {
        "ar": [
          "ما اسم المدينة التركية الوحيدة التي تمتد على قارتي آسيا وأوروبا معاً؟",
          "إسطنبول"
        ],
        "en": [
          "Which major Turkish city spans both Europe and Asia?",
          "Istanbul"
        ]
      },
      {
        "ar": [
          "ما عاصمة بيرو؟",
          "ليما"
        ],
        "en": [
          "What is the capital of Peru?",
          "Lima"
        ]
      },
      {
        "ar": [
          "ما أخفض نقطة على اليابسة على وجه الأرض؟",
          "شاطئ البحر الميت"
        ],
        "en": [
          "What is the lowest point on dry land on Earth?",
          "The shore of the Dead Sea"
        ]
      },
      {
        "ar": [
          "في أي دولة تقع صحراء أتاكاما، أشد صحراء غير قطبية جفافاً في العالم؟",
          "تشيلي"
        ],
        "en": [
          "In which country is the Atacama Desert, the driest non-polar desert, located?",
          "Chile"
        ]
      },
      {
        "ar": [
          "ما عاصمة النرويج؟",
          "أوسلو"
        ],
        "en": [
          "What is the capital of Norway?",
          "Oslo"
        ]
      },
      {
        "ar": [
          "ما اسم المضيق الذي يفصل بين آسيا وأمريكا الشمالية؟",
          "مضيق بيرينغ"
        ],
        "en": [
          "Which strait separates Asia from North America?",
          "The Bering Strait"
        ]
      },
      {
        "ar": [
          "ما عاصمة فيتنام؟",
          "هانوي"
        ],
        "en": [
          "What is the capital of Vietnam?",
          "Hanoi"
        ]
      },
      {
        "ar": [
          "ما أطول نهر في قارة آسيا؟",
          "نهر اليانغتسي"
        ],
        "en": [
          "What is the longest river in Asia?",
          "The Yangtze River"
        ]
      },
      {
        "ar": [
          "ما اسم أعلى شلال في العالم الذي يقع في فنزويلا؟",
          "شلال الملاك (Angel Falls)"
        ],
        "en": [
          "What is the highest uninterrupted waterfall in the world, located in Venezuela?",
          "Angel Falls"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "ما عاصمة كازاخستان الحالية؟",
          "أستانا"
        ],
        "en": [
          "What is the current capital of Kazakhstan?",
          "Astana"
        ]
      },
      {
        "ar": [
          "ما عاصمة منغوليا؟",
          "أولان باتور"
        ],
        "en": [
          "What is the capital of Mongolia?",
          "Ulaanbaatar"
        ]
      },
      {
        "ar": [
          "ما الدولة التي تحيط بها دولة جنوب أفريقيا بالكامل من كل الجهات؟",
          "ليسوتو"
        ],
        "en": [
          "Which country is completely enclaved within South Africa?",
          "Lesotho"
        ]
      },
      {
        "ar": [
          "ما عاصمة أيسلندا، وهي أقصى عاصمة ذات سيادة شمالاً في العالم؟",
          "ريكيافيك"
        ],
        "en": [
          "What is the capital of Iceland, the world's northernmost sovereign capital?",
          "Reykjavik"
        ]
      },
      {
        "ar": [
          "ما العاصمة الإدارية لجنوب أفريقيا (إحدى عواصمها الثلاث)؟",
          "بريتوريا"
        ],
        "en": [
          "Which city is the administrative capital of South Africa?",
          "Pretoria"
        ]
      },
      {
        "ar": [
          "ما اسم المضيق الذي يفصل جزيرة تسمانيا عن البر الرئيسي لأستراليا؟",
          "مضيق باس (Bass Strait)"
        ],
        "en": [
          "Which strait separates Tasmania from mainland Australia?",
          "Bass Strait"
        ]
      },
      {
        "ar": [
          "ما اسم الدولتين الوحيدتين في العالم غير الساحليتين بشكل مزدوج (محاطتان بدول غير ساحلية)؟",
          "أوزبكستان وليختنشتاين"
        ],
        "en": [
          "Which two countries in the world are doubly landlocked?",
          "Uzbekistan and Liechtenstein"
        ]
      },
      {
        "ar": [
          "ما عاصمة مملكة بوتان الواقعة في جبال الهيمالايا؟",
          "تيمفو (Thimphu)"
        ],
        "en": [
          "What is the capital of the Himalayan kingdom of Bhutan?",
          "Thimphu"
        ]
      },
      {
        "ar": [
          "أي نهر يمر عبر أكبر عدد من الدول في العالم (10 دول أوروبية)؟",
          "نهر الدانوب"
        ],
        "en": [
          "Which river flows through more countries (10) than any other river in the world?",
          "The Danube"
        ]
      },
      {
        "ar": [
          "ما اسم أقدم صحراء ساحلية في العالم الممتدة على ساحل ناميبيا وأنغولا؟",
          "صحراء ناميب"
        ],
        "en": [
          "What is the name of the ancient coastal desert stretching along Namibia and Angola?",
          "The Namib Desert"
        ]
      },
      {
        "ar": [
          "ما اسم المدينة التي تقع في أقصى جنوب العالم كمدينة كبرى (تُعرف بـ«نهاية العالم»)؟",
          "أوشوايا (الأرجنتين)"
        ],
        "en": [
          "Which Argentine city is famously known as the southernmost city in the world?",
          "Ushuaia"
        ]
      },
      {
        "ar": [
          "ما عاصمة بوليفيا الدستورية (إلى جانب مقر الحكومة لاباز)؟",
          "سوكري (Sucre)"
        ],
        "en": [
          "What is the constitutional capital of Bolivia (alongside seat of government La Paz)?",
          "Sucre"
        ]
      },
      {
        "ar": [
          "ما اسم البحر الوحيد في العالم الذي ليس له شواطئ برية وتحيط به تيارات المحيط الأطلسي؟",
          "بحر سارغاسو (Sargasso Sea)"
        ],
        "en": [
          "Which sea in the Atlantic Ocean is the only sea with no land boundaries?",
          "The Sargasso Sea"
        ]
      },
      {
        "ar": [
          "ما عاصمة نيجيريا؟",
          "أبوجا"
        ],
        "en": [
          "What is the capital of Nigeria?",
          "Abuja"
        ]
      },
      {
        "ar": [
          "ما اسم القمة الجبلية الأبعد عن مركز الأرض (بسبب انتفاخ الأرض الاستوائي)؟",
          "جبل تشيمبورازو في الإكوادور"
        ],
        "en": [
          "Which mountain peak is the farthest point on Earth's surface from the Earth's center?",
          "Mount Chimborazo (Ecuador)"
        ]
      },
      {
        "ar": [
          "ما اسم الجزيرة المقسمة بين ثلاث دول في العالم (بروناي وإندونيسيا وماليزيا)؟",
          "جزيرة بورنيو"
        ],
        "en": [
          "Which island is politically divided among three countries: Brunei, Indonesia, and Malaysia?",
          "Borneo"
        ]
      },
      {
        "ar": [
          "ما عاصمة سريلانكا التشريعية الرسمية (غير كولومبو)؟",
          "سري جاياواردنابورا كوتي"
        ],
        "en": [
          "What is the official legislative capital of Sri Lanka?",
          "Sri Jayawardenepura Kotte"
        ]
      },
      {
        "ar": [
          "أي بحيرة في أمريكا الجنوبية تُعد أعلى بحيرة صالحة للملاحة التجارية في العالم؟",
          "بحيرة تيتيكاكا"
        ],
        "en": [
          "Which South American lake is the highest commercially navigable lake in the world?",
          "Lake Titicaca"
        ]
      },
      {
        "ar": [
          "ما اسم النهر الذي يشكّل جزءاً كبيراً من الحدود بين الولايات المتحدة والمكسيك؟",
          "نهر ريو غراندي"
        ],
        "en": [
          "Which river forms a major part of the border between Texas and Mexico?",
          "The Rio Grande"
        ]
      },
      {
        "ar": [
          "ما اسم الجبل البركاني في هاواي الذي يُعد أطول جبل في العالم إذا قيس من قاعدته في قاع المحيط؟",
          "ماونا كيا (Mauna Kea)"
        ],
        "en": [
          "Which Hawaiian volcano is the tallest mountain on Earth when measured from its oceanic base?",
          "Mauna Kea"
        ]
      }
    ]
  },
  "sci": {
    "1": [
      {
        "ar": [
          "ما أقرب كوكب إلى الشمس في مجموعتنا الشمسية؟",
          "عطارد"
        ],
        "en": [
          "Which planet in our solar system is closest to the Sun?",
          "Mercury"
        ]
      },
      {
        "ar": [
          "ما الكوكب الملقب بالكوكب الأحمر؟",
          "المريخ"
        ],
        "en": [
          "Which planet is known as the Red Planet?",
          "Mars"
        ]
      },
      {
        "ar": [
          "ما أكبر كوكب في المجموعة الشمسية؟",
          "المشتري"
        ],
        "en": [
          "What is the largest planet in our solar system?",
          "Jupiter"
        ]
      },
      {
        "ar": [
          "ما الصيغة الكيميائية للماء؟",
          "H2O"
        ],
        "en": [
          "What is the chemical formula for water?",
          "H2O"
        ]
      },
      {
        "ar": [
          "ما الغاز الذي يتنفسه الإنسان للبقاء على قيد الحياة؟",
          "الأكسجين"
        ],
        "en": [
          "Which gas do humans need to breathe to survive?",
          "Oxygen"
        ]
      },
      {
        "ar": [
          "كم عدد كواكب المجموعة الشمسية؟",
          "8 كواكب"
        ],
        "en": [
          "How many planets are in our solar system?",
          "8"
        ]
      },
      {
        "ar": [
          "ما الحيوان الثديي الوحيد القادر على الطيران الحقيقي؟",
          "الخفاش"
        ],
        "en": [
          "What is the only mammal capable of true sustained flight?",
          "The bat"
        ]
      },
      {
        "ar": [
          "ما العضو المسؤول عن ضخ الدم في جسم الإنسان؟",
          "القلب"
        ],
        "en": [
          "Which organ is responsible for pumping blood throughout the human body?",
          "The heart"
        ]
      },
      {
        "ar": [
          "عند أي درجة مئوية يغلي الماء النقي عند مستوى سطح البحر؟",
          "100 درجة مئوية"
        ],
        "en": [
          "At what temperature in Celsius does pure water boil at sea level?",
          "100°C"
        ]
      },
      {
        "ar": [
          "ما الفيتامين الذي ينتجه الجسم عند التعرض لأشعة الشمس؟",
          "فيتامين D"
        ],
        "en": [
          "Which vitamin does the human skin produce when exposed to sunlight?",
          "Vitamin D"
        ]
      },
      {
        "ar": [
          "أي كوكب يشتهر بحلقاته الواضحة والجميلة؟",
          "زحل"
        ],
        "en": [
          "Which planet is famous for its prominent ring system?",
          "Saturn"
        ]
      },
      {
        "ar": [
          "ما أقرب نجم إلى كوكب الأرض؟",
          "الشمس"
        ],
        "en": [
          "What is the closest star to Earth?",
          "The Sun"
        ]
      },
      {
        "ar": [
          "كم عدد أرجل أي حشرة؟",
          "6 أرجل"
        ],
        "en": [
          "How many legs does every insect have?",
          "6"
        ]
      },
      {
        "ar": [
          "ما القوة التي تبقينا ثابتين على الأرض وتجعل الأجسام تسقط للأسفل؟",
          "الجاذبية"
        ],
        "en": [
          "What force keeps us grounded on Earth and governs planetary orbits?",
          "Gravity"
        ]
      },
      {
        "ar": [
          "ما العملية التي تصنع بها النباتات غذاءها باستخدام ضوء الشمس؟",
          "البناء الضوئي (التمثيل الضوئي)"
        ],
        "en": [
          "What process do plants use to convert sunlight into food?",
          "Photosynthesis"
        ]
      },
      {
        "ar": [
          "كم يوماً تستغرق الأرض تقريباً لتدور دورة كاملة حول الشمس؟",
          "365 يوماً (سنة واحدة)"
        ],
        "en": [
          "Approximately how many days does it take Earth to orbit the Sun once?",
          "365 days"
        ]
      },
      {
        "ar": [
          "ما أكبر حيوان ثديي على وجه الأرض؟",
          "الحوت الأزرق"
        ],
        "en": [
          "What is the largest mammal on Earth?",
          "The blue whale"
        ]
      },
      {
        "ar": [
          "ما مركز المجموعة الشمسية الذي تدور حوله الكواكب؟",
          "الشمس"
        ],
        "en": [
          "What sits at the center of our solar system?",
          "The Sun"
        ]
      },
      {
        "ar": [
          "إلى ماذا يتحول الماء السائل عندما يتجمد؟",
          "جليد (ثَلج)"
        ],
        "en": [
          "What state of matter does water become when it freezes?",
          "Solid (Ice)"
        ]
      },
      {
        "ar": [
          "كم عدد عظام جسم الإنسان البالغ؟",
          "206 عظمات"
        ],
        "en": [
          "How many bones are in an adult human body?",
          "206"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما الرمز الكيميائي للذهب؟",
          "Au"
        ],
        "en": [
          "What is the chemical symbol for gold?",
          "Au"
        ]
      },
      {
        "ar": [
          "ما الرمز الكيميائي للفضة؟",
          "Ag"
        ],
        "en": [
          "What is the chemical symbol for silver?",
          "Ag"
        ]
      },
      {
        "ar": [
          "ما الغاز الأكثر وفرة في الغلاف الجوي للأرض (حوالي 78%)؟",
          "النيتروجين"
        ],
        "en": [
          "Which gas makes up about 78% of Earth's atmosphere?",
          "Nitrogen"
        ]
      },
      {
        "ar": [
          "ما المعدن السائل الوحيد في درجة حرارة الغرفة؟",
          "الزئبق"
        ],
        "en": [
          "Which metal is liquid at standard room temperature?",
          "Mercury"
        ]
      },
      {
        "ar": [
          "كم عدد قلوب الأخطبوط؟",
          "3 قلوب"
        ],
        "en": [
          "How many hearts does an octopus have?",
          "3"
        ]
      },
      {
        "ar": [
          "من العالم الذي اكتشف البنسلين، أول مضاد حيوي؟",
          "ألكسندر فليمنغ"
        ],
        "en": [
          "Who discovered penicillin in 1928?",
          "Alexander Fleming"
        ]
      },
      {
        "ar": [
          "ما أكبر عضو داخلي في جسم الإنسان؟",
          "الكبد"
        ],
        "en": [
          "What is the largest internal organ in the human body?",
          "The liver"
        ]
      },
      {
        "ar": [
          "ما الكوكب الأكثر سخونة في المجموعة الشمسية رغم أنه ليس الأقرب للشمس؟",
          "الزهرة (Venus)"
        ],
        "en": [
          "Which is the hottest planet in our solar system?",
          "Venus"
        ]
      },
      {
        "ar": [
          "ما الصيغة الكيميائية لملح الطعام؟",
          "NaCl (كلوريد الصوديوم)"
        ],
        "en": [
          "What is the chemical formula for table salt?",
          "NaCl"
        ]
      },
      {
        "ar": [
          "ما أكبر عظمة في جسم الإنسان؟",
          "عظمة الفخذ (Femur)"
        ],
        "en": [
          "What is the longest and strongest bone in the human body?",
          "The femur"
        ]
      },
      {
        "ar": [
          "ما وحدة قياس القوة في النظام الدولي؟",
          "النيوتن (Newton)"
        ],
        "en": [
          "What is the SI unit of force?",
          "The newton (N)"
        ]
      },
      {
        "ar": [
          "كم عدد أسنان الإنسان البالغ الطبيعية شاملة أضراس العقل؟",
          "32 سناً"
        ],
        "en": [
          "How many teeth does a normal adult human have, including wisdom teeth?",
          "32"
        ]
      },
      {
        "ar": [
          "ما أكثر عنصر كيميائي وفرة في الكون؟",
          "الهيدروجين"
        ],
        "en": [
          "What is the most abundant chemical element in the universe?",
          "Hydrogen"
        ]
      },
      {
        "ar": [
          "كم قمراً طبيعياً يدور حول كوكب المريخ؟",
          "قمران (فوبوس وديموس)"
        ],
        "en": [
          "How many natural moons orbit Mars?",
          "2 (Phobos and Deimos)"
        ]
      },
      {
        "ar": [
          "من صاحب النظرية النسبية العامة والخاصة؟",
          "ألبرت أينشتاين"
        ],
        "en": [
          "Who formulated the theories of special and general relativity?",
          "Albert Einstein"
        ]
      },
      {
        "ar": [
          "ما الجهاز الذي يُستخدم لقياس الضغط الجوي؟",
          "البارومتر"
        ],
        "en": [
          "What instrument is used to measure atmospheric pressure?",
          "A barometer"
        ]
      },
      {
        "ar": [
          "أي فصيلة دم تُعرف بأنها «المعطي العام» لكريات الدم الحمراء؟",
          "O سالب (O-)"
        ],
        "en": [
          "Which blood type is known as the universal red-cell donor?",
          "O negative (O-)"
        ]
      },
      {
        "ar": [
          "ما اسم المجرة التي تقع فيها مجموعتنا الشمسية؟",
          "درب التبانة (Milky Way)"
        ],
        "en": [
          "What is the name of the galaxy that contains our solar system?",
          "The Milky Way"
        ]
      },
      {
        "ar": [
          "ما المادة الطبيعية الأشد صلابة على وجه الأرض؟",
          "الألماس"
        ],
        "en": [
          "What is the hardest naturally occurring mineral on Earth?",
          "Diamond"
        ]
      },
      {
        "ar": [
          "كم تبلغ سرعة الصوت تقريباً في الهواء الجاف عند 20 درجة مئوية؟",
          "حوالي 343 متراً في الثانية"
        ],
        "en": [
          "Approximately how fast does sound travel through dry air at 20°C?",
          "About 343 meters per second"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "كم عدد الكروموسومات في الخلية البشرية الجسمية الطبيعية؟",
          "46 كروموسوماً (23 زوجاً)"
        ],
        "en": [
          "How many chromosomes are in a normal human somatic cell?",
          "46 (23 pairs)"
        ]
      },
      {
        "ar": [
          "من العالم الروسي الذي وضع الجدول الدوري الحديث للعناصر؟",
          "ديمتري مندلييف"
        ],
        "en": [
          "Who created the first widely recognized periodic table of elements?",
          "Dmitri Mendeleev"
        ]
      },
      {
        "ar": [
          "ما العضية الخلوية المسؤولة عن إنتاج الطاقة (ATP) داخل الخلية؟",
          "الميتوكوندريا"
        ],
        "en": [
          "Which organelle is known as the powerhouse of the cell for producing ATP?",
          "Mitochondria"
        ]
      },
      {
        "ar": [
          "ما أصغر عظمة في جسم الإنسان وتقع في الأذن الوسطى؟",
          "عظمة الركاب (Stapes)"
        ],
        "en": [
          "What is the smallest bone in the human body, located in the middle ear?",
          "The stapes (stirrup)"
        ]
      },
      {
        "ar": [
          "ما اسم الطبقة الجوية التي تقع فيها طبقة الأوزون؟",
          "الستراتوسفير"
        ],
        "en": [
          "In which layer of Earth's atmosphere is the ozone layer located?",
          "The stratosphere"
        ]
      },
      {
        "ar": [
          "ما الرمز الكيميائي لعنصر البوتاسيوم؟",
          "K"
        ],
        "en": [
          "What is the chemical symbol for potassium?",
          "K"
        ]
      },
      {
        "ar": [
          "ما أكبر قمر في المجموعة الشمسية بأكملها (ويدور حول المشتري)؟",
          "غانيميد (Ganymede)"
        ],
        "en": [
          "What is the largest moon in the entire solar system?",
          "Ganymede (orbits Jupiter)"
        ]
      },
      {
        "ar": [
          "ما أكبر أقمار كوكب زحل والذي يمتلك غلافاً جوياً كثيفاً وبحيرات من الميثان؟",
          "تيتان (Titan)"
        ],
        "en": [
          "Which moon of Saturn has a thick atmosphere and liquid methane lakes?",
          "Titan"
        ]
      },
      {
        "ar": [
          "ما نوع الرابطة الكيميائية التي تتشارك فيها الذرات بالإلكترونات؟",
          "الرابطة التساهمية (Covalent)"
        ],
        "en": [
          "What type of chemical bond involves the sharing of electron pairs between atoms?",
          "A covalent bond"
        ]
      },
      {
        "ar": [
          "ما وحدة قياس المقاومة الكهربائية؟",
          "الأوم (Ohm)"
        ],
        "en": [
          "What is the SI unit of electrical resistance?",
          "The ohm (Ω)"
        ]
      },
      {
        "ar": [
          "من أول إنسان سافر إلى الفضاء الخارجي عام 1961؟",
          "يوري غاغارين"
        ],
        "en": [
          "Who became the first human to journey into outer space in 1961?",
          "Yuri Gagarin"
        ]
      },
      {
        "ar": [
          "ما أكبر شريان في جسم الإنسان؟",
          "الشريان الأبهر (الأورطي / Aorta)"
        ],
        "en": [
          "What is the largest artery in the human body?",
          "The aorta"
        ]
      },
      {
        "ar": [
          "كم تبلغ سرعة الضوء في الفراغ تقريباً بالكيلومتر في الثانية؟",
          "حوالي 300,000 كم/ث (299,792 كم/ث)"
        ],
        "en": [
          "What is the speed of light in a vacuum, roughly in km per second?",
          "300,000 km/s (299,792 km/s)"
        ]
      },
      {
        "ar": [
          "ما الاسم العلمي لتحول المادة الصلبة مباشرة إلى غاز دون المرور بالحالة السائلة؟",
          "التسامي (Sublimation)"
        ],
        "en": [
          "What is the phase transition directly from solid to gas called?",
          "Sublimation"
        ]
      },
      {
        "ar": [
          "ما التلسكوب الفضائي العملاق الذي أُطلق عام 2021 ليرصد الكون بالأشعة تحت الحمراء؟",
          "تلسكوب جيمس ويب الفضائي (JWST)"
        ],
        "en": [
          "Which infrared space telescope launched in December 2021 as Hubble's successor?",
          "James Webb Space Telescope"
        ]
      },
      {
        "ar": [
          "ما الاسم العلمي للرقم 6.022 × 10²³ المستخدم في الكيمياء؟",
          "عدد أفوغادرو"
        ],
        "en": [
          "What is the name of the constant 6.022 × 10²³ used in chemistry?",
          "Avogadro's number"
        ]
      },
      {
        "ar": [
          "أي كوكب في مجموعتنا الشمسية يدور حول محوره بشكل مائل تماماً على جانبه (~98 درجة)؟",
          "أورانوس"
        ],
        "en": [
          "Which planet in our solar system rotates nearly on its side (~98° tilt)?",
          "Uranus"
        ]
      },
      {
        "ar": [
          "ما الهرمون الذي يفرزه البنكرياس لخفض مستوى السكر في الدم؟",
          "الإنسولين"
        ],
        "en": [
          "Which hormone produced by the pancreas lowers blood glucose levels?",
          "Insulin"
        ]
      },
      {
        "ar": [
          "ما الرقم الهيدروجيني (pH) للماء النقي المتعادل؟",
          "7"
        ],
        "en": [
          "What is the pH value of pure neutral water at 25°C?",
          "7"
        ]
      },
      {
        "ar": [
          "ما اسم أول كائن ثديي تم استنساخه من خلية بالغة عام 1996؟",
          "النعجة دوللي"
        ],
        "en": [
          "What was the name of the first mammal cloned from an adult somatic cell in 1996?",
          "Dolly the sheep"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "ما العنصر الكيميائي الذي رمزه الكيميائي W؟",
          "التنغستن (Tungsten)"
        ],
        "en": [
          "Which chemical element has the symbol W?",
          "Tungsten"
        ]
      },
      {
        "ar": [
          "ما اسم الجسيم دون الذري الذي اكتُشف في CERN عام 2012 ويمنح الجسيمات كتلتها؟",
          "بوزون هيغز (Higgs boson)"
        ],
        "en": [
          "Which particle discovered at CERN in 2012 gives fundamental particles mass?",
          "The Higgs boson"
        ]
      },
      {
        "ar": [
          "من الفيزيائي الذي صاغ مبدأ عدم اليقين (Uncertainty Principle) في ميكانيكا الكم؟",
          "فيرنر هايزنبرغ"
        ],
        "en": [
          "Who formulated the uncertainty principle in quantum mechanics?",
          "Werner Heisenberg"
        ]
      },
      {
        "ar": [
          "ما العدد الذري لعنصر الذهب؟",
          "79"
        ],
        "en": [
          "What is the atomic number of gold?",
          "79"
        ]
      },
      {
        "ar": [
          "كم يبلغ عمر كوكب الأرض تقريباً؟",
          "4.54 مليار سنة"
        ],
        "en": [
          "Approximately how old is planet Earth?",
          "4.54 billion years"
        ]
      },
      {
        "ar": [
          "ما اسم الظاهرة التي يتغير فيها تردد الموجة (كالصوت أو الضوء) بسبب حركة المصدر أو المراقب؟",
          "تأثير دوبلر (Doppler Effect)"
        ],
        "en": [
          "What is the change in wave frequency due to relative motion of source and observer called?",
          "The Doppler effect"
        ]
      },
      {
        "ar": [
          "ما اسم الجزيء الذي ينقل التعليمات الجينية من الحمض النووي DNA إلى الريبوسوم لصنع البروتين؟",
          "mRNA (الحمض النووي الريبوزي الرسول)"
        ],
        "en": [
          "Which molecule carries genetic instructions from DNA to ribosomes?",
          "mRNA (Messenger RNA)"
        ]
      },
      {
        "ar": [
          "من العالم الذي اكتشف الإلكترون عام 1897؟",
          "جي جي طومسون (J.J. Thomson)"
        ],
        "en": [
          "Who discovered the electron in 1897?",
          "J.J. Thomson"
        ]
      },
      {
        "ar": [
          "من العالم الذي اكتشف النشاط الإشعاعي الطبيعي عام 1896؟",
          "هنري بيكريل"
        ],
        "en": [
          "Who discovered natural radioactivity in 1896?",
          "Henri Becquerel"
        ]
      },
      {
        "ar": [
          "كم تبلغ درجة الصفر المطلق (0 كلفن) بالدرجة المئوية؟",
          "−273.15 درجة مئوية"
        ],
        "en": [
          "What is absolute zero (0 Kelvin) in degrees Celsius?",
          "-273.15°C"
        ]
      },
      {
        "ar": [
          "ما اسم أقرب نظام نجمي إلى مجموعتنا الشمسية؟",
          "ألفا قنطورس (بروكسيما سنتوري)"
        ],
        "en": [
          "What is the closest star system to our solar system?",
          "Alpha Centauri (Proxima Centauri)"
        ]
      },
      {
        "ar": [
          "ما اسم البروتين الموجود في كريات الدم الحمراء والذي يربط الأكسجين وينقله؟",
          "الهيموغلوبين"
        ],
        "en": [
          "Which iron-containing protein in red blood cells transports oxygen?",
          "Hemoglobin"
        ]
      },
      {
        "ar": [
          "ما الرمز الكيميائي لعنصر الرصاص؟",
          "Pb"
        ],
        "en": [
          "What is the chemical symbol for lead?",
          "Pb"
        ]
      },
      {
        "ar": [
          "في فيزياء الجسيمات، ما عدد أنواع الكواركات (Quarks) الأساسية المعروفة؟",
          "6 أنواع"
        ],
        "en": [
          "How many flavors of quarks are there in the Standard Model?",
          "6 (up, down, charm, strange, top, bottom)"
        ]
      },
      {
        "ar": [
          "ما اسم أول مسبار فضائي بشري غادر المجموعة الشمسية ودخل الفضاء بين النجمي؟",
          "فوياجر 1 (Voyager 1)"
        ],
        "en": [
          "Which spacecraft became the first human-made object to enter interstellar space?",
          "Voyager 1"
        ]
      },
      {
        "ar": [
          "ما اسم الإنزيم الذي يفصل سلسلتي الـDNA المزدوجة أثناء التضاعف؟",
          "هيليكيز (Helicase)"
        ],
        "en": [
          "Which enzyme unwinds the DNA double helix during replication?",
          "Helicase"
        ]
      },
      {
        "ar": [
          "ما اسم الحزام الكويكبي أو المنطقة الجليدية التي يقع فيها كوكب بلوتو القزم؟",
          "حزام كايبر (Kuiper Belt)"
        ],
        "en": [
          "In which icy region beyond Neptune does Pluto orbit?",
          "The Kuiper Belt"
        ]
      },
      {
        "ar": [
          "من العالمة التي التقطت «الصورة 51» الحاسمة بالأشعة السينية لبنية الـDNA الحلزونية؟",
          "روزاليند فرانكلين"
        ],
        "en": [
          "Which scientist captured the crucial X-ray diffraction 'Photo 51' of DNA?",
          "Rosalind Franklin"
        ]
      },
      {
        "ar": [
          "ما الجسيم الأولي الذي لا يملك أي كتلة سكون ويسافر دائماً بسرعة الضوء؟",
          "الفوتون (Photon)"
        ],
        "en": [
          "Which elementary particle has zero rest mass and always travels at the speed of light?",
          "The photon"
        ]
      },
      {
        "ar": [
          "ما اسم الثقب الأسود الهائل الموجود في مركز مجرتنا درب التبانة؟",
          "الرامي A* (Sagittarius A*)"
        ],
        "en": [
          "What is the name of the supermassive black hole at the center of the Milky Way?",
          "Sagittarius A*"
        ]
      }
    ]
  },
  "animals": {
    "1": [
      {
        "ar": [
          "ما أسرع حيوان بري على وجه الأرض؟",
          "الفهد (الشيتا)"
        ],
        "en": [
          "What is the fastest land animal on Earth?",
          "The cheetah"
        ]
      },
      {
        "ar": [
          "ما أكبر حيوان على وجه الأرض؟",
          "الحوت الأزرق"
        ],
        "en": [
          "What is the largest animal to ever live on Earth?",
          "The blue whale"
        ]
      },
      {
        "ar": [
          "ما أطول حيوان بري في العالم؟",
          "الزرافة"
        ],
        "en": [
          "What is the tallest living land animal?",
          "The giraffe"
        ]
      },
      {
        "ar": [
          "ما الحيوان الثديي الوحيد القادر على الطيران الحقيقي؟",
          "الخفاش"
        ],
        "en": [
          "What is the only mammal capable of true sustained flight?",
          "The bat"
        ]
      },
      {
        "ar": [
          "ما أكبر طائر حي في العالم (وهو طائر لا يطير)؟",
          "النعامة"
        ],
        "en": [
          "What is the largest living bird in the world?",
          "The ostrich"
        ]
      },
      {
        "ar": [
          "كم عدد أرجل العنكبوت؟",
          "8 أرجل"
        ],
        "en": [
          "How many legs does a spider have?",
          "8"
        ]
      },
      {
        "ar": [
          "ما الحيوان الملقب بـ«سفينة الصحراء»؟",
          "الجمل"
        ],
        "en": [
          "Which animal is famously nicknamed the 'Ship of the Desert'?",
          "The camel"
        ]
      },
      {
        "ar": [
          "ما الحيوان الذي يغيّر لون جلده للتمويه والتواصل؟",
          "الحرباء"
        ],
        "en": [
          "Which reptile is famous for changing its skin color?",
          "The chameleon"
        ]
      },
      {
        "ar": [
          "ما الاسم الذي يُطلق على صغير الأسد؟",
          "الشبل"
        ],
        "en": [
          "What is a baby lion called?",
          "A cub"
        ]
      },
      {
        "ar": [
          "ما الاسم الذي يُطلق على صغير الضفدع عندما يعيش في الماء؟",
          "الشرغوف (أبو ذنيبة)"
        ],
        "en": [
          "What is a baby frog called while it lives in water?",
          "A tadpole"
        ]
      },
      {
        "ar": [
          "في أي قارة يعيش حيوان الكنغر في البرية بشكل طبيعي؟",
          "أستراليا"
        ],
        "en": [
          "On which continent do kangaroos live naturally in the wild?",
          "Australia"
        ]
      },
      {
        "ar": [
          "ما الحيوان البحري الذكي الذي يمتلك 8 أذرع ويطلق الحبر للدفاع عن نفسه؟",
          "الأخطبوط"
        ],
        "en": [
          "Which intelligent sea creature has eight arms and sprays ink when threatened?",
          "The octopus"
        ]
      },
      {
        "ar": [
          "ما الحيوان الأبيض والأسود الذي يتغذى بشكل شبه حصري على نبات الخيزران (البامبو)؟",
          "الباندا العملاق"
        ],
        "en": [
          "Which black-and-white bear feeds almost exclusively on bamboo?",
          "The giant panda"
        ]
      },
      {
        "ar": [
          "أي طائر أبيض وأسود يعيش في النصف الجنوبي من الكرة الأرضية ويسبح ببراعة لكنه لا يطير؟",
          "البطريق"
        ],
        "en": [
          "Which flightless black-and-white bird is an expert swimmer?",
          "The penguin"
        ]
      },
      {
        "ar": [
          "ما الحيوان الزاحف الذي يحمل صدفة صلبة على ظهره يتحصن بداخلها؟",
          "السلحفاة"
        ],
        "en": [
          "Which reptile carries a hard protective shell on its back?",
          "The turtle / tortoise"
        ]
      },
      {
        "ar": [
          "أي حيوان ينام وأغلب جسمه في الماء في أفريقيا ويُعد من أخطر الحيوانات البرية رغم أكله للنباتات؟",
          "فرس النهر"
        ],
        "en": [
          "Which large, semi-aquatic African herbivore is actually one of Africa's deadliest animals?",
          "The hippopotamus"
        ]
      },
      {
        "ar": [
          "كم عدد القلوب التي يمتلكها الأخطبوط؟",
          "3 قلوب"
        ],
        "en": [
          "How many hearts does an octopus have?",
          "3"
        ]
      },
      {
        "ar": [
          "ما الحشرة التي تصنع العسل وتعيش في خلايا منظمة بقيادة ملكة؟",
          "نحلة العسل"
        ],
        "en": [
          "Which social insect produces honey inside a hive?",
          "The honeybee"
        ]
      },
      {
        "ar": [
          "ما الاسم الذي يُطلق على أنثى الأسد؟",
          "اللبؤة"
        ],
        "en": [
          "What is a female lion called?",
          "A lioness"
        ]
      },
      {
        "ar": [
          "ما الحيوان الذي يمتلك قرناً أو قرنين على أنفه وليس على جبهته؟",
          "وحيد القرن"
        ],
        "en": [
          "Which massive mammal has horns growing from its snout rather than its forehead?",
          "The rhinoceros"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما أسرع طائر في العالم عند الانقضاض نحو الفريسة؟",
          "الصقر الشاهين"
        ],
        "en": [
          "What is the fastest bird in the world during a hunting dive?",
          "The peregrine falcon"
        ]
      },
      {
        "ar": [
          "ما الطائر الوحيد القادر على الطيران إلى الخلف؟",
          "طائر الطنان (Hummingbird)"
        ],
        "en": [
          "Which tiny bird is the only bird capable of flying backwards?",
          "The hummingbird"
        ]
      },
      {
        "ar": [
          "ما هو الثديي الوحيد في العالم الذي يضع البيض ولا يلد؟ (مع خلد الماء)",
          "خلد الماء (البلاتيبوس) وآكل النمل الشوكي"
        ],
        "en": [
          "Which egg-laying Australian mammal has a duck-like bill?",
          "The platypus"
        ]
      },
      {
        "ar": [
          "ما أكبر نوع من القطط البرية (السنوريات) في العالم؟",
          "النمر السيبيري (الببر)"
        ],
        "en": [
          "What is the largest species of wild cat in the world?",
          "The tiger (Siberian tiger)"
        ]
      },
      {
        "ar": [
          "أي حيوان بحري يمتلك أطول ناب في العالم هو في الحقيقة سن أمامي لولبي بارز؟",
          "كركدن البحر (Narwhal)"
        ],
        "en": [
          "Which Arctic whale has a long spiral tusk that is actually an overgrown tooth?",
          "The narwhal"
        ]
      },
      {
        "ar": [
          "ما لون دم الأخطبوط بسبب اعتماد دمه على النحاس بدلاً من الحديد؟",
          "أزرق"
        ],
        "en": [
          "What color is an octopus's blood?",
          "Blue"
        ]
      },
      {
        "ar": [
          "كم ساعة ينام الكوالا تقريباً في اليوم الواحد لهضم أوراق الأوكالبتوس السامة؟",
          "حوالي 18 إلى 22 ساعة"
        ],
        "en": [
          "Roughly how many hours a day does a koala sleep?",
          "18 to 22 hours"
        ]
      },
      {
        "ar": [
          "ما اسم أضخم سحلية حية على وجه الأرض وتعيش في إندونيسيا؟",
          "تنين كومودو"
        ],
        "en": [
          "What is the largest living species of lizard, native to Indonesia?",
          "The Komodo dragon"
        ]
      },
      {
        "ar": [
          "أي حيوان في القطب الشمالي يمتلك جلداً أسود تحت فرائه الشفاف الأبيض ليمتص حرارة الشمس؟",
          "الدب القطبي"
        ],
        "en": [
          "Which Arctic bear actually has black skin underneath its translucent white fur?",
          "The polar bear"
        ]
      },
      {
        "ar": [
          "كم حجرة (قسماً) تتكون منها معدة البقرة؟",
          "4 حجرات"
        ],
        "en": [
          "How many stomach compartments does a cow have?",
          "4"
        ]
      },
      {
        "ar": [
          "أي حشرة تستطيع أن ترفع أشياء تفوق وزنها بأكثر من 50 ضعفاً (أو 1000 ضعف لخنفساء الروث)؟",
          "النملة (أو خنفساء الروث)"
        ],
        "en": [
          "Which tiny insect is famous for carrying objects dozens of times its own body weight?",
          "The ant (or dung beetle)"
        ]
      },
      {
        "ar": [
          "ما اسم السمكة التي تعيش بين شقائق النعمان البحرية السامة دون أن تتأذى؟",
          "سمكة المهرج (Clownfish)"
        ],
        "en": [
          "Which colorful reef fish lives safely among stinging sea anemones?",
          "The clownfish"
        ]
      },
      {
        "ar": [
          "ما الحيوان الذي يمتلك بصمات أصابع مطابقة تقريباً لبصمات الإنسان لدرجة قد تخدع خبراء الأدلة؟",
          "الكوالا"
        ],
        "en": [
          "Which Australian marsupial has fingerprints nearly indistinguishable from human fingerprints?",
          "The koala"
        ]
      },
      {
        "ar": [
          "أي طائر يشتهر بقدرته على تقليد أصوات البشر والمنبهات والطيور الأخرى بمهارة مذهلة في أستراليا؟",
          "طائر القيثارة (Lyrebird) أو الببغاء"
        ],
        "en": [
          "Which Australian bird is famous for mimicking chainsaws, camera shutters, and other birds?",
          "The lyrebird"
        ]
      },
      {
        "ar": [
          "ما اسم أكبر سمكة في العالم (وهي سمكة قرش مسالمة تتغذى على العوالق)؟",
          "قرش الحوت (Whale Shark)"
        ],
        "en": [
          "What is the largest living species of fish in the world?",
          "The whale shark"
        ]
      },
      {
        "ar": [
          "أي حيوان ينام وإحدى عينيْه ونصف دماغه مستيقظان لكي يصعد للتنفس؟",
          "الدلفين (والحيتان)"
        ],
        "en": [
          "Which marine mammal sleeps with only one half of its brain at a time?",
          "Dolphins (and whales)"
        ]
      },
      {
        "ar": [
          "كم عدد الفقرات في رقبة الزرافة مقارنة برقبة الإنسان؟",
          "العدد نفسه: 7 فقرات عنقية"
        ],
        "en": [
          "How many neck vertebrae does a giraffe have compared to a human?",
          "The exact same number: 7"
        ]
      },
      {
        "ar": [
          "ما اسم الفصيلة التي ينتمي إليها كلاً من الأسد والنمر والفهد والقط المنزلي؟",
          "السنوريات (القططيات / Felidae)"
        ],
        "en": [
          "What biological family includes lions, tigers, cheetahs, and house cats?",
          "Felidae (felines)"
        ]
      },
      {
        "ar": [
          "أي طائر يمتلك أكبر باع جناحين بين جميع الطيور الحية؟",
          "القطرس الجوال (Wandering Albatross)"
        ],
        "en": [
          "Which seabird has the longest wingspan of any living bird?",
          "The wandering albatross"
        ]
      },
      {
        "ar": [
          "ما أضخم حيوان لافقاري معروف على وجه الأرض ويعيش في أعماق المحيطات؟",
          "الحبار العملاق (أو الحبار الهائل)"
        ],
        "en": [
          "What is the largest known invertebrate on Earth, living in the deep ocean?",
          "The colossal squid"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "ما اسم الطائر البحري الذي يقطع أطول هجرة سنوية معروفة بين القطبين الشمالي والجنوبي؟",
          "خطاف البحر القطبي (Arctic Tern)"
        ],
        "en": [
          "Which bird makes the longest annual migration of any animal, from pole to pole?",
          "The Arctic tern"
        ]
      },
      {
        "ar": [
          "ما أسرع سمكة معروفة في المحيطات؟",
          "سمكة الشراع (Sailfish)"
        ],
        "en": [
          "What is generally considered the fastest swimming fish in the ocean?",
          "The sailfish"
        ]
      },
      {
        "ar": [
          "أي حيوان برمائي شهير في المكسيك يستطيع تجديد أطرافه وقلبه وحتى أجزاء من دماغه؟",
          "الأكسولوتل (Axolotl)"
        ],
        "en": [
          "Which endangered Mexican salamander can regenerate lost limbs, heart tissue, and brain parts?",
          "The axolotl"
        ]
      },
      {
        "ar": [
          "أي حيوان ثديي بري ضخم يشتهر بأنه غير قادر جسدياً على القفز؟",
          "الفيل"
        ],
        "en": [
          "Which massive land mammal is famous for being physically unable to jump?",
          "The elephant"
        ]
      },
      {
        "ar": [
          "ما اسم الكائن البحري اللاسع الذي يُطلق عليه «قنديل البحر الخالد» لقدرته على العودة لمرحلة الطفولة؟",
          "Turritopsis dohrnii"
        ],
        "en": [
          "Which creature is nicknamed the 'immortal jellyfish' because it can revert to its juvenile polyp stage?",
          "Turritopsis dohrnii"
        ]
      },
      {
        "ar": [
          "ما اسم الحيوان الصغير في أفريقيا الذي يُعد أكثر السنوريات نجاحاً في الصيد (بنسبة نجاح تفوق 50%)؟",
          "القط أسود القدمين (Black-footed cat)"
        ],
        "en": [
          "Which tiny African wildcat is actually the deadliest feline hunter by success rate?",
          "The black-footed cat"
        ]
      },
      {
        "ar": [
          "أي حيوان أليف ذو حوافر يستطيع النوم واقفاً عبر قفل مفاصل أرجله؟",
          "الحصان"
        ],
        "en": [
          "Which domesticated hoofed animal can sleep standing up by locking its leg joints?",
          "The horse"
        ]
      },
      {
        "ar": [
          "ما اسم الحوت الذي يُغني أطول وأعقد الأغاني تحت الماء ويمكن سماعها لمسافات شاسعة؟",
          "الحوت الأحدب (Humpback Whale)"
        ],
        "en": [
          "Which baleen whale is famous for composing complex underwater songs?",
          "The humpback whale"
        ]
      },
      {
        "ar": [
          "ما اسم الحيوان الذي يخرج مخروطه أو لسانه بطول يفوق طول جسمه لصيد الحشرات؟",
          "الحرباء (Chameleon)"
        ],
        "en": [
          "Which reptile's tongue can shoot out up to twice the length of its own body?",
          "The chameleon"
        ]
      },
      {
        "ar": [
          "أي حيوان ثديي يفرز عرقاً وردياً/أحمر اللون يعمل كواقي شمس طبيعي ومضاد للبكتيريا؟",
          "فرس النهر"
        ],
        "en": [
          "Which African mammal secretes a reddish 'blood sweat' that acts as natural sunscreen?",
          "The hippopotamus"
        ]
      },
      {
        "ar": [
          "كم عيناً تمتلك النحلة؟",
          "5 عيون (عينان مركبتان و3 أعين بسيطة)"
        ],
        "en": [
          "How many eyes does a honeybee have?",
          "5 (two compound eyes and three simple eyes)"
        ]
      },
      {
        "ar": [
          "ما اسم نوع الخفافيش التي تتغذى حصرياً على الدماء في أمريكا اللاتينية؟",
          "الخفاش مصاص الدماء (Vampire Bat)"
        ],
        "en": [
          "Which bat species feeds exclusively on blood?",
          "The vampire bat"
        ]
      },
      {
        "ar": [
          "أي حيوان مفترس في أستراليا يُعرف بصوته المخيف وفكه القوي جداً نسبة لحجمه؟",
          "شيطان تسمانيا (Tasmanian Devil)"
        ],
        "en": [
          "Which carnivorous Australian marsupial is famous for its fierce screech and powerful bite?",
          "The Tasmanian devil"
        ]
      },
      {
        "ar": [
          "ما اسم الحيوان البحري الذكر الذي يحمل البيض المخصب في جراب بطنه ويلد الصغار بدلاً من الأنثى؟",
          "فرس البحر (Seahorse)"
        ],
        "en": [
          "In which marine species do the males carry the fertilized eggs and give birth?",
          "The seahorse"
        ]
      },
      {
        "ar": [
          "ما اسم الكلب البري الأسترالي الأصلي الذي عاش في البرية منذ آلاف السنين؟",
          "الدينغو (Dingo)"
        ],
        "en": [
          "What is the name of Australia's native wild dog?",
          "The dingo"
        ]
      },
      {
        "ar": [
          "أي طائر في نيوزيلندا لا يطير ويمتلك منقاراً طويلاً وفتحتي أنف في طرف منقاره؟",
          "طائر الكيوي (Kiwi)"
        ],
        "en": [
          "Which flightless New Zealand bird is the only bird with nostrils at the very tip of its beak?",
          "The kiwi"
        ]
      },
      {
        "ar": [
          "ما اسم النمر الأمريكي المرقط الذي يمتلك أقوى عضة بين جميع السنوريات ويمكنه كسر قوقعة السلاحف؟",
          "اليغور (الجاغوار / Jaguar)"
        ],
        "en": [
          "Which big cat of the Americas has the strongest bite force relative to size among all felines?",
          "The jaguar"
        ]
      },
      {
        "ar": [
          "كم يوماً يستغرق حمل الفيل الأفريقي تقريباً (أطول فترة حمل بين الثدييات البرية)؟",
          "حوالي 22 شهراً (640–660 يوماً)"
        ],
        "en": [
          "Roughly how long is an African elephant's gestation period, the longest of any land mammal?",
          "22 months"
        ]
      },
      {
        "ar": [
          "ما اسم القرد ذو الأنف الطويل المتدلي الذي يعيش في جزيرة بورنيو فقط؟",
          "قرد الململة / قرد الخرطوم (Proboscis Monkey)"
        ],
        "en": [
          "Which Borneo monkey is famous for the male's large, pendulous nose?",
          "The proboscis monkey"
        ]
      },
      {
        "ar": [
          "أي حشرة تطير وتمتلك أكبر عيون مقارنة بحجم جسمها وتصطاد البعوض في الهواء بدقة 95%؟",
          "اليعسوب (Dragonfly)"
        ],
        "en": [
          "Which aerial insect has a ~95% hunting success rate, making it one of nature's top predators?",
          "The dragonfly"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "ما اسم الروبيان البحري الملون الذي يضرب فريسته بسرعة رصاصة عيار 22 ويُحدث فقاعة ضوئية وحرارة تعادل سطح الشمس؟",
          "روبيان السرعوف (Mantis Shrimp)"
        ],
        "en": [
          "Which colorful marine crustacean punches with the speed of a .22 caliber bullet, causing sonoluminescence?",
          "The mantis shrimp"
        ]
      },
      {
        "ar": [
          "ما اسم القرد الوحيد الذي يعيش في البرية في قارة أوروبا (في جبل طارق)؟",
          "المكاك البربري (Barbary Macaque)"
        ],
        "en": [
          "What is the only wild monkey species native to Europe (found in Gibraltar)?",
          "The Barbary macaque"
        ]
      },
      {
        "ar": [
          "أي حيوان ثديي يمتلك أكبر دماغ من حيث الكتلة المطلقة على وجه الأرض؟",
          "حوت العنبر (Sperm Whale)"
        ],
        "en": [
          "Which animal has the largest brain of any creature on Earth?",
          "The sperm whale"
        ]
      },
      {
        "ar": [
          "ما اسم الحيوان المدرع في أمريكا الجنوبية الذي يلد دائماً 4 توائم متطابقة من بويضة واحدة؟",
          "المدرع ذو التسعة أحزمة (Nine-banded Armadillo)"
        ],
        "en": [
          "Which armored mammal almost always gives birth to four identical quadruplets?",
          "The nine-banded armadillo"
        ]
      },
      {
        "ar": [
          "ما اسم نوع الخلد الأعمى العاري في شرق أفريقيا الذي لا يشعر بألم الأحماض ويقاوم السرطان ويعيش في مستعمرات تشبه النمل؟",
          "فأر الخلد العاري (Naked Mole-Rat)"
        ],
        "en": [
          "Which burrowing African rodent is nearly immune to cancer, feels little acid pain, and lives like bees in a colony?",
          "The naked mole-rat"
        ]
      },
      {
        "ar": [
          "ما الاسم العلمي لحيوان «الومبت» الأسترالي الذي ينتج فضلات على شكل مكعبات لمنع تدحرجها؟",
          "الومبت (Wombat / Vombatidae)"
        ],
        "en": [
          "Which Australian marsupial famously produces cube-shaped poop?",
          "The wombat"
        ]
      },
      {
        "ar": [
          "أي سمكة تعيش في أعماق البحار وتُعد أطول الفقاريات عمراً على وجه الأرض (قد يتجاوز عمرها 400 عام)؟",
          "قرش غرينلاند (Greenland Shark)"
        ],
        "en": [
          "Which deep-sea shark is the longest-living vertebrate known, reaching 300–500 years old?",
          "The Greenland shark"
        ]
      },
      {
        "ar": [
          "ما اسم الببغاء الليلي النادر في نيوزيلندا الذي لا يستطيع الطيران؟",
          "الكاكابو (Kakapo)"
        ],
        "en": [
          "What is the world's only flightless, nocturnal parrot, native to New Zealand?",
          "The kakapo"
        ]
      },
      {
        "ar": [
          "ما اسم الحيوان المجهري البالغ صغره الذي ينجو من الفضاء الخارجي والإشعاع ودرجات حرارة قرب الصفر المطلق؟",
          "التارديغراد / دب الماء (Tardigrade)"
        ],
        "en": [
          "What microscopic eight-legged 'water bear' can survive the vacuum of outer space?",
          "The tardigrade"
        ]
      },
      {
        "ar": [
          "كم عدد الأسنان التي يمتلكها الحلزون تقريباً في لسانه (السفن/Radula)؟",
          "من 1,000 إلى أكثر من 20,000 سن مجهري"
        ],
        "en": [
          "Roughly how many microscopic teeth can a garden snail have on its radula?",
          "Over 10,000 (up to ~20,000)"
        ]
      },
      {
        "ar": [
          "أي طائر يبني أكبر عش فردي بين جميع الطيور (قد يتجاوز وزنه طناً واحداً)؟",
          "العقاب الأصلع (Bald Eagle)"
        ],
        "en": [
          "Which bird holds the record for building the largest single bird nest (over 2 tons)?",
          "The bald eagle"
        ]
      },
      {
        "ar": [
          "ما اسم الحيوان الثديي المخطط الأرجل في غابات الكونغو الذي يُعد القريب الحي الوحيد للزرافة؟",
          "الأوكابي (Okapi)"
        ],
        "en": [
          "What shy striped forest mammal of the Congo is the giraffe's only living close relative?",
          "The okapi"
        ]
      },
      {
        "ar": [
          "في مملكة النحل، كيف يخبر النحل الكشاف بقية الخلية عن موقع الزهور واتجاهها بالنسبة للشمس؟",
          "رقصة الاهتزاز (Waggle Dance)"
        ],
        "en": [
          "How do honeybees communicate the exact direction and distance of flowers to hive-mates?",
          "The waggle dance"
        ]
      },
      {
        "ar": [
          "ما اسم السمكة الكهربائية في أمريكا الجنوبية التي تولّد صدمات تتجاوز 600 فولت (وهي في الواقع نوع من الأسماك السكينية وليس ثعباناً)؟",
          "الأنقليس الكهربائي (ثعبان البحر الكهربائي)"
        ],
        "en": [
          "Which South American freshwater fish can generate electric shocks over 600 volts?",
          "The electric eel"
        ]
      },
      {
        "ar": [
          "ما اسم العنكبوت الذي يصنع شبكته من أقوى حرير بيولوجي معروف على الأرض (أقوى من الكيفلار) في مدغشقر؟",
          "عنكبوت لحاء داروين (Darwin's Bark Spider)"
        ],
        "en": [
          "Which Madagascar spider spins the toughest known biological silk?",
          "Darwin's bark spider"
        ]
      },
      {
        "ar": [
          "أي حيوان ثديي طائر في جنوب شرق آسيا ينزلق بين الأشجار وليس خفاشاً بل يشبه الليمور؟",
          "الكولوغو (الليمور الطائر / Colugo)"
        ],
        "en": [
          "Which gliding mammal of Southeast Asia has the largest gliding membrane of any mammal?",
          "The colugo (flying lemur)"
        ]
      },
      {
        "ar": [
          "ما اسم السمكة التي تعيش في أعماق البحار وتستخدم طُعماً مضيئاً أمام فمها لجذب الفرائس؟",
          "سمكة أبو الشص (Anglerfish)"
        ],
        "en": [
          "Which deep-sea fish uses a glowing bioluminescent lure dangling in front of its mouth?",
          "The deep-sea anglerfish"
        ]
      },
      {
        "ar": [
          "كم عدد الجفون التي يمتلكها الجمل لحماية عينيه من عواصف الرمل؟",
          "3 جفون (منها جفن شفاف كالزجاج)"
        ],
        "en": [
          "How many eyelids does a camel have per eye to protect against sandstorms?",
          "3"
        ]
      },
      {
        "ar": [
          "ما اسم الغزال أو الظبي الصحراوي في شبه الجزيرة العربية الذي أُعيد إكثاره بعد أن كاد ينقرض من البرية؟",
          "المها العربي (Arabian Oryx)"
        ],
        "en": [
          "Which iconic white desert antelope of Arabia was saved from extinction through captive breeding?",
          "The Arabian oryx"
        ]
      },
      {
        "ar": [
          "أي نوع من الطيور البحرية ينام أحياناً أثناء الطيران المتواصل لأسابيع فوق المحيط؟",
          "طائر الفرقاطة (Frigatebird)"
        ],
        "en": [
          "Which seabird can stay aloft for weeks over the ocean, sleeping in brief bursts while flying?",
          "The frigatebird"
        ]
      }
    ]
  },
  "islam": {
    "1": [
      {
        "ar": [
          "كم عدد أركان الإسلام الخمسة؟",
          "5 أركان"
        ],
        "en": [
          "How many Pillars of Islam are there?",
          "5"
        ]
      },
      {
        "ar": [
          "ما أول سورة في ترتيب المصحف الشريف؟",
          "سورة الفاتحة"
        ],
        "en": [
          "What is the very first chapter (Surah) of the Quran?",
          "Surah Al-Fatihah"
        ]
      },
      {
        "ar": [
          "كم عدد الصلوات المفروضة على المسلم في اليوم والليلة؟",
          "5 صلوات"
        ],
        "en": [
          "How many daily obligatory prayers are there in Islam?",
          "5"
        ]
      },
      {
        "ar": [
          "إلى أي قبلة يتجه المسلمون في صلاتهم؟",
          "الكعبة المشرفة في مكة"
        ],
        "en": [
          "Toward which sacred structure do Muslims face during prayer?",
          "The Kaaba in Mecca"
        ]
      },
      {
        "ar": [
          "في أي شهر هجري يؤدي المسلمون فريضة الحج؟",
          "ذو الحجة"
        ],
        "en": [
          "In which Islamic lunar month does the Hajj pilgrimage take place?",
          "Dhu al-Hijjah"
        ]
      },
      {
        "ar": [
          "ما اسم الشهر الذي يصوم فيه المسلمون من الفجر حتى المغرب؟",
          "شهر رمضان"
        ],
        "en": [
          "What is the name of the holy month of fasting in Islam?",
          "Ramadan"
        ]
      },
      {
        "ar": [
          "ما العيد الذي يحتفل به المسلمون بعد انتهاء شهر رمضان مباشرة؟",
          "عيد الفطر"
        ],
        "en": [
          "Which Eid is celebrated immediately after the end of Ramadan?",
          "Eid al-Fitr"
        ]
      },
      {
        "ar": [
          "كم عدد سور القرآن الكريم؟",
          "114 سورة"
        ],
        "en": [
          "How many chapters (Surahs) are in the Quran?",
          "114"
        ]
      },
      {
        "ar": [
          "ما أول شهر في التقويم الهجري؟",
          "شهر محرم"
        ],
        "en": [
          "What is the first month of the Islamic Hijri calendar?",
          "Muharram"
        ]
      },
      {
        "ar": [
          "ما اسم المدينة التي هاجر إليها النبي محمد ﷺ؟",
          "المدينة المنورة"
        ],
        "en": [
          "To which city did Prophet Muhammad (PBUH) migrate in the Hijrah?",
          "Medina"
        ]
      },
      {
        "ar": [
          "من هو أول مؤذن في الإسلام؟",
          "بلال بن رباح"
        ],
        "en": [
          "Who was the first Muezzin (caller to prayer) in Islam?",
          "Bilal ibn Rabah"
        ]
      },
      {
        "ar": [
          "ما اسم الغار الذي نزل فيه الوحي أول مرة على النبي محمد ﷺ؟",
          "غار حراء"
        ],
        "en": [
          "What is the name of the cave where the first revelation came to Prophet Muhammad (PBUH)?",
          "Cave of Hira"
        ]
      },
      {
        "ar": [
          "ما أطول سورة في القرآن الكريم؟",
          "سورة البقرة"
        ],
        "en": [
          "What is the longest Surah in the Quran?",
          "Surah Al-Baqarah"
        ]
      },
      {
        "ar": [
          "ما قبلة المسلمين الأولى قبل التوجه إلى الكعبة؟",
          "المسجد الأقصى"
        ],
        "en": [
          "What was the first Qiblah (direction of prayer) for Muslims?",
          "Al-Aqsa Mosque"
        ]
      },
      {
        "ar": [
          "من هي أول زوجة للنبي محمد ﷺ وأول من آمن به؟",
          "خديجة بنت خويلد رضي الله عنها"
        ],
        "en": [
          "Who was the first wife of Prophet Muhammad (PBUH) and the first person to accept Islam?",
          "Khadijah bint Khuwaylid"
        ]
      },
      {
        "ar": [
          "ما اسم البئر المباركة الموجودة في المسجد الحرام بمكة؟",
          "بئر زمزم"
        ],
        "en": [
          "What is the name of the sacred well located within Masjid al-Haram in Mecca?",
          "Zamzam Well"
        ]
      },
      {
        "ar": [
          "ما اسم الكتاب السماوي الذي أُنزل على النبي عيسى عليه السلام؟",
          "الإنجيل"
        ],
        "en": [
          "Which scripture was revealed to Prophet Isa (Jesus, PBUH)?",
          "The Injil (Gospel)"
        ]
      },
      {
        "ar": [
          "كم عدد أجزاء القرآن الكريم؟",
          "30 جزءاً"
        ],
        "en": [
          "Into how many Juz' (parts) is the Quran divided?",
          "30"
        ]
      },
      {
        "ar": [
          "ما اسم الملك الموكل بنزول الوحي على الأنبياء؟",
          "جبريل عليه السلام"
        ],
        "en": [
          "Which angel delivered Allah's revelations to the Prophets?",
          "Angel Jibreel (Gabriel)"
        ]
      },
      {
        "ar": [
          "ما العيد الذي يرتبط بموسم الحج والأضحية في العاشر من ذي الحجة؟",
          "عيد الأضحى"
        ],
        "en": [
          "Which Eid is celebrated on the 10th of Dhu al-Hijjah during Hajj?",
          "Eid al-Adha"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما السورة التي تعدل ثلث القرآن الكريم في الأجر؟",
          "سورة الإخلاص"
        ],
        "en": [
          "Which Surah is said to be equal in reward to one-third of the Quran?",
          "Surah Al-Ikhlas"
        ]
      },
      {
        "ar": [
          "ما أقصر سورة في القرآن الكريم؟",
          "سورة الكوثر"
        ],
        "en": [
          "What is the shortest Surah in the Quran?",
          "Surah Al-Kawthar"
        ]
      },
      {
        "ar": [
          "من النبي الذي ابتلعه الحوت ونجاه الله بدعائه في الظلمات؟",
          "يونس عليه السلام"
        ],
        "en": [
          "Which Prophet was swallowed by a great fish/whale and saved by his supplication?",
          "Prophet Yunus (Jonah, PBUH)"
        ]
      },
      {
        "ar": [
          "من النبي الملقب بـ«خليل الله»؟",
          "إبراهيم عليه السلام"
        ],
        "en": [
          "Which Prophet is titled 'Khalilullah' (Friend of Allah)?",
          "Prophet Ibrahim (Abraham, PBUH)"
        ]
      },
      {
        "ar": [
          "كم عدد الأنبياء والرسل المذكورين بأسمائهم في القرآن الكريم؟",
          "25 نبياً ورسولاً"
        ],
        "en": [
          "How many Prophets are mentioned by name in the Quran?",
          "25"
        ]
      },
      {
        "ar": [
          "ما أول مسجد بُني في الإسلام في عهد النبي ﷺ؟",
          "مسجد قباء"
        ],
        "en": [
          "What was the very first mosque built in Islam?",
          "Quba Mosque"
        ]
      },
      {
        "ar": [
          "ما اسم الغار الذي اختبأ فيه النبي ﷺ وأبو بكر الصديق أثناء الهجرة؟",
          "غار ثور"
        ],
        "en": [
          "In which cave did Prophet Muhammad (PBUH) and Abu Bakr shelter during the Hijrah?",
          "Cave of Thawr"
        ]
      },
      {
        "ar": [
          "من الصحابي الذي أشار على النبي ﷺ بحفر الخندق في غزوة الأحزاب؟",
          "سلمان الفارسي"
        ],
        "en": [
          "Which companion suggested digging a trench in the Battle of the Trench?",
          "Salman al-Farsi"
        ]
      },
      {
        "ar": [
          "ما السورة التي تُسمى «عروس القرآن»؟",
          "سورة الرحمن"
        ],
        "en": [
          "Which Surah is famously referred to as 'The Bride of the Quran'?",
          "Surah Ar-Rahman"
        ]
      },
      {
        "ar": [
          "ما الليلة المباركة في رمضان التي هي خير من ألف شهر؟",
          "ليلة القدر"
        ],
        "en": [
          "Which blessed night in Ramadan is better than a thousand months?",
          "Laylat al-Qadr"
        ]
      },
      {
        "ar": [
          "من النبي الذي كلّمه الله تكليماً وأُرسل إلى فرعون؟",
          "موسى عليه السلام"
        ],
        "en": [
          "Which Prophet spoke directly to Allah and was sent to Pharaoh?",
          "Prophet Musa (Moses, PBUH)"
        ]
      },
      {
        "ar": [
          "من الصحابي الملقب بـ«سيف الله المسلول»؟",
          "خالد بن الوليد"
        ],
        "en": [
          "Which companion was titled 'The Drawn Sword of Allah'?",
          "Khalid ibn al-Walid"
        ]
      },
      {
        "ar": [
          "ما اسم أول غزوة كبرى وقعت بين المسلمين وقريش في السنة الثانية للهجرة؟",
          "غزوة بدر"
        ],
        "en": [
          "What was the first major battle in Islamic history, fought in 2 AH?",
          "The Battle of Badr"
        ]
      },
      {
        "ar": [
          "من النبي الذي آتاه الله الحكمة وسخّر له الريح والجن والطير؟",
          "سليمان عليه السلام"
        ],
        "en": [
          "Which Prophet was granted command over the wind, jinn, and speech of birds?",
          "Prophet Sulaiman (Solomon, PBUH)"
        ]
      },
      {
        "ar": [
          "كم عدد أركان الإيمان الستة؟",
          "6 أركان"
        ],
        "en": [
          "How many Articles of Faith (Iman) are there in Islam?",
          "6"
        ]
      },
      {
        "ar": [
          "ما اسم السورة التي يُستحب قراءتها كل يوم جمعة وتذكر قصة موسى والخضر؟",
          "سورة الكهف"
        ],
        "en": [
          "Which Surah is recommended to read every Friday and tells the story of Musa and Al-Khidr?",
          "Surah Al-Kahf"
        ]
      },
      {
        "ar": [
          "من النبي الذي أُرسل إلى قوم ثمود؟",
          "صالح عليه السلام"
        ],
        "en": [
          "Which Prophet was sent to the people of Thamud?",
          "Prophet Salih (PBUH)"
        ]
      },
      {
        "ar": [
          "كم عدد ركعات صلاة الفجر المفروضة؟",
          "ركعتان"
        ],
        "en": [
          "How many obligatory Rak'ahs are in the Fajr prayer?",
          "2"
        ]
      },
      {
        "ar": [
          "في أي سورة تكررت آية «فبأي آلاء ربكما تكذبان» 31 مرة؟",
          "سورة الرحمن"
        ],
        "en": [
          "In which Surah is the verse 'So which of the favors of your Lord would you deny?' repeated 31 times?",
          "Surah Ar-Rahman"
        ]
      },
      {
        "ar": [
          "ما اسم أم النبي عيسى عليه السلام التي سُمّيت سورة كاملة باسمها في القرآن؟",
          "مريم عليها السلام"
        ],
        "en": [
          "Who is the only woman named in the Quran who also has an entire Surah named after her?",
          "Maryam (Mary)"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "في أي سنة هجرية فُرض صيام شهر رمضان المبارك؟",
          "السنة الثانية للهجرة (2 هـ)"
        ],
        "en": [
          "In which Hijri year was fasting in Ramadan made obligatory?",
          "2 AH"
        ]
      },
      {
        "ar": [
          "في أي عام ميلادي وقعت الهجرة النبوية من مكة إلى المدينة؟",
          "622 ميلادية"
        ],
        "en": [
          "In which Gregorian year did the Hijrah from Mecca to Medina take place?",
          "622 CE"
        ]
      },
      {
        "ar": [
          "من العالم المسلم الذي وضع كتاب «المقدمة» ويُعد مؤسس علم الاجتماع؟",
          "ابن خلدون"
        ],
        "en": [
          "Which Muslim scholar wrote the 'Muqaddimah' and is considered a founder of sociology?",
          "Ibn Khaldun"
        ]
      },
      {
        "ar": [
          "من العالم المسلم المنسوب إليه علم الجبر وصاحب كتاب «الجبر والمقابلة»؟",
          "محمد بن موسى الخوارزمي"
        ],
        "en": [
          "Which Muslim mathematician's work gave us the word 'algebra'?",
          "Al-Khwarizmi"
        ]
      },
      {
        "ar": [
          "من الرحالة المغربي الشهير الذي جاب العالم الإسلامي وألّف «تحفة النظار في غرائب الأمصار»؟",
          "ابن بطوطة"
        ],
        "en": [
          "Which 14th-century Moroccan explorer traveled over 117,000 km and wrote the 'Rihla'?",
          "Ibn Battuta"
        ]
      },
      {
        "ar": [
          "من الطبيب والفيلسوف المسلم مؤلف كتاب «القانون في الطب»؟",
          "ابن سينا"
        ],
        "en": [
          "Which Muslim polymath authored the medical encyclopedia 'The Canon of Medicine'?",
          "Ibn Sina (Avicenna)"
        ]
      },
      {
        "ar": [
          "من الخليفة العباسي الذي ازدهر في عهده «بيت الحكمة» في بغداد؟",
          "المأمون"
        ],
        "en": [
          "Which Abbasid caliph famously championed the House of Wisdom in Baghdad?",
          "Al-Ma'mun"
        ]
      },
      {
        "ar": [
          "في أي مدينة يقع الجامع الأزهر العريق؟",
          "القاهرة"
        ],
        "en": [
          "In which city is the historic Al-Azhar Mosque located?",
          "Cairo"
        ]
      },
      {
        "ar": [
          "من مؤسس مدينة القيروان في تونس وأحد أبرز قادة الفتوحات؟",
          "عقبة بن نافع"
        ],
        "en": [
          "Who founded the historic city of Kairouan in Tunisia?",
          "Uqba ibn Nafi"
        ]
      },
      {
        "ar": [
          "من العالم الأندلسي المنسوب إليه أول محاولة معروفة للطيران الشراعي؟",
          "عباس بن فرناس"
        ],
        "en": [
          "Which Andalusian Muslim polymath is famous for his early aviation attempt?",
          "Abbas ibn Firnas"
        ]
      },
      {
        "ar": [
          "ما السورة القرآنية الوحيدة التي لا تبدأ بالبسملة؟",
          "سورة التوبة"
        ],
        "en": [
          "Which is the only Surah in the Quran that does not begin with Bismillah?",
          "Surah At-Tawbah"
        ]
      },
      {
        "ar": [
          "ما اسم السورة التي ذُكرت فيها البسملة مرتين؟",
          "سورة النمل"
        ],
        "en": [
          "Which Surah contains the Bismillah twice?",
          "Surah An-Naml"
        ]
      },
      {
        "ar": [
          "ما اسم المعركة التي استُشهد فيها أسد الله حمزة بن عبد المطلب؟",
          "غزوة أحد"
        ],
        "en": [
          "In which battle was Hamza ibn Abdul-Muttalib martyred?",
          "The Battle of Uhud"
        ]
      },
      {
        "ar": [
          "في أي سنة هجرية وُقّع صلح الحديبية؟",
          "السنة السادسة للهجرة (6 هـ)"
        ],
        "en": [
          "In which Hijri year was the Treaty of Hudaybiyyah signed?",
          "6 AH"
        ]
      },
      {
        "ar": [
          "ما اسم القائد الذي فتح مصر في عهد الخليفة عمر بن الخطاب؟",
          "عمرو بن العاص"
        ],
        "en": [
          "Who led the Muslim expedition into Egypt during the caliphate of Umar ibn al-Khattab?",
          "Amr ibn al-As"
        ]
      },
      {
        "ar": [
          "ما اسم الصرح المعماري الإسلامي ذي القبة الذهبية في القدس (الذي بُني عام 691م)؟",
          "قبة الصخرة المشرفة"
        ],
        "en": [
          "What iconic golden-domed Islamic shrine in Jerusalem was completed in 691 CE?",
          "The Dome of the Rock"
        ]
      },
      {
        "ar": [
          "ما اسم المسجد الأندلسي الشهير في قرطبة بأعمدته ذات الأقواس المخططة بالأحمر والأبيض؟",
          "جامع قرطبة الكبير"
        ],
        "en": [
          "What famous Andalusian mosque in Spain is known for its striped red-and-white arches?",
          "The Great Mosque of Cordoba"
        ]
      },
      {
        "ar": [
          "ما اسم الجامعة التي أسستها فاطمة الفهرية في فاس وتُعد أقدم جامعة عاملة في العالم؟",
          "جامعة القرويين"
        ],
        "en": [
          "Which university in Fez, founded by Fatima al-Fihri, is the oldest continually operating university?",
          "Al-Qarawiyyin University"
        ]
      },
      {
        "ar": [
          "ما اسم النهرين اللذين وُلِد عندهما العديد من مراكز الحضارة والعلم الإسلامي كالكوفة وبغداد؟",
          "دجلة والفرات"
        ],
        "en": [
          "Between which two great rivers were Baghdad and Kufa built?",
          "The Tigris and Euphrates"
        ]
      },
      {
        "ar": [
          "من النبي الذي بنى السفينة بأمر الله لينجو المؤمنون من الطوفان؟",
          "نوح عليه السلام"
        ],
        "en": [
          "Which Prophet built the Ark by Allah's command?",
          "Prophet Nuh (Noah, PBUH)"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "من العالم المسلم الذي أسس علم البصريات التجريبي وألّف كتاب «المناظر»؟",
          "الحسن بن الهيثم"
        ],
        "en": [
          "Which Muslim scientist wrote the 'Book of Optics' (Kitab al-Manazir) and pioneered the scientific method?",
          "Ibn al-Haytham (Alhazen)"
        ]
      },
      {
        "ar": [
          "من الجغرافي المسلم الذي رسم خريطة العالم الشهيرة «نزهة المشتاق في اختراق الآفاق»؟",
          "الشريف الإدريسي"
        ],
        "en": [
          "Which 12th-century Muslim geographer created the 'Tabula Rogeriana' world map?",
          "Al-Idrisi"
        ]
      },
      {
        "ar": [
          "من الطبيب الأندلسي الملقب بأبي الجراحة الحديثة وصاحب موسوعة «التصريف»؟",
          "أبو القاسم الزهراوي"
        ],
        "en": [
          "Which Andalusian physician is known as the father of operative surgery for his book 'Al-Tasrif'?",
          "Al-Zahrawi (Abulcasis)"
        ]
      },
      {
        "ar": [
          "من العالم المسلم الملقب بـ«أبو الكيمياء» وصاحب التجارب في التقطير والأحماض؟",
          "جابر بن حيان"
        ],
        "en": [
          "Which early Muslim polymath is widely called the 'Father of Chemistry'?",
          "Jabir ibn Hayyan (Geber)"
        ]
      },
      {
        "ar": [
          "من المهندس والمخترع المسلم الذي ابتكر الساعة المائية ذات الفيل وكتب «الجامع بين العلم والعمل النافع في صناعة الحيل»؟",
          "بديع الزمان الجزري"
        ],
        "en": [
          "Which Muslim engineer invented the Elephant Clock and early crankshafts?",
          "Al-Jazari"
        ]
      },
      {
        "ar": [
          "من الفيلسوف والطبيب الأندلسي صاحب كتاب «تهافت التهافت» وشارح فلسفة أرسطو؟",
          "ابن رشد"
        ],
        "en": [
          "Which Andalusian philosopher and physician wrote 'The Incoherence of the Incoherence'?",
          "Ibn Rushd (Averroes)"
        ]
      },
      {
        "ar": [
          "ما اسم الكتاب الشهير للإمام أبي حامد الغزالي الذي يجمع بين الفقه والأخلاق وتزكية النفس؟",
          "إحياء علوم الدين"
        ],
        "en": [
          "What is the title of Imam Al-Ghazali's magnum opus on Islamic spirituality and ethics?",
          "Ihya Ulum al-Din (Revival of the Religious Sciences)"
        ]
      },
      {
        "ar": [
          "كم عدد السنوات التي استغرقها نزول القرآن الكريم تقريباً؟",
          "23 سنة"
        ],
        "en": [
          "Over approximately how many years was the Quran revealed?",
          "23 years"
        ]
      },
      {
        "ar": [
          "من العالم المسلم الذي قاس محيط الأرض بدقة مذهلة في القرن الحادي عشر باستخدام جبل وأسطرلاب؟",
          "أبو الريحان البيروني"
        ],
        "en": [
          "Which 11th-century Muslim scholar accurately calculated the Earth's radius using trigonometry and a mountain?",
          "Al-Biruni"
        ]
      },
      {
        "ar": [
          "ما اسم البيعة التي بايع فيها الأنصار النبي ﷺ قبل الهجرة بعام عند العقبة في مكة؟",
          "بيعة العقبة الثانية (الكبرى)"
        ],
        "en": [
          "What pledge did the Ansar make to Prophet Muhammad (PBUH) a year before the Hijrah?",
          "The Second Pledge of al-Aqabah"
        ]
      },
      {
        "ar": [
          "من الصحابية الجليلة الملقبة بـ«ذات النطاقين»؟",
          "أسماء بنت أبي بكر رضي الله عنهما"
        ],
        "en": [
          "Which female companion was titled 'Dhat an-Nitaqayn' (She of the Two Waistbands)?",
          "Asma bint Abi Bakr"
        ]
      },
      {
        "ar": [
          "ما اسم أول معركة بحرية كبرى انتصر فيها المسلمون عام 34 هـ في البحر المتوسط؟",
          "معركة ذات الصواري"
        ],
        "en": [
          "What was the first major naval victory in Islamic history, fought in 34 AH / 655 CE?",
          "Battle of the Masts (Dhat al-Sawari)"
        ]
      },
      {
        "ar": [
          "من الطبيب الدمشقي المسلم الذي اكتشف الدورة الدموية الصغرى (الرئوية) قبل هارفي بقرون؟",
          "ابن النفيس"
        ],
        "en": [
          "Which 13th-century Muslim physician first described pulmonary circulation?",
          "Ibn al-Nafis"
        ]
      },
      {
        "ar": [
          "ما اسم الآلة الفلكية القديمة التي طوّرها العلماء المسلمون لحساب الوقت ومواقع النجوم والقبلة؟",
          "الأسطرلاب (Astrolabe)"
        ],
        "en": [
          "Which ancient astronomical instrument did Muslim scholars refine to determine prayer times and Qibla?",
          "The Astrolabe"
        ]
      },
      {
        "ar": [
          "من الشاعرة الصحابية المخضرمة الشهيرة برثاء إخوتها الأربعة الذين استُشهدوا في القادسية؟",
          "الخنساء"
        ],
        "en": [
          "Which famous Arab poetess and companion is renowned for her elegies?",
          "Al-Khansa"
        ]
      },
      {
        "ar": [
          "ما اسم المعاهدة أو الوثيقة التاريخية التي كتبها النبي ﷺ لتنظيم العلاقة بين سكان المدينة المنورة؟",
          "صحيفة المدينة (دستور المدينة)"
        ],
        "en": [
          "What historic document did Prophet Muhammad (PBUH) establish to govern Medina's diverse communities?",
          "The Constitution of Medina (Sahifat al-Madinah)"
        ]
      },
      {
        "ar": [
          "ما السورة القرآنية التي تضم أطول آية في القرآن الكريم (آية الدين)؟",
          "سورة البقرة (الآية 282)"
        ],
        "en": [
          "In which Surah is the longest verse of the Quran (Ayat al-Dayn, verse 282) found?",
          "Surah Al-Baqarah"
        ]
      },
      {
        "ar": [
          "من الفيلسوف المسلم الملقب بـ«المعلم الثاني» بعد أرسطو؟",
          "أبو نصر الفارابي"
        ],
        "en": [
          "Which Muslim philosopher was titled 'The Second Teacher' after Aristotle?",
          "Al-Farabi"
        ]
      },
      {
        "ar": [
          "ما اسم المئذنة الملوية الشهيرة التي بُنيت في القرن التاسع الميلادي في العراق؟",
          "مئذنة سامراء الملوية"
        ],
        "en": [
          "What famous spiral minaret was built in Iraq during the 9th century?",
          "The Great Mosque of Samarra (Malwiya Minaret)"
        ]
      },
      {
        "ar": [
          "ما اسم العام الذي توفيت فيه السيدة خديجة وأبو طالب قبل الهجرة؟",
          "عام الحزن"
        ],
        "en": [
          "What was the name given to the year in which Khadijah and Abu Talib passed away?",
          "The Year of Sorrow (Am al-Huzn)"
        ]
      }
    ]
  },
  "football": {
    "1": [
      {
        "ar": [
          "كم لاعباً يشارك من كل فريق داخل أرضية الملعب في مباراة كرة قدم رسمية؟",
          "11 لاعباً"
        ],
        "en": [
          "How many players per team are on the pitch in a standard football match?",
          "11"
        ]
      },
      {
        "ar": [
          "كم دقيقة يدوم الشوط الواحد في مباراة كرة القدم الرسمية؟",
          "45 دقيقة"
        ],
        "en": [
          "How many minutes long is one half of a standard football match?",
          "45 minutes"
        ]
      },
      {
        "ar": [
          "أي دولة استضافت بطولة كأس العالم 2022؟",
          "قطر"
        ],
        "en": [
          "Which country hosted the 2022 FIFA World Cup?",
          "Qatar"
        ]
      },
      {
        "ar": [
          "من قائد منتخب الأرجنتين المتوَّج بكأس العالم 2022؟",
          "ليونيل ميسي"
        ],
        "en": [
          "Who captained Argentina to victory in the 2022 FIFA World Cup?",
          "Lionel Messi"
        ]
      },
      {
        "ar": [
          "ما لون البطاقة التي يشهرها الحكم لطرد اللاعب مباشرة؟",
          "البطاقة الحمراء"
        ],
        "en": [
          "What color card does a referee show to send a player off immediately?",
          "Red card"
        ]
      },
      {
        "ar": [
          "ما اسم ملعب نادي ريال مدريد؟",
          "سانتياغو برنابيو"
        ],
        "en": [
          "What is the name of Real Madrid's home stadium?",
          "Santiago Bernabéu"
        ]
      },
      {
        "ar": [
          "ما اسم ملعب نادي برشلونة؟",
          "كامب نو (Camp Nou)"
        ],
        "en": [
          "What is the name of FC Barcelona's home stadium?",
          "Camp Nou"
        ]
      },
      {
        "ar": [
          "أي نادٍ إنجليزي يُلقب بـ«الشياطين الحمر»؟",
          "مانشستر يونايتد"
        ],
        "en": [
          "Which English Premier League club is nicknamed 'The Red Devils'?",
          "Manchester United"
        ]
      },
      {
        "ar": [
          "ما لون القميص الأساسي الشهير لمنتخب البرازيل؟",
          "الأصفر"
        ],
        "en": [
          "What is the primary jersey color of Brazil's national team?",
          "Yellow"
        ]
      },
      {
        "ar": [
          "من النجم البرتغالي الملقب بـ«الدون» والذي ارتدى القميص رقم 7 في ريال مدريد ويوفنتوس؟",
          "كريستيانو رونالدو"
        ],
        "en": [
          "Which Portuguese superstar famously wore number 7 for Manchester United and Real Madrid?",
          "Cristiano Ronaldo"
        ]
      },
      {
        "ar": [
          "كم نقطة يحصل عليها الفريق عند الفوز في مباراة الدوري؟",
          "3 نقاط"
        ],
        "en": [
          "How many points does a team earn for winning a league match?",
          "3 points"
        ]
      },
      {
        "ar": [
          "ما اسم الركلة التي تُنفذ من علامة تبعد 11 متراً عن المرمى؟",
          "ركلة الجزاء"
        ],
        "en": [
          "What kick is taken from the spot 12 yards (11 meters) from the goal?",
          "Penalty kick"
        ]
      },
      {
        "ar": [
          "ما اسم اللاعب المصري الذي يلعب جناحاً لنادي ليفربول؟",
          "محمد صلاح"
        ],
        "en": [
          "Which Egyptian forward stars as a winger for Liverpool FC?",
          "Mohamed Salah"
        ]
      },
      {
        "ar": [
          "ما اسم الجائزة السنوية الذهبية التي تمنحها مجلة فرانس فوتبول لأفضل لاعب في العالم؟",
          "الكرة الذهبية (Ballon d'Or)"
        ],
        "en": [
          "What is the prestigious annual award presented by France Football to the world's best player?",
          "Ballon d'Or"
        ]
      },
      {
        "ar": [
          "أي نادٍ سعودي انضم إليه كريستيانو رونالدو مطلع عام 2023؟",
          "نادي النصر"
        ],
        "en": [
          "Which Saudi Pro League club did Cristiano Ronaldo join in early 2023?",
          "Al-Nassr"
        ]
      },
      {
        "ar": [
          "ما اسم الكأس الأوروبية للأندية الأبطال التي تُعد أقوى بطولة أندية في العالم؟",
          "دوري أبطال أوروبا"
        ],
        "en": [
          "What is Europe's premier annual club football competition?",
          "UEFA Champions League"
        ]
      },
      {
        "ar": [
          "كم لاعباً من الفريق يستطيع لمس الكرة بيديه داخل منطقة الجزاء أثناء اللعب؟",
          "لاعب واحد فقط (حارس المرمى)"
        ],
        "en": [
          "How many players on a team are allowed to handle the ball inside their own penalty box?",
          "1 (the goalkeeper)"
        ]
      },
      {
        "ar": [
          "أي مدينة إنجليزية ينتمي إليها ناديا سيتي ويونايتد؟",
          "مانشستر"
        ],
        "en": [
          "Which English city is home to both City and United?",
          "Manchester"
        ]
      },
      {
        "ar": [
          "أي دولة استضافت كأس العالم 2018؟",
          "روسيا"
        ],
        "en": [
          "Which country hosted the 2018 FIFA World Cup?",
          "Russia"
        ]
      },
      {
        "ar": [
          "ما اسم البطولة الدولية التي تُقام كل أربع سنوات للمنتخبات الوطنية تحت إشراف الفيفا؟",
          "كأس العالم"
        ],
        "en": [
          "What quadrennial international tournament is FIFA's flagship competition?",
          "The FIFA World Cup"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "كم مرة فاز منتخب البرازيل بكأس العالم؟",
          "5 مرات"
        ],
        "en": [
          "How many times has Brazil won the FIFA World Cup?",
          "5"
        ]
      },
      {
        "ar": [
          "أي نادٍ هو الأكثر فوزاً بدوري أبطال أوروبا؟",
          "ريال مدريد"
        ],
        "en": [
          "Which club has won the most UEFA Champions League titles?",
          "Real Madrid"
        ]
      },
      {
        "ar": [
          "أي منتخب عربي وصل إلى نصف نهائي كأس العالم 2022؟",
          "المغرب"
        ],
        "en": [
          "Which Arab national team reached the semi-finals of the 2022 World Cup?",
          "Morocco"
        ]
      },
      {
        "ar": [
          "أي منتخب فاز بكأس العالم 2018؟",
          "فرنسا"
        ],
        "en": [
          "Which national team won the 2018 FIFA World Cup?",
          "France"
        ]
      },
      {
        "ar": [
          "أي منتخب فاز بكأس العالم 2014 في البرازيل؟",
          "ألمانيا"
        ],
        "en": [
          "Which national team won the 2014 FIFA World Cup?",
          "Germany"
        ]
      },
      {
        "ar": [
          "أي منتخب فاز بكأس العالم 2010 في جنوب أفريقيا؟",
          "إسبانيا"
        ],
        "en": [
          "Which national team won the 2010 FIFA World Cup?",
          "Spain"
        ]
      },
      {
        "ar": [
          "كم مرة فاز ليونيل ميسي بالكرة الذهبية؟",
          "8 مرات"
        ],
        "en": [
          "How many Ballon d'Or awards has Lionel Messi won?",
          "8"
        ]
      },
      {
        "ar": [
          "أي نادٍ إيطالي يُلقب بـ«السيدة العجوز»؟",
          "يوفنتوس"
        ],
        "en": [
          "Which Italian club is nicknamed 'The Old Lady'?",
          "Juventus"
        ]
      },
      {
        "ar": [
          "أي منتخب فاز ببطولة كأس أمم آسيا 2019 و2023 متتاليتين؟",
          "منتخب قطر"
        ],
        "en": [
          "Which national team won consecutive AFC Asian Cup titles in 2019 and 2023?",
          "Qatar"
        ]
      },
      {
        "ar": [
          "من المهاجم الفرنسي الذي سجّل هاتريك في نهائي كأس العالم 2022؟",
          "كيليان مبابي"
        ],
        "en": [
          "Which French forward scored a hat-trick in the 2022 World Cup Final?",
          "Kylian Mbappé"
        ]
      },
      {
        "ar": [
          "أي نادٍ إنجليزي فاز بلقب الدوري الإنجليزي الممتاز عام 2016 في واحدة من أكبر مفاجآت التاريخ؟",
          "ليستر سيتي"
        ],
        "en": [
          "Which English club pulled off a 5000-to-1 miracle to win the Premier League in 2015–16?",
          "Leicester City"
        ]
      },
      {
        "ar": [
          "ما اسم الديربي الشهير الذي يجمع بين ريال مدريد وبرشلونة؟",
          "الكلاسيكو (El Clásico)"
        ],
        "en": [
          "What is the famous name of the rivalry match between Real Madrid and Barcelona?",
          "El Clásico"
        ]
      },
      {
        "ar": [
          "أي نادٍ ألماني يُلقب بـ«البافاري» وهو الأكثر تتويجاً بالدوري الألماني؟",
          "بايرن ميونخ"
        ],
        "en": [
          "Which Munich club has won the most Bundesliga titles?",
          "Bayern Munich"
        ]
      },
      {
        "ar": [
          "ما اسم الحارس الإيطالي الأسطوري الذي قاد إيطاليا للفوز بكأس العالم 2006 ولعب طويلاً ليوفنتوس؟",
          "جانلويجي بوفون"
        ],
        "en": [
          "Which legendary Italian goalkeeper won the 2006 World Cup and spent most of his career at Juventus?",
          "Gianluigi Buffon"
        ]
      },
      {
        "ar": [
          "من المدرب الإسباني الشهير الذي قاد برشلونة للسداسية عام 2009 ثم درّب بايرن ميونخ ومانشستر سيتي؟",
          "بيب غوارديولا"
        ],
        "en": [
          "Which Spanish manager won the sextuple with Barcelona in 2009 and later managed Man City?",
          "Pep Guardiola"
        ]
      },
      {
        "ar": [
          "أي نادٍ سعودي يُلقب بـ«الزعيم» وهو الأكثر تتويجاً بدوري أبطال آسيا؟",
          "نادي الهلال"
        ],
        "en": [
          "Which Saudi club has won the most AFC Champions League titles?",
          "Al-Hilal"
        ]
      },
      {
        "ar": [
          "في أي مدينة إسبانية يقع ملعب واندا ميتروبوليتانو؟",
          "مدريد (ملعب أتلتيكو مدريد)"
        ],
        "en": [
          "In which city is Atlético Madrid's Metropolitano Stadium located?",
          "Madrid"
        ]
      },
      {
        "ar": [
          "ما اسم اللاعب البرازيلي الملقب بـ«الظاهرة» الذي سجّل هدفَي نهائي كأس العالم 2002؟",
          "رونالدو نازاريو"
        ],
        "en": [
          "Which Brazilian striker nicknamed 'O Fenômeno' scored twice in the 2002 World Cup Final?",
          "Ronaldo Nazário"
        ]
      },
      {
        "ar": [
          "كم عدد التبديلات المسموح بها لكل فريق في المباراة الرسمية حالياً (في النظام الأساسي)؟",
          "5 تبديلات"
        ],
        "en": [
          "How many substitutions are teams allowed in standard 90-minute FIFA matches today?",
          "5"
        ]
      },
      {
        "ar": [
          "أي دولة استضافت كأس العالم 2014؟",
          "البرازيل"
        ],
        "en": [
          "Which country hosted the 2014 FIFA World Cup?",
          "Brazil"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "في أي عام أُقيمت أول بطولة لكأس العالم وأين؟",
          "1930 في الأوروغواي"
        ],
        "en": [
          "In what year and country was the first FIFA World Cup held?",
          "1930 in Uruguay"
        ]
      },
      {
        "ar": [
          "من الهداف التاريخي لبطولة دوري أبطال أوروبا؟",
          "كريستيانو رونالدو"
        ],
        "en": [
          "Who is the all-time top goalscorer in the UEFA Champions League?",
          "Cristiano Ronaldo"
        ]
      },
      {
        "ar": [
          "من الهداف التاريخي لبطولات كأس العالم برصيد 16 هدفاً؟",
          "ميروسلاف كلوزه"
        ],
        "en": [
          "Who is the all-time top scorer in men's World Cup history with 16 goals?",
          "Miroslav Klose"
        ]
      },
      {
        "ar": [
          "كم مرة فازت إيطاليا بكأس العالم؟",
          "4 مرات"
        ],
        "en": [
          "How many times has Italy won the FIFA World Cup?",
          "4"
        ]
      },
      {
        "ar": [
          "من اللاعب الأرجنتيني الذي سجّل هدف «يد الله» الشهير عام 1986؟",
          "دييغو مارادونا"
        ],
        "en": [
          "Who scored the infamous 'Hand of God' goal in 1986?",
          "Diego Maradona"
        ]
      },
      {
        "ar": [
          "كم مرة فاز الأسطورة بيليه بكأس العالم كلاعب؟",
          "3 مرات"
        ],
        "en": [
          "How many times did Pelé win the World Cup as a player?",
          "3"
        ]
      },
      {
        "ar": [
          "أي منتخب فاز ببطولة أمم أوروبا يورو 2020 (أُقيمت 2021) على ملعب ويمبلي؟",
          "إيطاليا"
        ],
        "en": [
          "Which national team won UEFA Euro 2020 at Wembley Stadium?",
          "Italy"
        ]
      },
      {
        "ar": [
          "أي منتخب فاز بكأس أمم أفريقيا التي أُقيمت مطلع عام 2024؟",
          "ساحل العاج (كوت ديفوار)"
        ],
        "en": [
          "Which nation won the Africa Cup of Nations in early 2024?",
          "Ivory Coast (Côte d'Ivoire)"
        ]
      },
      {
        "ar": [
          "أي نادٍ فاز بأول نسخة من الدوري الإنجليزي الممتاز (Premier League) موسم 1992-93؟",
          "مانشستر يونايتد"
        ],
        "en": [
          "Which club won the inaugural Premier League title in 1992–93?",
          "Manchester United"
        ]
      },
      {
        "ar": [
          "كم عدد الأندية التي فازت بدوري أبطال أوروبا من مدينة ميلانو الإيطالية، وما هي؟",
          "ناديان: ميلان وإنتر ميلان"
        ],
        "en": [
          "Which two clubs from Milan have won the UEFA Champions League?",
          "AC Milan and Inter Milan"
        ]
      },
      {
        "ar": [
          "من اللاعب الكرواتي الذي كسر احتكار ميسي ورونالدو وفاز بالكرة الذهبية عام 2018؟",
          "لوكا مودريتش"
        ],
        "en": [
          "Which Croatian midfielder broke the Messi-Ronaldo streak to win the 2018 Ballon d'Or?",
          "Luka Modrić"
        ]
      },
      {
        "ar": [
          "من المهاجم النرويجي الذي حطّم الرقم القياسي لأكثر أهداف في موسم واحد بالدوري الإنجليزي (36 هدفاً)؟",
          "إيرلينغ هالاند"
        ],
        "en": [
          "Which Norwegian striker broke the single-season Premier League scoring record with 36 goals?",
          "Erling Haaland"
        ]
      },
      {
        "ar": [
          "أي منتخب أوروبي فاز بيورو 2024 في ألمانيا؟",
          "إسبانيا"
        ],
        "en": [
          "Which national team won UEFA Euro 2024 in Germany?",
          "Spain"
        ]
      },
      {
        "ar": [
          "ما اسم الملعب الأسطوري في البرازيل الذي استضاف نهائي كأس العالم 1950 و2014؟",
          "ماراكانا (Maracanã)"
        ],
        "en": [
          "What is the name of the famous Rio de Janeiro stadium that hosted the 1950 and 2014 World Cup finals?",
          "Maracanã"
        ]
      },
      {
        "ar": [
          "من المدرب البرتغالي الملقب بـ«سبيشال ون» الذي قاد بورتو والإنتر لتحقيق دوري أبطال أوروبا؟",
          "جوزيه مورينيو"
        ],
        "en": [
          "Which Portuguese manager nicknamed 'The Special One' won the Champions League with Porto and Inter?",
          "José Mourinho"
        ]
      },
      {
        "ar": [
          "أي نادٍ إنجليزي يُلقب بـ«المدفعجية» (The Gunners)؟",
          "أرسنال"
        ],
        "en": [
          "Which London club is nicknamed 'The Gunners'?",
          "Arsenal"
        ]
      },
      {
        "ar": [
          "في أي عام حصد منتخب البحرين لقب كأس الخليج العربي (خليجي 24) لأول مرة في تاريخه؟",
          "2019"
        ],
        "en": [
          "In what year did Bahrain win its first-ever Arabian Gulf Cup (Gulf Cup 24)?",
          "2019"
        ]
      },
      {
        "ar": [
          "أي نادٍ فرنسي هو الوحيد الذي فاز بدوري أبطال أوروبا عام 1993؟ (قبل موسم 2024-25)",
          "أولمبيك مرسيليا"
        ],
        "en": [
          "Which French club famously won the UEFA Champions League in 1993?",
          "Olympique de Marseille"
        ]
      },
      {
        "ar": [
          "من اللاعب الإنجليزي الشهير الذي سدد ركلة حرة تاريخية ضد اليونان عام 2001 وتأهلت بها إنجلترا للمونديال؟",
          "ديفيد بيكهام"
        ],
        "en": [
          "Which English star scored a famous stoppage-time free kick against Greece in 2001?",
          "David Beckham"
        ]
      },
      {
        "ar": [
          "ما اسم نظام تقنية الفيديو المساعد للحكم المستخدم في كرة القدم الحديثة؟",
          "الفار (VAR)"
        ],
        "en": [
          "What does the football officiating acronym VAR stand for?",
          "Video Assistant Referee"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "من اللاعب الألماني الوحيد الذي فاز بكأس العالم قائداً (لاعباً) ومدرباً؟",
          "فرانز بيكنباور"
        ],
        "en": [
          "Who is the only German to win the World Cup both as captain and as manager?",
          "Franz Beckenbauer"
        ]
      },
      {
        "ar": [
          "من اللاعب الفرنسي الذي سجّل 13 هدفاً في نسخة واحدة من كأس العالم (1958)؟",
          "جاست فونتين (Just Fontaine)"
        ],
        "en": [
          "Who scored a record 13 goals in a single World Cup tournament in 1958?",
          "Just Fontaine"
        ]
      },
      {
        "ar": [
          "من سجّل أسرع هدف في تاريخ نهائيات كأس العالم للرجال (بعد 11 ثانية عام 2002)؟",
          "التركي هاكان شوكور"
        ],
        "en": [
          "Who scored the fastest goal in men's World Cup history (11 seconds in 2002)?",
          "Hakan Şükür"
        ]
      },
      {
        "ar": [
          "في أي عام فازت اليونان بشكل مفاجئ ببطولة أمم أوروبا؟",
          "2004"
        ],
        "en": [
          "In what year did Greece win the UEFA European Championship in a historic upset?",
          "2004"
        ]
      },
      {
        "ar": [
          "من أول لاعب في التاريخ يفوز بجائزة الكرة الذهبية ثلاث مرات؟",
          "يوهان كرويف"
        ],
        "en": [
          "Who was the first player in history to win three Ballon d'Or awards?",
          "Johan Cruyff"
        ]
      },
      {
        "ar": [
          "من اللاعب الوحيد الذي فاز بدوري أبطال أوروبا مع ثلاثة أندية مختلفة (أياكس، ريال مدريد، ميلان)؟",
          "كلارنس سيدورف"
        ],
        "en": [
          "Who is the only player to win the Champions League with three different clubs?",
          "Clarence Seedorf"
        ]
      },
      {
        "ar": [
          "أي نادٍ إنجليزي حقق الثلاثية التاريخية موسم 1998-99 في برشلونة بهدفين في الوقت بدل الضائع؟",
          "مانشستر يونايتد"
        ],
        "en": [
          "Which English club won the 1999 Champions League Final with two stoppage-time goals?",
          "Manchester United"
        ]
      },
      {
        "ar": [
          "من حارس المرمى الوحيد في التاريخ الذي فاز بجائزة الكرة الذهبية (عام 1963)؟",
          "ليف ياشين (العنكبوت الأسود)"
        ],
        "en": [
          "Who is the only goalkeeper in history to win the Ballon d'Or (1963)?",
          "Lev Yashin"
        ]
      },
      {
        "ar": [
          "أي منتخب فاز بأول نسخة من بطولة كأس أمم آسيا عام 1956؟",
          "كوريا الجنوبية"
        ],
        "en": [
          "Which nation won the inaugural AFC Asian Cup in 1956?",
          "South Korea"
        ]
      },
      {
        "ar": [
          "ما اسم اللاعب الإيطالي الذي فاز بالكرة الذهبية عام 2006 كمدافع وقائد لمنتخب بلاده؟",
          "فابيو كانافارو"
        ],
        "en": [
          "Which Italian defender captained Italy to the 2006 World Cup and won the Ballon d'Or?",
          "Fabio Cannavaro"
        ]
      },
      {
        "ar": [
          "كم عدد المواسم التي بقي فيها نادي أرسنال دون هزيمة في الدوري الإنجليزي 2003-04 (كم مباراة متتالية في ذلك الموسم)؟",
          "38 مباراة (موسم كامل دون خسارة)"
        ],
        "en": [
          "How many league matches did Arsenal's 'Invincibles' play unbeaten in the 2003–04 Premier League season?",
          "38 matches"
        ]
      },
      {
        "ar": [
          "من اللاعب الذي سجّل هدفين بالرأس لفرنسا في نهائي كأس العالم 1998؟",
          "زين الدين زيدان"
        ],
        "en": [
          "Who scored two headers for France in the 1998 World Cup Final?",
          "Zinedine Zidane"
        ]
      },
      {
        "ar": [
          "أي نادٍ إنجليزي فاز بدوري أبطال أوروبا مرتين متتاليتين عامي 1979 و1980 بقيادة برايان كلوف؟",
          "نوتنغهام فورست"
        ],
        "en": [
          "Which English club won back-to-back European Cups in 1979 and 1980 under Brian Clough?",
          "Nottingham Forest"
        ]
      },
      {
        "ar": [
          "ما اسم البطولة الأوروبية التي حققها بورتو عام 2003 ثم دوري الأبطال عام 2004 بقيادة مورينيو؟",
          "كأس الاتحاد الأوروبي (UEFA Cup)"
        ],
        "en": [
          "Which European trophy did Porto win in 2003, a year before winning the Champions League?",
          "The UEFA Cup"
        ]
      },
      {
        "ar": [
          "من اللاعبون الثلاثة الهولنديون الذين شكّلوا الثلاثي الأسطوري في نادي ميلان أواخر الثمانينيات؟",
          "ماركو فان باستن، رود غوليت، وفرانك ريكارد"
        ],
        "en": [
          "Which Dutch trio formed AC Milan's legendary core in the late 1980s?",
          "Marco van Basten, Ruud Gullit, and Frank Rijkaard"
        ]
      },
      {
        "ar": [
          "ما اسم القاعدة التي أُلغيت في مسابقات الاتحاد الأوروبي عام 2021 وكانت تمنح أفضلية للأهداف المسجلة خارج الديار؟",
          "قاعدة الهدف خارج الأرض (Away Goals Rule)"
        ],
        "en": [
          "Which tiebreaker rule did UEFA abolish in 2021?",
          "The away goals rule"
        ]
      },
      {
        "ar": [
          "من أول منتخب أفريقي يصل إلى ربع نهائي كأس العالم (عام 1990)؟",
          "الكاميرون"
        ],
        "en": [
          "Which country became the first African team to reach the World Cup quarter-finals in 1990?",
          "Cameroon"
        ]
      },
      {
        "ar": [
          "في أي مدينة اسكتلندية يقع ملعب هامبدن بارك الشهير؟",
          "غلاسكو"
        ],
        "en": [
          "In which Scottish city is Hampden Park located?",
          "Glasgow"
        ]
      },
      {
        "ar": [
          "من اللاعب الويلزي الذي سجّل هدفاً بمقصية خلفية شهيرة في نهائي دوري أبطال أوروبا 2018؟",
          "غاريث بيل"
        ],
        "en": [
          "Who scored a famous overhead bicycle kick in the 2018 Champions League Final?",
          "Gareth Bale"
        ]
      },
      {
        "ar": [
          "من اللاعب البرازيلي الذي حقق دوري الأبطال وكوبا ليبرتادوريس وكأس العالم، ولعب لبرشلونة وميلان وباريس؟",
          "رونالدينيو"
        ],
        "en": [
          "Which Brazilian magician won the World Cup, Champions League, and Copa Libertadores?",
          "Ronaldinho"
        ]
      }
    ]
  },
  "food": {
    "1": [
      {
        "ar": [
          "من أي فاكهة يُصنع الزبيب بعد تجفيفها؟",
          "العنب"
        ],
        "en": [
          "From which fruit are raisins made?",
          "Grapes"
        ]
      },
      {
        "ar": [
          "ما البلد الذي تنحدر منه البيتزا والباستا (المعكرونة)؟",
          "إيطاليا"
        ],
        "en": [
          "Which country is the birthplace of pizza and pasta?",
          "Italy"
        ]
      },
      {
        "ar": [
          "ما اسم البذور المطحونة (عصارة السمسم) التي تُخلط مع الحمص المسلوق لصنع طبق الحمص؟",
          "الطحينة"
        ],
        "en": [
          "What sesame paste is blended with chickpeas to make traditional hummus?",
          "Tahini"
        ]
      },
      {
        "ar": [
          "ما المشروب الساخن الأشهر المصنوع من حبوب البن المحمصة؟",
          "القهوة"
        ],
        "en": [
          "What popular hot beverage is brewed from roasted coffee beans?",
          "Coffee"
        ]
      },
      {
        "ar": [
          "ما الخضار البرتقالي الشهير المفيد لصحة العينين والذي يعشقه الأرانب في الرسوم؟",
          "الجزر"
        ],
        "en": [
          "Which orange root vegetable is famously associated with eyesight and rabbits?",
          "Carrot"
        ]
      },
      {
        "ar": [
          "ما الثمرة الخضراء الكريمية التي تُعد المكون الأساسي في صلصة «الجواكامولي» المكسيكية؟",
          "الأفوكادو"
        ],
        "en": [
          "What is the main ingredient in Mexican guacamole?",
          "Avocado"
        ]
      },
      {
        "ar": [
          "ما المكون الأبيض الحلو الذي يستخرجه النحل من رحيق الأزهار؟",
          "العسل"
        ],
        "en": [
          "What sweet natural food do honeybees produce from flower nectar?",
          "Honey"
        ]
      },
      {
        "ar": [
          "ما البلد الذي تشتهر به وجبة السوشي (Sushi)؟",
          "اليابان"
        ],
        "en": [
          "Which country is famous for sushi?",
          "Japan"
        ]
      },
      {
        "ar": [
          "ما الجبنة البيضاء الطرية الشهيرة في البيتزا الإيطالية التقليدية؟",
          "الموزاريلا"
        ],
        "en": [
          "What soft white cheese is traditionally used on Margherita pizza?",
          "Mozzarella"
        ]
      },
      {
        "ar": [
          "ما نوع الخبز الفرنسي الطويل والمقرمش الشهير عالمياً؟",
          "الباغيت (Baguette)"
        ],
        "en": [
          "What is the name of the long, thin, crispy French loaf of bread?",
          "Baguette"
        ]
      },
      {
        "ar": [
          "ما الفاكهة الصفراء المنحنية الغنية بالبوتاسيوم؟",
          "الموز"
        ],
        "en": [
          "Which curved yellow fruit is famous for being rich in potassium?",
          "Banana"
        ]
      },
      {
        "ar": [
          "ما التوابل الأساسية المستخلصة من قصب السكر أو الشمندر وتُستخدم للتحلية؟",
          "السكر"
        ],
        "en": [
          "What sweet crystalline substance is primarily extracted from sugarcane or sugar beets?",
          "Sugar"
        ]
      },
      {
        "ar": [
          "ما اسم الطبق العربي التقليدي المكون من كرات الحمص أو الفول المقلية والمقرمشة؟",
          "الفلافل (الطعمية)"
        ],
        "en": [
          "What popular Middle Eastern street food consists of deep-fried chickpea or fava bean balls?",
          "Falafel"
        ]
      },
      {
        "ar": [
          "ما اسم الوجبة السريعة الإيطالية التي تتكون من طبقات المعكرونة المسطحة والصلصة والجبن؟",
          "اللازانيا (Lasagna)"
        ],
        "en": [
          "What Italian dish is made of stacked wide flat pasta sheets, sauce, and cheese?",
          "Lasagna"
        ]
      },
      {
        "ar": [
          "من أي حيوان يُستخرج الحليب المستخدم في صناعة جبنة «الشيدر» التقليدية؟",
          "البقر"
        ],
        "en": [
          "From which animal's milk is traditional cheddar cheese made?",
          "Cow's milk"
        ]
      },
      {
        "ar": [
          "ما الخضار الذي يشتهر بتسببه في ذرف الدموع عند تقطيعه؟",
          "البصل"
        ],
        "en": [
          "Which vegetable is notorious for making people cry when chopped?",
          "Onion"
        ]
      },
      {
        "ar": [
          "ما المشروب الذي يُحضر من أوراق شجرة الشاي المجففة المنقوعة في الماء الساخن؟",
          "الشاي"
        ],
        "en": [
          "What beverage is steeped from cured leaves of the Camellia sinensis plant?",
          "Tea"
        ]
      },
      {
        "ar": [
          "ما المكون الرئيسي في صناعة الشوكولاتة الداكنة؟",
          "حبوب الكاكاو"
        ],
        "en": [
          "From which beans is chocolate made?",
          "Cacao (cocoa) beans"
        ]
      },
      {
        "ar": [
          "ما اسم الطبق الخليجي والبحريني الشهير المكون من الأرز المتبل مع اللحم أو الدجاج أو السمك؟",
          "المجبوس (الكبسة)"
        ],
        "en": [
          "What spiced rice dish with meat, chicken, or fish is a staple across Bahrain and the Gulf?",
          "Machboos (Kabsa)"
        ]
      },
      {
        "ar": [
          "ما اسم المعجنات الفرنسية الهلالية الشكل التي تُؤكل غالباً في الفطور؟",
          "الكرواسون (Croissant)"
        ],
        "en": [
          "What crescent-shaped French flaky pastry is a breakfast favorite?",
          "Croissant"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما أغلى نوع توابل في العالم من حيث الوزن ويُستخلص من مياسم زهرة بنفسجية؟",
          "الزعفران"
        ],
        "en": [
          "What is the world's most expensive spice by weight?",
          "Saffron"
        ]
      },
      {
        "ar": [
          "ما اسم الحلوى الشامية الشهيرة المكونة من خيوط العجين الذهبية والجبن والقطر؟",
          "الكنافة"
        ],
        "en": [
          "What beloved Middle Eastern dessert layers shredded pastry or semolina with cheese and syrup?",
          "Kunafa (Knafeh)"
        ]
      },
      {
        "ar": [
          "من أي دولة نشأ طبق «التاكو» (Tacos)؟",
          "المكسيك"
        ],
        "en": [
          "Which country is the birthplace of tacos?",
          "Mexico"
        ]
      },
      {
        "ar": [
          "ما اسم الحبوب الصغيرة التي يُصنع منها دقيق «السميد» والكسكس المغربي؟",
          "القمح القاسي (الصلب)"
        ],
        "en": [
          "From which grain is traditional Moroccan couscous made?",
          "Durum wheat (semolina)"
        ]
      },
      {
        "ar": [
          "ما اسم الصلصة الإيطالية الخضراء المصنوعة من الريحان والثوم والصنوبر وزيت الزيتون؟",
          "بيستو (Pesto)"
        ],
        "en": [
          "What green Italian pasta sauce is made from basil, garlic, pine nuts, and olive oil?",
          "Pesto"
        ]
      },
      {
        "ar": [
          "ما اسم الفاكهة ذات الرائحة القوية جداً في جنوب شرق آسيا والممنوع حملها في بعض الفنادق؟",
          "الدوريان (Durian)"
        ],
        "en": [
          "Which Southeast Asian fruit is famously banned on many public transit systems due to its strong odor?",
          "Durian"
        ]
      },
      {
        "ar": [
          "ما المكون الأساسي في طبق «الماش بوتيتو» أو «البطاطا المهروسة»؟",
          "البطاطا"
        ],
        "en": [
          "What is the main ingredient in French fries and hash browns?",
          "Potatoes"
        ]
      },
      {
        "ar": [
          "ما اسم الجبنة اليونانية البيضاء المالحة المحفوظة في محلول ملحي؟",
          "جبنة الفيتا (Feta)"
        ],
        "en": [
          "What crumbly Greek white cheese is traditionally made from sheep's and goat's milk?",
          "Feta"
        ]
      },
      {
        "ar": [
          "ما اسم حساء المعكرونة الياباني الشهير بالمرق الغني وشرائح اللحم أو البيض؟",
          "الرامن (Ramen)"
        ],
        "en": [
          "What Japanese noodle soup consists of wheat noodles in a savory broth with toppings?",
          "Ramen"
        ]
      },
      {
        "ar": [
          "ما المكون النباتي الذي يُصنع منه التوفو (Tofu)؟",
          "فول الصويا"
        ],
        "en": [
          "From which bean is tofu made?",
          "Soybeans"
        ]
      },
      {
        "ar": [
          "ما اسم القهوة الإيطالية المركزة التي تُعد أساس الكابتشينو واللاتيه؟",
          "الإسبريسو (Espresso)"
        ],
        "en": [
          "What concentrated Italian coffee shot forms the base of a cappuccino and latte?",
          "Espresso"
        ]
      },
      {
        "ar": [
          "ما اسم الطبق الإسباني الشهير بالأرز المتبل بالزعفران والمأكولات البحرية أو اللحم؟",
          "الباييلا (Paella)"
        ],
        "en": [
          "What famous Spanish rice dish is flavored with saffron and cooked in a wide shallow pan?",
          "Paella"
        ]
      },
      {
        "ar": [
          "ما الفاكهة الحمراء الصغيرة الوحيدة التي تنمو بذورها على سطحها الخارجي؟",
          "الفراولة"
        ],
        "en": [
          "Which red fruit is the only one that wears its seeds on the outside?",
          "Strawberry"
        ]
      },
      {
        "ar": [
          "ما اسم الحلوى الإيطالية الشهيرة بطبقات البسكويت المنقوع بالقهوة وجبنة الماسكاربوني؟",
          "التيراميسو (Tiramisu)"
        ],
        "en": [
          "What Italian dessert means 'pick me up' and layers coffee-soaked ladyfingers with mascarpone?",
          "Tiramisu"
        ]
      },
      {
        "ar": [
          "ما نوع المكسرات الرئيسي المستخدم في صناعة شوكولاتة «النوتيلا»؟",
          "البندق"
        ],
        "en": [
          "Which nut is the primary nut ingredient in Nutella?",
          "Hazelnuts"
        ]
      },
      {
        "ar": [
          "ما اسم الطبق العراقي الشهير بالسمك المشوي على الحطب المفتوح من الظهر؟",
          "المسكوف (Masgouf)"
        ],
        "en": [
          "What traditional Iraqi dish features carp grilled on open wood fires?",
          "Masgouf"
        ]
      },
      {
        "ar": [
          "ما اسم الحلوى التقليدية اللزجة الشهيرة في مملكة البحرين والمحضرة من النشا والزعفران والهيل والمكسرات؟",
          "الحلوى البحرينية (شويطر)"
        ],
        "en": [
          "What gelatinous saffron-and-cardamom sweet is Bahrain's signature traditional dessert?",
          "Bahraini Halwa"
        ]
      },
      {
        "ar": [
          "أي نوع من الفلفل الحار يُقاس بمقياس سكوفيل (Scoville Scale)؟",
          "درجة حرارة الفلفل الحار (الكابسيسين)"
        ],
        "en": [
          "What does the Scoville scale measure?",
          "The spiciness (pungency) of chili peppers"
        ]
      },
      {
        "ar": [
          "ما اسم المخلل الكوري الحار المخمّر المصنوع غالباً من ملفوف نابا؟",
          "الكيمتشي (Kimchi)"
        ],
        "en": [
          "What traditional Korean fermented side dish is usually made from Napa cabbage and chili?",
          "Kimchi"
        ]
      },
      {
        "ar": [
          "ما اسم اللحم المتبل المشوي ببطء على سيخ عمودي دوار في المطبخ الشرقي والتركي؟",
          "الشاورما (الدونر)"
        ],
        "en": [
          "What Middle Eastern meat dish is roasted slowly on a vertical rotating spit?",
          "Shawarma (Doner)"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "ما الاسم الفرنسي للجبنة أو الحلوى الفرنسية الصغيرة الدائرية الملونة المحشوة والمصنوعة من دقيق اللوز؟",
          "الماكارون (Macaron)"
        ],
        "en": [
          "What colorful French meringue-based confection is made with almond flour and ganache?",
          "Macaron"
        ]
      },
      {
        "ar": [
          "ما اسم الفطر الفاخر الباهظ الثمن الذي ينمو تحت الأرض وتبحث عنه الكلاب المدربة في إيطاليا وفرنسا؟",
          "الكمأة (الترافل / Truffle)"
        ],
        "en": [
          "What prized subterranean fungus is hunted in forests using trained dogs?",
          "Truffle"
        ]
      },
      {
        "ar": [
          "ما اسم نوع اللحم البقري الياباني الفاخر المعروف بتوزيع الدهون الرخامي الدقيق؟",
          "واغيو / لحم كوبي (Wagyu / Kobe)"
        ],
        "en": [
          "What prized Japanese beef is famous for its intense fat marbling?",
          "Wagyu (Kobe beef)"
        ]
      },
      {
        "ar": [
          "في المطبخ الفرنسي، ما اسم الصلصة الغنية المصنوعة من صفار البيض والزبدة المذابة وعصير الليمون؟",
          "صلصة هولانديز (Hollandaise)"
        ],
        "en": [
          "What rich French emulsion sauce is made from egg yolks, melted butter, and lemon juice?",
          "Hollandaise sauce"
        ]
      },
      {
        "ar": [
          "ما اسم السكر المحروق أو الحلوى الإسبانية/الفرنسية ذات السطح الزجاجي المقرمش بالسكر المكرمل؟",
          "كريم بروليه (Crème Brûlée)"
        ],
        "en": [
          "What rich custard dessert is topped with a layer of hardened caramelized sugar?",
          "Crème Brûlée"
        ]
      },
      {
        "ar": [
          "ما اسم التوابل الهندية الصفراء التي تعطي الكاري لونه الذهبي المميز؟",
          "الكركم"
        ],
        "en": [
          "Which golden-yellow spice gives curry its vibrant color?",
          "Turmeric"
        ]
      },
      {
        "ar": [
          "ما اسم فاكهة الكيوي قبل تسويقها تجارياً بهذا الاسم (في موطنها الأصلي الصين)؟",
          "عنب الثعلب الصيني (Chinese Gooseberry)"
        ],
        "en": [
          "What was the kiwifruit originally called before being renamed in New Zealand?",
          "Chinese gooseberry"
        ]
      },
      {
        "ar": [
          "ما اسم المعكرونة الإيطالية التي يشبه شكلها «أذن صغيرة» أو «الربطات/الفراشات»؟ (اختر الفراشات)",
          "فارفالي (Farfalle)"
        ],
        "en": [
          "Which Italian pasta shape translates to 'butterflies' (bow-tie pasta)?",
          "Farfalle"
        ]
      },
      {
        "ar": [
          "ما اسم الخضار الذي ينتمي إليه «القرنبيط» و«البروكلي» و«الكرنب» في نفس العائلة النباتية؟",
          "الملفوف البري (Brassica oleracea)"
        ],
        "en": [
          "Broccoli, cauliflower, and cabbage are all cultivars of which single plant species?",
          "Wild cabbage (Brassica oleracea)"
        ]
      },
      {
        "ar": [
          "في صناعة الشوكولاتة، ما اسم المادة الدهنية الطبيعية المستخلصة من حبوب الكاكاو؟",
          "زبدة الكاكاو"
        ],
        "en": [
          "What natural vegetable fat extracted from cacao beans gives chocolate its melt-in-the-mouth texture?",
          "Cocoa butter"
        ]
      },
      {
        "ar": [
          "ما اسم الأرز الفيتنامي أو الحساء الفيتنامي التقليدي المكون من المرق والأعشاب وشرائح اللحم؟",
          "فو (Pho)"
        ],
        "en": [
          "What traditional Vietnamese noodle soup consists of broth, rice noodles, herbs, and meat?",
          "Phở"
        ]
      },
      {
        "ar": [
          "ما اسم الحلوى التركية التي تُصنع من النشا والسكر ومنكهة بماء الورد أو المستكة وتُرش بالسكر البودرة؟",
          "الراحة / الحلقوم (Turkish Delight)"
        ],
        "en": [
          "What chewy rosewater-flavored confection is dusted with powdered sugar in Turkey?",
          "Turkish Delight (Lokum)"
        ]
      },
      {
        "ar": [
          "ما اسم المشروب الساخن اليمني التقليدي المحضّر من قشور البن المجففة والزنجبيل؟",
          "القشر (قهوة القشر)"
        ],
        "en": [
          "What traditional Yemeni hot drink is brewed from dried coffee husks and ginger?",
          "Qishr"
        ]
      },
      {
        "ar": [
          "ما اسم الخبز الهندي المسطح غير المخمر الذي يُخبز على الصاج أم الخبز المخمر في فرن التندور؟ (في فرن التندور)",
          "خبز النان (Naan)"
        ],
        "en": [
          "What leavened Indian flatbread is traditionally baked inside a clay tandoor oven?",
          "Naan"
        ]
      },
      {
        "ar": [
          "من أي عائلة نباتية مزهرة تُستخرج قرون الفانيليا الطبيعية؟",
          "الأوركيد (السحلبية)"
        ],
        "en": [
          "From which flowering plant family does real vanilla come?",
          "Orchids"
        ]
      },
      {
        "ar": [
          "في التذوق، ما هي الحاسة الخامسة للذوق إلى جانب الحلو والمالح والحامض والمر؟",
          "أومامي (Umami - النكهة اللذيذة الغنية)"
        ],
        "en": [
          "Besides sweet, salty, sour, and bitter, what is the fifth basic taste?",
          "Umami"
        ]
      },
      {
        "ar": [
          "ما اسم الطبق المغربي الشهير الذي يُطهى ببطء في إناء فخاري مخروطي الغطاء؟",
          "الطاجين"
        ],
        "en": [
          "What North African stew is named after the conical earthenware pot in which it is cooked?",
          "Tagine"
        ]
      },
      {
        "ar": [
          "ما اسم الجبنة الإيطالية الزرقاء المعرقة بالعفن الصالح للأكل والمصنوعة من حليب البقر؟",
          "غورغونزولا (Gorgonzola)"
        ],
        "en": [
          "What famous Italian blue-veined cheese is made from unskimmed cow's milk?",
          "Gorgonzola"
        ]
      },
      {
        "ar": [
          "ما اسم السمك الصغير الذي تُصنع منه صلصة «ورشستر» (Worcestershire) الأصلية؟",
          "الأنشوفة (Anchovies)"
        ],
        "en": [
          "Which small fish is a secret key ingredient in authentic Worcestershire sauce?",
          "Anchovies"
        ]
      },
      {
        "ar": [
          "ما اسم الحلوى المثلجة الإيطالية التي تحتوي على نسبة هواء أقل وكثافة أعلى من الآيس كريم التقليدي؟",
          "جيلاتو (Gelato)"
        ],
        "en": [
          "What Italian frozen dessert is churned slower than American ice cream for a denser texture?",
          "Gelato"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "ما الاسم الكيميائي للمركب المسؤول عن الحرارة اللاذعة في الفلفل الحار؟",
          "الكابسيسين (Capsaicin)"
        ],
        "en": [
          "What chemical compound gives chili peppers their burning heat?",
          "Capsaicin"
        ]
      },
      {
        "ar": [
          "ما اسم التفاعل الكيميائي الذي يحدث بين الأحماض الأمينية والسكريات عند تسخين الطعام فيمنحه اللون البني والنكهة المشوية؟",
          "تفاعل ميلارد (Maillard Reaction)"
        ],
        "en": [
          "What chemical reaction between amino acids and sugars gives seared steak and toasted bread their brown crust?",
          "The Maillard reaction"
        ]
      },
      {
        "ar": [
          "أي شجرة استوائية تنتج توابل «جوزة الطيب» من بذرتها وتوابل «البسباسة» (Mace) من قشرتها؟",
          "شجرة جوزة الطيب (Myristica fragrans)"
        ],
        "en": [
          "Which single tree produces both nutmeg (the seed) and mace (the outer aril)?",
          "The nutmeg tree (Myristica fragrans)"
        ]
      },
      {
        "ar": [
          "ما اسم نوع القهوة الأغلى عالمياً تقريباً والذي تُهضم حبوبه داخل معدة حيوان الزباد؟",
          "قهوة كوبي لواك (Kopi Luwak)"
        ],
        "en": [
          "What rare coffee is processed using beans eaten and excreted by the Asian palm civet?",
          "Kopi Luwak"
        ]
      },
      {
        "ar": [
          "ما اسم السمك الياباني السام الذي لا يُسمح بتقديمه إلا للطهاة الحاصلين على رخصة خاصة؟",
          "فوغو (Fugu - السمك المنتفخ)"
        ],
        "en": [
          "What potentially lethal Japanese pufferfish requires a special chef's license to prepare?",
          "Fugu"
        ]
      },
      {
        "ar": [
          "ما اسم النبات الذي يمدّنا بحبوب «الكينوا» وهل هي حبوب حقيقية أم بذور؟",
          "بذور (Pseudocereal) من فصيلة السرمقيات"
        ],
        "en": [
          "Botanically speaking, is quinoa a true cereal grain or a seed?",
          "A seed (pseudocereal)"
        ]
      },
      {
        "ar": [
          "ما اسم تقنية الطهي الفرنسية التي يُغلف فيها الطعام بكيس مفرغ من الهواء ويُطهى في حمام مائي بدرجة حرارة دقيقة؟",
          "سو فيد (Sous-vide)"
        ],
        "en": [
          "What cooking technique seals food in a vacuum bag and cooks it in a precisely controlled water bath?",
          "Sous-vide"
        ]
      },
      {
        "ar": [
          "في تصنيف الفلفل، كم تبلغ تقريباً وحدات سكوفيل للفلفل الحار «كارولينا ريبر»؟",
          "أكثر من 1.5 إلى 2.2 مليون وحدة سكوفيل"
        ],
        "en": [
          "Roughly how many Scoville Heat Units does a Carolina Reaper pepper reach?",
          "Over 1.5 to 2.2 million SHU"
        ]
      },
      {
        "ar": [
          "ما اسم الحمض العضوي الرئيسي الذي يمنح الليمون طعمه الحامض اللاذع؟",
          "حمض الستريك (حمض الليمون)"
        ],
        "en": [
          "What organic acid gives lemons and limes their sharp sour taste?",
          "Citric acid"
        ]
      },
      {
        "ar": [
          "ما اسم النوع الوحيد من المكسرات (أو بالأحرى البقوليات) الذي ينمو تحت سطح التربة؟",
          "الفول السوداني"
        ],
        "en": [
          "Which popular 'nut' is actually a legume that grows underground?",
          "The peanut"
        ]
      },
      {
        "ar": [
          "من الطاهي الفرنسي الأسطوري في القرن التاسع عشر الذي نظّم نظام «فرق المطبخ» (Brigade de cuisine)؟",
          "أوغست إسكوفييه (Auguste Escoffier)"
        ],
        "en": [
          "Which legendary French chef codified the modern kitchen brigade system?",
          "Auguste Escoffier"
        ]
      },
      {
        "ar": [
          "ما اسم الفاكهة الاستوائية التي تُعد قشرها والطبقة المحيطة ببذرتها سامة جداً إذا أُكلت غير ناضجة، وهي الفاكهة الوطنية لجامايكا؟",
          "الأكي (Ackee)"
        ],
        "en": [
          "What national fruit of Jamaica is toxic if eaten unripe?",
          "Ackee"
        ]
      },
      {
        "ar": [
          "ما اسم الجبنة الفرنسية الزرقاء الشهيرة المصنوعة من حليب الأغنام والتي يُحظر قانونياً تعتيقها إلا في كهوف كومبالو؟",
          "جبنة روكفور (Roquefort)"
        ],
        "en": [
          "Which famous French blue cheese can legally only be aged in the natural Combalou caves?",
          "Roquefort"
        ]
      },
      {
        "ar": [
          "ما اسم الكائنات الدقيقة (نوع من الخميرة أو البكتيريا) التي تحوّل الكحول أو العصير إلى خل؟",
          "بكتيريا حمض الخليك (Acetobacter)"
        ],
        "en": [
          "What type of bacteria converts ethanol into acetic acid to make vinegar?",
          "Acetic acid bacteria (Acetobacter)"
        ]
      },
      {
        "ar": [
          "ما اسم الفطر المجهري الأساسي المستخدم في تخمير فول الصويا لصنع صلصة الصويا والميسو؟",
          "فطر الكوجي (Koji)"
        ],
        "en": [
          "What mold culture is essential for fermenting soybeans into soy sauce and miso?",
          "Koji (Aspergillus oryzae)"
        ]
      },
      {
        "ar": [
          "أي بلد يُنتج أكبر كمية من حبوب الكاكاو في العالم (حوالي 40% من الإنتاج العالمي)؟",
          "ساحل العاج (كوت ديفوار)"
        ],
        "en": [
          "Which country is the world's largest producer of cocoa beans?",
          "Ivory Coast (Côte d'Ivoire)"
        ]
      },
      {
        "ar": [
          "ما اسم الملح الصخري الكبريتي الهندي الذي يمتلك رائحة تشبه البيض المسلوق ويُستخدم في الأطباق النباتية؟",
          "الملح الأسود (Kala Namak)"
        ],
        "en": [
          "What volcanic Indian rock salt has a distinct sulfurous, egg-like aroma?",
          "Kala Namak (black salt)"
        ]
      },
      {
        "ar": [
          "ما اسم الشوكولاتة التي اخترعتها شركة Barry Callebaut عام 2017 وتتميز بلونها الوردي الطبيعي دون ملونات؟",
          "شوكولاتة الروبي (Ruby chocolate)"
        ],
        "en": [
          "What fourth type of naturally pink chocolate was unveiled in 2017?",
          "Ruby chocolate"
        ]
      },
      {
        "ar": [
          "ما اسم الطبق الوطني في الفلبين المكوّن من لحم مطهو في الخل وصلصة الصويا والثوم وورق الغار؟",
          "أدوبو (Adobo)"
        ],
        "en": [
          "What popular Filipino dish simmers meat in vinegar, soy sauce, garlic, and bay leaves?",
          "Adobo"
        ]
      },
      {
        "ar": [
          "كم حبة بن تقريباً تُستخدم لإنتاج كوب واحد من قهوة الإسبريسو؟",
          "حوالي 42 إلى 50 حبة بن"
        ],
        "en": [
          "Approximately how many roasted coffee beans are needed to pull a single shot of espresso?",
          "About 42 to 50 beans"
        ]
      }
    ]
  },
  "riddle": {
    "1": [
      {
        "ar": [
          "ما الشيء الذي له أسنان كثيرة ولا يعض أبداً؟",
          "المشط"
        ],
        "en": [
          "What has many teeth but cannot bite?",
          "A comb"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يكتب ولا يقرأ؟",
          "القلم"
        ],
        "en": [
          "What writes all day but cannot read a single word?",
          "A pen"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له أوراق كثيرة وليس شجرة؟",
          "الكتاب"
        ],
        "en": [
          "What has many leaves/pages, yet is not a tree?",
          "A book"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي كلما أخذت منه كبر؟",
          "الحفرة"
        ],
        "en": [
          "What gets bigger the more you take away from it?",
          "A hole"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يرى كل شيء حوله ولا يملك عينين؟",
          "المرآة"
        ],
        "en": [
          "What shows everything around it without having eyes?",
          "A mirror"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له مفاتيح كثيرة ولا يفتح باباً واحداً؟",
          "البيانو (أو لوحة المفاتيح)"
        ],
        "en": [
          "What has keys that open no locks?",
          "A piano (or keyboard)"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يجري ولا يمشي؟",
          "الماء (النهر)"
        ],
        "en": [
          "What runs without legs and never walks?",
          "A river / water"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي كلما زاد نقص؟",
          "العمر"
        ],
        "en": [
          "What goes up and never comes down?",
          "Your age"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي ينقص كلما استخدمته؟",
          "الصابون أو الشمعة"
        ],
        "en": [
          "What gets shorter the more you use it?",
          "A candle or bar of soap"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له أربع أرجل ولا يستطيع المشي؟",
          "الطاولة أو الكرسي"
        ],
        "en": [
          "What has four legs but cannot walk?",
          "A table or chair"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يلبس قبعة وليس له رأس؟",
          "الفطر (المشروم)"
        ],
        "en": [
          "What wears a cap yet has no head?",
          "A mushroom"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يكون دائماً أمامك ولا تستطيع رؤيته؟",
          "المستقبل"
        ],
        "en": [
          "What is always in front of you but can't be seen?",
          "The future"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له عقارب ولا يلسع؟",
          "الساعة"
        ],
        "en": [
          "What has hands and a face, yet cannot hold anything or smile?",
          "A clock"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يسمع بلا أذن ويتكلم بلا لسان؟",
          "الصدى"
        ],
        "en": [
          "What speaks without a mouth and hears without ears?",
          "An echo"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له رأس واحد وليس له عين؟",
          "الدبوس أو المسمار"
        ],
        "en": [
          "What has a head and a tail, yet no body?",
          "A coin (or pin/nail)"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يتحرك حولنا طوال الوقت ولا نراه أبداً؟",
          "الهواء"
        ],
        "en": [
          "What surrounds us everywhere and moves, yet is completely invisible?",
          "Air"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يجعلك تبكي كلما ذبحته أو قطّعته؟",
          "البصل"
        ],
        "en": [
          "What makes you cry when you cut it?",
          "An onion"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يرتدي معطفاً من الصوف في الصيف والشتاء؟",
          "الخروف"
        ],
        "en": [
          "What wears a wool coat all summer and winter?",
          "A sheep"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له عنق طويل وليس له رأس؟",
          "الزجاجة"
        ],
        "en": [
          "What has a neck but no head?",
          "A bottle"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يأكل كل شيء وإذا شرب الماء مات؟",
          "النار"
        ],
        "en": [
          "Feed me and I live; give me a drink and I die. What am I?",
          "Fire"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما الشيء الذي يملأ الغرفة بالكامل ولا يشغل أي حيز؟",
          "الضوء"
        ],
        "en": [
          "What fills a room but takes up no space?",
          "Light"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يتكسر بمجرد أن تنطق اسمه؟",
          "الصمت"
        ],
        "en": [
          "What is so fragile that saying its name breaks it?",
          "Silence"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له مدن بلا بيوت، وجبال بلا أشجار، وأنهار بلا ماء؟",
          "الخريطة"
        ],
        "en": [
          "I have cities, but no houses; mountains, but no trees; and water, but no fish. What am I?",
          "A map"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي تملكه أنت، لكن الآخرين يستخدمونه أكثر منك؟",
          "اسمك"
        ],
        "en": [
          "What belongs to you, yet other people use it far more than you do?",
          "Your name"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يتبعك في النهار ويختفي تماماً في الظلام الدامس؟",
          "الظل"
        ],
        "en": [
          "What follows you everywhere in the light, but vanishes in total darkness?",
          "Your shadow"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له عين واحدة ومع ذلك لا يرى شيئاً؟",
          "الإبرة"
        ],
        "en": [
          "What has one eye but cannot see?",
          "A needle"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له ثقوب في كل مكان ومع ذلك يحبس الماء؟",
          "الإسفنجة"
        ],
        "en": [
          "What is full of holes yet still holds water?",
          "A sponge"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يخرج من الماء وإذا عاد إلى الماء مات؟",
          "الملح (أو الثلج)"
        ],
        "en": [
          "What comes from water, yet dissolves and disappears if placed back in water?",
          "Salt"
        ]
      },
      {
        "ar": [
          "ما الوجبتان اللتان لا يمكنك تناولهما على الفطور أبداً؟",
          "الغداء والعشاء"
        ],
        "en": [
          "What two things can you never eat for breakfast?",
          "Lunch and dinner"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يطير بلا أجنحة ويبكي بلا عيون؟",
          "السحاب"
        ],
        "en": [
          "What flies without wings and cries without eyes?",
          "A cloud"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي كلما جفّف شيئاً ازداد بللاً؟",
          "المنشفة"
        ],
        "en": [
          "What gets wetter the more it dries?",
          "A towel"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي ترميه بعيداً فيعود إليك؟",
          "البوميرانغ"
        ],
        "en": [
          "What do you throw away only for it to come right back to you?",
          "A boomerang"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي لا يمشي إلا إذا ضربته على رأسه؟",
          "المسمار"
        ],
        "en": [
          "What only works when you hit it on the head?",
          "A nail"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يقع ولا ينكسر؟",
          "الليل (أو الشلال)"
        ],
        "en": [
          "What falls often, yet never gets hurt?",
          "Night (or a waterfall)"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له أذنان ولا يسمع؟",
          "الإبريق / الكوب"
        ],
        "en": [
          "What has ears but cannot hear?",
          "A cornfield (or a pitcher)"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي إذا وضعته في الثلاجة لا يبرد؟",
          "الفلفل الحار"
        ],
        "en": [
          "What stays hot even if you put it inside a refrigerator?",
          "Chili pepper"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي إذا كسرته تستطيع استخدامه (ولا يُستخدم قبله)؟",
          "البيضة"
        ],
        "en": [
          "What has to be broken before you can use it?",
          "An egg"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يمشي ببطء شديد ويحمل بيته على ظهره؟",
          "السلحفاة أو الحلزون"
        ],
        "en": [
          "What carries its own house on its back wherever it goes?",
          "A snail or turtle"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له إبهام وأربعة أصابع وليس حياً؟",
          "القفاز"
        ],
        "en": [
          "What has a thumb and four fingers, but is not alive?",
          "A glove"
        ]
      },
      {
        "ar": [
          "ما الحرف الذي يقع تماماً في وسط كلمة «باريس»؟",
          "حرف الراء"
        ],
        "en": [
          "What is in the exact middle of 'Paris'?",
          "The letter 'R'"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "كم شهراً في السنة الميلادية يحتوي على 28 يوماً؟",
          "كل الشهور (12 شهراً)"
        ],
        "en": [
          "How many months of the year have 28 days?",
          "All 12 of them"
        ]
      },
      {
        "ar": [
          "رجل يركض في سباق، فتجاوز الشخص الذي كان في المركز الثاني؛ في أي مركز أصبح الآن؟",
          "في المركز الثاني"
        ],
        "en": [
          "You are running in a race and overtake the person in 2nd place. What place are you in now?",
          "2nd place"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يسافر حول العالم بأكمله وهو جالس في زاوية واحدة؟",
          "الطابع البريدي"
        ],
        "en": [
          "What can travel all around the world while staying in a corner?",
          "A stamp"
        ]
      },
      {
        "ar": [
          "لديك 3 تفاحات وأخذت منها تفاحتين؛ كم تفاحة أصبحت معك؟",
          "تفاحتان"
        ],
        "en": [
          "If there are 3 apples and you take away 2, how many apples do YOU have?",
          "2"
        ]
      },
      {
        "ar": [
          "لأب ثلاثة أبناء، ولكل واحد من الأبناء الثلاثة أخت واحدة؛ كم عدد أولاد هذا الأب جميعاً؟",
          "4 أولاد (3 أبناء وبنت واحدة)"
        ],
        "en": [
          "A father has 3 sons, and each son has 1 sister. How many children does the father have in total?",
          "4"
        ]
      },
      {
        "ar": [
          "في غرفة مظلمة معك عود ثقاب واحد فقط، وهناك مدفأة وشمعة ومصباح كيروسين؛ ماذا تشعل أولاً؟",
          "عود الثقاب"
        ],
        "en": [
          "You enter a dark room with one match, an oil lamp, a candle, and a fireplace. What do you light first?",
          "The match"
        ]
      },
      {
        "ar": [
          "كم حيواناً من كل نوع أخذ موسى عليه السلام معه في السفينة؟",
          "لا شيء، صاحب السفينة هو نوح عليه السلام"
        ],
        "en": [
          "How many of each animal did Moses take on the ark?",
          "Zero — it was Noah!"
        ]
      },
      {
        "ar": [
          "ما الكلمة التي إذا نطقتها خطأ تكون صح، وإذا كتبتها دائماً تكتبها «خطأ»؟",
          "كلمة «خطأ»"
        ],
        "en": [
          "Which word in the dictionary is always spelled incorrectly?",
          "Incorrectly"
        ]
      },
      {
        "ar": [
          "مبنى من طابق واحد كل شيء فيه وردي: الجدران وردية والأرضية وردية والأبواب وردية؛ ما لون الدرج؟",
          "لا يوجد درج، المبنى من طابق واحد"
        ],
        "en": [
          "A one-story house is completely pink inside and out. What color are the stairs?",
          "There are no stairs — it's a one-story house!"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يشتريه الناس للأكل ولكنهم لا يأكلونه أبداً؟",
          "الأطباق والملاعق"
        ],
        "en": [
          "What do people buy to eat, yet never actually eat?",
          "Plates and cutlery"
        ]
      },
      {
        "ar": [
          "يتكلم بجميع لغات العالم دون أن يتعلم لغة واحدة؛ ما هو؟",
          "الصدى"
        ],
        "en": [
          "I speak every language in the world without ever learning one. What am I?",
          "An echo"
        ]
      },
      {
        "ar": [
          "إذا كان 3 قطط تصطاد 3 فئران في 3 دقائق، فكم قطاً يلزم لاصطياد 100 فأر في 100 دقيقة؟",
          "3 قطط"
        ],
        "en": [
          "If 3 cats catch 3 mice in 3 minutes, how many cats are needed to catch 100 mice in 100 minutes?",
          "3 cats"
        ]
      },
      {
        "ar": [
          "قطار كهربائي يسير بسرعة 100 كم/س نحو الشمال والرياح تهب نحو الجنوب؛ إلى أي جهة يتجه الدخان؟",
          "القطار الكهربائي لا يُخرج دخاناً"
        ],
        "en": [
          "An electric train is heading north at 100 km/h while wind blows south. Which way does the smoke blow?",
          "Electric trains produce no smoke!"
        ]
      },
      {
        "ar": [
          "رجل خرج تحت المطر الغزير دون مظلة أو قبعة ولم يتبلل شعر رأسه أبداً؛ لماذا؟",
          "لأنه أصلع"
        ],
        "en": [
          "A man walked in pouring rain without a hat or umbrella, yet not a single hair got wet. Why?",
          "He was bald!"
        ]
      },
      {
        "ar": [
          "أنا خفيف كالريشة، لكن أقوى رجل في العالم لا يستطيع أن يحملني لأكثر من بضع دقائق؛ من أنا؟",
          "النَّفَس (التنفس)"
        ],
        "en": [
          "I am light as a feather, yet the strongest person can't hold me for 5 minutes. What am I?",
          "Your breath"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يمر عبر المدن والحقول ولا يتحرك أبداً؟",
          "الطريق"
        ],
        "en": [
          "What goes through cities and fields, but never moves?",
          "A road"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي يمكنه ملء برميل وزنه 20 كغم ليصبح أخف وزناً من قبل؟",
          "الثقب (ثقوب في البرميل)"
        ],
        "en": [
          "What can you put in a barrel to make it lighter?",
          "A hole"
        ]
      },
      {
        "ar": [
          "ما الكلمة الإنجليزية من 5 أحرف التي تصبح «أقصر» (Shorter) عندما تضيف إليها حرفين؟",
          "Short"
        ],
        "en": [
          "What 5-letter word becomes shorter when you add two letters to it?",
          "Short"
        ]
      },
      {
        "ar": [
          "إذا كانت أخت خالك ليست خالتك، فمن تكون؟",
          "أمك"
        ],
        "en": [
          "If your uncle's sister is not your aunt, who is she?",
          "Your mother"
        ]
      },
      {
        "ar": [
          "ما الشيء الذي له 13 قلباً ولكن لا يملك أي أعضاء أخرى؟",
          "مجموعة أوراق اللعب (الكوتشينة)"
        ],
        "en": [
          "What has 13 hearts, but no other organs?",
          "A deck of playing cards"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "ما العدد الذي إذا أضفت إليه نصفه أصبح الناتج 15؟",
          "10"
        ],
        "en": [
          "What number becomes 15 when you add half of itself to it?",
          "10"
        ]
      },
      {
        "ar": [
          "كم مرة يمكنك طرح العدد 10 من العدد 100؟",
          "مرة واحدة فقط (لأن الناتج بعدها يصبح 90)"
        ],
        "en": [
          "How many times can you subtract 10 from 100?",
          "Only once (after that you are subtracting from 90)"
        ]
      },
      {
        "ar": [
          "ما ناتج قسمة أي عدد غير صفري على نصفه؟",
          "2"
        ],
        "en": [
          "What do you get when you divide any non-zero number by half of itself?",
          "2"
        ]
      },
      {
        "ar": [
          "ما الرقم الذي إذا ضربته في نفسه ثم أضفت إليه 5 أصبح الناتج 30؟",
          "5"
        ],
        "en": [
          "What positive number, when multiplied by itself and added to 5, equals 30?",
          "5"
        ]
      },
      {
        "ar": [
          "ساعة حائط متوقفة تماماً لا تعمل، كم مرة تُظهر الوقت الصحيح خلال 24 ساعة؟",
          "مرتين في اليوم"
        ],
        "en": [
          "A broken analog clock doesn't tick at all. How many times is it right in 24 hours?",
          "Twice a day"
        ]
      },
      {
        "ar": [
          "أربعة أشخاص يعبرون جسراً ليلاً ولديهم مصباح واحد؛ أسرعهم يعبر في 1، 2، 5، 10 دقائق على التوالي، والجسر يتحمل شخصين فقط. ما أقل وقت لعبور الجميع؟",
          "17 دقيقة"
        ],
        "en": [
          "Four people (1, 2, 5, 10 min) cross a bridge at night with 1 torch, max 2 at a time. What is the minimum total time?",
          "17 minutes"
        ]
      },
      {
        "ar": [
          "في سباق من 5 أشخاص: أحمد سبق باسل، وعلي وصل قبل خالد، وباسل وصل قبل علي، وسامي وصل أخيراً. من فاز بالمركز الأول؟",
          "أحمد"
        ],
        "en": [
          "In a 5-person race: Ali finished before Khalid, Basil before Ali, Ahmed before Basil, and Sami last. Who won?",
          "Ahmed"
        ]
      },
      {
        "ar": [
          "تاجر اشترى ساعة بـ60 ديناراً، وباعها بـ70، ثم اشتراها مجدداً بـ80، وباعها بـ90. كم صافي ربحه الإجمالي؟",
          "20 ديناراً"
        ],
        "en": [
          "A merchant buys a watch for $60, sells it for $70, buys it back for $80, and sells it for $90. What is his net profit?",
          "$20"
        ]
      },
      {
        "ar": [
          "ما العدد المكون من 3 أرقام: رقم العشرات أكبر من الآحاد بـ5، ورقم المئات أقل من العشرات بـ8؟",
          "194"
        ],
        "en": [
          "What 3-digit number has a tens digit 5 more than its ones digit, and a hundreds digit 8 less than its tens digit?",
          "194"
        ]
      },
      {
        "ar": [
          "في بركة ماء، تتضاعف مساحة زنابق الماء كل يوم. إذا استغرق الأمر 48 يوماً لتغطي البركة كاملة، ففي أي يوم كانت تغطي نصف البركة؟",
          "اليوم السابع والأربعون (47)"
        ],
        "en": [
          "Lily pads double in size every day. If they cover a pond in 48 days, on which day did they cover half the pond?",
          "Day 47"
        ]
      },
      {
        "ar": [
          "مضرب وكرة تكلفتهما معاً 1.10 دولار. المضرب أغلى من الكرة بدولار واحد؛ كم سعر الكرة؟",
          "5 سنتات (0.05 دولار)"
        ],
        "en": [
          "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?",
          "$0.05 (5 cents)"
        ]
      },
      {
        "ar": [
          "لديك 8 كرات متطابقة شكلاً، إحداها أثقل قليلاً من الباقي. ما أقل عدد من الوزن بميزان ذي كفتين لتحديدها بالتأكيد؟",
          "وزنتان فقط"
        ],
        "en": [
          "You have 8 identical-looking balls, one slightly heavier. What is the minimum weighings on a balance scale to guarantee finding it?",
          "2 weighings"
        ]
      },
      {
        "ar": [
          "ما الكلمة الإنجليزية المكونة من 5 أحرف والتي يبقى نطقها كما هو تماماً حتى لو حذفت آخر 4 أحرف منها؟",
          "Queue (تُنطق مثل Q)"
        ],
        "en": [
          "Which 5-letter English word sounds the exact same even if you remove its last 4 letters?",
          "Queue (sounds like Q)"
        ]
      },
      {
        "ar": [
          "شخص يشير إلى صورة ويقول: «إخوة وأخوات ليس لديّ، لكن والد هذا الرجل هو ابن أبي». من في الصورة؟",
          "ابنه"
        ],
        "en": [
          "Pointing to a photo, a man says: 'Brothers and sisters I have none, but that man's father is my father's son.' Who is in the photo?",
          "His son"
        ]
      },
      {
        "ar": [
          "ما هو العدد الأولي الزوجي الوحيد في الرياضيات؟",
          "العدد 2"
        ],
        "en": [
          "What is the only even prime number in mathematics?",
          "2"
        ]
      },
      {
        "ar": [
          "لديك ساعتان رمليتان: واحدة بـ4 دقائق والأخرى بـ7 دقائق. كيف تقيس 9 دقائق بالضبط؟",
          "تشغلهما معاً، عند انتهاء الـ4 تقلبها، عند انتهاء الـ7 تقلبها، وعند انتهاء الـ4 الثانية (مرّت 8 دقائق) تقلب الـ7 التي فيها دقيقة متبقية فتصير 9"
        ],
        "en": [
          "Using a 4-minute and a 7-minute hourglass, can you measure exactly 9 minutes? How many flips after start?",
          "Yes (Start both; flip 4 at 4, flip 7 at 7, flip 7 again when 4 ends at 8 -> 9 min)"
        ]
      },
      {
        "ar": [
          "إذا نظرت في المرآة إلى ساعة حائط ذات عقارب تشير إلى 3:15، فكم سيبدو الوقت في الانعكاس؟",
          "8:45"
        ],
        "en": [
          "If an analog clock shows 3:15, what time does it appear to show in a mirror?",
          "8:45"
        ]
      },
      {
        "ar": [
          "تحتوي علبة على 10 جوارب سوداء و10 جوارب بيضاء في غرفة مظلمة. كم جورباً يجب أن تسحب لتضمن وجود زوج متطابق؟",
          "3 جوارب"
        ],
        "en": [
          "A drawer has 10 black socks and 10 white socks in the dark. How many must you grab to guarantee a matching pair?",
          "3 socks"
        ]
      },
      {
        "ar": [
          "ما العدد المكون من رقمين مختلفين الذي يُقرأ بالضبط كما هو عندما تديره 180 درجة؟",
          "69 (أو 96)"
        ],
        "en": [
          "Which two-digit number with two different digits reads the exact same when rotated 180 degrees?",
          "69 (or 96)"
        ]
      },
      {
        "ar": [
          "كم مرة يتقاطع عقربا الساعة (الساعات والدقائق) خلال 12 ساعة؟",
          "11 مرة"
        ],
        "en": [
          "How many times do the hour and minute hands of a clock overlap in 12 hours?",
          "11 times"
        ]
      }
    ]
  },
  "gen": {
    "1": [
      {
        "ar": [
          "كم عدد أيام السنة الكبيسة؟",
          "366 يوماً"
        ],
        "en": [
          "How many days are in a leap year?",
          "366"
        ]
      },
      {
        "ar": [
          "ما أسرع حيوان بري في العالم؟",
          "الفهد (الشيتا)"
        ],
        "en": [
          "What is the fastest land animal in the world?",
          "The cheetah"
        ]
      },
      {
        "ar": [
          "كم عدد ألوان قوس قزح؟",
          "7 ألوان"
        ],
        "en": [
          "How many colors are in a rainbow?",
          "7"
        ]
      },
      {
        "ar": [
          "ما أكبر طائر على وجه الأرض (لا يطير)؟",
          "النعامة"
        ],
        "en": [
          "What is the largest living bird in the world?",
          "The ostrich"
        ]
      },
      {
        "ar": [
          "كم عدد أرجل العنكبوت؟",
          "8 أرجل"
        ],
        "en": [
          "How many legs does a spider have?",
          "8"
        ]
      },
      {
        "ar": [
          "ما لون حجر الزمرد الكريم؟",
          "الأخضر"
        ],
        "en": [
          "What color is an emerald gemstone?",
          "Green"
        ]
      },
      {
        "ar": [
          "كم عدد أحرف اللغة العربية؟",
          "28 حرفاً"
        ],
        "en": [
          "How many letters are in the Arabic alphabet?",
          "28"
        ]
      },
      {
        "ar": [
          "كم عدد أحرف اللغة الإنجليزية؟",
          "26 حرفاً"
        ],
        "en": [
          "How many letters are in the English alphabet?",
          "26"
        ]
      },
      {
        "ar": [
          "ما الحيوان الملقب بـ«سفينة الصحراء»؟",
          "الجمل"
        ],
        "en": [
          "Which animal is famously nicknamed the 'Ship of the Desert'?",
          "The camel"
        ]
      },
      {
        "ar": [
          "كم ساعة في اليوم الواحد؟",
          "24 ساعة"
        ],
        "en": [
          "How many hours are in a single day?",
          "24"
        ]
      },
      {
        "ar": [
          "ما الحشرة التي تصنع العسل؟",
          "النحلة"
        ],
        "en": [
          "Which insect produces honey?",
          "The honeybee"
        ]
      },
      {
        "ar": [
          "ما الفصل الذي تتساقط فيه أوراق الكثير من الأشجار وتعتدل الحرارة؟",
          "فصل الخريف"
        ],
        "en": [
          "Which season comes between summer and winter?",
          "Autumn (Fall)"
        ]
      },
      {
        "ar": [
          "ما اتجاه شروق الشمس كل صباح؟",
          "الشرق"
        ],
        "en": [
          "In which cardinal direction does the Sun rise?",
          "East"
        ]
      },
      {
        "ar": [
          "كم ضلعاً في المثلث؟",
          "3 أضلاع"
        ],
        "en": [
          "How many sides does a triangle have?",
          "3"
        ]
      },
      {
        "ar": [
          "ما العملة الرسمية للولايات المتحدة الأمريكية؟",
          "الدولار الأمريكي"
        ],
        "en": [
          "What is the official currency of the United States?",
          "The US Dollar"
        ]
      },
      {
        "ar": [
          "ما الاسم الذي يُطلق على صوت الضفادع؟",
          "النقيق"
        ],
        "en": [
          "What sound do frogs famously make?",
          "Croak / Ribbit"
        ]
      },
      {
        "ar": [
          "كم شهراً في السنة الميلادية؟",
          "12 شهراً"
        ],
        "en": [
          "How many months are in a calendar year?",
          "12"
        ]
      },
      {
        "ar": [
          "ما الحيوان الذي يُعرف بخطوطه السوداء والبيضاء المميزة في أفريقيا؟",
          "الحمار الوحشي (Zebra)"
        ],
        "en": [
          "Which African animal is famous for its black-and-white stripes?",
          "Zebra"
        ]
      },
      {
        "ar": [
          "ما اللون الناتج عن خلط اللونين الأحمر والأصفر؟",
          "البرتقالي"
        ],
        "en": [
          "What color do you get when you mix red and yellow?",
          "Orange"
        ]
      },
      {
        "ar": [
          "ما اللون الناتج عن خلط اللونين الأزرق والأصفر؟",
          "الأخضر"
        ],
        "en": [
          "What color do you get when you mix blue and yellow?",
          "Green"
        ]
      }
    ],
    "2": [
      {
        "ar": [
          "ما العملة الرسمية لليابان؟",
          "الين الياباني"
        ],
        "en": [
          "What is the official currency of Japan?",
          "The Japanese Yen"
        ]
      },
      {
        "ar": [
          "ما اللغة الرسمية في دولة البرازيل؟",
          "البرتغالية"
        ],
        "en": [
          "What is the official language of Brazil?",
          "Portuguese"
        ]
      },
      {
        "ar": [
          "ما أطول حيوان بري في العالم؟",
          "الزرافة"
        ],
        "en": [
          "What is the tallest living land animal?",
          "The giraffe"
        ]
      },
      {
        "ar": [
          "ما اسم صغير الضفدع في مرحلته المائية الأولى؟",
          "الشرغوف (أبو ذنيبة)"
        ],
        "en": [
          "What is a baby frog called while it lives in water?",
          "A tadpole"
        ]
      },
      {
        "ar": [
          "ما أكبر عضو في جسم الإنسان من حيث المساحة والوزن؟",
          "الجلد"
        ],
        "en": [
          "What is the largest external organ of the human body?",
          "The skin"
        ]
      },
      {
        "ar": [
          "ما أسرع طائر في العالم عند الانقضاض نحو الفريسة؟",
          "الصقر الشاهين"
        ],
        "en": [
          "What is the fastest bird (and animal) in the world during a hunting dive?",
          "The peregrine falcon"
        ]
      },
      {
        "ar": [
          "أي دولة تُلقب بـ«أرض الشمس المشرقة»؟",
          "اليابان"
        ],
        "en": [
          "Which country is known as the 'Land of the Rising Sun'?",
          "Japan"
        ]
      },
      {
        "ar": [
          "كم ضلعاً في الشكل المثمن المنتظم؟",
          "8 أضلاع"
        ],
        "en": [
          "How many sides does an octagon have?",
          "8"
        ]
      },
      {
        "ar": [
          "ما العملة الرسمية للمملكة المتحدة؟",
          "الجنيه الإسترليني"
        ],
        "en": [
          "What is the official currency of the United Kingdom?",
          "The British Pound Sterling"
        ]
      },
      {
        "ar": [
          "ما اسم المسكن الجليدي التقليدي على شكل قبة لدى شعوب الإنويت؟",
          "الإيغلو (Igloo)"
        ],
        "en": [
          "What dome-shaped shelter is traditionally built from blocks of snow?",
          "An igloo"
        ]
      },
      {
        "ar": [
          "ما المعدن الأكثر استخداماً في صناعة الأسلاك الكهربائية المنزلية؟",
          "النحاس"
        ],
        "en": [
          "Which reddish metal is most commonly used for electrical wiring?",
          "Copper"
        ]
      },
      {
        "ar": [
          "ما اللغة التي يتحدث بها أكبر عدد من البشر كلغة أم في العالم؟",
          "الصينية (الماندرين)"
        ],
        "en": [
          "Which language has the most native speakers in the world?",
          "Mandarin Chinese"
        ]
      },
      {
        "ar": [
          "ما اسم الأداة الموسيقية الوترية العربية الشهيرة ذات العنق القصير والجسم الكمّثري؟",
          "العود"
        ],
        "en": [
          "What pear-shaped stringed instrument is central to traditional Arabic music?",
          "The Oud"
        ]
      },
      {
        "ar": [
          "كم عدد النجوم في علم الولايات المتحدة الأمريكية؟",
          "50 نجمة"
        ],
        "en": [
          "How many stars are on the flag of the United States?",
          "50"
        ]
      },
      {
        "ar": [
          "ما اسم الخط الوهمي الذي يقسم الكرة الأرضية إلى نصف شمالي ونصف جنوبي؟",
          "خط الاستواء"
        ],
        "en": [
          "What imaginary line divides the Earth into the Northern and Southern Hemispheres?",
          "The Equator"
        ]
      },
      {
        "ar": [
          "أي طائر يُعد رمزاً للسلام في الثقافات العالمية؟",
          "الحمامة البيضاء"
        ],
        "en": [
          "Which bird is universally recognized as a symbol of peace?",
          "The white dove"
        ]
      },
      {
        "ar": [
          "ما العملة الموحدة التي تستخدمها معظم دول الاتحاد الأوروبي؟",
          "اليورو"
        ],
        "en": [
          "What currency is used by most member states of the European Union?",
          "The Euro"
        ]
      },
      {
        "ar": [
          "ما الاسم الذي يُطلق على الدراسة العلمية للنجوم والكواكب والفضاء؟",
          "علم الفلك (Astronomy)"
        ],
        "en": [
          "What is the scientific study of celestial objects and space called?",
          "Astronomy"
        ]
      },
      {
        "ar": [
          "ما اسم الحيوان الأسترالي الذي يحمل صغاره في جراب ويمشي قفزاً؟",
          "الكنغر"
        ],
        "en": [
          "Which Australian marsupial carries its joey in a pouch and hops?",
          "Kangaroo"
        ]
      },
      {
        "ar": [
          "ما اسم الفصل الذي تنام فيه بعض الحيوانات مثل الدببة نوماً عميقاً طوال البرد؟",
          "البيات الشتوي (السبات الشتوي)"
        ],
        "en": [
          "What is the state of deep sleep some animals enter during winter called?",
          "Hibernation"
        ]
      }
    ],
    "3": [
      {
        "ar": [
          "ما عملة دولة سويسرا؟",
          "الفرنك السويسري"
        ],
        "en": [
          "What is the official currency of Switzerland?",
          "The Swiss Franc"
        ]
      },
      {
        "ar": [
          "كم عدد الدول دائمة العضوية في مجلس الأمن الدولي؟",
          "5 دول"
        ],
        "en": [
          "How many permanent members sit on the United Nations Security Council?",
          "5"
        ]
      },
      {
        "ar": [
          "كم عدد أوتار الغيتار الكلاسيكي القياسي؟",
          "6 أوتار"
        ],
        "en": [
          "How many strings does a standard acoustic or electric guitar have?",
          "6"
        ]
      },
      {
        "ar": [
          "ما الاسم العلمي للخوف المرضي من الأماكن المرتفعة؟",
          "الأكروفوبيا (Acrophobia)"
        ],
        "en": [
          "What is the medical term for an extreme fear of heights?",
          "Acrophobia"
        ]
      },
      {
        "ar": [
          "ما أعمق نقطة معروفة في محيطات العالم؟",
          "خندق ماريانا (تشالنجر ديب)"
        ],
        "en": [
          "What is the deepest known point in Earth's oceans?",
          "Challenger Deep in the Mariana Trench"
        ]
      },
      {
        "ar": [
          "من أول امرأة تفوز بجائزة نوبل في التاريخ (عام 1903)؟",
          "ماري كوري"
        ],
        "en": [
          "Who was the first woman to win a Nobel Prize (1903)?",
          "Marie Curie"
        ]
      },
      {
        "ar": [
          "ما اسم أول قمر صناعي أطلقه الإنسان إلى مدار الأرض عام 1957؟",
          "سبوتنيك 1 (Sputnik 1)"
        ],
        "en": [
          "What was the name of the first artificial satellite launched into orbit in 1957?",
          "Sputnik 1"
        ]
      },
      {
        "ar": [
          "كم عدد الكرات المرقمة (دون الكرة البيضاء) في لعبة البلياردو القياسية (8-Ball)؟",
          "15 كرة"
        ],
        "en": [
          "How many numbered object balls are used in a standard game of 8-ball pool?",
          "15"
        ]
      },
      {
        "ar": [
          "ما اسم المقياس الذي يُستخدم لقياس قوة الزلازل؟",
          "مقياس ريختر (أو مقياس العزم الزلزالي)"
        ],
        "en": [
          "What famous logarithmic scale was developed in 1935 to measure earthquake magnitude?",
          "The Richter scale"
        ]
      },
      {
        "ar": [
          "كم عدد اللغات الرسمية المعتمدة في منظمة الأمم المتحدة؟",
          "6 لغات"
        ],
        "en": [
          "How many official languages does the United Nations have?",
          "6"
        ]
      },
      {
        "ar": [
          "ما اسم العلم الذي يختص برسم الخرائط ودراستها؟",
          "علم الخرائط (الكارتوغرافيا / Cartography)"
        ],
        "en": [
          "What is the art and science of making maps called?",
          "Cartography"
        ]
      },
      {
        "ar": [
          "في أي مدينة أوروبية يقع مقر محكمة العدل الدولية؟",
          "لاهاي (هولندا)"
        ],
        "en": [
          "In which Dutch city is the International Court of Justice headquartered?",
          "The Hague"
        ]
      },
      {
        "ar": [
          "كم عدد مفاتيح البيانو القياسي الحديث (الأبيض والأسود معاً)؟",
          "88 مفتاحاً"
        ],
        "en": [
          "How many keys does a standard modern piano have in total?",
          "88"
        ]
      },
      {
        "ar": [
          "من مخترع نظام الكتابة البارزة للمكفوفين؟",
          "لويس برايل"
        ],
        "en": [
          "Who invented the raised-dot reading and writing system for the blind?",
          "Louis Braille"
        ]
      },
      {
        "ar": [
          "ما اسم الفيتامين المعروف باسم «حمض الأسكوربيك»؟",
          "فيتامين C"
        ],
        "en": [
          "Which vitamin is chemically known as ascorbic acid?",
          "Vitamin C"
        ]
      },
      {
        "ar": [
          "أي دولة كانت تُعرف تاريخياً باسم «سيام»؟",
          "تايلاند"
        ],
        "en": [
          "Which Southeast Asian country was historically known as Siam?",
          "Thailand"
        ]
      },
      {
        "ar": [
          "في أي مدينتين أوروبيتين تُقام مراسم تسليم جوائز نوبل سنوياً؟",
          "ستوكهولم (السويد) وأوسلو (النرويج)"
        ],
        "en": [
          "In which two European cities are the Nobel Prize ceremonies held annually?",
          "Stockholm and Oslo"
        ]
      },
      {
        "ar": [
          "كم عظمة توجد في جمجمة الإنسان البالغ؟",
          "22 عظمة"
        ],
        "en": [
          "How many bones make up the adult human skull?",
          "22"
        ]
      },
      {
        "ar": [
          "ما اسم الغاز النبيل الأخف وزناً بعد الهيدروجين والمستخدم في المناطيد لأنه غير قابل للاشتعال؟",
          "الهيليوم"
        ],
        "en": [
          "Which non-flammable noble gas is commonly used to lift blimps and party balloons?",
          "Helium"
        ]
      },
      {
        "ar": [
          "ما اسم الطائر الوحيد القادر على الطيران إلى الخلف؟",
          "طائر الطنان (Hummingbird)"
        ],
        "en": [
          "Which tiny bird is the only bird capable of flying backwards?",
          "The hummingbird"
        ]
      }
    ],
    "4": [
      {
        "ar": [
          "وفق التصنيف المناخي الجغرافي للأراضي القاحلة، ما أكبر صحراء في العالم مساحة؟",
          "صحراء أنتاركتيكا (القطبية الجنوبية)"
        ],
        "en": [
          "Geographically defined by low precipitation, what is the largest desert in the world?",
          "The Antarctic Desert"
        ]
      },
      {
        "ar": [
          "ما العدد الذي يُطلق عليه اسم «غوغول» (Googol) في الرياضيات؟",
          "1 متبوعاً بمئة صفر (10¹⁰⁰)"
        ],
        "en": [
          "In mathematics, what number is a 'googol'?",
          "1 followed by 100 zeros (10^100)"
        ]
      },
      {
        "ar": [
          "ما اسم أقدم نظام كتابة معروف اخترعه السومريون في بلاد الرافدين؟",
          "الكتابة المسمارية"
        ],
        "en": [
          "What is the earliest known system of writing, developed by the Sumerians?",
          "Cuneiform"
        ]
      },
      {
        "ar": [
          "ما اسم العلم الذي يدرس العملات المعدنية والنقود التاريخية والأوسمة؟",
          "علم النميات (Numismatics)"
        ],
        "en": [
          "What is the formal study or collection of currency, coins, and paper money called?",
          "Numismatics"
        ]
      },
      {
        "ar": [
          "ما الاسم العلمي لفقدان حاسة الشم؟",
          "الأنوسميا (Anosmia)"
        ],
        "en": [
          "What is the medical term for the partial or complete loss of the sense of smell?",
          "Anosmia"
        ]
      },
      {
        "ar": [
          "ما الاسم الجماعي الطريف الذي يُطلق بالإنجليزية على مجموعة من طيور البوم؟",
          "برلمان (Parliament)"
        ],
        "en": [
          "What is the collective noun for a group of owls?",
          "A parliament"
        ]
      },
      {
        "ar": [
          "في أي عام صدر الإعلان العالمي لحقوق الإنسان عن الجمعية العامة للأمم المتحدة؟",
          "1948"
        ],
        "en": [
          "In what year was the Universal Declaration of Human Rights adopted by the UN?",
          "1948"
        ]
      },
      {
        "ar": [
          "في أي دولة تأسست منظمة الصليب الأحمر الدولية عام 1863؟",
          "سويسرا (جنيف)"
        ],
        "en": [
          "In which country was the International Red Cross founded in 1863?",
          "Switzerland"
        ]
      },
      {
        "ar": [
          "ما اسم الفوبيا أو الخوف المرضي من الرقم 13؟",
          "تريسكايديكافوبيا (Triskaidekaphobia)"
        ],
        "en": [
          "What is the specific term for the fear of the number 13?",
          "Triskaidekaphobia"
        ]
      },
      {
        "ar": [
          "ما اسم الخط الذي يفصل بين التوقيتات على الأرض ويمر في المحيط الهادئ فيتغير عنده اليوم التقويمي؟",
          "خط التاريخ الدولي (International Date Line)"
        ],
        "en": [
          "What imaginary line in the Pacific Ocean marks where each calendar day begins?",
          "The International Date Line"
        ]
      },
      {
        "ar": [
          "ما أقوى عضلة في جسم الإنسان نسبةً إلى حجمها من حيث قوة الضغط؟",
          "عضلة الفك (العضلة الماضغة / Masseter)"
        ],
        "en": [
          "Relative to its size, which muscle in the human body can exert the greatest force?",
          "The masseter (jaw muscle)"
        ]
      },
      {
        "ar": [
          "ما الكلمات الثلاث الأولى في الأبجدية الصوتية الدولية لحلف الناتو (A, B, C)؟",
          "ألفا، برافو، تشارلي (Alfa, Bravo, Charlie)"
        ],
        "en": [
          "What are the first three code words in the NATO phonetic alphabet?",
          "Alfa, Bravo, Charlie"
        ]
      },
      {
        "ar": [
          "ما اسم الظاهرة البصرية التي تجعل الأشياء البعيدة في الصحراء أو الطريق الساخن تبدو وكأنها تنعكس على ماء؟",
          "السراب (Mirage)"
        ],
        "en": [
          "What optical phenomenon bends light rays to create the illusion of water on hot roads or deserts?",
          "A mirage"
        ]
      },
      {
        "ar": [
          "ما اسم المادة الكيميائية الموجودة في الساعات المضيئة قديماً قبل استبدالها بالتريتيوم، واكتشفتها ماري كوري؟",
          "الراديوم (Radium)"
        ],
        "en": [
          "Which radioactive element discovered by Marie and Pierre Curie was once used to make glowing watch dials?",
          "Radium"
        ]
      },
      {
        "ar": [
          "كم عدد المناطق الزمنية القياسية على كوكب الأرض؟",
          "24 منطقة زمنية رئيسية"
        ],
        "en": [
          "How many standard 1-hour time zones divide the globe?",
          "24"
        ]
      },
      {
        "ar": [
          "ما اسم السباق السنوي للكلاب الذي يقطع أكثر من 1,000 ميل عبر ولاية ألاسكا؟",
          "إيديتارود (Iditarod)"
        ],
        "en": [
          "What famous 1,000-mile sled dog race takes place annually across Alaska?",
          "The Iditarod"
        ]
      },
      {
        "ar": [
          "ما اسم أول امرأة سافرت إلى الفضاء الخارجي عام 1963؟",
          "فالنتينا تيريشكوفا"
        ],
        "en": [
          "Who became the first woman to travel to space in 1963?",
          "Valentina Tereshkova"
        ]
      },
      {
        "ar": [
          "ما اسم الطائر البحري الذي يقطع أطول هجرة سنوية معروفة بين القطبين الشمالي والجنوبي؟",
          "خطاف البحر القطبي (Arctic Tern)"
        ],
        "en": [
          "Which bird makes the longest annual migration of any animal, flying pole to pole?",
          "The Arctic tern"
        ]
      },
      {
        "ar": [
          "ما اسم الرمز الفلكي أو الشكل الهندسي الذي يمثل مضلعاً له 12 ضلعاً؟",
          "الاثنا عشري (Dodecagon)"
        ],
        "en": [
          "What is the geometric name for a 12-sided polygon?",
          "Dodecagon"
        ]
      },
      {
        "ar": [
          "ما اسم المعاهدة الدولية الموقعة عام 1987 لحظر المواد المستنفدة لطبقة الأوزون؟",
          "بروتوكول مونتريال"
        ],
        "en": [
          "What landmark 1987 international treaty phased out substances that deplete the ozone layer?",
          "The Montreal Protocol"
        ]
      }
    ]
  }
};
