const questions = [
    {
        question: "1. Bugün modun neye açık?",
        options: [
            "Kafamı dinleyip huzur bulacağım, beni yormayacak bir şeye.",
            "Saf sürükleyicilik; tempolu olsun, hiç sıkmasın.",
            "Duygusu yüksek, 'gerçekten dokundu' dedirten kaliteli dram.",
            "Gizem/Beyin yakan türden; plot twist olsun.",
            "Görsel şölen; başka alemlere götürsün, prodüksiyon yüksek.",
            "Çerezlik, kafa dağıtmalı, modumu yükseltecek eğlenceli şey."
        ]
    },
    {
        question: "2. Nasıl bir mekanda / ortamda geçsin?",
        options: [
            "Küçük, samimi, sessiz ve minimalist mekanlarda.",
            "Aksiyonun, takibin ve hareketin bol olduğu sokaklarda.",
            "Yağmurlu, kasvetli veya nostaljik bir ortamda.",
            "Karanlık, tekinsiz, 'burada bir iş var' dedirten mekanlarda.",
            "Uzayda, gelecekte veya tamamen fantastik bir dünyada.",
            "Renkli, kalabalık, parti veya tatil havasındaki yerlerde."
        ]
    },
    {
        question: "3. İzledikten sonra verdiğin zamana değdi mi kararı neye bağlı?",
        options: [
            "Bana huzur verip içimi yatıştırdıysa.",
            "Heyecandan oturduğum yerde kilitlediyse.",
            "Karakterle bağ kurdurup hikayesiyle etkilediyse.",
            "'Yok artık, bunu hiç beklemiyordum' dedirttiyse.",
            "Atmosferi ve dünyasıyla gözümü doyurduysa.",
            "Yüzümü güldürüp günün stresini sıfırladıysa."
        ]
    },
    {
        question: "4. Ekran karşısında kesinlikle neyle karşılaşmak istemezsin?",
        options: [
            "Kuru kalabalık ve gürültü istemem; samimi olsun.",
            "Sıkılmak istemem; temposu düşmesin.",
            "Yüzeysel bir hikaye istemem; sığ kalmasın.",
            "Mantık hatalarıyla dolu ucuz bir senaryo istemem.",
            "Sıradan, baştan savma bir dünya istemem.",
            "Zorlama numaralar istemem; bayık dram olmasın."
        ]
    },
    {
        question: "5. Filmin akış ritmi nasıl olsun?",
        options: [
            "Acelesi olmasın; ağır ve sindire sindire ilerlesin.",
            "Karakter odaklı gitsin; detaylar ön planda olsun.",
            "Sakin başlasın, olayın içine beni yavaşça çeksin.",
            "Doğrudan konuya girsin, hiç vakit kaybettirmesin.",
            "Merak temposu hiç düşmesin, olaylar peş peşe gelsin.",
            "Yoğun ve hareketli olsun, tek oturuşta bitsin."
        ]
    },
    {
        question: "6. Zaman ruhu / Çıkış dönemi tercihin ne?",
        options: [
            "80'ler - 90'lar analog hissi; eski usül sinema dokusu.",
            "Sinema tarihine geçmiş, kült ve zamansız bir klasik.",
            "Eski dönemlerin o abartısız, bağımsız film havası.",
            "Günümüz sineması; yüksek çözünürlük ve keskin görsellik.",
            "Son dönemin popüler, taze ve yeni nesil işleri.",
            "Yakın zamanda çıkmış, modern ve güncel bir yapım."
        ]
    }
];

