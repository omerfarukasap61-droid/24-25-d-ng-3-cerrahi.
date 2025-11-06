
// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (3. Döngü Sınavı - 100 Soru)
const questions = [
    {
        question: "1-Aşağıdaki yerleşim tiplerinden hangileri apandiks'e ait değildir?",
        options: [
            "Subdiafragmatik",
            "Paraileal",
            "Subçekal",
            "Retroçekal",
            "Paraçekal"
        ],
        correctAnswer: "Subdiafragmatik"
    },
    {
        question: "2-Aşağıdaki akut karın tablosu nedenlerinden hangisi akut apandisitin ayırıcı tanısında dikkate alınmaz?",
        options: [
            "Sigmoid kolon volvulusu",
            "Ektopik gebelik",
            "Diyabetik ketoasidoz",
            "Crohn hastalığı",
            "Peptik ülser perforasyonu"
        ],
        correctAnswer: "Sigmoid kolon volvulusu"
    },
    {
        question: "3-Aşağıdaki tedavilerden hangisi hepatolitiazis olgularında etkin değildir?",
        options: [
            "Kolesistektomi",
            "Perkütan transhepatik drenaj kateterinin etkilenen intrahepatik kanala konularak kimyasal ajanlarla taşların eritilmesi",
            "Etkilenen karaciğer lobunun, sektörün veya segmentinin rezeksiyonu",
            "Her iki karaciğer lobuna ait safra yollarının etkilenmesi durumunda karaciğer nakli",
            "Ekstrahepatik safra kanallarının deforme olduğu \"koledokolitiazisin eşlik ettiği\" hepatolitiazis vakalarında ekstrahepatik safra yolları da eksize edilmeli, uygulanacak rezeksiyon tipine hepatikojejunostomi eklenmelidir"
        ],
        correctAnswer: "Kolesistektomi"
    },
    {
        question: "4-Bismuth-Corlette sınıflandırılması aşağıdaki hangi tümör tipi için kullanılmaktadır?",
        options: [
            "Perihiler kolanjiokarsinom",
            "Intrahepatik kolanjiokarsinom",
            "Apandiks tümörleri",
            "Safra kesesi tümörleri",
            "Pankreas tümörleri"
        ],
        correctAnswer: "Perihiler kolanjiokarsinom"
    },
    {
        question: "5-Hatanede yatan hastalarda hiperkalseminin en sık nedeni aşağıdakilerden hangisidir?",
        options: [
            "Malignite",
            "Akut böbrek yetmezliği",
            "Sarkoidoz",
            "Paratiroid kanseri",
            "Paratiroid adenomu"
        ],
        correctAnswer: "Malignite"
    },
    {
        question: "6-Hiperkalsemiye bağlı olarak aşağıdakilerden hangisinin görülmesi beklenmez?",
        options: [
            "Tetani",
            "Hipertansiyon",
            "Kabızlık",
            "Nefrolitiazis",
            "Poliüri"
        ],
        correctAnswer: "Tetani"
    },
    {
        question: "7-Hangi fizik muayene bulgusu akut kolesistitte inspirasyonla artan sağ üst kadran palpasyon ağrısını gösterir?",
        options: [
            "Murphy",
            "Rovsing",
            "Mc Burney",
            "Psoas",
            "Cullen"
        ],
        correctAnswer: "Murphy"
    },
    {
        question: "8-Jejunumla ilgili patolojilerde visseral ağrı aşağıdaki lokalizasyonlardan hangisinde hissedilmektedir?",
        options: [
            "Periumblikal",
            "Epigastrium",
            "Hipogastrium",
            "Sağ hipokondrium",
            "Sol hipokondrium"
        ],
        correctAnswer: "Periumblikal"
    },
    {
        question: "9-Kan değerlerinde hipertiroidi saptanan hastada tiroit bezi ve nodüllerin fonksiyonel durumunu belirlemek amacıyla istenen görüntüleme yöntemi hangisidir?",
        options: [
            "Sintigrafi",
            "MR",
            "BT",
            "Usg",
            "Elastografi"
        ],
        correctAnswer: "Sintigrafi"
    },
    {
        question: "10-I-Ekstravasküler hemoliz\nII-Koledokolitiazis\nIII-Pankreas başı kanseri\nIV-Intravasküler hemoliz\nV- Primer sklerozan kolanjit\nDirekt bilirübin yüksekliği ile seyreden durumların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "II-III-V",
            "I-II-III-IV-V",
            "I-II-III-V",
            "II-III-IV-V",
            "I-II-III"
        ],
        correctAnswer: "II-III-V"
    },
    {
        question: "11-Safra yolu obstrüksiyonu durumlarında hem tanısal hem de tedavi edici olan en az invaziv yöntem hangisidir?",
        options: [
            "ERCP",
            "MRCP",
            "Perkütan bilier drenaj",
            "Laparotomi ile kolesistektomi, koledokotomi ve T-Tüp",
            "Laparotomi ile kolesistektomi + koledokoduodenostomi"
        ],
        correctAnswer: "ERCP"
    },
    {
        question: "12-Kist hidatik ile ilgili aşağıda verilen seçeneklerden hangisi yanlıştır?",
        options: [
            "Kist hidatik tanısında görüntüleme ve seroloji birlikte kullanılır. Serolojinin negatif olması ekinokokkoz tanısını dışlar ve tanıda kiste sebep olabilen başka nedenlere bizi yönlendirir",
            "Kist hidatikte klinik, kist sayısı ve yerleşimine bağlıdır. Çoğunlukla asemptomatiktir. Küçük olanlarda semptom beklenmezken büyük olanlar komşu organlarda bası etkisi oluşturabilir",
            "Kist hidatik etkeni Echinococcus granulosus'tur",
            "Kist hidatikte daha çok kırsal döngü önem taşır",
            "Echinococcus granulosus'un neden olduğu kistlerin %50-70'i karaciğerdedir. İkinci sıklıkta akciğerlerde kist gözükür"
        ],
        correctAnswer: "Kist hidatik tanısında görüntüleme ve seroloji birlikte kullanılır. Serolojinin negatif olması ekinokokkoz tanısını dışlar ve tanıda kiste sebep olabilen başka nedenlere bizi yönlendirir"
    },
    {
        question: "13-Karaciğerde en sık görülen benign solid tümör aşağıdakilerden hangisidir?",
        options: [
            "Hemanjiom",
            "Adenom",
            "Fokal nodüler hiperplazi",
            "Hamartom",
            "Nöroendokrin tümör"
        ],
        correctAnswer: "Hemanjiom"
    },
    {
        question: "14-I- Adezyon\nII- Ince barsak tümörleri\nIII- Internal herniasyon\nIV- Volvulus\nV-Inkarsere femoral herni\nYukarıdakilerden ileusa sebep olanların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "I-II-III-IV-V",
            "I-II-III",
            "I-II-IV",
            "I-III-IV-V",
            "I-II-III-V"
        ],
        correctAnswer: "I-II-III-IV-V"
    },
    {
        question: "15-Herhangi bir anastomoz uygulanmadan gerçekleştirilen obezite cerrahisi tekniği aşağıdakilerden hangisidir?",
        options: [
            "Laparoskopik sleeve gastrektomi",
            "Laparoskopik Roux-en-Y Gastrik bypass (RYGB)",
            "Laparoskopik mini-gastrik bypass",
            "Laparoskopik biliyopankreatik diversiyon (BPD) ve Duodenal Switch (DS)",
            "Laparoskopik SADI-S (Single Anastomosis Duodeno-Ileal by-pass)"
        ],
        correctAnswer: "Laparoskopik sleeve gastrektomi"
    },
    {
        question: "16-54 yaşında viral hepatit nedeniyle takipli hastada hepatoselüler karsinom gelişmesi nedeniyle karaciğer nakli öneriliyor... Yapılan bu nakille ilgili aşağıdaki seçeneklerden hangisi doğrudur?",
        options: [
            "Ortotopik, allojenik transpantasyon uygulanmıştır",
            "Ortotopik, ototransplantasyon uygulanmıştır",
            "Heterotopik, allojenik transpantasyon uygulanmıştır.",
            "Heterotopik, ototransplantasyon uygulanmıştır",
            "Heterotopik, singenetik transplantasyon uygulanmıştır"
        ],
        correctAnswer: "Ortotopik, allojenik transpantasyon uygulanmıştır"
    },
    {
        question: "17-\"En sık doğum sonrası (ilk birkaç haftasında) görülür. Meme ucu fissürü ve süt stazı retrograd bakteriyel enfeksiyona neden olur. Sıcak kompres uygulaması ve antibiyotikler çoğunlukla tedavide yeterli olur.\" Tarif edilen özellikler aşağıdaki hastalıklardan hangisine aittir?",
        options: [
            "Puerperal mastit",
            "Meme apsesi",
            "Periduktal Mastit",
            "Granülomatöz mastit",
            "Hidradenitis supurativa"
        ],
        correctAnswer: "Puerperal mastit"
    },
    {
        question: "18-Aşağıdakilerden hangisi meme kanseri çeşitlerinden değildir?",
        options: [
            "Fibroadenom",
            "Lenfoma",
            "Sarkom",
            "Nöroendokrin kanser",
            "Malign adenoepitelyoma"
        ],
        correctAnswer: "Fibroadenom"
    },
    {
        question: "19-Tarama amaçlı çekilen mamografisi BIRADS 1 olarak bildirilen hasta için aşağıdakilerden hangisi doğrudur?",
        options: [
            "Negatif demektir. Yıllık mamografi ile takibe devam edilir.",
            "Yaklaşık % 2'lik malignite ihtimali vardır. Oran düşük olmakla beraber biyopsi alınması için yönlendirilir",
            "Malignite şüphesinin kuvvetli olduğunu gösterir. Biyopsi alınması için yönlendirilir",
            "Yetersiz tetkik demektir. İleri merkezde mamografi konsülte edilmeli yada meme ultrasonografi ile desteklenmelidir",
            "Malignite ihtimali yoktur ancak yakın takip gerektiren benign lezyonlar mevcuttur. Ultrasonografi ile desteklenmeli, 4-6 ay sonra ultrasonografi ve yıllık mamografi ile takip edilmelidir"
        ],
        correctAnswer: "Negatif demektir. Yıllık mamografi ile takibe devam edilir."
    },
    {
        question: "20-Aşağıda inguinal bölge fıtıkları ile ilgili verilen bilgilerden yanlış olan seçenek hangisidir?",
        options: [
            "Kadınlarda en sık gözüken kasık fıtığı femoral heridir",
            "Femoral herni femoral kanaldan çıkar ve uyluğun ön iç kısmında görülür",
            "Femoral herniler kadınlarda erkeklere göre daha sık gözükür",
            "Femoral hernilerde inkarserasyon ve strangulasyon daha sık gözükür",
            "Apandiksin inguinal herni kesesi içinde yer aldığı fıtık türünün ismi Amyand hernisidir"
        ],
        correctAnswer: "Kadınlarda en sık gözüken kasık fıtığı femoral heridir"
    },
    {
        question: "21-Aşağıdaki organ nakillerinden hangisinin greft sağkalım oranı en düşüktür?",
        options: [
            "Ince barsak nakli",
            "İzole pankreas nakli",
            "Pankreas Böbrek nakli",
            "Böbrek nakli",
            "Karaciğer nakli"
        ],
        correctAnswer: "Ince barsak nakli"
    },
    {
        question: "22-İleri evre kalın bağırsak kanseri olan hastalarda kanser hücrelerinin karın boşluğunu ve karın boşluğunun içerisinde bulunan organların üzerini kaplayan karın zarını tutmasına ne denir?",
        options: [
            "Peritoneal karsinomatozis",
            "Lokal ileri tümör",
            "Sitoredüksiyon",
            "Sister Mary Joseph nodülü",
            "Krukenberg tümörü"
        ],
        correctAnswer: "Peritoneal karsinomatozis"
    },
    {
        question: "23-I- Kolon ve rektum kanserlerinde klinik genellikle nonspesifiktir...\nII-Kolon ve rektum rezeke edildikten sonra... Hartmann prosedürü olarak isimlendirilir.\nIII- Lokal ileri kolon kanserinde neoadjuvan kemoterapi başlangıç tedavisi olarak tercih edilebilir.\nIV- Rektum kanserlerinde anemi diğer kolorektal kanserlere göre daha sık gözükür.\nV-Internal ve eksternal sfinkteri tutmuş rektum kanserinde APR... neoadjuvan kemoterapiye gerek yoktur.\nKolorektal kanserler ile ilgili... doğru olanların hepsinin bir arada yer aldığı seçenek hangisidir?",
        options: [
            "I-II-III-IV",
            "I-II-V",
            "I-II-III-IV-V",
            "I-II-III",
            "II-IV-V"
        ],
        correctAnswer: "I-II-III-IV"
    },
    {
        question: "24-Anal apse ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "En sık gözüken anal apse iskiorektal apsedir.",
            "Anal apse gelişen hastaların %15-40'ında fistül gelişir",
            "Anal apse acil cerrahi müdahale gerektiren bir durumdur. Apsenin hızlı ve doğru cerrahi teknikle boşaltılması gerekir",
            "Erkek cinsiyette daha sık gözükür",
            "Anüs çevresinde bulunan salgı bezlerinin enfeksiyonundan kaynaklanır"
        ],
        correctAnswer: "En sık gözüken anal apse iskiorektal apsedir."
    },
    {
        question: "25-I-İnternal hemoroid anal kanalın 1/3 proksimal kısmından... gelişir.\nII-Kabızlık, diyare, gebelik, doğum vb durumlar... predispozasyon oluşturan faktörlerdendir\nIII-Hemoroidal hastalıkta kanama parlak kırmızı renkli, genellikle ağrılı...\nIV-Evre 3 hemoroidal hastalıkta hemoroid pakeler sürekli dışarıda ve irreduktabldır.\nV-Hemoroidal hastalıkta tedavinin ana kuralı konstipasyonun... önlenmesidir...\nHemoroidal hastalık ile ilgili... doğru olanların hepsinin bir arada verildiği seçenek hangisidir?",
        options: [
            "II, V",
            "I, II, V",
            "I, II, III, IV, V",
            "II, III, V",
            "II, III, IV, V"
        ],
        correctAnswer: "II, V"
    },
    {
        question: "26-Aşağıdakilerden hangisi herediter mide kanserinde en sık görülen genetik bozukluktur?",
        options: [
            "E-cadherin delesyonu",
            "p53 delesyonu",
            "APC delesyonu",
            "COX-2 amplifikasyonu",
            "C-erb B2 overespresyonu"
        ],
        correctAnswer: "E-cadherin delesyonu"
    },
    {
        question: "27-Aşağıdakilerden hangisi Mide Esas (Chief) hucrelerinden salınır?",
        options: [
            "Pepsinojen",
            "Gastrik asit",
            "Mukus",
            "Gastrin",
            "Intrensek faktör"
        ],
        correctAnswer: "Pepsinojen"
    },
    {
        question: "28-Aşağıdakilerden hangisi Özofagus squamoz hücreli kanseri için risk faktörleri arasında değildir?",
        options: [
            "Obesite",
            "Alkol",
            "Sigara",
            "Tylosis",
            "Akalazya"
        ],
        correctAnswer: "Obesite"
    },
    {
        question: "29-Aşağıdakilerden hangisi özofagusun mide sıvısına artmış maruziyetini göstermede diğerlerinden daha önemlidir?",
        options: [
            "pH metre",
            "Impedans",
            "Özofagus transit sintigrafisi",
            "Özofageal manometre",
            "Endoskopi"
        ],
        correctAnswer: "pH metre"
    },
    {
        question: "30-Aşağıdaki ifadelerden doğru olan ifadeyi işaretleyiniz",
        options: [
            "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için tüm kan tahlillerini istememiz gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için Bilgisayarlı Tomografi çektirmek gerekir",
            "Fizik muayeneye başlarkan önce palpasyon ile başlanır, sonra oskültasyon ve en son inspeksiyon yapılır",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için PET-BT çektirmek gerekir"
        ],
        correctAnswer: "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir"
    },
    {
        question: "31-Dijital rektal muayene ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir",
            "Anal kanalda ele gelen kitle olup olmadığı değerlendirilmelidir",
            "Fekal inkontinans durumlarında anal sfinkterlerdeki kas tonusu değerlendirilmelidir",
            "GİS kanamadan şüphelenilen hastalarda hematokezya ve ya melena olup olmadığı değerlendirilebilir",
            "İşlem öncesi hastaya muayenenin nasıl yapılacağı ve neden yapılacağı konusunda bilgi verilmelidir."
        ],
        correctAnswer: "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir"
    },
    {
        question: "32-Aşağıdaki ifadelerden yanlış olanı işaretleyiniz",
        options: [
            "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir",
            "Pankreas batın içerisinde retroperitoneal yerleşimli bir organımızdır.",
            "Pankreas dokusunun normal anatomik olan bulunması gereken yerin dışında başka bir organ içinde bulunmasına ektopik pankreas denir",
            "Ektopik pankreas en sık mide, duodenum ve ileumda bulunur",
            "Akut pankreatitin en sık nedeni safra yolu taşları ve alkol kullanımıdır"
        ],
        correctAnswer: "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir"
    },
    {
        question: "33-Alt üriner sistem disfonksiyonları ile ilgili yanlış ifadelerin bulunduğu seçenek hangisidir?\nI) İdrarın depolanma fazında, α-1 adrenerjik uyarım...\nII) İdrarın boşaltım fazında, β-2 ve β-3 uyarımın kesilmesi...\nIII) Mesanenin... uyumuna kompliyans denir.\nIV) İdrarın boşaltım fazında parasempatik uyarım detrüsör relaksasyonuna sebep olur\nV) İdrarın depolanma fazında... parasempatik uyarım engellenir.",
        options: [
            "II-IV",
            "I-II-III",
            "II-III-IV",
            "IV-V",
            "I-V"
        ],
        correctAnswer: "II-IV"
    },
    {
        question: "34-Alt üriner sistem disfonksiyonları ile ilgili doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Alt üriner sistem disfonksiyonlarının 1. basamak değerlendirilmesinde ürodinami yer alır.\nII) Kadınlarda demans ve kognitif bozukluklar stres tip üriner inkontinans risk faktörleri içerisinde yer alır.\nIII) Üriner inkontinans tedavisinde artifisiyal üriner sfinkter takılması kadınlarda bir cerrahi tedavi seçeneği değildir.\nIV) Aşırı aktif mesane hastalarında sıkışma tipi idrar kaçırma görülür.\nV) Stres tip idrar kaçırma tedavisinde kegel egzersizlerinin herhangi bir etkisi yoktur.",
        options: [
            "II-IV",
            "I-V",
            "III-IV-V",
            "I-III-V",
            "I-II"
        ],
        correctAnswer: "II-IV"
    },
    {
        question: "35-Üretral kateterizasyonla ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir",
            "Kullanılan kateterlerin boyutları French (Fr) skalası ile belirtilir",
            "Kateterizasyon sırasında direnç varsa zorlanmamalı ve obstrüksiyon seviyesi belirlenmelidir.",
            "Üretra darlığı, zorlu bir üretral kateterizasyon işlemi sonrası gelişebilecek bir komplikasyondur",
            "Üretral kateterizasyon yapılamayan hastalarda, perkütan sistostomi konulması alternatif bir üriner diversiyon metodudur"
        ],
        correctAnswer: "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir"
    },
    {
        question: "36-Hangisi fleksible sistoskop aletinin avantajlarından birisi değildir?",
        options: [
            "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar",
            "Sistoskopun distal ucu 180° ye kadar dönebilir.",
            "Daha az invaziv bir işlem olup hasta konforu daha iyidir.",
            "Yüksek mesane boynunda aletin mesaneye daha kolay geçmesini sağlar.",
            "Mesanenin her alanının iyi değerlendirilebilmesini sağlar."
        ],
        correctAnswer: "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar"
    },
    {
        question: "37-Üriner sistem taş hastalığında aşağıdakilerden hangisi cerrahi endikasyon oluşturmaz?",
        options: [
            "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması",
            "Üriner sistem taşlarına bağlı inatçı kolik ağrı şikayeti",
            "Üriner sistem taşına bağlı piyonefroz ya da ürosepsis riski olması durumu",
            "Üriner sistem taşının yaptığı obstrüksiyona bağlı gelişecek akut böbrek yetmezliği riski durumu",
            "Çapı 27 mm olan üreter taşı olması durumu"
        ],
        correctAnswer: "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması"
    },
    {
        question: "38-Üriner sistem taş hastalığı ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yoktur",
            "Gut hastalığı, malabsorbsiyon, distal renal tübüler asidoz taş oluşumuna yatkınlık yaratan hastalıklardandır",
            "Süpersatürasyon, nükleasyon ve agregasyon taş oluşumu teorileri arasında yer almaktadır.",
            "Magnezyum, sitrat, sülfatlar, pirofosfat taş oluşumu inhibitörleri arasında yer almaktadır.",
            "Kalıtım, cinsiyet ve obezite taş oluşumunda etkili epidemiyolojik faktörlerdir"
        ],
        correctAnswer: "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yoktur"
    },
    {
        question: "39-Doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Unilateral renal agenezi 1/5.000-10.000 doğumda görülür ve erkeklerde daha sıktır.\nII) En sık görülen ektopik böbrek türü at nalı böbrektir.\nIII) Böbrek füzyon anomalilerine iskelet sistemi anomalileri eşlik edebilir.\nIV) Hipospadias cerrahi tedavisinde serbest greftler kullanılmaz.\nV) Epispadias ile birlikte inkontinans görülmez",
        options: [
            "I-III",
            "II-III-IV",
            "I-V",
            "III-IV",
            "IV-V"
        ],
        correctAnswer: "I-III"
    },
    {
        question: "40-At nalı böbrek ile ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir.",
            "Böbrek füzyon anomalileri arasında en sık görülenidir.",
            "Üreteropelvik darlık ve vezikoüretral reflü gibi patolojiler eşlik edebilir.",
            "Obstrüksiyona sebep olarak taş oluşumu, hidronefroz ve hematüri görülebilir",
            "At nalı böbrekte birleşme yerine istmus adı verilir."
        ],
        correctAnswer: "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir."
    },
    {
        question: "41-Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi/hangileri doğrudur?\nI. AFP tüm hastaların %50-70'inde yükselir.\nII. LDH koryokarsinomda yükselmez.\nIII. Serum yarılanma ömrü AFP=5-7 gün, hCG=2-3 gündür\nIV. HCG seminomda yükselebilir.",
        options: [
            "I ve IV",
            "I, II ve IV",
            "I, III ve IV",
            "I ve III",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        question: "42-Prostat kanseri ile ilgili aşağıdakilerden hangisi/hangileri doğrudur?\nI. Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür\nII. Prostat kanserlerinin en sık semptomu ağrısız hematüridir.\nIII. Prostat kanserleri için en önemli risk faktörü yaş ve ırktır",
        options: [
            "I ve III",
            "Yalnız I",
            "I, II ve III",
            "I ve II",
            "II ve III"
        ],
        correctAnswer: "I ve III"
    },
    {
        question: "43-Aşağıdakilerden hangisi/hangileri böbrek tümörleri için doğrudur?\nI. Tüm hastalara cerrahi öncesi iğne biyopsisi ile tanı konulmalıdır.\nII. Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır.\nIII. Wilms tümörü malign karakterli bir tümördür.",
        options: [
            "II ve III",
            "Yalnız I",
            "I ve II",
            "Yalnız II",
            "I, II ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "44-Aşağıdakilerden hangisi/hangileri hematüri ile ilgili doğru bir tanımlamadır?\nI. Hematüri ile gelen her hastada travma öncelikle sorgulanmalıdır.\nII. Hematüriye sıklıkla hemotokezya eşlik eder.\nIII. Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir",
        options: [
            "I ve III",
            "I, II ve III",
            "Yalnız I",
            "Yalnız II",
            "Yalnız III"
        ],
        correctAnswer: "I ve III"
    },
    {
        question: "45-Aşağıdakilerden hangisi ürolojik acillerden biri değildir?",
        options: [
            "Vezikoüreteral reflü",
            "Fournier Gangreni",
            "Priapizm",
            "Parafimozis",
            "Akut üriner retansiyon"
        ],
        correctAnswer: "Vezikoüreteral reflü"
    },
    {
        question: "46-Testis tümörleri ile ilgili aşağıdaki histolojik tiplerden hangisi/hangileri germ hücreli testis tümörü sınıfına girer?\nI. Disgerminom\nII. Koryokarsinom\nIII. Leydig hücreli tümör\nIV. Sertoli hücreli tümör",
        options: [
            "Yalnız II",
            "I ve II",
            "II, III ve IV",
            "I, II, III ve IV",
            "I, III ve IV"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        question: "47-Aşağıdaki önermelerden hangisi/hangileri prostat kanserleri için doğrudur?\nI. Prostatta en sık malign histolojik tip adenokanserdir\nII. Nöroendokrin prostat kanserlerinde serum PSA değeri yükselmeyebilir.\nIII. Günümüzde prostat kanserlerinin çoğu radyoterapi ile tedavi edilmektedir.\nIV. Aktif izlemin prostat kanserinin tedavisinde yeri yoktur.",
        options: [
            "I ve II",
            "Yalnız I",
            "Yalnız II",
            "I, II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "48-Aşağıdakilerden hangisi/hangileri mesane tümörleri ile ilgili olarak doğru bir tanımlamadır?\nI. Schistosoma haematobium enfeksiyonu mesane tümörü gelişimi için bir risk faktörüdür.\nII. En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır.\nIII. En önemli tanısal değerlendirme yöntemi sistoskopidir.\nIV. Tüm hastalarda üst üriner sistem değerlendirilmelidir.",
        options: [
            "I, II, III ve IV",
            "II, III ve IV",
            "II ve III",
            "I, III ve IV",
            "I, II ve III"
        ],
        correctAnswer: "I, II, III ve IV"
    },
    {
        question: "49-Mesane tümörleri ile ilgili aşağıdakilerden hangisi yanlıştır?",
        options: [
            "E.coli enfeksiyonu predispozan faktörlerden biridir.",
            "Hastaların yaklaşık yarısında tütün kullanımı mevcuttur",
            "En sık olarak üreter orifisleri ve trigon çevresinde izlenir",
            "T2 mesane tümörlerinin tedavisinde Radikal sistektomi en uygun seçenektir.",
            "Intravezikal BCG kasa invaze olmayan ürotelyal mesane tümörlerinin tedavisinde kullanılmaktadır"
        ],
        correctAnswer: "E.coli enfeksiyonu predispozan faktörlerden biridir."
    },
    {
        question: "50-Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade V böbrek yaralanmalarında laserasyon toplayıcı sisteme uzanır.\nII. İçinde hematom ile birlikte segmental renal arter veya ven hasarı Grade IV olarak sınıflandırılır.\nIII. Üreter travmalarının çoğu iyatrojenik şekilde oluşur",
        options: [
            "I, II ve III",
            "I ve III",
            "II ve III",
            "Yalnız I",
            "Yalnız III"
        ],
        correctAnswer: "I, II ve III"
    },
    {
        question: "51-Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade I böbrek yaralanması subkapsüler hematomu tanımlar\nII. Mesane rüptüründe en iyi tanı yöntemi sistografidir.\nIII. Penil fraktür vakalarının çoğu acil servise idrar yapamama şikayeti ile başvurur.\nIV. Skrotum travmasına bağlı tunika vajinalisin iki yaprağının arasına kan toplanmasına travmatik hidrosel denir.",
        options: [
            "I ve II",
            "I, II ve III",
            "I ve IV",
            "II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "52-Üriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Sistit tedavisinden sonra iki hafta içinde aynı bakteri ile gelişen enfeksiyona reenfeksiyon denir.\nII. 50 yaşından sonra üriner sistem enfeksiyonları BPH nedeniyle erkeklerde... daha sık görülür.\nIII. Patojenler en sık asendan yolla enfeksiyona sebebiyet verirler.\nIV. Patogenezde en sık izole edilen mikroorganizma... enterokoklardır.\nV. Pollaküri/noktüri UÇEP'de... semptomlardandır.",
        options: [
            "III ve V",
            "I, III ve V",
            "II, III ve IV",
            "II, IV ve V",
            "I, II, III ve V"
        ],
        correctAnswer: "III ve V"
    },
    {
        question: "53-Üretritler için aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Gonokoksik üretritlerde ilk seçenek antibiyotik kinolon grubu olmalıdır.\nII. Gonokoksik üretritli bir hastaya tedavi verirken mutlaka non-gonokoksik üretritleri de kapsamalıdır.\nIII. Antibiyotik tedavisi başlamadan önce mutlaka tanı kültür ile doğrulanmalıdır.",
        options: [
            "Yalnız II",
            "Yalnız I",
            "I ve II",
            "II ve III",
            "I, II ve III"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        question: "54-CYBE ile ilgili etken hastalık eşleştirmelerinden hangisi yanlıştır?",
        options: [
            "Şankroid - HSV Tip 2",
            "Condyloma Accuminata - HPV",
            "Lenfogronuloma Venerum - Clamydia Trachomatis",
            "Sifiliz - Treponema Pallidum",
            "Üretrit - Neisseria Gonorrhoeae"
        ],
        correctAnswer: "Şankroid - HSV Tip 2"
    },
    {
        question: "55-BPH ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Prostat bezinin fizik incelemesi yalnızca rektal yoldan yapılabilir.\nII. Prostat bezinin hacmi ne kadar artarsa hastanın obstrüktif semptomları o derecede fazla olur.\nIII. Prostat bezi hiperplazisi için çoğunlukla ortamda androjenlerin bulunması gerekir.\nIV. BPH hastaları tedavisiz kaldığında hastalar tarafımıza KBY ile başvurabilirler.",
        options: [
            "I, III ve IV",
            "I ve II",
            "I, II ve III",
            "II, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "I, III ve IV"
    },
    {
        question: "56-BPH tedavisi ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Akut üriner retansiyon ve cerrahi riskini azaltan medikal ajan PDE5 inhibitörü olan ajanlardır\nII. Alfa blokörler etkileri hızlı görüldüğü için... yalnızca semptomatik iyileşme sağlarlar.\nIII. Tekrarlayan üriner enfeksiyon kesin cerrahi endikasyonlardandır.\nIV. Konservatif izlemde hastaya soğuktan korunması... önerilmelidir.",
        options: [
            "II, III ve IV",
            "I ve II",
            "I, II ve IV",
            "I, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "II, III ve IV"
    },
    {
        question: "57-Obstüktif üropatiyle ilgili aşağıdaki ifadelerden hangisi/ hangileri doğru değildir?\nI. Akut üriner retansiyonlar genellikle asemptomatiktir.\nII. Üst üriner sistem obstrüksiyonunda kolik ağrı olabilir.\nIII. Hastanın kullandığı ilaçlar da potansiyel bir retansiyon sebebi olarak akılda tutulmalıdır.\nIV. Suprapubik aspirasyon yapılırken sterilite şartlarına özen gösterilmesi zaruri değildir.",
        options: [
            "I ve IV",
            "I, II ve III",
            "II ve III",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        question: "58-UÇEP 2020'de Obstrüktif üropati ile ilişkilendirilmeyen semptom hangisi/hangileridir?\nI. Pelvik kitle\nII. Pollaküri\nIII. Dizüri\nIV. Kolik ağrı",
        options: [
            "II ve III",
            "I, II ve III",
            "I ve IV",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "59-Üriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. 3 yaşında ateşli ÜSE geçiren... 10 günlük uygun antibiyotik tedavi vermek yeterlidir\nII. Gebelerde üriner sistem enfeksiyon tedavisi 7 güne tamamlanmalıdır.\nIII. EAU kılavuzuna göre sistit atağı geçiren bir kadın hastada 3 günlük trimetoprim/sulfmetaksazol... yeterlidir.\nIV. Sistit atağı geçiren bir gebede... kinolon grubu... geçmemiz gerekir.",
        options: [
            "II ve III",
            "I, II ve III",
            "II, III ve IV",
            "I, II ve IV",
            "I ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "60-Erkekte fertilite potansiyelini kötü yönde etkileyebilen durumları en iyi tanımlayan seçeneği bulunuz\nI. sigara\nII. obezite\nIII. egzersiz",
        options: [
            "I ve II",
            "I ve III",
            "I",
            "II",
            "I, II, III"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "61-Erektil disfonksiyon varlığında akla gelmesi gereken sorunlar listesini en iyi tanımlayan seçeneği bulunuz.\nI. Kardiyolojik sorunlar\nII. Endokrinolojik sorunlar\nIII. Nörolojik sorunlar",
        options: [
            "I ve II ve III",
            "yalnızca I",
            "I ve II",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III"
    },
    {
        question: "62-İntraskrotal ekstratestiküler kitle tanımına uyanları en iyi tanımlayan seçeneği bulunuz\nI. inguinal herni\nII. varikosel\nIII. hidrosel\nIV. spermatik kord kisti",
        options: [
            "I ve II ve III ve IV",
            "yalnızca I",
            "yalnızca III",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III ve IV"
    },
    {
        question: "63-Pelvik ağrı ile ilişkilendirilmiş \"çekirdek hastalık\"... \"acil durumu tanımlayarak ilk tedavisini yapabilmeli...\" düzeyine de sahip olan seçeneği bulunuz (UÇEP-2020 kapsamında)",
        options: [
            "üriner sistem taş hastalığı",
            "üriner sistem enfeksiyonları",
            "premenstrüel sendrom",
            "pelvik enflamatuvar hastalık",
            "pelvik ağrı sendromu"
        ],
        correctAnswer: "üriner sistem taş hastalığı"
    },
    {
        question: "64-Chimera tanımı hangisinde doğru verilmiştir?",
        options: [
            "Karışık gonotipe sahip birey",
            "Çoklu fenotipe sahip birey",
            "Hermafrodit",
            "Nondisjunction sonucu gelişen şahıs",
            "Ovulasyon ilaçlarına bağlı çoğul gebelik"
        ],
        correctAnswer: "Karışık gonotipe sahip birey"
    },
    {
        question: "65-Aşağıdaki tokolitik ajanlardan hangisi nuskuler blokaj yaratarak magnesiumun etkisini arttırır?",
        options: [
            "Nifedipin",
            "Ritodrin",
            "Indometazin",
            "Atosiban",
            "Fenol"
        ],
        correctAnswer: "Nifedipin"
    },
    {
        question: "66-Occiput posterior pozisyon durumundaki normal doğum eyleminde, occiput kaç derece açı ile simfis pubise doğru dönmelidir?",
        options: [
            "135 derece",
            "180 derece",
            "90 derece",
            "45 derece",
            "120 derece"
        ],
        correctAnswer: "135 derece"
    },
    {
        question: "67-Doğum eylemi sırasında fetal başta olan ödematöz şişliğe ne ad verilir?",
        options: [
            "Kaput suksadenum",
            "Molding",
            "Firma nodosum",
            "Subdural hematom",
            "Sefal hematom"
        ],
        correctAnswer: "Kaput suksadenum"
    },
    {
        question: "68-ACOG'un... 21 yaşındaki cinsel aktif kadında servikal kanser taraması için hangisi önerilmektedir?",
        options: [
            "Pap smear",
            "HPV",
            "Ko-test (HPV+Pap smear)",
            "Sadece pelvik muayene",
            "Kolposkopi"
        ],
        correctAnswer: "Pap smear"
    },
    {
        question: "69-ACOG güncel kılavuzuna göre öyküsünde CIN 2 ve üzeri lezyon olmayan ve son 10 yıl içinde... yeterli tarama testi olan olguda kaç yaşına kadar servikal kanser taraması önerilmez?",
        options: [
            "65",
            "70",
            "75",
            "80",
            "Ömür boyu"
        ],
        correctAnswer: "65"
    },
    {
        question: "70-Postpartum kanama olgusunda, sert kontrakte uterus varlığında sürekli devam eden açık kırmızı kanama durumunda en olası tanı hangisinde doğru verilmiştir?",
        options: [
            "Vaginal yırtık",
            "Uterin rüptür",
            "Uterin atoni",
            "Plasenta retansiyonu",
            "Koagülopati"
        ],
        correctAnswer: "Vaginal yırtık"
    },
    {
        question: "71-Aşağıdakilerden hangisi intravenöz bolus oksitosin uygulamasının plasental yan etkilerindendir?",
        options: [
            "Hipotansif şok",
            "Hipertansif kriz",
            "Hipertermi",
            "Bradikardi",
            "Taşikardi"
        ],
        correctAnswer: "Hipotansif şok"
    },
    {
        question: "72-Sağlık Bakanlığı Kılavuzuna göre tüm gebelerde klinik anemi olmasa da günlük demir replasman dozu ve kullanım süresi aşağıdaki seçeneklerden hangisinde doğrudur?",
        options: [
            "16. gebelik haftasında başlayarak doğum sonrası 3 ay olmak üzere günlük 40-60 mg",
            "12. gebelik haftasında başlayarak doğum sonrası 6 ay olmak üzere günlük 40-60 mg",
            "12. gebelik haftasında başlayarak doğum sonrası 3 ay olmak üzere günlük 100-120 mg",
            "20. gebelik haftasında başlayarak doğum sonrası 6 ay olmak üzere günlük 100-120 mg",
            "14. gebelik haftasında başlayarak doğum sonrası 12 ay olmak üzere günlük 40-60 mg"
        ],
        correctAnswer: "16. gebelik haftasında başlayarak doğum sonrası 3 ay olmak üzere günlük 40-60 mg"
    },
    {
        question: "73-Aşağıdakilerden hangisi tromboflebit bulgularından değildir?",
        options: [
            "Homans bulgusu",
            "Taşikardi",
            "Ateş",
            "Ağrı",
            "Hassasiyet"
        ],
        correctAnswer: "Homans bulgusu"
    },
    {
        question: "74-Heparin challenge test aşağıdaki hangi durumda tanı için kullanılır?",
        options: [
            "Septik pelvik tromboflebit",
            "Pyelonefrit",
            "Parametrit",
            "Endomyometrit",
            "Mastit"
        ],
        correctAnswer: "Septik pelvik tromboflebit"
    },
    {
        question: "75-Anormal vaginal kanama sebebinin polip olduğunu düşünüyorsak aşağıdaki hangi organları düşünmek gerekir?",
        options: [
            "Uterus-Cervix",
            "Tuba-Over",
            "Tuba-Vulva",
            "Vagen-Vulva",
            "Vagen-Over"
        ],
        correctAnswer: "Uterus-Cervix"
    },
    {
        question: "76-Aşağıdakilerden hangisi oligomenoreyi tanımlar?",
        options: [
            "35 günden fazla aralıklarla adet görme",
            "24 günden az aralıklarla adet görme",
            "80 ml'den fazla adet kanaması",
            "Kanamanın 30 ml'den düşük olması",
            "Siklusların olmaması"
        ],
        correctAnswer: "35 günden fazla aralıklarla adet görme"
    },
    {
        question: "77-30 yaşında gravida: 6 para: 5 olan... Bu hastada tanınız nedir? Tedavide yaklaşım ne olmalıdır?",
        options: [
            "Tanı: Ablatio plasenta Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Plasenta previa Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Vasa previa Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Uterin Rüptür Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Servikal yetersizlik Tedavi Yaklaşımı: Çift damar yolu açarım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, vajinal doğum planlarım"
        ],
        correctAnswer: "Tanı: Ablatio plasenta Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım"
    },
    {
        question: "78-Nullipar olan bir gebe muayenesinde 34 haftalık olduğu saptanıyor. Aşağıdaki bulgularından hangisi bu gebede preeklampsi gelişme riskini ortaya koyabilir? (Geçerli olanların tümü)\nI. Saat 14:00 kan basıncı: 154/100 mmHg, saat 15:00 kan basıncı: 120/80 mmHg\nII. Stick ile idrar protein oranı: +3\nIII. 1 saatlik glukoz tolerans testi: 184 mg/dL\nIV. Saat 08:00 kan basıncı: 152/92 mmHg, saat 12:30 kan basıncı: 154/98 mmHg\nV. 300 mg/dl 24 saatlik idrar proteini",
        options: [
            "I-II-IV-V",
            "I-II-III",
            "II-III-IV-V",
            "I-IV-V",
            "I-II-III-IV-V"
        ],
        correctAnswer: "I-II-IV-V"
    },
    {
        question: "79-Aşağıdakilerden hangisi preeklampsi için predispozan faktörlerden biri değildir?",
        options: [
            "Beyaz ırk",
            "Nulliparite",
            "Çoğul gebelik",
            "Diyabet",
            "Obezite"
        ],
        correctAnswer: "Beyaz ırk"
    },
    {
        question: "80-Döllenmeden sonra uterusa implante olan yapı aşağıdakilerden hangisidir?",
        options: [
            "Blastosist",
            "Zigot",
            "Morula",
            "Blastomer",
            "Gastrula"
        ],
        correctAnswer: "Blastosist"
    },
    {
        question: "81-Pelvik muayenede pelvisin en darını değerlendiren çap aşağıdakilerden hangisi değildir?",
        options: [
            "Vajinal usg'de spinabifida tespiti",
            "İnterspinöz çap",
            "Vajinal tuşede spina ischiadikaların palpe edilmesi",
            "Transvers çap ölçümü",
            "Vajinal tuşede serviksin silinmesi"
        ],
        correctAnswer: "Vajinal usg'de spinabifida tespiti"
    },
    {
        question: "82-I. Östradiolün pik seviyeye ulaşması\nII. LH'nin pik seviyeye ulaşması\nIII. Oositte birinci mayozun tamamlanması\nNormal menstrüel siklusta ovulasyon öncesi gerçekleşen yukarıdaki olayların oluş sırası hangisinde doğru olarak verilmiştir?",
        options: [
            "I-II-III",
            "I-III-II",
            "II-I-III",
            "II-III-I",
            "III-I-II"
        ],
        correctAnswer: "I-II-III"
    },
    {
        question: "83-HPV infeksiyonunun sitopatolojik incelemede patognomonik özelliği hangisidir?",
        options: [
            "Koilositoz",
            "Parakeratoz",
            "Spongiozis",
            "Akantozis",
            "Hiçbiri"
        ],
        correctAnswer: "Koilositoz"
    },
    {
        question: "84-Servikal smear örneklemesinde 2 defa LGSIL gelen hastaya ikinci yaklaşım ne olmalıdır?",
        options: [
            "Kolposkopi",
            "TAH+BSO",
            "Konizasyon",
            "Kriyo",
            "Progesteron tedavisi"
        ],
        correctAnswer: "Kolposkopi"
    },
    {
        question: "85-Preeklampsi etyolojisinde rol oynayan damar endotel hücre disfonksiyonunda rol oynayan aşağıdaki parametrelerden hangisidir?",
        options: [
            "Prostosiklin",
            "Faktör V",
            "Fibronektin",
            "Trombomodulin",
            "Nitrik Oksit"
        ],
        correctAnswer: "Prostosiklin"
    },
    {
        question: "86-Estrojen+progesteron kombine oral kontraseptifler ile ilgili aşağıdakilerden hangisi doğrudur?",
        options: [
            "Etki mekanizmalarından biri ovulasyon inhibisyonudur",
            "Yalnızca intramusküler kullanımları mevcuttur",
            "İçerdikleri östrojen miktarı 50 mcg üzerinde olmalıdır",
            "Sadece trifazik formları vardır",
            "Hiçbir yan etkileri yoktur"
        ],
        correctAnswer: "Etki mekanizmalarından biri ovulasyon inhibisyonudur"
    },
    {
        question: "87-Görmüş olduğunuz NST paterni aşağıdakilerden hangisi ile uyumludur?",
        options: [
            "Geç deselerasyon",
            "Akselerasyon",
            "Erken deselerasyon",
            "Variabilite kaybı",
            "Fetal bradikardi"
        ],
        correctAnswer: "Geç deselerasyon"
    },
    {
        question: "88-Aşırı aktif mesanenin medikal tedavisinde beta-3 adrenerjik agonist olan ajan aşağıdakilerden hangisidir?",
        options: [
            "Mirabegron",
            "Duloksetin",
            "Oksibutinin",
            "Trospium Klorür",
            "Solifenasin"
        ],
        correctAnswer: "Mirabegron"
    },
    {
        question: "89-Aşırı aktif mesanenin medikal tedavisinde beta-3 adrenerjik agonist olarak kullanılan ajan aşağıdakilerden hangisidir?",
        options: [
            "Mirabegron",
            "Mizoprostol",
            "Duloksetin",
            "Oksibutinin",
            "Aripiprazol"
        ],
        correctAnswer: "Mirabegron"
    },
    {
        question: "90-Aşırı aktif mesanenin olmazsa olmaz komponentleri hangi şıkta doğru verilmiştir?\nI. Sık idrara çıkma\nII. Sıkışma hissi\nIII. Stres üriner inkontinans\nIV. Urge üriner inkontinans",
        options: [
            "I-II",
            "I-II-III-IV",
            "I-III",
            "I-II-IV",
            "II-IV"
        ],
        correctAnswer: "I-II"
    },
    {
        question: "91-Aşağıdakilerden hangisi Astım tedavisinde kullanılmaz?",
        options: [
            "Mizoprostol",
            "Steroid",
            "Lökotrien reseptör antagonistleri",
            "Beta 2 agonistler",
            "Teofilin"
        ],
        correctAnswer: "Mizoprostol"
    },
    {
        question: "92-Aşağıdakilerden hangisi fetal inceleme yollarından biri değildir?",
        options: [
            "Tüm Vücut MRI",
            "Transabdominal Ultrason",
            "Fetal Ekokardiyografi",
            "Transvajinal Ultrason",
            "Fetal MRI"
        ],
        correctAnswer: "Tüm Vücut MRI"
    },
    {
        question: "93-Aşağıdakilerden hangisi standart 2. trimester obstetik ultrason incelemesine dahil değildir?",
        options: [
            "Umblikal kordda 2 arter 1 ven",
            "Fetal kalp atımı",
            "Fetal biyometri",
            "Fetal anatomi",
            "Amniyon sıvı miktarı"
        ],
        correctAnswer: "Umblikal kordda 2 arter 1 ven"
    },
    {
        question: "94-'Spalding belirtisi' aşağıdaki durumların hangisinde görünür?",
        options: [
            "Plasenta previa",
            "Ablasyo plasenta",
            "Intrauterin fetal ölüm",
            "Intrauterin gelişme geriliği",
            "Preeklampsi"
        ],
        correctAnswer: "Plasenta previa"
    },
    {
        question: "95-Aşağıdakilerden hangisi standardize bir mamografi raporunda bulunması gerekli bilgilerdendir?\n1. Tetkik endikasyonu\n2. Klinik bilgi\n3. Meme dansitesi\n4. Bulgular\n5. Eski tetkiklerle karşılaştırma\n6. Sonuç değerlendirmesi\n7. Öneriler",
        options: [
            "1, 2, 3, 4, 5, 6, 7",
            "4, 6, 7",
            "1, 3, 4, 5, 6",
            "1, 2, 3, 4, 5, 6",
            "1, 2, 3, 4, 6, 7"
        ],
        correctAnswer: "1, 2, 3, 4, 5, 6, 7"
    },
    {
        question: "96-Dizüri şikayeti olan ve üriner sistem enfeksiyonu tanısı düşünülen bir hasta hakkında doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Hamile olan kadınlarda gelişen... komplike... kabul edilir\nII) Florokinon grubu antibiyotikler... profilaksi amacıyla kullanılır\nIII) Üriner sistem enfeksiyonlarında en sık... asendan yayılımdır.\nIV) Hastanın idrar kültüründe vankomisin dirençli enterekok... panik bir değer değildir\nV) Üriner sistem enfeksiyonu tanısında altın standart idrar kültürüdür.",
        options: [
            "I-III-V",
            "I-III",
            "II-V",
            "I-V",
            "II-III-IV"
        ],
        correctAnswer: "I-III-V"
    },
    {
        question: "97-Aşağıdakilerden hangisi karın ağrısı sebebiyle acile başvuran 18 yaşındaki kadın hastadan ilk istenecek tetkikler arasında değildir?",
        options: [
            "Manyetik Rezonans Görüntüleme",
            "Hemogram",
            "Akut faz reaktanları",
            "Beta hcg",
            "İdrar tahlili"
        ],
        correctAnswer: "Manyetik Rezonans Görüntüleme"
    },
    {
        question: "98-Menopoz döneminde bir kadının vajinal ph'ı aşağıdakilerden hangisi ile uyumludur?",
        options: [
            "6-7,5",
            "3-4",
            "2-2,5",
            "4-4,5",
            "8-9"
        ],
        correctAnswer: "6-7,5"
    },
    {
        question: "99-Aşağıdaki dönemlerden hangisi intrauterin hayatta teratojenlere en duyarlı dönem olarak kabul edilir?",
        options: [
            "Organogenez dönemi (4-10 hafta)",
            "Blastogenez dönemi (0-4. hafta)",
            "Morula dönemi (2-6. gün)",
            "Fetal dönem (10-40. hafta)",
            "İkinci 3 aylık dönem (14-28 hafta)"
        ],
        correctAnswer: "Organogenez dönemi (4-10 hafta)"
    },
    {
        question: "100-Aşağıdaki maternal hastalıklardan hangileri konjenital anomaliye yol açabilir?\nI: Tip 1 Diabetes mellitus\nII: Gestasyonel Diyabet\nIII: Fenilketonüri\nIV: Androjen salgılayan tümörler",
        options: [
            "I-III-IV",
            "I-II-III-IV",
            "III-IV",
            "I-II",
            "I-II-III"
        ],
        correctAnswer: "I-III-IV"
    }
];



let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Soru 89, 88'in kopyası gibi görünüyor, ikisini de tutuyorum.
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını (örn: "7-") ve metnini ayır
    const questionText = question.question.substring(question.question.indexOf('-') + 1).trim();
    const questionNumber = question.question.split('-')[0].trim();
    
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${questionNumber}):</strong><br>${questionText.replace(/\n/g, '<br>')}`;
    
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
