// Fakenews ģenerators: virsraksts (h1/h2) un teksts (p) vienmēr ir par vienu un to pašu notikumu

const subjekti = [
    "Cēsu mērs",
    "Rīgas baložu bars",
    "Premjerministra kaķis",
    "Sēņotājs no Ogres",
    "Latvijas hokeja izlase",
    "Vietējais pensionārs",
    "Saeimas bufetes vadītāja",
    "Jūrmalas pīles",
    "Daugavpils mamma",
    "Aizsardzības ministra suns",
    "Valmieras ķirbis",
    "Ekspertu padome",
  ];
  
  // Katrai darbībai ir savas detaļas, lai teksts sakristu ar virsrakstu
  const notikumi = [
    {
      akts: "aizliedz pirmdienas",
      detalas: [
        "Jaunais rīkojums nosaka, ka pēc svētdienas uzreiz sāksies otrdiena, un neviens vairs nedrīkstēs teikt, ka nevar piecelties.",
        "Pirmdienu aizliegums stāsies spēkā jau nākamnedēļ, bet iedzīvotāji jau tagad sūdzas, ka nezina, kad tad sākt ciest.",
      ],
    },
    {
      akts: "nozog Brīvības pieminekli",
      detalas: [
        "Piemineklis pazuda naktī, un uz pamatnes atstāta zīmīte ar tekstu «Atnesīšu rīt, tikai aizņēmos».",
        "Aculiecinieki apgalvo, ka redzējuši kādu velkam piecdesmit metrus garu auklu uz Pārdaugavas pusi.",
      ],
    },
    {
      akts: "atklāj, ka Latvija ir plakana",
      detalas: [
        "Atklājums tapa, kad kāds nolika bumbiņu uz zemes un tā neaizripoja nekur, izņemot uz Gaiziņkalnu.",
        "Zinātnieki steidzami pārrēķina visas kalnu augstuma tabulas, bet kalkulatoru nevar atrast.",
      ],
    },
    {
      akts: "pārdod Rīgas centru par diviem eiro",
      detalas: [
        "Darījums noslēgts uz papīra salvetes, un pircējs piekrita samaksāt tikai tad, ja klāt tiks pievienota arī kafija.",
        "Nekustamā īpašuma tirgus ekspertiem pēc šīs ziņas vajadzēja prāta mieru un vienu ļoti garu pauzi.",
      ],
    },
    {
      akts: "sāk būvēt tiltu uz Mēnesi",
      detalas: [
        "Pirmie pāļi jau iedzīti, bet projekta vadītājs atzīst, ka grūtības sagādā vienīgi ceļa zīmes un celtniekiem nepieciešamais skābeklis.",
        "Tilta atklāšana plānota uz pilnmēness, bet maksas ceļa posmus vēl nav izdevies saskaņot ar zvaigznēm.",
      ],
    },
    {
      akts: "paziņo, ka kartupeļi ir valdība",
      detalas: [
        "Pēc paziņojuma visi ministri tika nomainīti pret sasaistītiem maisiem, kas, pēc ekspertu domām, strādā vismaz tikpat labi.",
        "Pirmais valdības lēmums bija nolemt neko nedarīt, un tas jau tiek uzskatīts par lielu sasniegumu.",
      ],
    },
    {
      akts: "izgudro šķidru sniegu",
      detalas: [
        "Jaunais šķidrais sniegs izskatās pēc ūdens, jūtas pēc ūdens, bet, pēc izgudrotāja teiktā, tas ir vēsāks no iekšpuses.",
        "Ziemas sezona izglābta, jo sniegu tagad var vienkārši ielej traukā un nosaukt par sniegu.",
      ],
    },
    {
      akts: "nolemj, ka rudens vairs nebūs",
      detalas: [
        "Lēmums stāsies spēkā tūlīt, bet lapas uz kokiem par to vēl nav informētas un turpina krist.",
        "Pēc rudens atcelšanas vasara tūlīt pārgāja uz ziemu, un pavasaris sūdzējās par pārslodzi.",
      ],
    },
    {
      akts: "uzaicina NATO uz pankūku ballīti",
      detalas: [
        "Uz ballīti apsolīts atnest ievārījumu, bet kūpināto sieru drošības apsvērumu dēļ pagaidām neļauj.",
        "Sanāksmē plānots pieņemt vienu svarīgu lēmumu: ar ko pankūkas ēst, ar krējumu vai bez.",
      ],
    },
    {
      akts: "atceļ gravitāciju trešdienās",
      detalas: [
        "No nākamās nedēļas trešdienās visi iedzīvotāji tiek aicināti pie kokiem piesiet savus kaimiņus, lai tie nepazustu debesīs.",
        "Pirmie testi parādīja, ka uz augšu nelido nekas, izņemot pensionāru cerības un šķiņķa cenas.",
      ],
    },
    {
      akts: "sāk dziedāt Eirovīzijā bez atļaujas",
      detalas: [
        "Uzstāšanās ilga trīs minūtes, un pēc tās žūrija vienbalsīgi izlēma, ka tā nebija dziesma, bet ļoti pārliecinošs kliedziens.",
        "Skatītāji balsoja par to, vai dziesmu vajadzētu aizliegt, un uzvarēja variants «man vienalga, kur ir mans tēja».",
      ],
    },
  ];
  
  const citati = [
    "«Es neko nezinu, bet esmu pret,» sacīja kāds garāmgājējs.",
    "«Tā ir pirmā reize, kad es to redzu, un cerams, pēdējā,» teica aculiecinieks.",
    "«Mēs to jau sen paredzējām,» apgalvo mūsu izdomātais eksperts.",
    "«Lūdzu, neraksti par mani,» lūdza ierēdnis, kuru neviens nebija pieminējis.",
  ];
  
  const beigas = [
    "Eksperti šokā!",
    "Tas jums nepatiks!",
    "Vai tas ir likumīgi? Neviens nezina.",
    "Pat Google par to nezināja.",
    "Ārsti to ienīst!",
    "Sabiedrība sašutusi, bet gaida kafiju.",
  ];
  
  const nejaus = (masivs) => masivs[Math.floor(Math.random() * masivs.length)];
  
  const samaisit = (masivs) => {
    const kopija = [...masivs];
    for (let i = kopija.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [kopija[i], kopija[j]] = [kopija[j], kopija[i]];
    }
    return kopija;
  };
  
  // Viens notikums = virsraksts + saistīts teksts
  function izveidotZinu(notikums) {
    const subj = nejaus(subjekti);
    const virsraksts = `${subj} ${notikums.akts}`;
    return {
      h1: virsraksts,
      h2: `${virsraksts}. ${nejaus(beigas)}`,
      p: `${virsraksts}, ziņo mūsu izdomātie avoti. ${nejaus(notikums.detalas)} ${nejaus(citati)}`,
      pIsais: `${nejaus(notikums.detalas)} ${nejaus(beigas)}`,
    };
  }
  
  function generetZinas() {
    // Katrai ziņai savs notikums, lai nekas neatkārtotos
    const notikumuSecība = samaisit(notikumi);
    const zinas = notikumuSecība.map(izveidotZinu);
  
    // Galvenā ziņa: h1 + p
    const galvena = zinas[0];
    document.querySelectorAll(".lielas-zinas h1").forEach((el) => (el.textContent = galvena.h1));
    document.querySelectorAll(".lielas-zinas p").forEach((el) => (el.textContent = galvena.p));
  
    // Mazās ziņas: katra h2 + p ir par vienu un to pašu
    document.querySelectorAll(".mazas-zinas .small").forEach((bloks, i) => {
      const zina = zinas[i + 1];
      const h2 = bloks.querySelector("h2");
      const p = bloks.querySelector("p");
      if (h2) h2.textContent = zina.h2;
      if (p) p.textContent = zina.pIsais;
    });
  
    // Sānjosla
    document.querySelectorAll(".lasitakas-zinas a").forEach((el, i) => {
      const zina = zinas[i % zinas.length];
      el.textContent = `${i + 1}. ${zina.h1}`;
    });
  }
  
  function pievienotPogu() {
    const poga = document.createElement("button");
    poga.textContent = "Jaunas ziņas 🎲";
    poga.style.cssText =
      "position:fixed;bottom:20px;right:20px;padding:12px 18px;font-weight:bold;" +
      "background:#8a2020;color:#fff;border:0;border-radius:6px;cursor:pointer;z-index:10;";
    poga.addEventListener("click", generetZinas);
    document.body.appendChild(poga);
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    generetZinas();
    pievienotPogu();
  });