// 24 KOMBİNASYONLU MATRİS (6 Tür x 2 Ritim x 2 Dönem)
const movieDatabase = {
    // --- TÜR 1: HUZUR / DİNGİN ---
    "T1_KA_D1": [
        { title: "Paterson", genre: "Huzur / Dram", era: "Klasik Dokulu", desc: "Bir otobüs şoförünün gündelik, dingin ve şiirsel hayat hikayesi." },
        { title: "The Straight Story", genre: "Sakin / Yol", era: "Nostaljik", desc: "Çim biçme makinesiyle yola çıkan yaşlı bir adamın içinizi ısıtacak hikayesi." },
        { title: "Local Hero", genre: "Sakin / Komedi", era: "80'ler", desc: "İskoç kasabasında geçen huzurlu ve samimi bir atmosfer filmi." }
    ],
    "T1_KA_D2": [
        { title: "Perfect Days", genre: "Huzur / Drama", era: "Modern", desc: "Tokyo'da tuvalet temizlikçisi olan Hirayama'nın müzik ve kitaplarla dolu dingin yaşamı." },
        { title: "Drive My Car", genre: "Dram / Sanat", era: "Güncel", desc: "Duygusal derinliği yüksek, kayıplar ve kabulleniş üzerine huzurlu bir yolculuk." },
        { title: "Columbus", genre: "Mimari / Dram", era: "Modern", desc: "Sakin mekanlar ve içten diyaloglarla dolu huzur veren bir yapım." }
    ],
    "T1_KB_D1": [
        { title: "Amélie", genre: "Romantik / Komedi", era: "Nostaljik", desc: "Paris sokaklarında başkalarını mutlu etmeye çalışan sevimli Amélie'nin dünyası." },
        { title: "Before Sunrise", genre: "Romantik / Diyalog", era: "90'lar", desc: "Viyana'da tek bir gecede geçen, tıkır tıkır işleyen harika bir tanışma hikayesi." }
    ],
    "T1_KB_D2": [
        { title: "The Grand Budapest Hotel", genre: "Komedi / Macera", era: "Modern", desc: "Rengarenk, tempolu ve göz alıcı bir otel macerası." },
        { title: "La La Land", genre: "Müzikal / Dram", era: "Güncel", desc: "Ritim ve hayallerle dolu, görsel şölen sunan modern bir klasik." }
    ],

    // --- TÜR 2: AKSİYON / SÜRÜKLEYİCİ ---
    "T2_KA_D1": [
        { title: "Heat", genre: "Suç / Aksiyon", era: "90'lar Klasik", desc: "Ağır ağır tırmanan gerilimi ve efsanevi soygun sahnesiyle unutulmaz bir başyapıt." },
        { title: "Ronin", genre: "Gerilim / Takip", era: "Analog", desc: "Stratejik hamleler ve gerçekçi araba takipleriyle dolu eski usül aksiyon." }
    ],
    "T2_KA_D2": [
        { title: "Sicario", genre: "Gerilim / Suç", era: "Modern", desc: "Sınır kasabasındaki kartel operasyonlarının yavaş ama nefes kesici gerilimi." },
        { title: "The Batman", genre: "Polisiye / Aksiyon", era: "Güncel", desc: "Karanlık, ağır temposuna rağmen atmosferiyle kilitleyen bir dedektiflik hikayesi." }
    ],
    "T2_KB_D1": [
        { title: "Die Hard", genre: "Aksiyon / Gerilim", era: "80'ler Kült", desc: "Bir gökdelende teröristlere karşı tek başına savaşan John McClane'in efsane macerası." },
        { title: "Terminator 2", genre: "Bilim Kurgu / Aksiyon", era: "90'lar", desc: "Dur durak bilmeyen kovalamacasıyla sinema tarihinin en iyi aksiyonu." }
    ],
    "T2_KB_D2": [
        { title: "Mad Max: Fury Road", genre: "Aksiyon / Çöl", era: "Modern", desc: "Nefes kesen temposuyla çölün ortasında duraksız bir kaçış mücadelesi." },
        { title: "John Wick", genre: "Aksiyon / İntikam", era: "Güncel", desc: "Kesintisiz koreografileri ve yüksek temposuyla modern intikam hikayesi." }
    ],

    // --- TÜR 3: DRAM ---
    "T3_KA_D1": [
        { title: "Dead Poets Society", genre: "Dram / İlham", era: "Klasik", desc: "Sıradışı bir edebiyat öğretmeninin öğrencilerine hayatı öğretme çabası." },
        { title: "Good Will Hunting", genre: "Dram / Psikoloji", era: "90'lar", desc: "Deha bir temizlikçinin içsel çatışmaları ve terapi yolculuğu." }
    ],
    "T3_KA_D2": [
        { title: "Manchester by the Sea", genre: "Dram / Duygusal", era: "Modern", desc: "Geçmişin yükleriyle baş etmeye çalışan bir adamın sarsıcı ve gerçekçi öyküsü." },
        { title: "The Whale", genre: "Dram / Odak", era: "Güncel", desc: "Tek odada geçen, vicdan ve pişmanlık dolu derin bir oyunculuk performansı." }
    ],
    "T3_KB_D1": [
        { title: "The Shawshank Redemption", genre: "Dram / İntikam", era: "90'lar Efsane", desc: "Haksız yere hapse düşen Andy'nin umut dolu ve akıcı hapishane hikayesi." },
        { title: "Forrest Gump", genre: "Dram / Hayat", era: "Klasik", desc: "Forrest'ın saf kalbiyle Amerikan tarihine damga vuran hızlı ve duygusal yolculuğu." }
    ],
    "T3_KB_D2": [
        { title: "Whiplash", genre: "Dram / Müzik", era: "Modern", desc: "Hırs ve mükemmelliyetçilik uğruna sınırları zorlayan genç bir davulcunun hikayesi." },
        { title: "Oppenheimer", genre: "Biyografi / Dram", era: "Güncel", desc: "Atom bombasının yapılış sürecindeki vicdani ve siyasi gerilimli tempolu dram." }
    ],

    // --- TÜR 4: GİZEM / BEYİN YAKAN ---
    "T4_KA_D1": [
        { title: "Se7en", genre: "Gizem / Polisiye", era: "90'lar Kasvet", desc: "Yedi ölümcül günahı işleyen bir seri katilin peşindeki iki dedektif." },
        { title: "The Silence of the Lambs", genre: "Psikolojik Gerilim", era: "Klasik", desc: "Zeki bir seri katilden yardım alarak başka bir katili yakalama mücadelesi." },
        { title: "Zodiac", genre: "Gizem / Polisiye", era: "Kasvetli", desc: "Ağır ilerleyen, takıntı haline gelmiş gerçek bir seri katil soruşturması." }
    ],
    "T4_KA_D2": [
        { title: "Arrival", genre: "Bilim Kurgu / Gizem", era: "Modern", desc: "Dünyaya gelen uzaylıların dilini çözmeye çalışan bir dilbilimcinin zihin açıcı öyküsü." },
        { title: "Annihilation", genre: "Bilim Kurgu / Gizem", era: "Modern", desc: "Gizemli bir karantina bölgesini inceleyen bilim ekibinin zihin zorlayan keşfi." },
        { title: "Ex Machina", genre: "Bilim Kurgu / Gerilim", era: "Modern", desc: "Yapay zekanın sınırlarını ve insan bilincini sorgulatan sessiz ve derin bir gerilim." }
    ],
    "T4_KB_D1": [
        { title: "Fight Club", genre: "Psikolojik / Gizem", era: "90'lar Kült", desc: "Uykusuzluk çeken bir adamın hayatını değiştiren gizemli Tyler Durden." },
        { title: "The Usual Suspects", genre: "Suç / Plot Twist", era: "90'lar", desc: "Sorgu odasında anlatılan ve son saniyesine kadar zekice kurgulanmış bir soygun." }
    ],
    "T4_KB_D2": [
        { title: "Inception", genre: "Bilim Kurgu / Aksiyon", era: "Modern", desc: "Rüyaların içine girerek fikir çalma ve yerleştirme operasyonu." },
        { title: "Shutter Island", genre: "Gizem / Gerilim", era: "Modern Klasik", desc: "Akıl hastanesindeki kayıp bir hastayı araştırmaya giden dedektifin sarsıcı hikayesi." },
        { title: "Coherence", genre: "Bilim Kurgu / Gizem", era: "Modern", desc: "Bir akşam yemeğinde geçen, gerçeklik algısını altüst eden tempolu bir beyin fırtınası." }
    ],

    // --- TÜR 5: GÖRSEL ŞÖLEN / FANTASTİK ---
    "T5_KA_D1": [
        { title: "2001: A Space Odyssey", genre: "Bilim Kurgu / Atmosfer", era: "Kült Klasik", desc: "İnsanlığın doğuşundan uzayın derinliklerine uzanan felsefi görsel şölen." },
        { title: "Blade Runner", genre: "Cyberpunk / Gizem", era: "80'ler", desc: "Yağmurlu ve neonsu yapay insan avıyla büyüleyici bir gelecek tasviri." }
    ],
    "T5_KA_D2": [
        { title: "Dune: Part Two", genre: "Bilim Kurgu / Epik", era: "Güncel", desc: "Çöl gezegenindeki devasa savaşlar, prodüksiyon ve muazzam ses tasarımı." },
        { title: "Interstellar", genre: "Bilim Kurgu / Uzay", era: "Modern", desc: "İnsanlığın kurtuluşu için karadeliklere uzanan görsel ve duygusal yolculuk." },
        { title: "Blade Runner 2049", genre: "Cyberpunk / Epik", era: "Modern", desc: "Muazzam sinematografisi ve atmosferiyle görsel bir başyapıt." }
    ],
    "T5_KB_D1": [
        { title: "The Lord of the Rings", genre: "Fantastik / Epik", era: "2000'ler Klasik", desc: "Orta Dünya'nın kaderini belirleyecek efsanevi yüzük macerası." },
        { title: "The Matrix", genre: "Bilim Kurgu / Aksiyon", era: "90'lar", desc: "Gerçekliğin bir simülasyon olduğunu keşfeden Neo'nun ikonik mücadelesi." }
    ],
    "T5_KB_D2": [
        { title: "Avatar: The Way of Water", genre: "Fantastik / Görsel", era: "Güncel", desc: "Pandora'nın okyanus dünyasında nefes kesen görsel ve akıcı bir deneyim." },
        { title: "Spider-Man: Into the Spider-Verse", genre: "Animasyon / Aksiyon", era: "Modern", desc: "Çizgi roman estetiğinde devrim yaratan tempolu bir paralellik macerası." }
    ],

    // --- TÜR 6: EĞLENCELİ ---
    "T6_KA_D1": [
        { title: "The Big Lebowski", genre: "Komedi / Absürt", era: "90'lar Kült", desc: "Halı çalınan rahat adam 'The Dude'un komik ve saçma olaylar silsilesi." },
        { title: "Groundhog Day", genre: "Komedi / Zaman Loop", era: "90'lar", desc: "Aynı günü tekrar tekrar yaşamak zorunda kalan kibirli bir spikerin hikayesi." }
    ],
    "T6_KA_D2": [
        { title: "The Banshees of Inisherin", genre: "Kara Komedi / Dram", era: "Güncel", desc: "Bir adada birdenbire biten arkadaşlığın absürt ve düşündürücü sonuçları." },
        { title: "Little Miss Sunshine", genre: "Komedi / Yol", era: "Modern", desc: "Sarı bir minibüsle güzellik yarışmasına giden tuhaf bir ailenin tatlı hikayesi." }
    ],
    "T6_KB_D1": [
        { title: "Back to the Future", genre: "Macera / Komedi", era: "80'ler Klasik", desc: "DeLorean ile zamanda yolculuk yapan Marty McFly'ın eğlenceli macerası." },
        { title: "Pulp Fiction", genre: "Suç / Kara Humor", era: "90'lar", desc: "Birbirine bağlanan absürt ve eğlenceli suç hikayeleri." }
    ],
    "T6_KB_D2": [
        { title: "Everything Everywhere All at Once", genre: "Aksiyon / Absürt", era: "Güncel", desc: "Multiverse karmaşasında vergi ödemeye çalışan bir kadının çılgın ve eğlenceli mücadelesi." },
        { title: "Knives Out", genre: "Polisiye / Komedi", era: "Modern", desc: "Zengin bir aile içi cinayeti çözen eğlenceli ve kıvrak zekalı bir dedektiflik filmi." }
    ]
};

