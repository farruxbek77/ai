// AI Akademiya — to'liq kurs (1–80 qadam)
// 2 bo'lim: AI Media (1–40) va AI Marketing (41–80)
// Har bir qadam: n, title, icon, type, {maqsad, mazmun[], vositalar?, amaliyot[]?, test[]?, note?, tekshiruv[]}

const COURSE = {
  title: "AI Akademiya",
  subtitle: "AI Media va AI Marketing — to'liq kurs",
  sections: [
    /* ===================== AI MEDIA ===================== */
    {
      id: "media",
      tag: "AI MEDIA",
      range: "1–40",
      title: "Kontent yaratish va tarqatish san'ati",
      sub: "Matn, rasm, video, ovozdan algoritmlar va sintetik shaxslargacha.",
      modules: [
        {
          id: 1, accent: "violet", range: "1–20",
          title: "Asoslar va kontent yaratish",
          steps: [
            {
              n: 1, icon: "brain", type: "lesson",
              title: "Generativ AI nima va qanday \"o'ylaydi\"",
              maqsad: "Generativ AI nima ekanini va u qanday ishlashini sodda tilda tushuntira olish.",
              mazmun: [
                "Generativ AI — bu <i>yangi narsa yaratadigan</i> sun'iy intellekt: matn, rasm, video, ovoz. \"Generatsiya\" = \"yaratish\".",
                "Eng muhim tushuncha: <b>AI o'ylamaydi — bashorat qiladi.</b> Til modellari (LLM — ChatGPT, Claude, Gemini) <i>keyingi so'zni</i> ehtimol bo'yicha taxmin qiladi. Rasm/video modellari (diffusion) shovqindan boshlab, asta-sekin sizning so'zlaringizga mos rasmni \"ochib\" chiqaradi.",
                "AI bilmaydi — u <b>naqsh (pattern)</b> o'rgangan. Shuning uchun ba'zan ishonch bilan noto'g'ri narsa to'qiydi — bu <b>\"hallucination\"</b> (xayolot)."
              ],
              tekshiruv: ["\"Generativ\" nima degani?", "LLM qanday ishlaydi — bitta jumlada?", "Nega AI ba'zan xato qiladi?"]
            },
            {
              n: 2, icon: "chat", type: "lesson",
              title: "Yaxshi prompt (buyruq) yozish asoslari",
              maqsad: "AIga aniq, natijali buyruq bera olish.",
              mazmun: [
                "Prompt — bu AIga bergan buyrug'ingiz. AI fikringizni o'qiy olmaydi — faqat yozgan so'zlaringizga qarab ishlaydi. Noaniq buyruq → noaniq javob.",
                "Yaxshi promptning 4 ustuni: <b>Rol</b> (\"Sen tajribali marketolog sansan\"), <b>Vazifa</b> (aniq fe'l: yoz, tushuntir), <b>Kontekst</b> (\"mahsulot — charm sumkalar, mijozlar — 25–40 yoshli ayollar\"), <b>Format</b> (\"3 ta variant, har biri 2 jumla\").",
                "Oltin qoidalar: aniq bo'ling (\"ko'p\" emas, \"10 ta\"); misol bering; murakkab ishni bo'lib so'rang; yoqmasa davom ettiring. Bu suhbat, bir martalik buyruq emas."
              ],
              amaliyot: ["Bitta yomon prompt (\"Post yoz\") va bitta 4 ustunli yaxshi prompt yozing. Javoblarni solishtiring."],
              tekshiruv: ["4 ustun nima?", "Nega \"matn yoz\" yomon prompt?", "Javob yoqmasa nima qilasiz?"]
            },
            {
              n: 3, icon: "layers", type: "lesson",
              title: "AI Media nima — umumiy manzara",
              maqsad: "AI Media tushunchasini va uning ichidagi yo'nalishlarni bilish.",
              mazmun: [
                "AI Media — sun'iy intellekt yordamida <i>kontent yaratish va tarqatish</i>. U ikki katta qismdan iborat: <b>Yaratish</b> (matn, rasm, video, ovoz — 1-modul) va <b>Tarqatish va boshqarish</b> (algoritmlar, sintetik shaxslar, himoya — 2-modul).",
                "AI Media va AI Marketing farqli: AI Media — <i>kontentni yaratish</i>, AI Marketing — <i>o'sha kontent bilan sotish</i>. Misol: AI Media reklama videosini yaratadi, AI Marketing uni to'g'ri mijozga yetkazadi."
              ],
              tekshiruv: ["AI Media nima?", "U qaysi 2 katta qismdan iborat?", "AI Media va AI Marketing farqi nima?"]
            },
            {
              n: 4, icon: "wrench", type: "lesson",
              title: "2026 yildagi asosiy AI media vositalari",
              maqsad: "Har bir media turi uchun qaysi vosita ishlatilishini bilish.",
              mazmun: [
                "<b>Matn:</b> ChatGPT, Claude, Gemini. <b>Rasm:</b> Midjourney, DALL·E, Imagen, Flux. <b>Video:</b> Google Flow, Sora, Runway, Pika. <b>Ovoz/musiqa:</b> ElevenLabs (ovoz), Suno (musiqa). <b>Avatar:</b> HeyGen, Synthesia.",
                "Hammasini birdan o'rganish shart emas — har turdan bittasini tanlab, chuqur o'rganing. Ko'pchiligida bepul versiya bor."
              ],
              tekshiruv: ["Video uchun 2 ta vosita ayting.", "Ovoz uchun qaysi vosita mashhur?", "Avatar uchun-chi?"]
            },
            {
              n: 5, icon: "scale", type: "lesson",
              title: "Etika, mualliflik huquqi va AI yorliqlash",
              maqsad: "AI kontent bilan ishlashda qonuniy va axloqiy chegaralarni bilish.",
              mazmun: [
                "<b>Mualliflik huquqi:</b> AI modellari boshqalarning ishlarida o'qitilgan. Boshqaning brendi, personaji yoki uslubini nusxalash muammoga olib kelishi mumkin.",
                "<b>Yorliqlash (disclosure):</b> ko'p davlatlarda AI yaratgan kontentni \"AI tomonidan yaratilgan\" deb belgilash majburiy bo'lib bormoqda. Yashirmaslik kerak.",
                "<b>Ishonch:</b> odamlar aldanishni yoqtirmaydi. Oltin qoida — shaffof bo'ling, AI ishlatganingizni yashirmang."
              ],
              tekshiruv: ["Nega boshqaning uslubini nusxalash xavfli?", "\"Yorliqlash\" nima?", "Nega shaffoflik muhim?"]
            },
            {
              n: 6, icon: "doc", type: "lesson",
              title: "Matn generatsiyasi — maqola, blog, ssenariy",
              maqsad: "AI bilan turli matn turlarini yarata olish.",
              mazmun: [
                "AI matnda eng kuchli. U yoza oladi: blog maqolasi, ijtimoiy tarmoq posti, video ssenariysi, email, mahsulot tavsifi, sarlavhalar.",
                "Sifatli matn olishning siri — <b>kontekst berish</b>: kim uchun, qanday ohangda, qancha uzunlikda. \"Blog yoz\" emas, balki \"yangi boshlovchilar uchun, do'stona ohangda, 400 so'zlik blog yoz\" deng.",
                "AI birinchi javobini <b>xom material</b> deb qarang — o'qing, tahrir qiling, o'z ovozingizni qo'shing. Oxirgi so'z sizniki."
              ],
              vositalar: "ChatGPT, Claude, Gemini.",
              tekshiruv: ["AI qanday matn turlarini yoza oladi?", "Sifatli matn olishning siri nima?", "AI matnini to'g'ridan-to'g'ri ishlatish kerakmi?"]
            },
            {
              n: 7, icon: "pencil", type: "practice",
              title: "Amaliyot — brend uchun matn yozish",
              maqsad: "Real brend uchun matn yaratib ko'rish.",
              amaliyot: [
                "Bitta brend tanlang (o'zingizniki yoki xayoliy).",
                "AIga 4 ustunli prompt yozing: rol + vazifa + kontekst + format.",
                "Javobni oling, keyin yaxshilang: \"Qisqaroq qil\", \"emotsionalroq\".",
                "3 ta turli post yarating: e'lon, chegirma, mijoz fikri."
              ],
              tekshiruv: ["Tayyor 3 ta postingiz bormi?", "Har biri turli maqsadgami?", "Promptga kontekst kiritdingizmi?"]
            },
            {
              n: 8, icon: "globe", type: "lesson",
              title: "Tarjima va transkripsiya",
              maqsad: "AI bilan kontentni tarjima qilish va audio/videoni matnga aylantirish.",
              mazmun: [
                "<b>Tarjima:</b> AI matnni boshqa tilga o'giradi va ohangni saqlaydi. Diqqat: AI noformal iboralar yoki mahalliy so'zlarda xato qilishi mumkin — natijani tekshiring.",
                "<b>Transkripsiya:</b> audio yoki videoni matnga aylantirish (podkast → maqola, intervyu → subtitr). Bu kontentni qayta ishlatishning eng tez yo'li.",
                "Bu ikki vosita bitta videoni → matn → tarjima → boshqa tildagi auditoriyaga aylantiradi."
              ],
              vositalar: "ChatGPT/Gemini (tarjima), Whisper, Otter.ai (transkripsiya).",
              tekshiruv: ["Transkripsiya nima?", "Tarjimada nimaga ehtiyot bo'lish kerak?", "Nega bu \"qayta ishlatishga\" yordam beradi?"]
            },
            {
              n: 9, icon: "image", type: "lesson",
              title: "AI rasm generatsiyasi asoslari",
              maqsad: "Matndan rasm yaratish qanday ishlashini va uni boshlashni bilish.",
              mazmun: [
                "AI rasm vositasiga so'z bilan tasvirlaysiz — u rasm chizadi. Sifat promptga bog'liq.",
                "Yaxshi rasm prompti: <b>Mavzu</b> (\"bir piyola qahva\"), <b>Uslub</b> (\"realistik foto\", \"akvarel\", \"3D render\"), <b>Yorug'lik va kayfiyat</b> (\"yumshoq tabiiy yorug'lik\"), <b>Kompozitsiya</b> (\"yuqoridan ko'rinish\", \"yaqindan\").",
                "Misol: \"Bir piyola issiq qahva, yog'och stol ustida, yumshoq ertalabki yorug'lik, realistik foto, yaqindan.\""
              ],
              vositalar: "Midjourney, DALL·E, Imagen, Flux.",
              tekshiruv: ["Rasm sifati nimaga bog'liq?", "Yaxshi rasm promptida qaysi qismlar bo'ladi?", "\"Uslub\" nima beradi?"]
            },
            {
              n: 10, icon: "palette", type: "lesson",
              title: "Prompt bilan rasmni boshqarish (uslub, kompozitsiya)",
              maqsad: "Rasmni xohlagan ko'rinishga keltira olish.",
              mazmun: [
                "Birinchi rasm kamdan-kam mukammal. Uni boshqaring: <b>uslubni o'zgartiring</b> (\"minimalist\", \"vintage\", \"neon\"), <b>aniq ko'rsatma bering</b> (rang, fon, ulush), <b>kerakmasini olib tashlang</b> (\"negative prompt\": \"matn bo'lmasin\"), <b>takrorlang</b>.",
                "Brend uchun bir xil uslubni saqlash muhim — shunda barcha rasmlaringiz bitta oilaga o'xshaydi."
              ],
              tekshiruv: ["Rasmni qanday boshqarasiz?", "\"Negative prompt\" nima?", "Nega brend uchun bir xil uslub muhim?"]
            },
            {
              n: 11, icon: "pencil", type: "practice",
              title: "Amaliyot — brend vizuali va banner yaratish",
              maqsad: "Brend uchun rasm va reklama banneri yaratish.",
              amaliyot: [
                "7-qadamdagi brendingizni oling.",
                "Unga 3 ta rasm yarating: mahsulot rasmi, fon/atmosfera rasmi, ijtimoiy tarmoq banneri.",
                "Har birida uslubni bir xil tuting (masalan, \"iliq, tabiiy, minimalist\").",
                "Bannerga matn kerak bo'lsa, Canva kabi vositadan foydalaning (AI rasm + qo'lda matn)."
              ],
              tekshiruv: ["3 ta rasmingiz bormi?", "Ular bir uslubdami?", "Banner ijtimoiy tarmoqqa mosmi?"]
            },
            {
              n: 12, icon: "film", type: "lesson",
              title: "AI video generatsiyasi asoslari",
              maqsad: "Matndan video yaratish imkoniyatlarini tushunish.",
              mazmun: [
                "2026 yilda AI video — eng tez o'sayotgan soha. Matn bilan tasvirlaysiz — vosita qisqa video chiqaradi. Reklama, ijtimoiy tarmoq, tushuntirish videolari uchun.",
                "Cheklovlar (hozircha): videolar qisqa, ba'zan harakatlar g'alati, murakkab syujet qiyin. Lekin sifat tez yaxshilanyapti.",
                "Ish jarayoni: g'oya → sahnalarga bo'lish → har sahnani prompt bilan yaratish → birlashtirish."
              ],
              vositalar: "Google Flow, Sora, Runway, Pika.",
              tekshiruv: ["AI video qaysi ishlar uchun yaxshi?", "Hozirgi cheklovlar nima?", "Ish jarayoni qanday?"]
            },
            {
              n: 13, icon: "film", type: "lesson",
              title: "Videoda prompt va sahna boshqaruvi",
              maqsad: "Video promptlarini aniq yozishni o'rganish.",
              mazmun: [
                "Video promptida rasmga qaraganda ko'proq kerak: nima ko'rinadi + qanday harakatlanadi + kamera qanday harakat qiladi.",
                "Yaxshi prompt: \"Qahva piyolasi stol ustida, bug' ko'tarilmoqda, kamera asta yaqinlashadi, iliq ertalabki yorug'lik, kinematik.\"",
                "<b>Harakatni ayting</b> (\"asta\", \"tez\"), <b>kamerani ayting</b> (\"yaqinlashadi\", \"yuqoridan\"), <b>qisqa tuting</b> — murakkab sahnani bo'laklang."
              ],
              tekshiruv: ["Video promptida rasmdan ortiqcha nima bo'ladi?", "Kamera harakatiga misol ayting.", "Murakkab sahnani nima qilish kerak?"]
            },
            {
              n: 14, icon: "pencil", type: "practice",
              title: "Amaliyot — matndan qisqa reklama videosi",
              maqsad: "Birinchi AI reklama videongizni yaratish.",
              amaliyot: [
                "Brendingiz uchun 10–15 soniyalik reklama g'oyasini yozing.",
                "Uni 3 sahnaga bo'ling (boshlanish — mahsulot — chaqiruv).",
                "Har sahnani video vositasida prompt bilan yarating.",
                "Sahnalarni CapCut kabi montaj vositasida birlashtiring va qisqa matn qo'shing."
              ],
              tekshiruv: ["Videongiz 3 sahnadanmi?", "Reklama xabari aniqmi?", "Oxirida chaqiruv (CTA) bormi?"]
            },
            {
              n: 15, icon: "mic", type: "lesson",
              title: "AI ovoz — voiceover va dublyaj",
              maqsad: "AI bilan ovozli matn va dublyaj yaratish.",
              mazmun: [
                "AI ovoz vositasiga matn berasiz — u tabiiy ovozda o'qib beradi (voiceover). 2026 yilda bu ovozlar his (shivirlash, kulish) ham qo'sha oladi.",
                "Ishlatish: video voiceoveri, podkast, reklama, audio kitob. <b>Dublyaj</b> — videongiz ovozini boshqa tilga o'tkazish, lab harakatlariga moslab.",
                "Diqqat: boshqa odamning ovozini ruxsatsiz nusxalash — jiddiy axloqiy/qonuniy muammo."
              ],
              vositalar: "ElevenLabs (yetakchi).",
              tekshiruv: ["Voiceover nima?", "Dublyaj nima?", "Qaysi narsadan ehtiyot bo'lish kerak?"]
            },
            {
              n: 16, icon: "music", type: "lesson",
              title: "AI musiqa va sound dizayn",
              maqsad: "Kontent uchun fon musiqasi va ovoz effektlari yaratish.",
              mazmun: [
                "AI musiqa vositasiga uslub va kayfiyatni aytasiz — u musiqa yaratadi (\"tinch, instrumental, lo-fi, 30 soniya\").",
                "Kerak: videoga fon musiqasi, reklama ohangi, podkast jingli. Tayyor musiqadan farqi — sizga aynan kerakli uzunlik va kayfiyatni yaratib beradi.",
                "Sound dizayn — ovoz effektlari (qadam, eshik, tabiat) qo'shib, videoni jonliroq qilish."
              ],
              vositalar: "Suno, Udio.",
              tekshiruv: ["AI musiqaga nimani aytasiz?", "U qaysi joylarda kerak?", "Tayyor musiqadan farqi nima?"]
            },
            {
              n: 17, icon: "pencil", type: "practice",
              title: "Amaliyot — videoga ovoz va musiqa qo'shish",
              maqsad: "Videongizni ovoz va musiqa bilan to'liq qilish.",
              amaliyot: [
                "14-qadamdagi videongizni oling.",
                "Ssenariy matnini AI ovozda voiceover qiling (ElevenLabs).",
                "Mos fon musiqasini yarating yoki tanlang.",
                "Montaj vositasida birlashtiring: video + voiceover + musiqa. Musiqa ovozini past tuting, voiceover ustun bo'lsin."
              ],
              tekshiruv: ["Videoda voiceover bormi?", "Fon musiqasi bormi?", "Ovozlar muvozanatdami?"]
            },
            {
              n: 18, icon: "avatar", type: "lesson",
              title: "AI avatarlar va raqamli nusxalar",
              maqsad: "AI prezenter (gapiruvchi avatar) yaratishni bilish.",
              mazmun: [
                "AI avatar — matnni o'qib beruvchi raqamli odam. Matn yozasiz, avatarni tanlaysiz — u kameraga qarab gapiradigan video chiqadi. Kamera, mikrofon kerak emas.",
                "Ishlatish: tushuntirish videolari, mahsulot taqdimoti, ko'p tildagi treninglar. <b>Raqamli nusxa</b> — o'zingizning yoki real odamning avatari (ruxsat bilan)."
              ],
              vositalar: "HeyGen, Synthesia.",
              tekshiruv: ["AI avatar nima?", "U qayerda ishlatiladi?", "\"Raqamli nusxa\" nima va unda nima muhim?"]
            },
            {
              n: 19, icon: "wand", type: "practice",
              title: "AI kontentni tahrirlash va sifatini oshirish",
              maqsad: "AI yaratgan kontentni \"xom\"likdan professional darajaga keltirish.",
              mazmun: [
                "AI birinchi natijasi kamdan-kam mukammal. Eng katta xato — uni to'g'ridan-to'g'ri ishlatish (<b>\"AI slop\"</b> — umumiy, ta'msiz kontent). Vazifangiz — <b>redaktor</b> bo'lish:",
                "<b>Matn:</b> o'z ovozingizni qo'shing, ortiqcha so'zlarni oling, faktlarni tekshiring. <b>Rasm/video:</b> sifat va brendga mosligini ko'ring. <b>Hammasi:</b> \"bu boshqa hammaникiga o'xshaydimi?\" deb so'rang.",
                "Qoida: <b>AI yaratadi, inson sayqal beradi.</b> Aynan shu farq kontentingizni ajratib turadi."
              ],
              amaliyot: ["Oldingi qadamlarda yaratgan bitta matn va bitta rasmni oling, ularni tahrir qilib, sifatini oshiring."],
              tekshiruv: ["\"AI slop\" nima?", "Redaktor sifatida nima qilasiz?", "Asosiy qoida nima?"]
            },
            {
              n: 20, icon: "trophy", type: "test",
              title: "1-MODUL YAKUNIY TEST (100 ball)",
              maqsad: "1–19 qadamlarni o'zlashtirganingizni tekshirish. 85+ kerak.",
              test: [
                ["Generativ AI qanday \"ishlaydi\" — o'ylaydi yoki taxmin qiladimi? Nega?", 15],
                ["Yaxshi promptning 4 ustuni nima?", 15],
                ["AI Media va AI Marketing farqini ayting.", 10],
                ["Yaxshi rasm promptida qaysi qismlar bo'lishi kerak?", 15],
                ["Video prompti rasm promptidan nimasi bilan farq qiladi?", 15],
                ["AI avatar nima va qayerda ishlatiladi?", 10],
                ["\"AI slop\" nima va undan qanday qochasiz?", 20]
              ],
              note: "85+ → 2-modulga o'ting. Past bo'lsa — zaif qadamlarni qayta ko'ring."
            }
          ]
        },
        {
          id: 2, accent: "cyan", range: "21–40",
          title: "Tarqatish, sintetik shaxslar, himoya",
          steps: [
            {
              n: 21, icon: "network", type: "lesson",
              title: "Tavsiya algoritmlari qanday ishlaydi",
              maqsad: "Netflix, YouTube kabi platformalar kontentni qanday tanlashini tushunish.",
              mazmun: [
                "Tavsiya algoritmi — sizga nima ko'rsatishni hal qiluvchi AI. U xatti-harakatingizni o'rganadi: nimani ko'rdingiz, qancha vaqt qoldingiz, nimani bosib o'tdingiz.",
                "Misol: Netflix ko'rish tarixiga qarab keyingi filmni tavsiya qiladi; YouTube o'xshashlarini ko'rsatadi.",
                "Nega muhim: kontent yaratish yetarli emas — algoritm uni odamlarga <b>yetkazishi</b> kerak. Algoritmni tushunsangiz, kontentingiz ko'proq odamga yetadi."
              ],
              tekshiruv: ["Tavsiya algoritmi nima qiladi?", "U nimani o'rganadi?", "Nega kontent yaratuvchi uchun muhim?"]
            },
            {
              n: 22, icon: "pencil", type: "practice",
              title: "Amaliyot — algoritm uchun kontent optimallashtirish",
              maqsad: "Kontentni algoritmga \"yoqadigan\" qilib tayyorlash.",
              amaliyot: [
                "Bitta video g'oyasi oling.",
                "Kuchli \"hook\" (ilk jumla) yozing — odamni to'xtatadigan (birinchi 3 soniya).",
                "Aniq sarlavha va tavsif yozing (mavzu darrov tushunarli bo'lsin).",
                "AIdan so'rang: \"Bu video uchun 5 ta diqqatni tortuvchi hook yoz.\""
              ],
              tekshiruv: ["Kuchli hook bormi?", "Sarlavha mavzuni aniq ko'rsatadimi?", "Birinchi soniyalar ushlaydimi?"]
            },
            {
              n: 23, icon: "cpu", type: "lesson",
              title: "Ijtimoiy tarmoq AI algoritmlari",
              maqsad: "Instagram, TikTok kabi tarmoqlarning AI qatlamlarini tushunish.",
              mazmun: [
                "2026 yilda ijtimoiy tarmoq algoritmlari ko'p qatlamli AI: <b>Tavsiya</b> (kimga ko'rsatishni hal qiladi), <b>Vision AI</b> (rasm/videoni ko'rib mavzu va kayfiyatni aniqlaydi), <b>Jalb qilish bashorati</b> (qaysi post viral bo'lishini taxmin qiladi), <b>Ishonch filtri</b> (soxta/zararli kontentni filtrlaydi).",
                "Demak, algoritm endi faqat sarlavhani emas, kontent ichidagi mazmunni ham \"ko'radi\". Vizual sifat va aniqlik muhim."
              ],
              tekshiruv: ["Vision AI nima qiladi?", "Jalb qilish bashorati nima?", "Nega vizual sifat muhim bo'lib qoldi?"]
            },
            {
              n: 24, icon: "pencil", type: "practice",
              title: "Amaliyot — algoritmga mos post tayyorlash",
              maqsad: "To'liq optimallashtirilgan ijtimoiy tarmoq postini yaratish.",
              amaliyot: [
                "Bitta platforma tanlang (Instagram yoki TikTok).",
                "Postingizni tayyorlang: aniq vizual + kuchli birinchi soniya + qisqa matn + chaqiruv.",
                "Mos hashtag va mavzuni qo'shing.",
                "AIdan so'rang: \"Bu postni [platforma] algoritmi uchun qanday yaxshilayman?\""
              ],
              tekshiruv: ["Post platformaga moslangmi?", "Birinchi soniya kuchlimi?", "Chaqiruv bormi?"]
            },
            {
              n: 25, icon: "shield", type: "lesson",
              title: "AI kontent moderatsiya",
              maqsad: "Platformalar zararli kontentni qanday aniqlashini bilish.",
              mazmun: [
                "Moderatsiya — qoidabuzar kontentni (zo'ravonlik, aldash, nafrat) aniqlash va olib tashlash. Bugun buni asosan AI qiladi, chunki har kuni milliardlab post chiqadi.",
                "Yaratuvchi uchun: agar kontentingiz qoidalarni buzsa, AI uni avtomatik bloklashi mumkin — ba'zan xato bilan ham. Shuning uchun platforma qoidalarini bilish va kontentni toza tutish muhim."
              ],
              tekshiruv: ["Moderatsiya nima?", "Nega buni AI qiladi?", "Bu yaratuvchiga qanday ta'sir qiladi?"]
            },
            {
              n: 26, icon: "users", type: "lesson",
              title: "Virtual / sintetik influencerlar nima",
              maqsad: "AI yaratgan raqamli shaxslar tushunchasini bilish.",
              mazmun: [
                "Virtual influencer — kompyuter yaratgan, real odam bo'lmagan ijtimoiy tarmoq shaxsi. Yuzi, ovozi, \"hayoti\" — hammasi AI va 3D bilan yaratilgan (Lil Miquela, Aitana López).",
                "Kuchli tomoni: 24/7 ishlaydi, ko'p tilda gapiradi, \"skandalga\" tushmaydi, to'liq nazorat ostida, har joyda bir vaqtda.",
                "Zaifligi: odamlar ular bilan <b>his bog'lash</b>ni qiyin topadi — ortida real tajriba yo'q."
              ],
              tekshiruv: ["Virtual influencer nima?", "Ularning 2 ta kuchli tomonini ayting.", "Asosiy zaifligi nima?"]
            },
            {
              n: 27, icon: "chart", type: "lesson",
              title: "Virtual influencer iqtisodi va bozori",
              maqsad: "Bu sohaning biznes tomonini tushunish.",
              mazmun: [
                "Virtual influencerlar tez o'sayotgan bozor. Brendlar foydalanadi, chunki: arzon (suratga olish yo'q), to'liq nazorat, tezkor (bir haftada o'nlab variant).",
                "2026 yilda yetakchi yondashuv — <b>gibrid strategiya</b>: real influencerlardan <i>ishonch va his</i> uchun, virtuallardan <i>ko'lam va nazorat</i> uchun. Ikkalasi birga.",
                "Diqqat: shaffoflik majburiy — postda \"AI/virtual\" yorlig'i bo'lishi kerak."
              ],
              tekshiruv: ["Brendlar nega virtual influencer ishlatadi?", "\"Gibrid strategiya\" nima?", "Qaysi qoida majburiy?"]
            },
            {
              n: 28, icon: "pencil", type: "practice",
              title: "Amaliyot — virtual personaj yaratish",
              maqsad: "O'z virtual personajingiz kontseptini ishlab chiqish.",
              amaliyot: [
                "Personajga shaxsiyat bering: ismi, yoshi, qiziqishlari, ohangi, kim uchun.",
                "AI rasm vositasida uning ko'rinishini yarating (bir xil yuz — \"character reference\" funksiyasidan foydalaning).",
                "Unga 3 ta namuna post yozing (uning ovozida).",
                "\"AI personaj\" yorlig'ini qo'shishni unutmang."
              ],
              tekshiruv: ["Personajning aniq shaxsiyati bormi?", "Bir nechta rasmda yuz bir xilmi?", "Yorliq qo'ydingizmi?"]
            },
            {
              n: 29, icon: "newspaper", type: "lesson",
              title: "AI jurnalistika va news anchorlar",
              maqsad: "AI yangiliklar sohasida qanday ishlatilishini bilish.",
              mazmun: [
                "Media kompaniyalar AIdan foydalanadi: ma'lumot yig'ish, sarlavha yozish, transkripsiya, tarjima, video-yangilikni matnli maqolaga aylantirish.",
                "<b>AI news anchor</b> — yangiliklarni o'qib beruvchi raqamli diktor. Ba'zi davlatlarda allaqachon efirda.",
                "Muammolar: aniqlik (AI faktni \"to'qib\" qo'yishi mumkin) va ishonch. Jiddiy yangiliklarda <b>inson nazorati</b> shart."
              ],
              tekshiruv: ["AI jurnalistikada nima qiladi?", "News anchor nima?", "Asosiy muammo nima?"]
            },
            {
              n: 30, icon: "cube", type: "lesson",
              title: "Interaktiv AI media (3D modellar, simulyatsiyalar)",
              maqsad: "Media statikdan interaktivga o'tayotganini tushunish.",
              mazmun: [
                "Avval media statik edi (rasm, video — ko'rasiz, tamom). Endi AI <b>interaktiv</b> media yaratmoqda: aylantirib ko'riladigan 3D model, parametrlarni o'zgartirib bo'ladigan simulyatsiya.",
                "Bu nima beradi: o'rganish va mahsulotni tushuntirish jonliroq bo'ladi. Foydalanuvchi <i>passiv ko'ruvchi</i> emas, <i>faol ishtirokchi</i> bo'ladi."
              ],
              tekshiruv: ["Statik va interaktiv media farqi nima?", "Misol ayting.", "Bu foydalanuvchiga nima beradi?"]
            },
            {
              n: 31, icon: "gamepad", type: "lesson",
              title: "O'yinlarda AI",
              maqsad: "AI o'yinlarni qanday o'zgartirayotganini bilish.",
              mazmun: [
                "O'yinlarda AI ikki yo'nalishda: <b>Dinamik NPC</b> — endi ssenariy bo'yicha emas, harakatingizga <i>jonli javob</i> beradi, suhbat quradi. <b>Tarmoqlanadigan syujet</b> — voqealar tanlovingizga qarab o'zgaradi; har o'yin har xil.",
                "Bundan tashqari AI o'yin dunyolari, personajlar, dialoglarni yaratishda yordam beradi — ishlab chiqishni tezlashtiradi."
              ],
              tekshiruv: ["Dinamik NPC nima?", "Tarmoqlanadigan syujet nima?", "AI ishlab chiquvchiga qanday yordam beradi?"]
            },
            {
              n: 32, icon: "glasses", type: "lesson",
              title: "AR/VR media va immersiv tajribalar",
              maqsad: "Kengaytirilgan/virtual reallikda AI rolini tushunish.",
              mazmun: [
                "<b>AR (kengaytirilgan reallik):</b> real dunyo ustiga raqamli qatlam (kiyimni telefon orqali \"kiyib ko'rish\"). <b>VR (virtual reallik):</b> to'liq raqamli muhit (ko'zoynak bilan).",
                "AI bu yerda muhitlar, ob'ektlar va shaxsiylashtirilgan tajribalarni yaratadi. Marketingda kuchli: AR \"kiyib ko'rish\" konversiyani oshiradi, chunki mijoz mahsulotni \"sinab\" ko'radi."
              ],
              tekshiruv: ["AR va VR farqi nima?", "AI bu yerda nima qiladi?", "AR savdoda nega foydali?"]
            },
            {
              n: 33, icon: "globe", type: "lesson",
              title: "Lokalizatsiya — kontentni boshqa tillarga moslashtirish",
              maqsad: "Kontentni global auditoriyaga moslashtirishni bilish.",
              mazmun: [
                "Lokalizatsiya — tarjimadan kengroq. Bu nafaqat tilni, balki <i>madaniyatni</i> moslashtirish: iboralar, misollar, ohang, hatto ranglar.",
                "AI bilan bir kontentni o'nlab tilga tez o'tkazasiz: matn → tarjima, video → dublyaj, ovoz → boshqa tildagi voiceover. Kichik brendga ham global auditoriya.",
                "Diqqat: AI mahalliy nozikliklarda xato qilishi mumkin — mahalliy odam tekshirsa yaxshi."
              ],
              tekshiruv: ["Lokalizatsiya tarjimadan nimasi bilan farq qiladi?", "AI buni qanday tezlashtiradi?", "Qaysi narsaga ehtiyot bo'lish kerak?"]
            },
            {
              n: 34, icon: "pencil", type: "practice",
              title: "Amaliyot — videoni boshqa tilga dublyaj qilish",
              maqsad: "Kontentni boshqa tilga lokalizatsiya qilib ko'rish.",
              amaliyot: [
                "Oldin yaratgan videongizni oling.",
                "Ssenariyni boshqa tilga tarjima qiling (AI bilan), keyin tekshiring.",
                "AI ovoz vositasida yangi tilda voiceover yarating.",
                "Videoga yangi ovozni joylang; kerak bo'lsa subtitr qo'shing."
              ],
              tekshiruv: ["Video yangi tilda gapiryaptimi?", "Tarjimani tekshirdingizmi?", "Subtitr to'g'rimi?"]
            },
            {
              n: 35, icon: "tag", type: "lesson",
              title: "Yorliqlash va provenance (C2PA, SGI)",
              maqsad: "AI kontentni belgilash standartlarini bilish.",
              mazmun: [
                "Provenance — kontentning \"kelib chiqishi\" haqida ma'lumot: kim, qachon, qanday yaratdi (AImi yoki odam).",
                "<b>C2PA</b> — rasm/videoga \"raqamli pasport\" qo'shadigan texnik standart. <b>SGI / \"AI yaratgan\" yorlig'i</b> — ko'rinadigan belgi.",
                "2026 yilda ko'p davlatlar bu yorliqlarni majburiy qildi. Sabab: odamlar nima rost, nima sintetik ekanini bilishi kerak."
              ],
              tekshiruv: ["Provenance nima?", "C2PA nima qiladi?", "Nega yorliqlash majburiy bo'lyapti?"]
            },
            {
              n: 36, icon: "fingerprint", type: "lesson",
              title: "Deepfake va uni aniqlash",
              maqsad: "Deepfake xavfini va himoya usullarini tushunish.",
              mazmun: [
                "Deepfake — real odamning yuzi/ovozini AI bilan soxtalashtirib, u qilmagan ishni \"qildi\" qilib ko'rsatish. Jiddiy xavf: aldash, obro'ga zarar, soxta yangilik.",
                "Aniqlash: watermark (raqamli belgi) tekshirish, AI-detektor dasturlar, nomuvofiqliklarni qidirish (g'alati yorug'lik, lab harakati). Lekin texnologiya tez o'zgaryapti.",
                "Yaratuvchi sifatida: hech qachon birovning yuzini/ovozini <b>ruxsatsiz</b> ishlatmang."
              ],
              tekshiruv: ["Deepfake nima?", "Uni qanday aniqlash mumkin?", "Asosiy axloqiy qoida nima?"]
            },
            {
              n: 37, icon: "scale", type: "lesson",
              title: "Sintetik media etikasi va ishonch",
              maqsad: "Sintetik kontentni mas'uliyat bilan ishlatishni bilish.",
              mazmun: [
                "Texnik jihatdan ko'p narsa mumkin — lekin hammasini qilish to'g'ri emas. Tamoyillar: <b>Shaffoflik</b> (AI ishlatganingizni yashirmang), <b>Rozilik</b> (birovning qiyofasi/ovozi faqat ruxsat bilan), <b>Zarar yetkazmaslik</b> (aldash, manipulyatsiya yo'q).",
                "2026 tendensiyasi: odamlar AI kontentidan charchab, <b>haqiqiylik (authenticity)</b>ni qadrlay boshladi. \"Inson yaratgan\" yorlig'i raqobat ustunligiga aylanmoqda."
              ],
              tekshiruv: ["3 ta asosiy etik tamoyil nima?", "Nega haqiqiylik qimmatlashdi?", "Shaffoflik nima beradi?"]
            },
            {
              n: 38, icon: "lock", type: "lesson",
              title: "Shaxsiyatni tovarlashtirish (litsenziya)",
              maqsad: "Ovoz/qiyofa qanday sotiladigan aktivga aylanishini tushunish.",
              mazmun: [
                "2026 yilda yangi model: <b>shaxsiyatni litsenziyalash.</b> Mashhur odam o'z yuzi, ovozi, uslubini AI orqali \"ijaraga\" beradi — kontent uning ishtirokisiz yaratiladi.",
                "Misol: bir blogger qiyofasini katta summaga litsenziyaladi — reklamalar uning suratga olishisiz chiqadi.",
                "Muhim g'oya: raqamli davrda <b>shaxsiyatning o'zi tovar</b>. Lekin bu rozilik va shartnoma asosida bo'lishi shart."
              ],
              tekshiruv: ["Shaxsiyatni litsenziyalash nima?", "Misol ayting.", "Buning asosiy sharti nima?"]
            },
            {
              n: 39, icon: "money", type: "lesson",
              title: "AI media biznes modellari — qanday daromad qilinadi",
              maqsad: "AI media'da pul ishlash yo'llarini bilish.",
              mazmun: [
                "Daromad yo'llari: <b>Xizmat ko'rsatish</b> (boshqalarga AI kontent yaratib berish), <b>Kontent yaratish</b> (o'z kanal/virtual influencer orqali reklama), <b>Mahsulot sotish</b> (prompt to'plamlari, shablonlar, kurslar), <b>Lokalizatsiya</b> (boshqa tillarga moslashtirish xizmati).",
                "<b>Tezlik va ko'lam:</b> AI tufayli bir odam ilgari jamoa qiladigan ishni qiladi — xarajat kamayadi, foyda oshadi.",
                "Asosiy g'oya: AI <b>xarajatni tushiradi va ko'lamni oshiradi</b> — buni biznesga aylantirish mumkin."
              ],
              tekshiruv: ["AI media'da 3 ta daromad yo'lini ayting.", "AI biznesga qanday afzallik beradi?", "Sizga qaysi yo'l qiziq?"]
            },
            {
              n: 40, icon: "trophy", type: "test",
              title: "2-MODUL YAKUNIY TEST (100 ball)",
              maqsad: "21–39 qadamlarni o'zlashtirganingizni tekshirish. 85+ kerak.",
              test: [
                ["Tavsiya algoritmi nima qiladi va nimani o'rganadi?", 15],
                ["Ijtimoiy tarmoq algoritmidagi \"Vision AI\" nima?", 10],
                ["Virtual influencer nima va uning kuchli/zaif tomoni nima?", 15],
                ["\"Gibrid strategiya\" (real + virtual influencer) nima?", 10],
                ["Provenance va C2PA nima?", 15],
                ["Deepfake nima va uni qanday aniqlash mumkin?", 15],
                ["Sintetik media'ning 3 ta etik tamoyilini ayting.", 20]
              ],
              note: "85+ → AI Media bo'limini tugatdingiz! Endi AI Marketing (41-qadam) ga o'ting."
            }
          ]
        }
      ]
    },

    /* ===================== AI MARKETING ===================== */
    {
      id: "marketing",
      tag: "AI MARKETING",
      range: "41–80",
      title: "AI bilan marketing va sotish san'ati",
      sub: "Asoslardan agentik AIgacha — strategiya, kontent, reklama va ma'lumot.",
      modules: [
        {
          id: 3, accent: "violet", range: "41–60",
          title: "Asoslar, kontent va mijoz bilan ishlash",
          steps: [
            {
              n: 41, icon: "compass", type: "lesson",
              title: "AI Marketing nima — umumiy manzara",
              maqsad: "AI Marketing nima va u oddiy marketingdan nimasi bilan farq qilishini bilish.",
              mazmun: [
                "Marketing — mahsulotni mijozga yetkazish: kerakli odamni topish, to'g'ri xabarni, to'g'ri vaqtda berish, sotib olishga undash.",
                "AI Marketing — buni sun'iy intellekt yordamida qilish. AI uch ishni qiladi: <b>O'rganadi</b> (minglab mijoz ma'lumotidan naqsh topadi), <b>Yaratadi</b> (matn, rasm, video, email tez chiqaradi), <b>Boshqaradi</b> (kampaniyani sozlaydi, byudjetni qayta taqsimlaydi).",
                "Eng muhim g'oya: AI marketologning o'rnini bosmaydi — uni kuchaytiradi. AI tezlik va ko'lam beradi, inson fikr va qaror beradi."
              ],
              tekshiruv: ["AI Marketing oddiy marketingdan farqi nima?", "AIning 3 asosiy ishi nima?", "AI o'rnini bosadimi yoki kuchaytiradimi?"]
            },
            {
              n: 42, icon: "funnel", type: "lesson",
              title: "Marketing voronkasi va AIning o'rni",
              maqsad: "Marketing voronkasini va AI har bosqichda qanday yordam berishini tushunish.",
              mazmun: [
                "Voronka (funnel) — mijozning yo'li, keng yuqoridan tor pastgacha: <b>Diqqat</b> (brendni bilib oladi), <b>Qiziqish</b> (ko'proq bilmoqchi), <b>Qaror</b> (sotib olishni o'ylaydi), <b>Harakat</b> (sotib oladi), <b>Sodiqlik</b> (qaytib keladi, tavsiya qiladi).",
                "AI har bosqichda yordam beradi: yuqorida — reklama va kontent yaratadi; o'rtada — shaxsiy taklif beradi; pastda — chatbot savolga javob beradi; oxirida — email bilan qaytarib oladi."
              ],
              tekshiruv: ["Voronkaning 5 bosqichini ayting.", "AI yuqori bosqichda nima qiladi?", "Oxirgi bosqichda-chi?"]
            },
            {
              n: 43, icon: "chart", type: "lesson",
              title: "AI Marketing bozori va 2026 holati",
              maqsad: "Sohaning hozirgi ko'lami va ahamiyatini bilish.",
              mazmun: [
                "2026 yilda AI marketing tanlov emas — standart.",
                "Raqamlar: Global AI marketing bozori ~64 milliard dollar, 2028 yilga borib 107 milliarddan oshishi kutilmoqda. Marketologlarning 88% kundalik ishida AIdan foydalanadi; joriy etish darajasi 76% ga yetdi.",
                "Lekin muhim: ko'pchilik hali \"sinov\" bosqichida. Yutuq — AIni strategik va chuqur ishlatadiganlarniki. Vositaga emas, mahoratga e'tibor bering."
              ],
              tekshiruv: ["Bozor taxminan qancha?", "Necha foiz marketolog AI ishlatadi?", "Kim yutadi — ko'p vosita ishlatganmi yoki strategik ishlatganmi?"]
            },
            {
              n: 44, icon: "target", type: "lesson",
              title: "Hyper-personalizatsiya nima",
              maqsad: "Har bir mijozga moslashtirilgan marketingni tushunish.",
              mazmun: [
                "Hyper-personalizatsiya — har bir mijozga alohida moslashtirilgan xabar berish. Eski usulda hammaga bir xil; AI usulida har kimga o'ziniki.",
                "AI mijozning xatti-harakatini o'rganadi (nimani ko'rdi, sotib oldi, qachon faol) va shunga qarab turli takliflar, vaqt, ohang beradi.",
                "Natija: yuqori jalb qilish, ko'proq sotuv. Lekin chegara bor — \"qo'rqinchli\" bo'lmang. Foydali bo'ling, kuzatuvchi emas."
              ],
              tekshiruv: ["Hyper-personalizatsiya nima?", "AI nimaga qarab moslashtiradi?", "Qaysi chegaraga ehtiyot bo'lish kerak?"]
            },
            {
              n: 45, icon: "pencil", type: "practice",
              title: "Amaliyot — shaxsiylashtirilgan xabar yaratish",
              maqsad: "Turli mijoz turlariga moslashtirilgan xabar yozish.",
              amaliyot: [
                "Brendingiz uchun 3 ta mijoz turi tasavvur qiling (yangi, doimiy, savatni tashlab ketgan).",
                "Har biriga AI bilan alohida xabar yozing — ohang va taklif har xil bo'lsin.",
                "Prompt namunasi: \"Savatni tashlab ketgan mijozga do'stona eslatma email yoz, 2 jumla, kichik chegirma taklifi bilan.\""
              ],
              tekshiruv: ["3 ta turli xabaringiz bormi?", "Har biri turli mijozgami?", "Ohang mosmi?"]
            },
            {
              n: 46, icon: "sparkles", type: "lesson",
              title: "AI bilan marketing kontenti ishlab chiqarish",
              maqsad: "Marketing uchun kontentni tez va ko'p variantda yaratishni bilish.",
              mazmun: [
                "Marketingda kontent — yoqilg'i: reklama matni, postlar, email, blog, video ssenariy. AIning kuchi — bir g'oyadan o'nlab variant tez chiqarish.",
                "Bu nima beradi: bitta reklamaning 20 ta variantini yaratasiz, har biri turli auditoriya uchun. Keyin qaysi biri ishlaganini ma'lumot hal qiladi.",
                "Lekin: AI matnini xom material deb qarang — tahrir qiling, brend ovozini qo'shing."
              ],
              tekshiruv: ["AIning asosiy kuchi nima — bitta yaxshi kontentmi yoki ko'p variantmi?", "Bu nima beradi?", "AI matnini nima qilish kerak?"]
            },
            {
              n: 47, icon: "pencil", type: "practice",
              title: "Amaliyot — reklama matnining 10 varianti",
              maqsad: "Variant yaratish va sinash usulini o'rganish.",
              amaliyot: [
                "Bitta mahsulot va bitta asosiy g'oya oling.",
                "AIdan so'rang: \"Bu mahsulot uchun 10 ta turli reklama sarlavhasi yoz — 3 tasi hissiy, 3 tasi foyda asosida, 3 tasi qiziqish uyg'otadigan, 1 tasi hazil.\"",
                "Eng yaxshi 3 tasini tanlang.",
                "AIdan har birining \"nega ishlashi mumkin\"ligini so'rang."
              ],
              tekshiruv: ["10 ta variant oldingizmi?", "Turli yondashuvlardami?", "Eng yaxshi 3 tasini tanladingizmi?"]
            },
            {
              n: 48, icon: "mic", type: "lesson",
              title: "Brend ovozi (brand voice) va uni AIga o'rgatish",
              maqsad: "AI kontentini brendingizga o'xshatishni bilish.",
              mazmun: [
                "Brend ovozi — brendingiz qanday \"gapiradi\": rasmiy yoki do'stona, jiddiy yoki hazil, qisqa yoki batafsil.",
                "Buning yo'li: <b>Misol bering</b> (\"Mana oldingi 3 postimiz — shu uslubda yoz\"), <b>Qoidalar bering</b> (\"Do'stona, 'sen', qisqa jumlalar, hazil bilan\"), <b>Qayta sozlang</b> (\"ko'proq bizning ohangda\" deb tuzating)."
              ],
              tekshiruv: ["Brend ovozi nima?", "Nega AIga ovoz o'rgatish kerak?", "Buni qanday qilasiz?"]
            },
            {
              n: 49, icon: "crystal", type: "lesson",
              title: "Bashoratli tahlil (predictive analytics)",
              maqsad: "AI kelajakni bashorat qilishini va bu marketingga qanday yordam berishini bilish.",
              mazmun: [
                "Bashoratli tahlil — o'tmish ma'lumotiga qarab kelajakni taxmin qilish. AI ko'radi: kim sotib olishi mumkin, kim ketib qolishi mumkin, qaysi mahsulot ko'p sotiladi.",
                "Eski usul: o'tmishga reaksiya qilasiz. AI usuli: kampaniya boshlanmasdan natijani modellashtirasiz — pulni sarflashdan oldin.",
                "Natija: aniqroq qaror, kam tavakkalchilik, byudjetni to'g'ri joyga yo'naltirish."
              ],
              tekshiruv: ["Bashoratli tahlil nima qiladi?", "Eski usuldan farqi nima?", "Bu nima beradi?"]
            },
            {
              n: 50, icon: "pencil", type: "practice",
              title: "Amaliyot — oddiy tahlil va bashorat",
              maqsad: "AI bilan oddiy ma'lumotni tahlil qilib, xulosa chiqarish.",
              amaliyot: [
                "Kichik jadval tasavvur qiling: oy / sotuv / reklama xarajati.",
                "Uni AIga bering: \"Bu ma'lumotni tahlil qil. Qaysi oy yaxshi ketdi? Keyingi oy uchun nima tavsiya qilasan?\"",
                "AI topgan naqshlarni va tavsiyani o'qing.",
                "Yana so'rang: \"Agar reklama byudjetini 20% oshirsam, nima bo'lishi mumkin?\""
              ],
              tekshiruv: ["AI naqsh topdimi?", "Tavsiya berdimi?", "Bashoratni tushundingizmi?"]
            },
            {
              n: 51, icon: "scale", type: "lesson",
              title: "Atributsiya va analitika asoslari",
              maqsad: "Qaysi marketing sa'y-harakati natija berganini o'lchashni bilish.",
              mazmun: [
                "Atributsiya — sotuvni qaysi sa'y-harakat keltirganini aniqlash. Misol: mijoz Instagram reklamasini ko'rdi → emailni ochdi → sotib oldi. Qaysi biri \"ishladi\"?",
                "Bu muhim, chunki pulni ishlaydigan joyga sarflash kerak. AI bu yo'lni kuzatib, har bosqichning hissasini hisoblaydi.",
                "Asosiy metrikalar: <b>konversiya</b> (necha foiz sotib oldi), <b>CAC</b> (bitta mijoz qancha turdi), <b>ROI</b> (har dollar qancha foyda berdi)."
              ],
              tekshiruv: ["Atributsiya nima?", "Nega muhim?", "2 ta asosiy metrikani ayting."]
            },
            {
              n: 52, icon: "pencil", type: "practice",
              title: "Amaliyot — kampaniya natijasini o'lchash",
              maqsad: "Oddiy kampaniya natijasini hisoblab ko'rish.",
              amaliyot: [
                "Xayoliy kampaniya: reklamaga 100$ sarfladingiz, 500 odam ko'rdi, 50 bosdi, 5 sotib oldi (har biri 40$).",
                "AIdan hisoblashni so'rang: konversiya foizi, bitta mijoz narxi (CAC), foyda, ROI.",
                "Keyin so'rang: \"Bu kampaniya foydalimi? Nimani yaxshilash kerak?\""
              ],
              tekshiruv: ["Konversiyani hisobladingizmi?", "ROI ijobiymi?", "Yaxshilash yo'lini tushundingizmi?"]
            },
            {
              n: 53, icon: "chat", type: "lesson",
              title: "Suhbatli AI / chatbotlar nima",
              maqsad: "Marketingda chatbotning rolini tushunish.",
              mazmun: [
                "Chatbot — mijoz bilan suhbatlashuvchi AI. 2026 yilda u oddiy \"avtojavob\" emas — to'liq sotuvchi agentga aylandi: savolga javob beradi, mahsulot tavsiya qiladi, lidni saralaydi, buyurtmani rasmiylashtiradi.",
                "Foydasi: 24/7 ishlaydi, bir vaqtda mingta mijoz bilan gaplashadi, charchamaydi. Murakkab holatda odamga uzatadi (handoff)."
              ],
              tekshiruv: ["Zamonaviy chatbot oddiy avtojavobdan farqi nima?", "U qanday ishlarni qiladi?", "\"Handoff\" nima?"]
            },
            {
              n: 54, icon: "cpu", type: "lesson",
              title: "Chatbot turlari va ishlash tamoyili (NLP, RAG)",
              maqsad: "Chatbot orqasidagi texnologiyani sodda tushunish.",
              mazmun: [
                "<b>NLP</b> (tabiiy tilni qayta ishlash) — chatbotning odam tilini tushunishi va javob berishi.",
                "<b>RAG</b> (qidirib-javob berish) — chatbot avval sizning ma'lumotingizdan to'g'ri ma'lumotni topadi, keyin shunga asoslanib javob beradi. Bu xato (\"hallucination\") ehtimolini kamaytiradi.",
                "Turlari: stsenariyli bot va aqlli LLM-bot (yangi savolni ham tushunadi). Marketingda aqllisi afzal."
              ],
              tekshiruv: ["NLP nima?", "RAG nima qiladi va nega foydali?", "Qaysi bot afzal — stsenariylimi yoki aqllimi?"]
            },
            {
              n: 55, icon: "wrench", type: "practice",
              title: "Amaliyot — oddiy marketing chatbot qurish",
              maqsad: "O'z mahsulotingiz uchun chatbot mantig'ini tuzish.",
              amaliyot: [
                "Brendingiz uchun mijozlar so'raydigan 10 ta savolni yozing.",
                "Har biriga qisqa, do'stona javob tayyorlang.",
                "AIdan so'rang: \"Mana mahsulotim haqida ma'lumot. Mijoz savollariga shu ma'lumotga asosan javob beradigan chatbot kabi javob ber.\"",
                "(Ixtiyoriy) ManyChat kabi vositada haqiqiy bot tuzing."
              ],
              vositalar: "ManyChat va shunga o'xshash chatbot platformalari.",
              tekshiruv: ["10 ta savol-javob tayyormi?", "Botni sinab ko'rdingizmi?", "Javoblar brend ohangidami?"]
            },
            {
              n: 56, icon: "phone", type: "lesson",
              title: "Suhbatli tijorat (WhatsApp, SMS, ovoz)",
              maqsad: "Suhbat kanallari orqali sotishni tushunish.",
              mazmun: [
                "Suhbatli tijorat — mijoz bilan u faol bo'lgan kanalda gaplashib sotish: WhatsApp, SMS, Instagram DM, ovozli assistentlar.",
                "Sabab: odamlar yozib so'rashni afzal ko'radi. Bir suhbatda: savol → javob → tavsiya → buyurtma. Qisqaroq va shaxsiyroq.",
                "AI bu suhbatlarni avtomatlashtiradi va shaxsiylashtiradi — kontekstni \"eslab\" turadi."
              ],
              tekshiruv: ["Suhbatli tijorat nima?", "Nega odamlar buni afzal ko'radi?", "AI bu yerda nima qiladi?"]
            },
            {
              n: 57, icon: "envelope", type: "lesson",
              title: "Email avtomatizatsiyasi va drip-kampaniyalar",
              maqsad: "Avtomatik email zanjirlarini tushunish.",
              mazmun: [
                "Drip-kampaniya — oldindan tayyorlangan email zanjiri, mijoz harakatiga qarab avtomatik yuboriladi. Misol: ro'yxatdan o'tdi → 1-kun \"xush kelibsiz\" → 3-kun \"maslahat\" → 7-kun \"taklif\".",
                "AI bu yerda: emailni yozadi, eng yaxshi yuborish vaqtini tanlaydi, sarlavhalarni sinaydi, ochmaganini qayta yuboradi.",
                "Email hali ham eng yuqori ROI beruvchi kanallardan — to'g'ridan-to'g'ri va shaxsiy."
              ],
              tekshiruv: ["Drip-kampaniya nima?", "AI email'da nima qiladi?", "Nega email kuchli kanal?"]
            },
            {
              n: 58, icon: "pencil", type: "practice",
              title: "Amaliyot — email kampaniyasini sozlash",
              maqsad: "Oddiy 3 bosqichli email zanjiri yaratish.",
              amaliyot: [
                "Yangi obunachi uchun 3 ta email yozing: 1-email xush kelibsiz + brend; 2-email foydali maslahat; 3-email taklif/chegirma.",
                "Har biriga diqqat tortuvchi sarlavha yozing.",
                "AIdan so'rang: \"Bu sarlavhalarning ochilish ehtimoli qaysi biri yuqori, nega?\""
              ],
              tekshiruv: ["3 ta email tayyormi?", "Zanjir mantiqiymi?", "Sarlavhalar kuchlimi?"]
            },
            {
              n: 59, icon: "grid", type: "lesson",
              title: "Tavsiya tizimlari va adaptive personalization",
              maqsad: "Saytni har bir mijozga moslashtirishni tushunish.",
              mazmun: [
                "Tavsiya tizimi — \"buni olganlar buni ham oldi\" (Amazon, Netflix kabi). AI mijoz xulqiga qarab mos mahsulotni ko'rsatadi.",
                "Adaptive personalization — kuchliroq: sayt o'zi har bir tashrif buyuruvchiga moslashadi — boshqa mahsulot, banner, chaqiruv. Real vaqtda.",
                "Natija: mijoz \"menga aytib qo'ygandek\" his qiladi → ko'proq sotib oladi."
              ],
              tekshiruv: ["Tavsiya tizimi nima qiladi?", "Adaptive personalization undan nimasi bilan kuchliroq?", "Bu nima natija beradi?"]
            },
            {
              n: 60, icon: "trophy", type: "test",
              title: "3-MODUL YAKUNIY TEST (100 ball)",
              maqsad: "41–59 qadamlarni o'zlashtirganingizni tekshirish. 85+ kerak.",
              test: [
                ["AI Marketingning 3 asosiy ishi nima?", 15],
                ["Marketing voronkasining 5 bosqichini ayting.", 15],
                ["Hyper-personalizatsiya nima va qaysi chegaraga ehtiyot bo'lish kerak?", 15],
                ["Brend ovozini AIga qanday o'rgatasiz?", 10],
                ["Bashoratli tahlil eski usuldan nimasi bilan farq qiladi?", 15],
                ["RAG nima va nega foydali?", 10],
                ["Drip-kampaniya nima? Misol bilan tushuntiring.", 20]
              ],
              note: "85+ → 4-modulga o'ting. Past bo'lsa — zaif qadamlarni qayta ko'ring."
            }
          ]
        },
        {
          id: 4, accent: "cyan", range: "61–80",
          title: "Reklama, ma'lumot va ilg'or yo'nalishlar",
          steps: [
            {
              n: 61, icon: "broadcast", type: "lesson",
              title: "Programmatic reklama (media sotib olish)",
              maqsad: "Reklama o'rnini avtomatik sotib olishni tushunish.",
              mazmun: [
                "Programmatic reklama — reklama joyini avtomatik sotib olish. Eski usulda odam saytlar bilan qo'lda kelishardi. Endi AI buni millisekundlarda qiladi: sahifa ochilganda, kim ko'rayotganini aniqlaydi va o'sha lahzada reklama o'rnini sotib oladi.",
                "Foydasi: to'g'ri odamga, to'g'ri vaqtda, avtomatik, ko'lamda. AI byudjetni real vaqtda ishlaydigan joyga yo'naltiradi."
              ],
              tekshiruv: ["Programmatic reklama nima?", "Eski usuldan farqi nima?", "AI bu yerda nima qiladi?"]
            },
            {
              n: 62, icon: "gavel", type: "lesson",
              title: "Real-time bidding (RTB) qanday ishlaydi",
              maqsad: "Programmatic ortidagi auktsion mexanizmini bilish.",
              mazmun: [
                "RTB (real vaqtdagi auktsion) — programmaticning yuragi. Siz sahifani ochganingizda, soniyaning ulushida orqada auktsion bo'lib o'tadi: reklamachilar reklama ko'rsatish uchun raqobatlashadi, eng yuqori taklif bergani g'olib bo'ladi.",
                "Bu siz sezmasdan, ~100 millisekundda bo'ladi. AI har bir reklamachi nomidan \"bu ko'rsatuv qancha turadi?\" deb qaror qiladi."
              ],
              tekshiruv: ["RTB nima?", "U qachon bo'lib o'tadi?", "Kim g'olib bo'ladi?"]
            },
            {
              n: 63, icon: "pencil", type: "practice",
              title: "Amaliyot — programmatic kampaniya rejasi",
              maqsad: "Oddiy reklama kampaniyasi rejasini tuzish.",
              amaliyot: [
                "AIdan so'rang: \"Men [mahsulot] sotaman. 200$ byudjet bilan programmatic kampaniya rejasini tuz: maqsadli auditoriya, kanallar, xabar, kutilgan natija.\"",
                "Rejani ko'rib chiqing.",
                "So'rang: \"Bu byudjetni qaysi kanallarga qanday taqsimlash kerak?\""
              ],
              tekshiruv: ["Auditoriya aniqmi?", "Kanallar tanlanganmi?", "Byudjet taqsimoti bormi?"]
            },
            {
              n: 64, icon: "search", type: "lesson",
              title: "AI qidiruv reklamasi (ChatGPT, Google AI)",
              maqsad: "Reklama AI chatlar ichiga kirayotganini tushunish.",
              mazmun: [
                "Odamlar endi Google'da emas, ChatGPT, Gemini kabi AI chatlarda qidiradi. 2026 yilda reklama ham shu chatlar ichiga kirdi.",
                "Nega muhim: chatbot reklamalari qimmatli, chunki foydalanuvchi niyatini ochiq aytadi (\"menga arzon noutbuk kerak\"). Reklama aynan kerakli paytda chiqadi.",
                "Lekin: bu ishonchni buzishi mumkin — odamlar organik va pulli tavsiyalarni farqlay olishi kerak."
              ],
              tekshiruv: ["Odamlar endi qayerda qidiradi?", "Nega chatbot reklamalari qimmatli?", "Qanday xavf bor?"]
            },
            {
              n: 65, icon: "robot", type: "lesson",
              title: "GEO / AEO nima",
              maqsad: "AI qidiruvda topilish uchun yangi optimallashtirishni bilish.",
              mazmun: [
                "Avval SEO bor edi — Google'da yuqori chiqish. Endi GEO/AEO (Generative/Answer Engine Optimization) bor — AI javoblarida brendingiz manba sifatida keltirilishi.",
                "Sabab: AI chat to'g'ridan-to'g'ri javob beradi, foydalanuvchi saytga bormaydi (\"zero-click\"). Maqsad — AI o'z javobida sizni eslatishi.",
                "Buning yo'li: aniq, ishonchli, tuzilgan (structured) kontent yaratish — AI uni oson \"o'qib\", javobida ishlatsin."
              ],
              tekshiruv: ["GEO/AEO nima?", "SEO'dan nimasi bilan farq qiladi?", "Buning yo'li nima?"]
            },
            {
              n: 66, icon: "pencil", type: "practice",
              title: "Amaliyot — kontentni GEO uchun optimallashtirish",
              maqsad: "Kontentni AI javoblarida chiqadigan qilib yozish.",
              amaliyot: [
                "Brendingiz haqida bitta savol oling (masalan: \"Eng yaxshi qo'lda tikilgan sumka qaysi?\").",
                "Shu savolga aniq, tuzilgan javob yozing: qisqa xatboshilar, faktlar, raqamlar.",
                "AIdan so'rang: \"Bu kontent AI javoblarida manba sifatida chiqishi uchun nimani yaxshilash kerak?\"",
                "Tavsiyaga ko'ra tahrir qiling."
              ],
              tekshiruv: ["Javob aniq va tuzilganmi?", "Faktlar bormi?", "AI tavsiyasini qo'lladingizmi?"]
            },
            {
              n: 67, icon: "speaker", type: "lesson",
              title: "Ovozli qidiruv optimallashtirish",
              maqsad: "Ovozli assistentlarda topilishni tushunish.",
              mazmun: [
                "Odamlar tobora ko'proq ovoz bilan qidiradi (telefon, kolonkalar, mashina). Ovozli qidiruv farqi: odamlar to'liq, tabiiy savol beradi (\"yaqin atrofda ochiq qahvaxona qayerda?\"), javob qisqa va aniq bo'lishi kerak.",
                "Optimallashtirish: kontentni savol-javob shaklida yozing, mahalliy ma'lumotni (manzil, ish vaqti) aniq bering, sodda tilda gapiring."
              ],
              tekshiruv: ["Ovozli qidiruv yozmadan nimasi bilan farq qiladi?", "Optimallashtirish yo'li nima?", "Nima uchun savol-javob shakli foydali?"]
            },
            {
              n: 68, icon: "database", type: "lesson",
              title: "Mijoz ma'lumotlar platformasi (CDP) va first-party data",
              maqsad: "Mijoz ma'lumotini to'plash va saqlashning ahamiyatini bilish.",
              mazmun: [
                "First-party data — sizning o'zingiz to'plagan mijoz ma'lumotingiz (sayt, ilova, xaridlar orqali). Uchinchi tomon cookie'lar yo'qolayotgani uchun bu eng qimmatli boylik.",
                "CDP — barcha mijoz ma'lumotini bitta joyga yig'uvchi platforma: har bir mijozning to'liq \"surati\". Shu asosda AI aniq personalizatsiya qiladi.",
                "Qoida: o'z ma'lumotingizni to'plang va asrang — u raqobat ustunligingiz."
              ],
              tekshiruv: ["First-party data nima?", "Nega u qimmatli?", "CDP nima qiladi?"]
            },
            {
              n: 69, icon: "shield", type: "lesson",
              title: "Maxfiylik va privacy-first marketing",
              maqsad: "Ma'lumotni qonuniy va axloqiy ishlatishni bilish.",
              mazmun: [
                "Mijoz ma'lumoti kuch beradi — lekin mas'uliyat ham. Qonunlar (GDPR) va mijoz ishonchi talab qiladi: <b>Rozilik</b> (ruxsat so'rang), <b>Shaffoflik</b> (nimani, nega yig'ayotganingizni ayting), <b>Himoya</b> (xavfsiz saqlang).",
                "Privacy-first marketing — maxfiylikni hurmat qilib o'sish. Bu cheklov emas — ishonch quradi, ishonch esa uzoq muddatli sodiqlik beradi."
              ],
              tekshiruv: ["3 ta asosiy qoida nima?", "Privacy-first marketing nima?", "Maxfiylik nega cheklov emas?"]
            },
            {
              n: 70, icon: "users", type: "lesson",
              title: "Sintetik auditoriyalar",
              maqsad: "AI yaratgan \"soxta mijozlar\" bilan sinashni tushunish.",
              mazmun: [
                "Sintetik auditoriya — AI yaratgan, real bo'lmagan mijoz personajlari, lekin real ma'lumotga asoslangan. Ular real mijozlar kabi \"javob beradi\".",
                "Foydasi: g'oyani real mijozlarga ko'rsatishdan oldin sinab ko'rasiz (\"Bu reklama 30 yoshli onaga yoqadimi?\"). Maxfiylik buzilmaydi, tez va arzon.",
                "Ba'zi tizimlar bu personajlarni real vaqtda yangilab turadi."
              ],
              tekshiruv: ["Sintetik auditoriya nima?", "U nima uchun foydali?", "Maxfiylik nuqtai nazaridan afzalligi nima?"]
            },
            {
              n: 71, icon: "pencil", type: "practice",
              title: "Amaliyot — sintetik auditoriya bilan sinash",
              maqsad: "Marketing g'oyangizni AI \"personaji\"da sinash.",
              amaliyot: [
                "AIdan personaj yaratishini so'rang: \"35 yoshli, ikki bolali, vaqti kam ishlaydigan ona rolini ol.\"",
                "Unga reklama yoki taklifingizni ko'rsating: \"Bu reklamani ko'rsang, sotib olasanmi? Nega?\"",
                "2-3 turli personajda sinang (turli yosh, qiziqish).",
                "Fikrlarni yig'ing va reklamangizni yaxshilang."
              ],
              tekshiruv: ["Personajlar turlimi?", "Foydali fikr oldingizmi?", "Reklamani yaxshiladingizmi?"]
            },
            {
              n: 72, icon: "ear", type: "lesson",
              title: "Ijtimoiy tinglash va kayfiyat tahlili",
              maqsad: "Brend haqida nima deyilayotganini kuzatishni bilish.",
              mazmun: [
                "Ijtimoiy tinglash (social listening) — internetda (ijtimoiy tarmoq, forum, sharhlar) brendingiz haqida nima deyilayotganini AI bilan kuzatish.",
                "Kayfiyat tahlili (sentiment analysis) — bu fikrlar ijobiymi, salbiymi yoki neytralligini aniqlash.",
                "Foydasi: muammoni tez sezasiz, mijoz nimani yoqtirishini bilasiz, raqobatchini kuzatasiz."
              ],
              vositalar: "Brand24, Brandwatch kabi vositalar.",
              tekshiruv: ["Ijtimoiy tinglash nima?", "Kayfiyat tahlili nima qiladi?", "Bu qanday yordam beradi?"]
            },
            {
              n: 73, icon: "star", type: "lesson",
              title: "Influencer topish avtomatizatsiyasi",
              maqsad: "AI bilan mos blogger/kreatorni tanlashni bilish.",
              mazmun: [
                "Avval influencer tanlash qo'lda, \"sezgi\" bilan bo'lardi. Endi AI buni ma'lumot asosida qiladi: jalb qilish darajasi, auditoriya mosligi, oldingi natijalar — va kampaniya natijasini oldindan bashorat qiladi.",
                "Bu, ayniqsa, mikro- va nano-kreatorlar (kichik, lekin sodiq auditoriya) bilan ishlashda foydali — AI yuzlab kichik kreatorni tez saralaydi."
              ],
              tekshiruv: ["Eski usul qanday edi?", "AI nimaga qarab tanlaydi?", "Mikro-kreator nima va nega foydali?"]
            },
            {
              n: 74, icon: "bot", type: "lesson",
              title: "Agentik AI — kirish va tushuncha",
              maqsad: "AI \"agenti\" nima ekanini tushunish.",
              mazmun: [
                "AI agent — faqat javob beruvchi emas, balki o'zi harakat qiluvchi AI. Oddiy AI \"javob yozadi\"; agent esa \"ishni bajaradi\": kampaniya tuzadi, email yuboradi, hisobot tayyorlaydi — minimal nazorat bilan.",
                "Misol: oddiy AIga \"reklama matni yoz\" deysiz. Agentga \"shu mahsulot uchun kampaniya ishga tushir\" deysiz — u auditoriyani topadi, matn yozadi, joylaydi, natijani kuzatadi.",
                "2026 yil — \"agentlar yili\": marketing bitta vositadan to'liq avtonom tizimlarga o'tmoqda."
              ],
              tekshiruv: ["AI agent oddiy AIdan nimasi bilan farq qiladi?", "Misol ayting.", "Inson roli qanday o'zgaradi?"]
            },
            {
              n: 75, icon: "network", type: "lesson",
              title: "Agentik AI — ko'p agent birga ishlashi (MCP, A2A)",
              maqsad: "Bir nechta agent qanday birga ishlashini tushunish.",
              mazmun: [
                "Murakkab marketingda ko'p agent birga ishlaydi. Har biri o'z vazifasini bajaradi: biri kontent, biri auditoriya, biri media sotib olish, biri hisobot.",
                "Ular protokollar orqali gaplashadi: <b>MCP</b> (Model Context Protocol) — agentlar tashqi vositalar/ma'lumotga ulanadi; <b>A2A</b> (Agent-to-Agent) — agentlar bir-biri bilan muloqot qiladi.",
                "Tasavvur qiling: \"boshqaruv markazi\" — agentlar ishlaydi, inson nazorat qiladi."
              ],
              tekshiruv: ["Nega bitta emas, ko'p agent kerak?", "MCP nima?", "A2A nima?"]
            },
            {
              n: 76, icon: "cart", type: "lesson",
              title: "Mashina-mijozlar (machine customers)",
              maqsad: "AI mijoz nomidan qaror qabul qilayotganini tushunish.",
              mazmun: [
                "Mashina-mijoz — odam o'rniga uning AI assistenti xarid qiladi. Misol: \"uy uchun kerakli narsalarni buyurtma qil\" deysiz — assistent provayderni tanlaydi va sotib oladi.",
                "Bu katta o'zgarish: endi siz odamni emas, AIni ishontirishingiz kerak. AI nimaga qarab tanlaydi? Aniq ma'lumot, ishonchli sharhlar, tuzilgan narx/xizmat ma'lumotiga.",
                "Bu hozircha boshlang'ich bosqichda, lekin tez o'smoqda."
              ],
              tekshiruv: ["Mashina-mijoz nima?", "Bu marketingni qanday o'zgartiradi?", "AI nimaga qarab tanlaydi?"]
            },
            {
              n: 77, icon: "glasses", type: "lesson",
              title: "AR/VR \"phygital\" marketing",
              maqsad: "Fizik va raqamli tajribani birlashtirishni tushunish.",
              mazmun: [
                "Phygital = physical + digital. Mijozga fizik va raqamli tajribani birga berish.",
                "Misollar: AR \"kiyib ko'rish\" (telefon orqali kiyim/ko'zoynakni sinash), do'konda QR orqali qo'shimcha ma'lumot, virtual show-room.",
                "Foydasi: mijoz mahsulotni \"sinab\" ko'radi → ishonch ortadi → konversiya oshadi. AR try-on konversiyani oshirishi tadqiqotlarda ko'rsatilgan."
              ],
              tekshiruv: ["\"Phygital\" nima?", "Misol ayting.", "Nega konversiyani oshiradi?"]
            },
            {
              n: 78, icon: "lock", type: "lesson",
              title: "Boshqaruv, etika va brend xavfsizligi (governance)",
              maqsad: "AI marketingni mas'uliyat bilan boshqarishni bilish.",
              mazmun: [
                "AI tez va kuchli — lekin nazoratsiz xavfli. Governance — qoidalar va nazorat tizimi: <b>Brend ovozi qoidalari</b>, <b>Faktlarni tekshirish</b> (AI \"to'qib\" qo'ymasin), <b>Muvofiqlik</b> (qonun va maxfiylik), <b>Brend xavfsizligi</b> (reklama noto'g'ri joyda chiqmasin).",
                "2026 yilda ko'p kompaniya kontent yaratishga ko'p, nazoratga kam sarflaydi — bu xato. Inson nazorati har doim shart: AI bajaradi, inson javobgar."
              ],
              tekshiruv: ["Governance nima?", "2 ta nazorat turini ayting.", "Kim javobgar — AImi yoki inson?"]
            },
            {
              n: 79, icon: "graduation", type: "practice",
              title: "Boshqalarga o'rgatish — dars va prezentatsiya metodikasi",
              maqsad: "O'rganganingizni boshqalarga samarali o'rgatishni bilish.",
              mazmun: [
                "Bilimni o'rgatish — uni mustahkamlashning eng kuchli yo'li. Yaxshi dars: <b>Soddadan murakkabga</b>, <b>Misol va o'xshatish</b> (\"AI klaviatura kabi keyingi so'zni taxmin qiladi\"), <b>Amaliyot</b> (o'quvchi o'zi qilsin), <b>Tekshiruv</b> (savol-javob, 85 ball qoidasi), <b>Takrorlash</b>."
              ],
              amaliyot: ["Bitta mavzuni tanlab (masalan \"prompt yozish\"), 5 daqiqalik mini-dars rejasini tuzing: kirish → tushuntirish → misol → mashq → tekshiruv."],
              tekshiruv: ["Nega o'rgatish bilimni mustahkamlaydi?", "Yaxshi darsda qaysi 3 element bo'lishi kerak?", "Mini-dars rejangiz tayyormi?"]
            },
            {
              n: 80, icon: "trophy", type: "test",
              title: "4-MODUL YAKUNIY TEST (100 ball)",
              maqsad: "61–79 qadamlarni o'zlashtirganingizni tekshirish. 85+ kerak — bu butun kursning yakuni!",
              test: [
                ["Programmatic reklama nima va RTB qanday ishlaydi?", 15],
                ["GEO/AEO nima va SEO'dan farqi nima?", 15],
                ["First-party data nima va nega qimmatli?", 10],
                ["Sintetik auditoriya nima va nima uchun foydali?", 15],
                ["AI agent oddiy AIdan nimasi bilan farq qiladi?", 15],
                ["Mashina-mijoz nima va u marketingni qanday o'zgartiradi?", 10],
                ["Governance nima va nega inson nazorati shart?", 20]
              ],
              note: "85+ → Tabriklaymiz! Butun 80 qadamlik kursni tugatdingiz. Endi siz AI Media va AI Marketingni bilasiz — va boshqalarga o'rgata olasiz."
            }
          ]
        }
      ]
    }
  ]
};
