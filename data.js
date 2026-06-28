// AI Marketing kursi — 41–80 qadamlar ma'lumotlari
// Har bir qadam: number, title, icon, type, sections{maqsad, mazmun, vositalar, amaliyot, tekshiruv}

const COURSE = {
  title: "AI Marketing",
  subtitle: "To'liq dars — 41–80 qadam",
  modules: [
    {
      id: 3,
      title: "MODUL 3 — Asoslar, kontent va mijoz bilan ishlash",
      range: "41–60",
      accent: "violet",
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
            "Lekin muhim: ko'pchilik hali \"sinov\" bosqichida — faqat oz qismi haqiqiy natija oladi. Xulosa: yutuq — AIni strategik va chuqur ishlatadiganlarniki. Vositaga emas, mahoratga e'tibor bering."
          ],
          tekshiruv: ["Bozor taxminan qancha?", "Necha foiz marketolog AI ishlatadi?", "Kim yutadi — ko'p vosita ishlatganmi yoki strategik ishlatganmi?"]
        },
        {
          n: 44, icon: "target", type: "lesson",
          title: "Hyper-personalizatsiya nima",
          maqsad: "Har bir mijozga moslashtirilgan marketingni tushunish.",
          mazmun: [
            "Hyper-personalizatsiya — har bir mijozga alohida moslashtirilgan xabar berish. Eski usulda hammaga bir xil xabar; AI usulida har kimga o'ziniki.",
            "AI mijozning xatti-harakatini o'rganadi (nimani ko'rdi, sotib oldi, qachon faol) va shunga qarab turli takliflar, turli vaqt, turli ohang beradi.",
            "Natija: yuqori jalb qilish, ko'proq sotuv. Lekin chegara bor — \"qo'rqinchli\" bo'lmang. Haddan tashqari shaxsiy ma'lumot mijozni cho'chitadi. Foydali bo'ling, kuzatuvchi emas."
          ],
          tekshiruv: ["Hyper-personalizatsiya nima?", "AI nimaga qarab moslashtiradi?", "Qaysi chegaraga ehtiyot bo'lish kerak?"]
        },
        {
          n: 45, icon: "pencil", type: "practice",
          title: "Amaliyot — shaxsiylashtirilgan xabar yaratish",
          maqsad: "Turli mijoz turlariga moslashtirilgan xabar yozish.",
          amaliyot: [
            "Brendingiz uchun 3 ta mijoz turi tasavvur qiling (yangi mijoz, doimiy mijoz, savatni tashlab ketgan mijoz).",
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
            "Bu nima beradi: bitta reklamaning 20 ta variantini yaratasiz, har biri turli auditoriya yoki platforma uchun — bittasini yaratish narxiga. Keyin qaysi biri ishlaganini ma'lumot hal qiladi, yig'ilish emas.",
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
            "Brend ovozi — brendingiz qanday \"gapiradi\": rasmiy yoki do'stona, jiddiy yoki hazil, qisqa yoki batafsil. AIning umumiy javobi ko'pincha \"hammaникiga o'xshaydi\".",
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
            "Eski usul: o'tmishga reaksiya qilasiz (kampaniya tugagach natijani ko'rasiz). AI usuli: kampaniya boshlanmasdan natijani modellashtirasiz — pulni sarflashdan oldin.",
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
            "Bu muhim, chunki pulni ishlaydigan joyga sarflash kerak. AI bu murakkab yo'lni kuzatib, har bir bosqichning hissasini hisoblaydi.",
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
            "Chatbot — mijoz bilan suhbatlashuvchi AI. 2026 yilda u oddiy \"avtojavob\" emas — to'liq sotuvchi agentga aylandi: savolga javob beradi, mahsulot tavsiya qiladi, lidni saralaydi, hatto buyurtmani rasmiylashtiradi.",
            "Foydasi: 24/7 ishlaydi, bir vaqtda mingta mijoz bilan gaplashadi, charchamaydi, har kim bilan shaxsiy muloqot qiladi. Murakkab holatda odamga uzatadi (handoff)."
          ],
          tekshiruv: ["Zamonaviy chatbot oddiy avtojavobdan farqi nima?", "U qanday ishlarni qiladi?", "\"Handoff\" nima?"]
        },
        {
          n: 54, icon: "cpu", type: "lesson",
          title: "Chatbot turlari va ishlash tamoyili (NLP, RAG)",
          maqsad: "Chatbot orqasidagi texnologiyani sodda tushunish.",
          mazmun: [
            "<b>NLP</b> (tabiiy tilni qayta ishlash) — chatbotning odam tilini tushunishi va javob berishi.",
            "<b>RAG</b> (qidirib-javob berish) — chatbot avval sizning ma'lumotingizdan (narxlar, savol-javoblar, hujjatlar) to'g'ri ma'lumotni topadi, keyin shunga asoslanib javob beradi. Bu xato (\"hallucination\") ehtimolini kamaytiradi.",
            "Turlari: oddiy stsenariyli bot va aqlli LLM-bot (yangi savolni ham tushunadi). Marketingda aqllisi afzal."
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
            "(Ixtiyoriy) ManyChat yoki shunga o'xshash vositada haqiqiy bot tuzing."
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
            "Sabab: odamlar sahifalarni bosib o'tishni emas, yozib so'rashni afzal ko'radi. Bir suhbatda: savol → javob → tavsiya → buyurtma. Bu yo'l qisqaroq va shaxsiyroq.",
            "AI bu suhbatlarni avtomatlashtiradi va shaxsiylashtiradi — har bir mijoz bilan kontekstni \"eslab\" turadi."
          ],
          tekshiruv: ["Suhbatli tijorat nima?", "Nega odamlar buni afzal ko'radi?", "AI bu yerda nima qiladi?"]
        },
        {
          n: 57, icon: "envelope", type: "lesson",
          title: "Email avtomatizatsiyasi va drip-kampaniyalar",
          maqsad: "Avtomatik email zanjirlarini tushunish.",
          mazmun: [
            "Drip-kampaniya — oldindan tayyorlangan email zanjiri, mijoz harakatiga qarab avtomatik yuboriladi. Misol: ro'yxatdan o'tdi → 1-kun \"xush kelibsiz\" → 3-kun \"foydali maslahat\" → 7-kun \"taklif\".",
            "AI bu yerda: emailni yozadi, eng yaxshi yuborish vaqtini tanlaydi, sarlavhalarni sinaydi, kim ochmaganini ko'rib qayta yuboradi.",
            "Email hali ham eng yuqori ROI beruvchi kanallardan — chunki to'g'ridan-to'g'ri va shaxsiy."
          ],
          tekshiruv: ["Drip-kampaniya nima?", "AI email'da nima qiladi?", "Nega email kuchli kanal?"]
        },
        {
          n: 58, icon: "pencil", type: "practice",
          title: "Amaliyot — email kampaniyasini sozlash",
          maqsad: "Oddiy 3 bosqichli email zanjiri yaratish.",
          amaliyot: [
            "Yangi obunachi uchun 3 ta email yozing (AI bilan): 1-email: xush kelibsiz + brend tanishtiruvi; 2-email: foydali maslahat yoki qiymat; 3-email: taklif/chegirma.",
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
            "Tavsiya tizimi — \"buni olganlar buni ham oldi\" (Amazon, Netflix kabi). AI mijoz xatti-harakatiga qarab mos mahsulotni ko'rsatadi.",
            "Adaptive personalization — bundan kuchliroq: sayt o'zi har bir tashrif buyuruvchiga moslashadi — boshqa mahsulot, boshqa banner, boshqa chaqiruv. Real vaqtda, mijoz xulqiga qarab.",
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
      id: 4,
      title: "MODUL 4 — Reklama, ma'lumot va ilg'or yo'nalishlar",
      range: "61–80",
      accent: "cyan",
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
            "RTB (real vaqtdagi auktsion) — programmaticning yuragi. Siz sahifani ochganingizda, soniyaning ulushida orqada auktsion bo'lib o'tadi: bir nechta reklamachi sizga reklama ko'rsatish uchun raqobatlashadi, eng yuqori taklif bergani g'olib bo'ladi.",
            "Bu hammasi siz sezmasdan, ~100 millisekundda bo'ladi. AI har bir reklamachi nomidan \"bu ko'rsatuv qancha turadi?\" deb qaror qiladi."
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
            "Odamlar endi Google'da emas, ChatGPT, Gemini kabi AI chatlarda qidiradi. 2026 yilda reklama ham shu chatlar ichiga kirdi — masalan OpenAI ChatGPTda reklama joriy qildi.",
            "Nega muhim: chatbot reklamalari qimmatli, chunki foydalanuvchi niyatini ochiq aytadi (\"menga arzon noutbuk kerak\"). Demak, reklama aynan kerakli paytda chiqadi.",
            "Lekin: bu ishonchni buzishi ham mumkin — odamlar organik va pulli tavsiyalarni farqlay olishi kerak."
          ],
          tekshiruv: ["Odamlar endi qayerda qidiradi?", "Nega chatbot reklamalari qimmatli?", "Qanday xavf bor?"]
        },
        {
          n: 65, icon: "robot", type: "lesson",
          title: "GEO / AEO nima",
          maqsad: "AI qidiruvda topilish uchun yangi optimallashtirishni bilish.",
          mazmun: [
            "Avval SEO bor edi — Google'da yuqori chiqish. Endi GEO/AEO (Generative/Answer Engine Optimization) bor — AI javoblarida brendingiz manba sifatida keltirilishi.",
            "Sabab: AI chat foydalanuvchiga to'g'ridan-to'g'ri javob beradi, u saytga bormaydi (\"zero-click\"). Maqsad — sayt 3-o'rinda chiqishi emas, balki AI o'z javobida sizni eslatishi.",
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
            "Odamlar tobora ko'proq ovoz bilan qidiradi (telefon, kolonkalar, mashina). Ovozli qidiruv yozma qidiruvdan farq qiladi: odamlar to'liq, tabiiy savol beradi (\"yaqin atrofda ochiq qahvaxona qayerda?\"), javob qisqa va aniq bo'lishi kerak.",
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
            "CDP — barcha mijoz ma'lumotini bitta joyga yig'uvchi platforma: har bir mijozning to'liq \"surati\" (kim, nima oldi, qachon faol). Shu asosda AI aniq personalizatsiya qiladi.",
            "Qoida: o'z ma'lumotingizni to'plang va asrab-avaylang — u sizning raqobat ustunligingiz."
          ],
          tekshiruv: ["First-party data nima?", "Nega u qimmatli?", "CDP nima qiladi?"]
        },
        {
          n: 69, icon: "shield", type: "lesson",
          title: "Maxfiylik va privacy-first marketing",
          maqsad: "Ma'lumotni qonuniy va axloqiy ishlatishni bilish.",
          mazmun: [
            "Mijoz ma'lumoti kuch beradi — lekin mas'uliyat ham. Qonunlar (GDPR kabi) va mijoz ishonchi shuni talab qiladi: <b>Rozilik</b> (ma'lumot to'plashdan oldin ruxsat so'rang), <b>Shaffoflik</b> (nimani, nega yig'ayotganingizni ayting), <b>Himoya</b> (ma'lumotni xavfsiz saqlang).",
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
            "Foydasi: g'oyani real mijozlarga ko'rsatishdan oldin sinab ko'rasiz. Masalan: \"Bu reklama 30 yoshli onaga yoqadimi?\" Maxfiylik buzilmaydi, tez va arzon.",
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
            "Foydasi: muammoni tez sezasiz (salbiy to'lqin boshlanishida), mijoz nimani yoqtirishini bilasiz, raqobatchini kuzatasiz."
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
            "Murakkab marketingda bitta agent emas, ko'p agent birga ishlaydi. Har biri o'z vazifasini bajaradi: biri kontent, biri auditoriya, biri media sotib olish, biri hisobot.",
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
            "Mashina-mijoz — odam o'rniga uning AI assistenti xarid qiladi. Misol: foydalanuvchi \"uy uchun kerakli narsalarni buyurtma qil\" deydi — assistent o'zi provayderni tanlaydi va sotib oladi.",
            "Bu marketing uchun katta o'zgarish: endi siz odamni emas, AIni ishontirishingiz kerak. AI nimaga qarab tanlaydi? Aniq ma'lumot, ishonchli sharhlar, tuzilgan narx/xizmat ma'lumotiga.",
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
            "Foydasi: mijoz mahsulotni \"sinab\" ko'radi → ishonch ortadi → konversiya oshadi. AR try-on konversiyani sezilarli oshirishi tadqiqotlarda ko'rsatilgan."
          ],
          tekshiruv: ["\"Phygital\" nima?", "Misol ayting.", "Nega konversiyani oshiradi?"]
        },
        {
          n: 78, icon: "lock", type: "lesson",
          title: "Boshqaruv, etika va brend xavfsizligi (governance)",
          maqsad: "AI marketingni mas'uliyat bilan boshqarishni bilish.",
          mazmun: [
            "AI tez va kuchli — lekin nazoratsiz xavfli. Governance — qoidalar va nazorat tizimi: <b>Brend ovozi qoidalari</b> (AI noto'g'ri ohangda gapirmasin), <b>Faktlarni tekshirish</b> (AI \"to'qib\" qo'ymasin), <b>Muvofiqlik</b> (qonun va maxfiylik), <b>Brend xavfsizligi</b> (reklama noto'g'ri joyda chiqmasin).",
            "2026 yilda ko'p kompaniya kontent yaratishga ko'p, nazoratga kam sarflaydi — bu xato. Inson nazorati har doim shart: AI bajaradi, inson javobgar."
          ],
          tekshiruv: ["Governance nima?", "2 ta nazorat turini ayting.", "Kim javobgar — AImi yoki inson?"]
        },
        {
          n: 79, icon: "graduation", type: "practice",
          title: "Boshqalarga o'rgatish — dars va prezentatsiya metodikasi",
          maqsad: "O'rganganingizni boshqalarga samarali o'rgatishni bilish.",
          mazmun: [
            "Bilimni o'rgatish — uni mustahkamlashning eng kuchli yo'li. Yaxshi dars beraman desangiz: <b>Soddadan murakkabga</b> (avval asos, keyin tafsilot), <b>Misol va o'xshatish</b> (\"AI klaviatura kabi keyingi so'zni taxmin qiladi\"), <b>Amaliyot</b> (o'quvchi o'zi qilib ko'rsin), <b>Tekshiruv</b> (savol-javob, 85 ball qoidasi), <b>Takrorlash</b> (asosiy g'oyani turli yo'l bilan ayting)."
          ],
          amaliyot: [
            "Bitta mavzuni tanlab (masalan \"prompt yozish\"), 5 daqiqalik mini-dars rejasini tuzing: kirish → tushuntirish → misol → mashq → tekshiruv."
          ],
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
};
