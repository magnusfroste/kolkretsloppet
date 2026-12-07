/* Kolkretsloppet – data. 15 uppgifter i tre nivåer, kemi åk 7–9 (KE.7-9.1.5). */
(function () {
  var NIVAER = [
    { intro: "Nivå ett. Kolatomen. Titta på bilden och välj rätt svar." },
    { intro: "Nivå två. Kolets kretslopp i naturen. Vart tar kolatomen vägen?" },
    { intro: "Nivå tre. Kolet i samhället och i din kropp." }
  ];

  /* ritning: atom | diamant | grafit | eld | cell  – eller cykel med nod(er) markerade */
  var U = [
    /* Nivå 1 – kolatomens egenskaper */
    { niva: 1, ritning: "atom",
      fraga: "Hur många bindningar kan en kolatom bilda?",
      alt: ["Fyra", "Två", "En"], r: 0,
      forklaring: "En kolatom har fyra platser att binda på. Därför kan den knyta ihop sig med fyra andra atomer." },
    { niva: 1, ritning: "atom",
      fraga: "Varför kan kol bilda så många olika ämnen?",
      alt: ["Kol binder sig till andra kolatomer i kedjor och ringar", "Kol är en metall som leder ström", "Kol löser sig lätt i vatten"], r: 0,
      forklaring: "Kol binder sig gärna till andra kolatomer. Då bildas kedjor och ringar, och de kan se ut på nästan oändligt många sätt." },
    { niva: 1, ritning: "diamant",
      fraga: "Diamant och grafit består bara av kol. Varför är diamant hårdast och grafit mjukt?",
      alt: ["Atomerna sitter ihop på olika sätt", "Diamant är ett annat grundämne", "Grafit innehåller vatten"], r: 0,
      forklaring: "Samma kolatomer, men olika byggen. I diamant sitter varje atom hårt fast i fyra riktningar. I grafit ligger lagren ovanpå varandra och glider lätt." },
    { niva: 1, ritning: "eld",
      fraga: "Vad bildas när kol brinner med syre?",
      alt: ["Koldioxid", "Vatten", "Syre"], r: 0,
      forklaring: "Kol + syre ger koldioxid. Kolet försvinner inte, det byter bara form och går ut i luften." },
    { niva: 1, ritning: "cell",
      fraga: "Var finns kol i en levande kropp?",
      alt: ["I kolhydrater, fetter och proteiner", "Bara i skelettet", "Bara i lungorna"], r: 0,
      forklaring: "Kol är byggstenen i kolhydrater, fetter och proteiner. Nästan allt som lever är byggt kring kol." },

    /* Nivå 2 – kretsloppet i naturen */
    { niva: 2, ritning: "cykel", nod: "växt",
      fraga: "En växt tar upp koldioxid ur luften. Vad heter processen?",
      alt: ["Fotosyntes", "Andning", "Förbränning"], r: 0,
      forklaring: "I fotosyntesen tar växten upp koldioxid ur luften och bygger socker av det, med hjälp av solens ljus." },
    { niva: 2, ritning: "cykel", nod: "växt",
      fraga: "Var hamnar kolet från koldioxiden i växten?",
      alt: ["I sockret som växten bygger", "I vattnet i rötterna", "Det stannar i luften"], r: 0,
      forklaring: "Kolet blir en del av sockret. Sockret bygger växtens stam, blad och rötter – växten är gjord av luftens kol." },
    { niva: 2, ritning: "cykel", nod: "djur",
      fraga: "Ett djur äter växten. Vad händer med kolet?",
      alt: ["Det blir en del av djurets kropp", "Det försvinner direkt", "Det blir syre i djuret"], r: 0,
      forklaring: "Kolet följer med maten in i djuret och byggs in i dess celler. Djuret blir till av kolet från växterna." },
    { niva: 2, ritning: "cykel", nod: "djur",
      fraga: "Djuret andas. Hur lämnar kolet kroppen?",
      alt: ["Som koldioxid genom lungorna", "Som socker genom huden", "Som vatten genom njurarna"], r: 0,
      forklaring: "I cellandningen möter kolet syre och bildar koldioxid. Den går ut med utandningen, tillbaka till luften." },
    { niva: 2, ritning: "cykel", nod: "mark",
      fraga: "En död växt bryts ner i marken. Vart tar kolet vägen?",
      alt: ["Tillbaka till luften som koldioxid", "Det blir guld i jorden", "Det stannar för alltid i marken"], r: 0,
      forklaring: "När växtdelar bryts ner andas mikroorganismerna i marken, och kolet går tillbaka till luften som koldioxid. Kretsloppet sluts." },

    /* Nivå 3 – samhället och människokroppen */
    { niva: 3, ritning: "cykel", nod: "mark",
      fraga: "Kol som lagrats i marken i miljoner år finns som kol, olja och naturgas. Vad kallas de?",
      alt: ["Fossila bränslen", "Förnybara bränslen", "Mineraler"], r: 0,
      forklaring: "Fossila bränslen är rester av växter och djur som lagrats i marken i miljoner år. Kolet i dem har varit borta från kretsloppet länge." },
    { niva: 3, ritning: "cykel", nod: "människa",
      fraga: "En bil bränner bensin. Vad händer med kolet?",
      alt: ["Det blir koldioxid i luften", "Det blir kvar i bensinen", "Det blir syre i motorn"], r: 0,
      forklaring: "När bensinen brinner förenas kolet med syre och bildas koldioxid. Kol som varit i marken länge hamnar nu i luften." },
    { niva: 3, ritning: "cykel", nod: "människa",
      fraga: "Cement görs av kalksten, som innehåller kol. Vad händer med kolet vid tillverkningen?",
      alt: ["Det lämnar som koldioxid", "Det blir en del av cementen", "Det blir vatten"], r: 0,
      forklaring: "När kalkstenen hettas upp lämnar kolet som koldioxid. Cementtillverkning släpper därför ut mycket koldioxid." },
    { niva: 3, ritning: "cell",
      fraga: "Du äter potatis med kolhydrater. Vad gör kroppen med kolet?",
      alt: ["Cellandningen gör koldioxid av det", "Det blir ben i skelettet", "Det blir syre i blodet"], r: 0,
      forklaring: "Kolhydraterna delas upp till socker. I cellandningen möter kolet syre och bildas koldioxid, som du andas ut." },
    { niva: 3, ritning: "cykel", nod: "hav",
      fraga: "Var finns det mest kol på jorden?",
      alt: ["I havet", "I luften", "I alla växter tillsammans"], r: 0,
      forklaring: "Havet håller cirka femtio gånger mer kol än luften. Koldioxid löser sig i vattnet, och mycket kol finns i havets djur och bottensediment." }
  ];

  U.forEach(function (u, i) { u.nr = i + 1; });

  window.KOL = {
    NIVAER: NIVAER,
    UPPGIFTER: U,
    RATT: "Rätt!",
    FEL1: "Nästan. Prova igen.",
    FEL2: "Titta på bilden och försök en gång till.",
    NIVA_KLAR: "Nivån är klar!",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du kan kolets kretslopp.",
    NODER: { luft: "Luft", växt: "Växt", djur: "Djur", mark: "Mark", hav: "Hav", människa: "Människa" }
  };
})();
