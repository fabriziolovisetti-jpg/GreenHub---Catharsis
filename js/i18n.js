/* ==========================================================================
   Green Hub — Bilingual Engine (Base: English | Toggle: Italian)
   ========================================================================== */

(function () {
  const STORAGE_KEY = "greenhub_lang";

  const TRANSLATIONS = {
    en: {
      brand: {
        name: "Green Hub",
        tag: "by Catharsis · UniPd & Padova"
      },
      nav: {
        home: "Home",
        opportunities: "Opportunities",
        learn: "Learn",
        community: "Community",
        motivation: "Motivation & Why",
        motivationDesc: "Why Green Hub exists and student impact",
        climate: "Climate Change & Quiz",
        climateDesc: "Science, emissions quiz & solutions",
        informed: "Stay Informed",
        informedDesc: "Trusted websites, reports & channels",
        about: "About Us (Catharsis)",
        aboutDesc: "Mission, team and project goals",
        suggest: "Suggest Opportunity",
        suggestDesc: "Propose a new initiative for review",
        faq: "FAQ",
        faqDesc: "Common questions & how it works",
        contacts: "Contacts",
        contactsDesc: "Reach out or share your feedback",
        exploreBtn: "Explore"
      },
      footer: {
        tagline: "Connecting University of Padova students and sustainability enthusiasts with real, measurable climate action across campus and city.",
        exploreTitle: "Explore",
        learnTitle: "Learn & Science",
        communityTitle: "Community",
        rights: "© 2026 Green Hub — A Catharsis project for UniPd & Padova.",
        contacts: "Contacts",
        privacy: "Privacy"
      },
      home: {
        eyebrow: "UniPd & Padova Sustainability Hub",
        heroTitlePrefix: "Become a protagonist in the fight against ",
        heroTitleHighlight: "climate change.",
        heroLead: "Discover research groups, theses, internships, green jobs, volunteering, activism, events, and everyday sustainable habits right here in Padova and at the University of Padova.",
        heroCtaPrimary: "Explore opportunities",
        heroCtaSecondary: "How it works",
        heroStat1Val: "8",
        heroStat1Lbl: "Action categories",
        heroStat2Val: "~70k",
        heroStat2Lbl: "UniPd students",
        heroStat3Val: "100%",
        heroStat3Lbl: "Action-oriented & vetted",
        heroBadgeTitle: "Padova & UniPd",
        heroBadgeSub: "From lab research to city habits",
        howEyebrow: "Simple & Action-Oriented",
        howTitle: "How Green Hub works",
        howSubtitle: "Turn concern into concrete agency in three clear steps—tailored to your study field, schedule, and interests.",
        step1Title: "Explore",
        step1Desc: "Browse vetted opportunities across UniPd departments and Padova—filter by category, department, or keyword.",
        step2Title: "Choose",
        step2Desc: "Compare commitment, skills, and climate impact to find the thesis, project, volunteer group, or habit that fits you.",
        step3Title: "Act",
        step3Desc: "Reach out directly to initiative leads, join a team, and multiply your positive footprint with fellow students.",
        protagonistBtn: "I want to become a protagonist",
        impactEyebrow: "Collective Multiplier",
        impactTitle: "What if every UniPd student took one action?",
        impactDesc1: "Climate solutions do not rely on perfection from a few people—they scale when thousands of students take one concrete step together inside a supportive academic and urban ecosystem.",
        impactDesc2: "Imagine if every student at the University of Padova participated in just one Green Hub initiative—choosing sustainable commuting, joining an energy lab, shifting campus habits, or supporting urban greening.",
        impactNoteTitle: "Replaceable Data Model (Placeholder)",
        impactNoteDesc: "This interactive CO₂ cube uses an illustrative placeholder baseline so real UniPd participation datasets can be plugged straight into data/impact-config.js.",
        oppEyebrow: "8 Ways To Contribute",
        oppTitle: "Find your place in the transition",
        oppSubtitle: "Click any category to open the Opportunities Explorer with that filter already applied.",
        oppAllBtn: "Explore opportunities",
        exploreCategory: "View category →",
        ctaBannerTitle: "Know an initiative in Padova that belongs here?",
        ctaBannerDesc: "Labs, student associations, local sustainable spots, and thesis supervisors can submit proposals for editorial review.",
        ctaBannerBtn: "Suggest a new opportunity"
      },
      impact: {
        cubeHeader: "Potential Annual CO₂ Saved (Illustrative Model)",
        participationLabel: "UniPd Student Participation",
        studentsUnit: "students",
        co2SavedLabel: "Estimated CO₂ Avoided / Year",
        tonnesUnit: "tonnes CO₂e",
        cubeEdgeLabel: "CO₂ Gas Cube Side Length (1 atm, 15°C)",
        comparePrompt: "Compare this cube's volume with:",
        placeholderTag: "Illustrative placeholder data · Modular component ready for live UniPd data"
      },
      opportunities: {
        eyebrow: "Opportunities Explorer",
        title: "Opportunities in Padova & UniPd",
        subtitle: "Search across research labs, theses, internships, green jobs, volunteering, activism, events, and sustainable everyday habits.",
        searchLabel: "Search keywords",
        searchPlaceholder: "Search by title, skill, topic, or organization...",
        categoryLabel: "Category",
        departmentLabel: "Department / Scope",
        allCategories: "All categories",
        allDepartments: "All departments & city",
        resetFilters: "Reset",
        showingCount: "Showing {count} opportunities",
        noResultsTitle: "No matching opportunities found",
        noResultsDesc: "Try clearing one of the filters or searching a broader keyword.",
        viewDetails: "View details →",
        suggestPrompt: "Want to add a missing lab, thesis, or local initiative?",
        suggestLink: "Suggest an opportunity →"
      },
      detail: {
        backToList: "← Back to all opportunities",
        notFoundTitle: "Opportunity not found",
        notFoundDesc: "The opportunity you requested may have moved or been archived.",
        aboutTitle: "About this opportunity",
        howToJoinTitle: "How to get involved",
        quickFactsTitle: "Key Information",
        organization: "Organization",
        category: "Category",
        department: "Department / Scope",
        location: "Location",
        commitment: "Commitment",
        impactLabel: "Climate Impact",
        contactsTitle: "Initiative Contacts",
        contactPerson: "Contact",
        email: "Email",
        website: "Website / Link",
        sendEmailBtn: "Contact the initiative",
        relatedTitle: "More in this category"
      },
      motivation: {
        eyebrow: "Our Why",
        title: "Why Green Hub exists—and why you matter",
        subtitle: "Moving beyond climate anxiety toward scientific clarity, shared purpose, and measurable action at the University of Padova.",
        s1Title: "Why Green Hub was created",
        s1Text1: "Many students care deeply about the climate crisis, yet struggle to turn concern into action. Opportunities are scattered across department bulletin boards, social feeds, and local associations.",
        s1Text2: "Green Hub brings academic, professional, civic, and lifestyle pathways into one structured platform tailored specifically to UniPd and the city of Padova.",
        s2Title: "Why individual contribution matters",
        s2Text1: "Individual action is not about solitary guilt—it is the spark of social tipping points. Research shows visible sustainable choices shift peer norms, signal demand to institutions, and build leadership skills.",
        s2Text2: "When one student chooses a climate thesis, shifts their daily commute, or joins a research group, they create ripples across classrooms, labs, and friend networks.",
        s3Title: "How universities lead the transition",
        s3Text1: "Universities are living laboratories for society. With world-class engineering, life sciences, economics, and humanities departments, UniPd generates the science, talent, and civic dialogue needed for decarbonization.",
        s3Text2: "By connecting campus operations, research labs, and local Padova partners, universities accelerate real-world innovation far faster than isolated institutions.",
        s4Title: "The unique role of students",
        s4Text1: "Students sit at the crossroads between cutting-edge research and the future workforce. You bring fresh perspectives, interdisciplinary curiosity, and the energy to bridge academia and Padova's neighborhoods.",
        infographic1Title: "The University Multiplier Ecosystem",
        infographic1Sub: "How one student action creates cascading impact across four layers",
        infographic2Title: "From Intention to Impact: Closing the Gap",
        infographic2Sub: "What prevents action—and how Green Hub removes each barrier",
        ctaTitle: "Ready to turn motivation into your first step?",
        ctaBtn: "Explore Opportunities"
      },
      climate: {
        eyebrow: "Climate Science & Action",
        title: "Understanding climate change—without the doom",
        subtitle: "Clear scientific fundamentals, an interactive emissions quiz, global solutions, and practical everyday choices.",
        problemTitle: "What is happening to our climate?",
        problemP1: "Earth's atmosphere acts like a thermal blanket. Greenhouse gases—primarily carbon dioxide (CO₂) from burning coal, oil, and gas, plus methane (CH₄) and nitrous oxide (N₂O)—trap outgoing heat and raise the global average temperature.",
        problemP2: "Since the late 19th century, human activities have warmed the planet by roughly 1.2–1.3°C. The science is crystal clear: every tenth of a degree of avoided warming protects ecosystems, stabilizes food and water systems, and improves human health.",
        problemP3: "Even more encouraging: the core technologies needed to cut emissions rapidly—solar, wind, batteries, heat pumps, electrified transit, and circular materials—are already scaling worldwide.",
        quizEyebrow: "Interactive Quiz",
        quizTitle: "Which sectors drive global greenhouse gas emissions?",
        quizSubtitle: "Test your intuition on the biggest emission levers—grounded in IPCC and Our World in Data figures.",
        solutionsTitle: "Global solutions already scaling",
        solutionsSub: "Decarbonizing the global economy relies on four interlocking transformations:",
        lifestyleTitle: "High-impact actions for your daily life",
        lifestyleSub: "Practical, joyful steps students in Padova can adopt right away:"
      },
      informed: {
        eyebrow: "Curated Knowledge",
        title: "Stay informed with credible climate sources",
        subtitle: "High-signal websites, open datasets, newsletters, reports, and science communicators to follow instead of sensationalist headlines.",
        filterAll: "All resources",
        filterWebsite: "Websites & Data",
        filterReport: "Scientific Reports",
        filterNewsletter: "Newsletters",
        filterYoutube: "YouTube Channels",
        visitResource: "Open resource ↗",
        infographicTitle: "How to read climate news like a scientist",
        infographicSub: "Four quick checks for evaluating climate claims and data"
      },
      about: {
        eyebrow: "Who We Are",
        title: "Catharsis & the Green Hub project",
        subtitle: "A student-driven initiative built in Padova to turn climate awareness into welcoming, collaborative action.",
        storyTitle: "The Catharsis Project",
        storyP1: "Catharsis began as a collective of University of Padova students and young researchers who noticed a paradox: thousands of students want to contribute to the ecological transition, yet rarely know where to start locally.",
        storyP2: "Instead of building another passive awareness campaign, Catharsis created Green Hub—a practical bridge connecting students with professors, local associations, sustainable careers, and daily choices in Padova.",
        missionTitle: "Our Mission",
        missionText: "Make climate action accessible, positive, scientifically grounded, and socially rewarding for every student and resident in Padova.",
        objectivesTitle: "Our Objectives",
        teamTitle: "Meet the Team",
        teamSub: "Interdisciplinary students and coordinators collaborating across UniPd departments."
      },
      suggest: {
        eyebrow: "Co-Create Green Hub",
        title: "Suggest a new opportunity",
        subtitle: "Know a research group, thesis topic, internship, event, volunteer project, or sustainable spot in Padova? Submit it for our editorial team to review.",
        noticeTitle: "Editorial review before publication",
        noticeDesc: "Clicking Submit does NOT publish content directly to the live catalog. Every proposal is reviewed by the Catharsis team for accuracy, relevance to Padova/UniPd, and active contact details.",
        fieldName: "Your Name *",
        fieldEmail: "Your Email *",
        fieldTitle: "Opportunity Title *",
        fieldCategory: "Category *",
        fieldOrg: "Proposing Organization / Department *",
        fieldLinks: "Relevant Links (website, LinkedIn, call PDF — optional)",
        fieldDesc: "Description & how students can participate *",
        submitBtn: "Submit proposal for review",
        successTitle: "Proposal queued for editorial review!",
        successDesc: "Thank you for helping grow Green Hub. Your proposal has NOT been published automatically; our Catharsis editorial team will verify the details and contacts before adding it.",
        copyBtn: "Copy summary to clipboard",
        copiedMsg: "Copied!",
        mailtoBtn: "Send via email client",
        resetBtn: "Submit another proposal"
      },
      faq: {
        eyebrow: "Questions & Answers",
        title: "Frequently Asked Questions",
        subtitle: "Everything you need to know about using Green Hub, proposing initiatives, and collaborating with Catharsis."
      },
      contacts: {
        eyebrow: "Get in Touch",
        title: "Contacts & Community Feedback",
        subtitle: "Have a question, want to partner with Catharsis, or want to tell us how Green Hub worked for you? We would love to hear from you.",
        channelsTitle: "Direct Channels",
        feedbackTitle: "Tell us about your experience with Green Hub",
        feedbackSub: "Share suggestions, report outdated contacts, or tell us which opportunity you joined.",
        fbName: "Name (optional)",
        fbEmail: "Email (optional, if you want a reply)",
        fbTopic: "Feedback Topic",
        fbMessage: "Your Experience or Message *",
        fbSubmit: "Send feedback",
        fbSuccessTitle: "Thank you for your feedback!",
        fbSuccessDesc: "Your message has been recorded locally for our team review (never published automatically)."
      },
      privacy: {
        eyebrow: "Transparency",
        title: "Privacy & Data Notice",
        subtitle: "How Green Hub and Catharsis handle language preferences and form submissions."
      }
    },

    it: {
      brand: {
        name: "Green Hub",
        tag: "by Catharsis · UniPd & Padova"
      },
      nav: {
        home: "Home",
        opportunities: "Opportunità",
        learn: "Approfondisci",
        community: "Community",
        motivation: "Motivazione",
        motivationDesc: "Perché nasce Green Hub e il ruolo degli studenti",
        climate: "Cambiamento Climatico & Quiz",
        climateDesc: "Scienza, quiz sui settori e soluzioni",
        informed: "Stare Informati",
        informedDesc: "Siti, report, newsletter e canali affidabili",
        about: "Chi Siamo (Catharsis)",
        aboutDesc: "Missione, team e obiettivi del progetto",
        suggest: "Suggerisci Opportunità",
        suggestDesc: "Proponi una nuova iniziativa al team",
        faq: "FAQ",
        faqDesc: "Domande frequenti sulla piattaforma",
        contacts: "Contatti",
        contactsDesc: "Scrivici o lascia un feedback",
        exploreBtn: "Esplora"
      },
      footer: {
        tagline: "Connettiamo gli studenti dell'Università di Padova e gli appassionati di sostenibilità con azioni concrete e misurabili in ateneo e in città.",
        exploreTitle: "Esplora",
        learnTitle: "Scienza & Risorse",
        communityTitle: "Community",
        rights: "© 2026 Green Hub — Un progetto Catharsis per UniPd e Padova.",
        contacts: "Contatti",
        privacy: "Privacy"
      },
      home: {
        eyebrow: "Hub Sostenibilità UniPd & Padova",
        heroTitlePrefix: "Diventa protagonista della lotta al ",
        heroTitleHighlight: "cambiamento climatico.",
        heroLead: "Esplora gruppi di ricerca, tesi, tirocini, green jobs, volontariato, attivismo, eventi e abitudini sostenibili a Padova e all'Università di Padova.",
        heroCtaPrimary: "Esplora le opportunità",
        heroCtaSecondary: "Come funziona",
        heroStat1Val: "8",
        heroStat1Lbl: "Categorie di azione",
        heroStat2Val: "~70 mila",
        heroStat2Lbl: "Studenti UniPd",
        heroStat3Val: "100%",
        heroStat3Lbl: "Orientato all'azione",
        heroBadgeTitle: "Padova & UniPd",
        heroBadgeSub: "Dalla ricerca in laboratorio alle scelte quotidiane",
        howEyebrow: "Semplice e Orientato all'Azione",
        howTitle: "Come funziona Green Hub",
        howSubtitle: "Trasforma l'interesse in impatto concreto in tre passaggi semplici, adatti al tuo percorso di studi e al tuo tempo.",
        step1Title: "Esplora",
        step1Desc: "Scopri le iniziative verificate nei dipartimenti UniPd e a Padova filtrando per categoria, dipartimento o parola chiave.",
        step2Title: "Scegli",
        step2Desc: "Confronta impegno, competenze e impatto climatico per trovare la tesi, il progetto, il volontariato o l'abitudine giusta per te.",
        step3Title: "Agisci",
        step3Desc: "Contatta direttamente i referenti dell'iniziativa, unisciti a un gruppo e moltiplica il tuo impatto positivo insieme ad altri studenti.",
        protagonistBtn: "Voglio diventare protagonista",
        impactEyebrow: "Moltiplicatore Collettivo",
        impactTitle: "E se ogni studente UniPd partecipasse a un'iniziativa?",
        impactDesc1: "La transizione ecologica non chiede la perfezione a pochi, ma cresce quando migliaia di studenti compiono insieme almeno un passo concreto in un ecosistema universitario e cittadino.",
        impactDesc2: "Se ogni studente dell'Università di Padova partecipasse ad almeno un'iniziativa Green Hub — mobilità sostenibile, ricerca energetica, tesi, volontariato o abitudini quotidiane — il risparmio collettivo diventerebbe tangibile.",
        impactNoteTitle: "Componente Dati Modulare (Placeholder)",
        impactNoteDesc: "Questo cubo di CO₂ utilizza dati dimostrativi in attesa di collegare i dataset reali di partecipazione UniPd in data/impact-config.js.",
        oppEyebrow: "8 Modi per Agire",
        oppTitle: "Trova il tuo spazio nella transizione",
        oppSubtitle: "Clicca su una categoria per aprire la pagina Opportunità con il filtro già applicato.",
        oppAllBtn: "Esplora le opportunità",
        exploreCategory: "Vai alla categoria →",
        ctaBannerTitle: "Conosci un'iniziativa a Padova che dovrebbe essere qui?",
        ctaBannerDesc: "Laboratori, associazioni studentesche, locali sostenibili e docenti possono inviare proposte per la revisione editoriale.",
        ctaBannerBtn: "Suggerisci una nuova opportunità"
      },
      impact: {
        cubeHeader: "Potenziale CO₂ Risparmiata all'Anno (Modello Illustrativo)",
        participationLabel: "Partecipazione Studenti UniPd",
        studentsUnit: "studenti",
        co2SavedLabel: "CO₂ Evitata Stimata / Anno",
        tonnesUnit: "tonnellate CO₂e",
        cubeEdgeLabel: "Lato del Cubo di CO₂ (1 atm, 15°C)",
        comparePrompt: "Confronta il volume di questo cubo con:",
        placeholderTag: "Dati placeholder illustrativi · Componente modulare pronto per dati reali UniPd"
      },
      opportunities: {
        eyebrow: "Esplora le Opportunità",
        title: "Opportunità a Padova e UniPd",
        subtitle: "Cerca tra ricerca, tesi triennali e magistrali, tirocini, green jobs, volontariato, attivismo, eventi e abitudini sostenibili.",
        searchLabel: "Cerca parole chiave",
        searchPlaceholder: "Cerca per titolo, tema, competenza o ente...",
        categoryLabel: "Categoria",
        departmentLabel: "Dipartimento / Ambito",
        allCategories: "Tutte le categorie",
        allDepartments: "Tutti i dipartimenti e città",
        resetFilters: "Azzera",
        showingCount: "{count} opportunità trovate",
        noResultsTitle: "Nessuna opportunità trovata",
        noResultsDesc: "Prova a rimuovere uno dei filtri o a cercare una parola chiave più ampia.",
        viewDetails: "Scopri i dettagli →",
        suggestPrompt: "Manca un laboratorio, una tesi o una realtà padovana?",
        suggestLink: "Suggerisci un'opportunità →"
      },
      detail: {
        backToList: "← Torna a tutte le opportunità",
        notFoundTitle: "Opportunità non trovata",
        notFoundDesc: "L'iniziativa cercata potrebbe essere stata spostata o archiviata.",
        aboutTitle: "Descrizione dell'iniziativa",
        howToJoinTitle: "Come partecipare",
        quickFactsTitle: "Informazioni Principali",
        organization: "Ente / Gruppo",
        category: "Categoria",
        department: "Dipartimento / Ambito",
        location: "Luogo",
        commitment: "Impegno",
        impactLabel: "Impatto Climatico",
        contactsTitle: "Contatti dell'Iniziativa",
        contactPerson: "Referente",
        email: "Email",
        website: "Sito / Link",
        sendEmailBtn: "Contatta l'iniziativa",
        relatedTitle: "Altre iniziative in questa categoria"
      },
      motivation: {
        eyebrow: "La Nostra Motivazione",
        title: "Perché nasce Green Hub — e perché il tuo contributo conta",
        subtitle: "Superare la rassegnazione climatica attraverso rigore scientifico, senso di comunità e azione concreta all'Università di Padova.",
        s1Title: "Perché nasce Green Hub",
        s1Text1: "Moltissimi studenti hanno a cuore la sfida climatica, ma faticano a trasformare questa sensibilità in pratica. Le opportunità esistono, ma sono frammentate tra bacheche dipartimentali, social e associazioni locali.",
        s1Text2: "Green Hub raccoglie percorsi accademici, lavorativi, civici e quotidiani in un'unica piattaforma progettata per UniPd e la città di Padova.",
        s2Title: "Perché è importante il contributo individuale",
        s2Text1: "L'azione individuale non riguarda il senso di colpa solitario, ma l'innesco dei punti di svolta sociali. Le scelte visibili modificano le norme sociali, orientano le istituzioni e sviluppano competenze reali.",
        s2Text2: "Quando uno studente sceglie una tesi sul clima, cambia modo di spostarsi o entra in un gruppo di ricerca, genera un effetto moltiplicatore in aula e nella propria rete.",
        s3Title: "Come le università guidano la transizione ecologica",
        s3Text1: "Le università sono laboratori viventi per la società. Con dipartimenti d'eccellenza in ingegneria, scienze della vita, economia e scienze umane, UniPd forma le conoscenze e i professionisti della decarbonizzazione.",
        s3Text2: "Integrando didattica, ricerca, gestione dei campus e dialogo con la città di Padova, l'ateneo accelera soluzioni replicabili su larga scala.",
        s4Title: "Il ruolo degli studenti",
        s4Text1: "Gli studenti sono il ponte tra la ricerca d'avanguardia e il mondo di domani: portano visione interdisciplinare, spirito critico ed energia per connettere campus e quartieri.",
        infographic1Title: "L'Ecosistema Moltiplicatore Universitario",
        infographic1Sub: "Come l'azione di uno studente genera impatto su quattro livelli",
        infographic2Title: "Dall'Intenzione all'Azione: Colmare il Divario",
        infographic2Sub: "Cosa frena l'impegno e come Green Hub rimuove ogni ostacolo",
        ctaTitle: "Pronto a fare il tuo primo passo concreto?",
        ctaBtn: "Esplora le Opportunità"
      },
      climate: {
        eyebrow: "Scienza del Clima & Azione",
        title: "Capire il cambiamento climatico — senza catastrofismi",
        subtitle: "Basi scientifiche chiare, un quiz interattivo sui settori più impattanti, soluzioni globali e azioni quotidiane.",
        problemTitle: "Cosa sta succedendo al clima?",
        problemP1: "L'atmosfera terrestre funziona come una coperta termica. I gas serra — soprattutto anidride carbonica (CO₂) da combustibili fossili, oltre a metano (CH₄) e protossido di azoto (N₂O) — trattengono il calore in uscita aumentando la temperatura media globale.",
        problemP2: "Dalla fine dell'Ottocento le attività umane hanno riscaldato il pianeta di circa 1,2–1,3°C. La scienza è chiara: ogni decimo di grado evitato protegge ecosistemi, sicurezza alimentare e salute pubblica.",
        problemP3: "La buona notizia è che le tecnologie chiave per ridurre rapidamente le emissioni — fotovoltaico, eolico, batterie, pompe di calore, mobilità elettrica ed economia circolare — stanno già crescendo in tutto il mondo.",
        quizEyebrow: "Quiz Interattivo",
        quizTitle: "Quali sono i settori più impattanti sulle emissioni?",
        quizSubtitle: "Metti alla prova la tua intuizione sui principali settori responsabili dei gas serra globali (dati IPCC / Our World in Data).",
        solutionsTitle: "Le soluzioni globali già in corso",
        solutionsSub: "La decarbonizzazione si poggia su quattro grandi trasformazioni sinergiche:",
        lifestyleTitle: "Azioni concrete per uno stile di vita più sostenibile",
        lifestyleSub: "Scelte pratiche e positive che puoi adottare subito da studente a Padova:"
      },
      informed: {
        eyebrow: "Fonti Affidabili",
        title: "Stare informati sul cambiamento climatico",
        subtitle: "I migliori siti, dataset aperti, newsletter, report scientifici e canali YouTube per informarsi con rigore ed evitare titoli sensazionalistici.",
        filterAll: "Tutte le risorse",
        filterWebsite: "Siti & Dati",
        filterReport: "Report Scientifici",
        filterNewsletter: "Newsletter",
        filterYoutube: "Canali YouTube",
        visitResource: "Apri risorsa ↗",
        infographicTitle: "Come leggere le notizie sul clima con metodo scientifico",
        infographicSub: "Quattro verifiche rapide per distinguere dati solidi da titoli fuorvianti"
      },
      about: {
        eyebrow: "Chi Siamo",
        title: "Catharsis e il progetto Green Hub",
        subtitle: "Un'iniziativa nata a Padova per trasformare la sensibilità climatica in partecipazione accademica, civica e professionale.",
        storyTitle: "Il progetto Catharsis",
        storyP1: "Catharsis nasce da un gruppo di studenti e giovani ricercatori dell'Università di Padova davanti a un paradosso evidente: tantissimi studenti vogliono contribuire alla transizione ecologica, ma non trovano un punto di accesso chiaro sul territorio.",
        storyP2: "Invece di limitarsi a un'altra campagna di sensibilizzazione astratta, Catharsis ha progettato Green Hub: un ponte operativo tra studenti, laboratori, associazioni, aziende sostenibili e vita quotidiana a Padova.",
        missionTitle: "La Nostra Missione",
        missionText: "Rendere l'azione per il clima accessibile, positiva, scientificamente fondata e condivisa per ogni studente e cittadino a Padova.",
        objectivesTitle: "I Nostri Obiettivi",
        teamTitle: "Il Team",
        teamSub: "Studenti e coordinatori provenienti da diversi dipartimenti dell'Università di Padova."
      },
      suggest: {
        eyebrow: "Co-Crea Green Hub",
        title: "Suggerisci una nuova opportunità",
        subtitle: "Conosci un gruppo di ricerca, una tesi, un tirocinio, un evento, un'associazione o un locale sostenibile a Padova? Segnalacelo!",
        noticeTitle: "Verifica editoriale prima della pubblicazione",
        noticeDesc: "Il pulsante Invia NON pubblica automaticamente il contenuto sul sito. Ogni proposta viene verificata dal team di Catharsis per accuratezza, attinenza con Padova/UniPd e validità dei contatti.",
        fieldName: "Nome e Cognome *",
        fieldEmail: "Email *",
        fieldTitle: "Titolo dell'opportunità *",
        fieldCategory: "Categoria *",
        fieldOrg: "Ente proponente / Dipartimento *",
        fieldLinks: "Eventuali link (sito web, bando, social — opzionale)",
        fieldDesc: "Descrizione e modalità di partecipazione *",
        submitBtn: "Invia proposta per revisione",
        successTitle: "Proposta ricevuta per revisione editoriale!",
        successDesc: "Grazie per contribuire a Green Hub. La proposta NON è stata pubblicata direttamente: il team Catharsis la verificherà prima dell'inserimento.",
        copyBtn: "Copia riepilogo negli appunti",
        copiedMsg: "Copiato!",
        mailtoBtn: "Invia tramite client email",
        resetBtn: "Invia un'altra proposta"
      },
      faq: {
        eyebrow: "Domande Frequenti",
        title: "FAQ — Domande & Risposte",
        subtitle: "Tutto quello che c'è da sapere su Green Hub, sulla partecipazione a Padova e sul progetto Catharsis."
      },
      contacts: {
        eyebrow: "Restiamo in Contatto",
        title: "Contatti e Feedback",
        subtitle: "Hai domande, proposte di collaborazione con Catharsis o vuoi raccontarci come hai usato Green Hub? Scrivici qui.",
        channelsTitle: "Canali Diretti",
        feedbackTitle: "Raccontaci la tua esperienza con Green Hub",
        feedbackSub: "Lascia un commento, segnala contatti da aggiornare o raccontaci a quale iniziativa hai partecipato.",
        fbName: "Nome (opzionale)",
        fbEmail: "Email (opzionale, se desideri risposta)",
        fbTopic: "Argomento del feedback",
        fbMessage: "La tua esperienza o messaggio *",
        fbSubmit: "Invia feedback",
        fbSuccessTitle: "Grazie per il tuo feedback!",
        fbSuccessDesc: "Il tuo messaggio è stato registrato per la revisione del team (non viene pubblicato automaticamente)."
      },
      privacy: {
        eyebrow: "Trasparenza",
        title: "Informativa Privacy",
        subtitle: "Come Green Hub e Catharsis gestiscono la lingua selezionata e i moduli di segnalazione."
      }
    }
  };

  function getLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "it") {
      localStorage.setItem(STORAGE_KEY, urlLang);
      return urlLang;
    }
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "it" ? "it" : "en";
  }

  function setLang(lang) {
    const normalized = lang === "it" ? "it" : "en";
    localStorage.setItem(STORAGE_KEY, normalized);
    document.documentElement.lang = normalized;
    applyTranslations();
    window.dispatchEvent(new CustomEvent("greenhub:langchange", { detail: { lang: normalized } }));
  }

  function resolveKey(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function t(key, vars) {
    const lang = getLang();
    let str = resolveKey(TRANSLATIONS[lang], key) || resolveKey(TRANSLATIONS.en, key) || key;
    if (vars && typeof str === "string") {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), vars[k]);
      });
    }
    return str;
  }

  function pick(biObj) {
    if (!biObj) return "";
    if (typeof biObj === "string") return biObj;
    const lang = getLang();
    return biObj[lang] || biObj.en || "";
  }

  function applyTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });
  }

  window.GreenHubI18n = {
    getLang,
    setLang,
    t,
    pick,
    applyTranslations
  };
})();
