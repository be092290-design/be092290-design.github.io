/* ============================================================================
   content.js  —  كل الكلام اللي على الموقع بيتغير من الملف دا وبس.
   ----------------------------------------------------------------------------
   طريقة التعديل:
   • غيّر الكلام اللي بين علامتين التنصيص "..." وبس.
   • ما تمسحش الأقواس { } ولا الأقواس المربعة [ ] ولا الفواصل , بين العناصر.
   • لو عايز تسيب حاجة فاضية، سيب علامتين التنصيص فاضيين كده: ""
     والقسم بتاعها بيتشال من الصفحة لوحده.
   • بعد ما تعدّل، اعمل Commit على جيت هاب، وبعد دقيقة الصفحة بتتحدث.
   ========================================================================== */

window.SITE = {

  /* ---- بيانات الصفحة في التاب والمشاركة ---- */
  meta: {
    title: "Belal Abd El Hamed - Portfolio",           // اسم الصفحة في تاب المتصفح
    description: "Simulations, machine learning and small circuits, built and measured." // وصف قصير لما حد يشارك اللينك
  },

  /* ---- اللوجو الصغير فوق على الشمال ---- */
  brand: {
    mark: "BA"                                          // الحروف اللي جوه المربع
  },

  /* ---- لينكات القايمة اللي فوق ---- */
  nav: [
    { label: "About",   href: "#about" },
    { label: "Work",    href: "#work" },
    { label: "Skills",  href: "#skills" },
    { label: "Contact", href: "#contact" }
  ],

  /* ---- كلام الأزرار الصغيرة في الصفحة (مش محتاج تلمسه) ---- */
  ui: {
    nasheedTitle: "Nasheed",                            // اسم الأنشودة جنب زرار التشغيل
    playNasheed: "Play the nasheed",                    // وصف زرار التشغيل للقارئ الصوتي
    pauseNasheed: "Pause the nasheed",                  // وصف زرار الإيقاف
    soundHint: "Tap anywhere for sound",                // السطر الصغير تحت زرار الأنشودة
    soundError: "The nasheed could not load. Try reloading the page.", // لو الملف مقدرش يحمّل
    copyEmail: "Copy email",                            // زرار نسخ الإيميل
    copied: "Copied",                                   // بعد ما ينسخ
    visit: "Visit",                                     // كلمة اللينك على كارت المشروع
    backToTop: "Back to the top"                        // وصف زرار اللوجو
  },

  /* ---- صورتك ---- */
  photo: {
    src: "photo.jpg",                                   // اسم ملف الصورة (سيبه زي ما هو)
    alt: "Belal Abd El Hamed, smiling, backstage under stage rigging" // وصف الصورة للقارئ الصوتي
  },

  /* ---- أول حاجة بتظهر فوق ---- */
  hero: {
    eyebrow: "Portfolio, 2026",                         // السطر الصغير فوق الاسم
    nameLines: ["Belal", "Abd El Hamed"],               // اسمك، كل سطر في عنصر لوحده
    tagline: "I build things that have to be measured: simulations that compare strategies, models tested on data they have not seen, and small circuits that sense the room.", // الجملة اللي تحت الاسم
    buttons: [
      { label: "View work",    target: "work",    style: "primary" },  // زرار يوديك لقسم (target = اسم القسم)
      { label: "Get in touch", target: "contact", style: "ghost" }     // style: primary = مليان، ghost = مفرّغ
    ],
    meta: ["Cairo", "Arabic, English", "Open to internships"] // السطر الصغير تحت الأزرار
  },

  /* ---- الشريط اللي بيتحرك تحت الهيرو ---- */
  stack: ["Python", "SimPy", "Experiment design", "Paired t-tests", "Machine learning", "Tinkercad", "Sensor circuits", "Alarm logic"],

  /* ---- قسم About ---- */
  about: {
    label: "About",                                     // اسم القسم
    heading: "I learn by building the whole thing.",     // العنوان الكبير
    paragraphs: [                                       // الفقرات، كل فقرة في عنصر لوحده
      "I am a student in Cairo, and most of what I know came from finishing projects rather than watching courses: a storage simulation I designed from the data model up, a machine learning model I trained and tested, and an alarm circuit I wired and debugged in Tinkercad.",
      "I like problems that end in a number. In StorIQ that meant thirty replications of each migration strategy and a paired t-test, so the conclusion rests on the spread of the results instead of one lucky run.",
      "When something breaks I keep going until I understand why, whether it is a sensor threshold firing late or a model that only looks good on the data it was trained on."
    ]
  },

  /* ---- قسم Work ---- */
  work: {
    label: "Work",                                      // اسم القسم
    heading: "",                                        // عنوان كبير للقسم (سيبه فاضي لو مش عايزه)
    note: "New work gets added here as it is finished."  // السطر اللي تحت الكروت
  },

  /* ---- المشاريع: كل مشروع في { } لوحده، وبينهم فاصلة , ----
     title       = اسم المشروع
     role        = سطر صغير تحت الاسم
     description = وصف المشروع
     tags        = الكلمات الصغيرة اللي تحت (تقدر تزوّد أو تشيل)
     link        = لينك المشروع (سيبه "" لو مفيش)
     image       = صورة للمشروع (سيبه "" وهيترسم كارت بلون الموقع لوحده)
  ------------------------------------------------------------- */
  projects: [
    {
      title: "StorIQ",
      role: "University storage, simulated.",
      description: "A two-tier storage system for a university, hot storage over an archive, modelled in Python with SimPy. I built three migration strategies and ran thirty replications of each, then used a paired t-test to tell a real difference from run-to-run noise.",
      tags: ["Python", "SimPy", "Paired t-test", "30 replications"],
      link: "https://github.com/be092290-design/storiq",
      image: ""
    },
    {
      title: "Machine learning",
      role: "A model that had to work on data it had never seen.",
      description: "A machine learning project built end to end: preparing the data, training the model, and testing it on a split it had not been trained on rather than on the numbers it already knew.",
      tags: ["Python", "Machine learning"],
      link: "",
      image: ""
    },
    {
      title: "Gas and fire alarm",
      role: "A circuit that reacts before you do.",
      description: "A gas and fire alarm designed and tested in Tinkercad. Gas and flame sensors watch the room, and when either one trips, the alarm sounds.",
      tags: ["Tinkercad", "Sensors", "Alarm circuit"],
      link: "",
      image: ""
    },
    {
      title: "K-map solver",
      role: "Boolean functions, minimised.",
      description: "A Python tool that takes minterms and don't-cares and returns the smallest sum of products: Quine-McCluskey for the prime implicants, an exact search for the cover, and a drawn map with the groups outlined. Every answer is checked against the truth table.",
      tags: ["Python", "Quine-McCluskey", "Karnaugh map"],
      link: "https://github.com/be092290-design/kmap-solver",
      image: ""
    },
    {
      title: "Subnet calculator",
      role: "Subnets from host counts.",
      description: "Plans a VLSM layout from a network and a list of host counts, giving every subnet its mask, usable range, broadcast and gateway, and checking that nothing overlaps. Also reads a single mask back into its range.",
      tags: ["Python", "IPv4", "VLSM"],
      link: "https://github.com/be092290-design/subnet-calculator",
      image: ""
    },
    {
      title: "Sorting visualizer",
      role: "Five sorts, counted.",
      description: "One page that animates bubble, insertion, selection, merge and quick sort and counts the comparisons, swaps and writes as they happen, so two algorithms can be compared on the same input.",
      tags: ["JavaScript", "Algorithms", "Visualisation"],
      link: "https://github.com/be092290-design/sorting-visualizer",
      image: ""
    },

    // ===== مثال لمشروع رابع (مش ظاهر دلوقتي) =====
    // عشان يظهر على الموقع: شيل // من أول كل سطر في البلوك اللي تحت،
    // وغيّر الكلام، وحدد اللينك. خلاص، مش محتاج تعمل أي حاجة تانية.
    // {
    //   title: "اسم المشروع",
    //   role: "سطر صغير تحت اسم المشروع",
    //   description: "وصف المشروع في جملتين أو تلاتة.",
    //   tags: ["Python", "Arduino"],
    //   link: "https://example.com",
    //   image: ""
    // },
    // ===== آخر المثال =====
  ],

  /* ---- قسم Skills ---- */
  skills: {
    label: "Skills",                                    // اسم القسم
    heading: "",                                        // عنوان كبير للقسم (سيبه فاضي لو مش عايزه)
    groups: [                                           // كل سطر: key = الكلمة الصغيرة، value = التفاصيل
      { key: "Code",              value: "Python, SimPy" },
      { key: "Analysis",          value: "Experiment design, replication, paired t-tests" },
      { key: "Machine learning",  value: "Model training and evaluation" },
      { key: "Hardware",          value: "Tinkercad, sensor circuits, alarm logic" }
    ]
  },

  /* ---- قسم Contact ---- */
  contact: {
    label: "Contact",                                   // اسم القسم
    heading: "Say hello.",                              // العنوان الكبير
    email: "be092290@gmail.com",                        // إيميلك
    note: "Open to internships, collaboration, and anything where the numbers have to hold up.", // سطر تحت الإيميل
    facts: [                                            // مربعين صغيرين على اليمين
      { kicker: "Open to",  value: "Internships and collaboration" },
      { kicker: "Based in", value: "Cairo, Egypt" }
    ]
  },

  /* ---- الإمضاء في آخر الصفحة ---- */
  sign: {
    arabic: "بلال",                                     // اسمك بالعربي
    latin: "Belal"                                      // اسمك بالحروف اللاتينية تحته
  },

  /* ---- الفوتر ---- */
  footer: {
    name: "Belal Abd El Hamed",                         // اسمك
    credit: "Nasheed: أيا من يدعى الفهم, Mishary Alafasy", // سطر الأنشودة في النص
    year: "2026"                                        // السنة
  }
};