let currentQuestion = 0;
let userAnswers = [];
let currentMoviePool = [];
let currentMovieIndex = 0;

function startQuiz() {
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-card").classList.remove("hidden");
    currentQuestion = 0;
    userAnswers = [];
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestion];
    document.getElementById("question-number").innerText = `SORU ${currentQuestion + 1} / ${questions.length}`;
    document.getElementById("question-text").innerText = q.question;
    document.getElementById("progress").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = opt;
        btn.onclick = () => selectOption(index + 1);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(optionIndex) {
    userAnswers.push(optionIndex);
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        calculateResult();
    }
}

function calculateResult() {
    document.getElementById("quiz-card").classList.add("hidden");
    document.getElementById("result-card").classList.remove("hidden");

    // Seçimlerin 24'lü Matris Koduna Dönüştürülmesi
    const genreChoice = "T" + userAnswers[0];
    const paceChoice = userAnswers[4] <= 3 ? "KA" : "KB";
    const eraChoice = userAnswers[5] <= 3 ? "D1" : "D2";

    const matrixKey = `${genreChoice}_${paceChoice}_${eraChoice}`;

    currentMoviePool = movieDatabase[matrixKey] || movieDatabase["T4_KA_D2"];
    currentMovieIndex = 0;
    displayMovie();
}

function displayMovie() {
    const movie = currentMoviePool[currentMovieIndex];
    document.getElementById("recommended-movie").innerText = movie.title;
    document.getElementById("movie-genre").innerText = movie.genre;
    document.getElementById("movie-era").innerText = movie.era;
    document.getElementById("movie-desc").innerText = movie.desc;
}

function getAlternativeMovie() {
    if (currentMoviePool.length > 1) {
        currentMovieIndex = (currentMovieIndex + 1) % currentMoviePool.length;
    }
    displayMovie();
}

function restartQuiz() {
    document.getElementById("result-card").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");
}

function changeUserName() {
    const newName = prompt("İsminizi girin:", "Film Sever");
    if (newName && newName.trim() !== "") {
        document.getElementById("user-name").innerText = newName;
        document.getElementById("user-avatar").innerText = newName.charAt(0).toUpperCase();
    }
}