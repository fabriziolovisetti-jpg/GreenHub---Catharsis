/* ==========================================================================
   Green Hub — Categories, UniPd Departments & Opportunities Catalog
   ========================================================================== */

window.GREENHUB_DATA = {
  categories: [
    {
      id: "research",
      name: { en: "Research & PhD", it: "Ricerca e PhD" },
      shortDesc: {
        en: "PhD fellowships, sustainability labs, and multidisciplinary UniPd research teams.",
        it: "Dottorati, laboratori di sostenibilità e gruppi di ricerca multidisciplinari UniPd."
      },
      icon: "microscope"
    },
    {
      id: "thesis",
      name: { en: "Bachelor's & Master's Theses", it: "Tesi Triennali / Magistrali" },
      shortDesc: {
        en: "Thesis proposals on decarbonization, ecology, circular economy, and climate modeling.",
        it: "Proposte di tesi su decarbonizzazione, ecologia, economia circolare e modelli climatici."
      },
      icon: "book"
    },
    {
      id: "internships",
      name: { en: "Internships", it: "Tirocini" },
      shortDesc: {
        en: "Curricular and extracurricular internships with green companies, NGOs, and campus offices.",
        it: "Tirocini curriculari ed extracurriculari in aziende green, ONG e uffici d'ateneo."
      },
      icon: "briefcase"
    },
    {
      id: "green-jobs",
      name: { en: "Green Jobs", it: "Green Jobs" },
      shortDesc: {
        en: "Junior positions and fellowships in clean energy, ESG analytics, and urban sustainability.",
        it: "Posizioni junior e fellowship in energia pulita, analisi ESG e sostenibilità urbana."
      },
      icon: "sparkles"
    },
    {
      id: "volunteering",
      name: { en: "Volunteering", it: "Volontariato" },
      shortDesc: {
        en: "Hands-on biodiversity care, river cleanups, repair cafés, and food-saving hubs in Padova.",
        it: "Tutela biodiversità, pulizia argini, repair café e recupero alimentare a Padova."
      },
      icon: "heart"
    },
    {
      id: "activism",
      name: { en: "Activism", it: "Attivismo" },
      shortDesc: {
        en: "Student climate networks, campus policy advocacy, and civic engagement movements.",
        it: "Reti studentesche per il clima, advocacy in ateneo e movimenti civici partecipativi."
      },
      icon: "megaphone"
    },
    {
      id: "events",
      name: { en: "Events", it: "Eventi" },
      shortDesc: {
        en: "Seminars, climate hackathons, workshops, and sustainability festivals across Padova.",
        it: "Seminari, hackathon sul clima, workshop e festival della sostenibilità a Padova."
      },
      icon: "calendar"
    },
    {
      id: "habits",
      name: { en: "Sustainable Habits", it: "Abitudini Sostenibili" },
      shortDesc: {
        en: "Energy-saving tips, low-carbon routines, and vegan/vegetarian-friendly places in Padova.",
        it: "Consigli per risparmiare energia, ridurre la CO₂ e locali vegan/veg-friendly a Padova."
      },
      icon: "leaf"
    }
  ],

  departments: [
    { id: "DAFNAE", name: { en: "DAFNAE — Agronomy, Food & Environment", it: "DAFNAE — Agronomia, Alimenti e Ambiente" } },
    { id: "DII", name: { en: "DII — Industrial Engineering", it: "DII — Ingegneria Industriale" } },
    { id: "ICEA", name: { en: "ICEA — Civil & Environmental Engineering", it: "ICEA — Ingegneria Civile e Ambientale" } },
    { id: "BIO", name: { en: "DiBio — Biology", it: "DiBio — Biologia" } },
    { id: "GEOSCIENZE", name: { en: "Geosciences", it: "Geoscienze" } },
    { id: "DSEA", name: { en: "dSEA — Economics & Management", it: "dSEA — Scienze Economiche e Aziendali" } },
    { id: "DFA", name: { en: "DFA — Physics & Astronomy", it: "DFA — Fisica e Astronomia" } },
    { id: "CITY", name: { en: "Ateneo & Padova City-wide", it: "Ateneo e Città di Padova" } }
  ],

  opportunities: [
    {
      id: "unipd-energy-transition-lab",
      category: "research",
      department: "DII",
      image: "assets/research-hub.jpg",
      title: {
        en: "Smart Grids & Renewable Energy Communities Lab",
        it: "Laboratorio Smart Grid e Comunità Energetiche Rinnovabili"
      },
      summary: {
        en: "Join a UniPd research group modeling local solar-plus-storage microgrids and energy communities in Veneto.",
        it: "Partecipa al gruppo di ricerca UniPd su microreti fotovoltaiche con accumulo e comunità energetiche in Veneto."
      },
      description: {
        en: "The Energy Systems & Decarbonization Group at the Department of Industrial Engineering investigates how university campuses and Padova neighborhoods can share clean solar electricity through local energy communities. Research fellows and PhD candidates work with real smart-meter telemetry, optimization algorithms, and grid resilience simulations.",
        it: "Il gruppo Sistemi Energetici e Decarbonizzazione del DII studia come i campus universitari e i quartieri di Padova possano condividere energia solare tramite comunità energetiche locali. Dottorandi e borsisti lavorano con dati reali di smart meter, modelli di ottimizzazione e simulazioni di resilienza della rete."
      },
      howToJoin: {
        en: "Send a short motivation note and your CV/academic transcript to the lab coordinator. Open to Engineering, Physics, and Data Science profiles.",
        it: "Invia una breve nota motivazionale e il CV al coordinatore del laboratorio. Aperto a profili in Ingegneria, Fisica e Data Science."
      },
      organization: { en: "UniPd — Dept. of Industrial Engineering (DII)", it: "UniPd — Dip. di Ingegneria Industriale (DII)" },
      location: { en: "Via Gradenigo 6/A, Portello, Padova", it: "Via Gradenigo 6/A, Portello, Padova" },
      commitment: { en: "PhD / Research Fellowship", it: "Dottorato / Borsa di ricerca" },
      impact: { en: "Enables 25–40% peak grid decarbonization in pilot districts", it: "Abilita -25/40% di picco emissivo nei quartieri pilota" },
      contact: {
        person: "Dr. Elena Marchetti — Lab Coordinator",
        email: "energy.transitions@unipd.example.org",
        website: "https://www.unipd.it"
      }
    },
    {
      id: "agripolis-soil-carbon-phd",
      category: "research",
      department: "DAFNAE",
      image: "",
      title: {
        en: "Agroecology & Soil Carbon Sequestration Group",
        it: "Gruppo di Ricerca in Agroecologia e Sequestro di Carbonio"
      },
      summary: {
        en: "Research opportunities at Campus Agripolis studying regenerative farming and carbon-negative soils in the Po Valley.",
        it: "Opportunità di ricerca ad Agripolis su agricoltura rigenerativa e sequestro di carbonio nei suoli della Pianura Padana."
      },
      description: {
        en: "Based at the Legnaro Agripolis Campus, this multidisciplinary team combines agronomy, soil microbiology, and satellite remote sensing to measure how cover crops and agroforestry lock atmospheric CO₂ into healthy agricultural soils while boosting drought resilience.",
        it: "Con sede al Campus di Agripolis a Legnaro, il team combina agronomia, microbiologia del suolo e telerilevamento satellitare per misurare come colture di copertura e agroforestazione fissino CO₂ nei suoli agricoli aumentando la resilienza alla siccità."
      },
      howToJoin: {
        en: "Check annual PhD calls or contact the PI for visiting student research assistantships during the spring semester.",
        it: "Consulta i bandi di dottorato annuali o contatta il referente per collaborazioni studentesche nel semestre primaverile."
      },
      organization: { en: "UniPd — DAFNAE (Agripolis)", it: "UniPd — DAFNAE (Agripolis)" },
      location: { en: "Viale dell'Università 16, Legnaro (PD)", it: "Viale dell'Università 16, Legnaro (PD)" },
      commitment: { en: "PhD / Visiting Student Assistant", it: "PhD / Collaborazione studentesca" },
      impact: { en: "Quantifies scalable nature-based carbon sinks", it: "Quantifica assorbimenti naturali scalabili" },
      contact: {
        person: "Prof. Marco Bellini",
        email: "agroecology.lab@unipd.example.org",
        website: "https://www.dafnae.unipd.it"
      }
    },
    {
      id: "thesis-urban-heat-padova",
      category: "thesis",
      department: "ICEA",
      image: "",
      title: {
        en: "Master's Thesis: Mapping Urban Heat Islands & Green Corridors in Padova",
        it: "Tesi Magistrale: Mappatura Isole di Calore e Corridoi Verdi a Padova"
      },
      summary: {
        en: "Use GIS, thermal satellite imagery, and microclimate sensors to prioritize shade trees and cool pavements in Padova.",
        it: "Usa GIS, immagini termiche satellitari e sensori per individuare dove piantare alberi e ridurre le isole di calore a Padova."
      },
      description: {
        en: "Summer heatwaves disproportionately affect dense urban streets. This Master's thesis pairs Copernicus thermal data with bicycle-mounted temperature transects across Arcella, Portello, and Centro Storico to produce an actionable cooling roadmap for municipal planners.",
        it: "Le ondate di calore estive colpiscono in modo diseguale i quartieri cittadini. Questa tesi integra dati termici Copernicus con rilevazioni in bicicletta tra Arcella, Portello e Centro Storico per proporre una mappa operativa di raffrescamento urbano."
      },
      howToJoin: {
        en: "Email the supervisor with your preferred thesis window and brief GIS/Python experience.",
        it: "Scrivi al relatore indicando il periodo previsto per la tesi e le tue basi GIS o Python."
      },
      organization: { en: "UniPd — Dept. ICEA (GIS & Urban Climate)", it: "UniPd — Dip. ICEA (GIS e Clima Urbano)" },
      location: { en: "Via Marzolo 9, Padova", it: "Via Marzolo 9, Padova" },
      commitment: { en: "4–6 months (Master's Thesis)", it: "4–6 mesi (Tesi Magistrale)" },
      impact: { en: "Supports municipal adaptation and cooling plans", it: "Supporta i piani comunali di adattamento climatico" },
      contact: {
        person: "Prof.ssa Chiara Nardi",
        email: "urbanclimate.thesis@unipd.example.org",
        website: "https://www.dicea.unipd.it"
      }
    },
    {
      id: "thesis-circular-supply-chains",
      category: "thesis",
      department: "DSEA",
      image: "",
      title: {
        en: "Bachelor's/Master's Thesis: Circular Business Models in Veneto SMEs",
        it: "Tesi Triennale/Magistrale: Modelli di Economia Circolare nelle PMI Venete"
      },
      summary: {
        en: "Analyze industrial symbiosis, product-as-a-service, and Scope 3 emissions among local manufacturing firms.",
        it: "Analizza simbiosi industriale, product-as-a-service ed emissioni Scope 3 nelle imprese manifatturiere del territorio."
      },
      description: {
        en: "Suitable for Economics, Management, and Environmental Engineering students. You will interview 8–10 local enterprises implementing material recovery or repair-by-design, quantifying both economic viability and lifecycle CO₂ reductions.",
        it: "Adatta a studenti di Economia, Management e Ingegneria Ambientale. Analizzerai 8–10 aziende locali attive nel recupero materiali e riparabilità, misurando sostenibilità economica e riduzione delle emissioni nel ciclo di vita."
      },
      howToJoin: {
        en: "Book a 15-minute thesis orientation slot via email with your study track.",
        it: "Prenota un colloquio di orientamento di 15 minuti via email indicando il tuo corso di laurea."
      },
      organization: { en: "UniPd — Dept. dSEA Sustainability Hub", it: "UniPd — Dip. dSEA Sustainability Hub" },
      location: { en: "Via del Santo 33, Padova", it: "Via del Santo 33, Padova" },
      commitment: { en: "3–5 months (Bachelor's or Master's)", it: "3–5 mesi (Triennale o Magistrale)" },
      impact: { en: "Accelerates circular adoption in regional supply chains", it: "Accelera l'economia circolare nelle filiere locali" },
      contact: {
        person: "Dr. Lorenzo Ferri",
        email: "circular.thesis@unipd.example.org",
        website: "https://www.economia.unipd.it"
      }
    },
    {
      id: "thesis-biodiversity-euganei",
      category: "thesis",
      department: "BIO",
      image: "",
      title: {
        en: "Bachelor's Thesis: Pollinator Resilience in Colli Euganei",
        it: "Tesi Triennale: Resilienza degli Impollinatori nei Colli Euganei"
      },
      summary: {
        en: "Fieldwork monitoring wild bees and flowering corridors in collaboration with regional park biologists.",
        it: "Attività sul campo su api selvatiche e corridoi fioriti in collaborazione con i biologi del Parco Colli Euganei."
      },
      description: {
        en: "Combine pleasant spring field transects in the Euganean Hills with data analysis in R. You will compare pollinator diversity between traditional vineyards and ecological meadow buffers.",
        it: "Unisci uscite primaverili sui Colli Euganei ad analisi dati in R, confrontando la biodiversità degli impollinatori tra vigneti tradizionali e fasce ecologiche fiorite."
      },
      howToJoin: {
        en: "Write to the Biology department contact before February for spring field season.",
        it: "Contatta il referente di Biologia entro febbraio per la stagione di campionamento primaverile."
      },
      organization: { en: "UniPd — Dept. of Biology (DiBio)", it: "UniPd — Dip. di Biologia (DiBio)" },
      location: { en: "Via Ugo Bassi 58/B, Padova & Colli Euganei", it: "Via Ugo Bassi 58/B, Padova e Colli Euganei" },
      commitment: { en: "3 months (Bachelor's Thesis)", it: "3 mesi (Tesi Triennale)" },
      impact: { en: "Guides biodiversity-friendly land management", it: "Orienta la gestione agricola pro-biodiversità" },
      contact: {
        person: "Dr.ssa Giulia Conti",
        email: "pollinators.dibio@unipd.example.org",
        website: "https://www.biologia.unipd.it"
      }
    },
    {
      id: "internship-unipd-sostenibile",
      category: "internships",
      department: "CITY",
      image: "",
      title: {
        en: "Curricular Internship: UniPd Sustainability Office & Campus Carbon Audit",
        it: "Tirocinio Curriculare: Ufficio Sostenibilità UniPd & Bilancio Carbonio"
      },
      summary: {
        en: "Support university-wide mobility surveys, plastic-free campus campaigns, and GHG inventory reporting.",
        it: "Supporta indagini sulla mobilità studentesca, campagne plastic-free e rendicontazione delle emissioni d'Ateneo."
      },
      description: {
        en: "Work directly alongside UniPd's sustainability staff on real campus operations: analyzing commuter survey datasets, designing communication kits for freshmen, and helping coordinate RUS (Network of Universities for Sustainable Development) initiatives.",
        it: "Affianca lo staff sostenibilità dell'Ateneo su progetti operativi: analisi dei dati sugli spostamenti casa-università, campagne per le matricole e coordinamento delle attività nella rete RUS."
      },
      howToJoin: {
        en: "Apply via the UniPd Career Service / Stage portal or email the office for upcoming semester slots.",
        it: "Candidati tramite il portale Stage UniPd o scrivi all'ufficio per le finestre del prossimo semestre."
      },
      organization: { en: "UniPd Sostenibile", it: "UniPd Sostenibile" },
      location: { en: "Palazzo Bo / Central Administration, Padova", it: "Palazzo Bo / Amministrazione Centrale, Padova" },
      commitment: { en: "150–300 hours (Curricular Internship)", it: "150–300 ore (Tirocinio Curriculare)" },
      impact: { en: "Directly shapes sustainability policy for ~70k students", it: "Orienta le politiche green per ~70.000 studenti" },
      contact: {
        person: "UniPd Sustainability Team",
        email: "sostenibilita.stage@unipd.example.org",
        website: "https://www.unipd.it/sostenibile"
      }
    },
    {
      id: "internship-geothermal-hydro",
      category: "internships",
      department: "GEOSCIENZE",
      image: "",
      title: {
        en: "Internship: Low-Enthalpy Geothermal Heating Systems in Veneto",
        it: "Tirocinio: Sistemi Geotermici a Bassa Entalpia in Veneto"
      },
      summary: {
        en: "Technical internship mapping shallow geothermal potential for clean building heating around Padova.",
        it: "Tirocinio tecnico sulla mappatura del potenziale geotermico per il riscaldamento pulito degli edifici."
      },
      description: {
        en: "Partnering with a Padova engineering consultancy and the Department of Geosciences, interns assist with borehole thermal response analysis and geothermal heat-pump feasibility reports for schools and public buildings.",
        it: "In collaborazione con uno studio tecnico padovano e Geoscienze, il tirocinante supporta l'analisi di risposta termica del sottosuolo e studi di fattibilità per pompe di calore geotermiche."
      },
      howToJoin: {
        en: "Send your CV and completed hydrogeology/energy courses to the internship tutor.",
        it: "Invia CV ed esami sostenuti in idrogeologia o energetica al tutor aziendale."
      },
      organization: { en: "GeoThermal Veneto & Dept. of Geosciences", it: "GeoThermal Veneto & Dip. di Geoscienze" },
      location: { en: "Via Gradenigo 6, Padova", it: "Via Gradenigo 6, Padova" },
      commitment: { en: "3–6 months (Curricular / Extracurricular)", it: "3–6 mesi (Curriculare / Extracurriculare)" },
      impact: { en: "Replaces fossil gas boilers with clean thermal energy", it: "Sostituisce caldaie fossili con calore rinnovabile" },
      contact: {
        person: "Ing. Davide Rinaldi",
        email: "geothermal.intern@padovagreen.example.org",
        website: "https://www.geoscienze.unipd.it"
      }
    },
    {
      id: "greenjob-esg-junior",
      category: "green-jobs",
      department: "DSEA",
      image: "",
      title: {
        en: "Junior Sustainability & LCA Analyst (Padova Tech Hub)",
        it: "Junior Sustainability & LCA Analyst (Polo Tecnologico Padova)"
      },
      summary: {
        en: "Graduate role conducting product carbon footprints (LCA) and CSRD transition roadmaps for clean-tech clients.",
        it: "Ruolo junior dedicato a impronte carboniche di prodotto (LCA) e piani di transizione per aziende clean-tech."
      },
      description: {
        en: "Ideal for recent graduates in Environmental Engineering, Economics, or Physics. You will build lifecycle inventories, verify renewable energy procurement, and help regional companies set science-based decarbonization targets.",
        it: "Ideale per neolaureati in Ingegneria Ambientale, Economia o Fisica. Costruirai inventari LCA, analizzerai acquisti di energia rinnovabile e supporterai obiettivi Science-Based Target."
      },
      howToJoin: {
        en: "Submit your CV plus any university sustainability project or thesis abstract.",
        it: "Invia il CV insieme a un breve abstract della tua tesi o progetto universitario."
      },
      organization: { en: "NordEst Climate Advisory", it: "NordEst Climate Advisory" },
      location: { en: "Zona Industriale / Stazione, Padova", it: "Zona Industriale / Stazione, Padova" },
      commitment: { en: "Full-time Junior Position (Hybrid)", it: "Posizione Junior Full-time (Ibrida)" },
      impact: { en: "Guides measurable corporate Scope 1–3 reductions", it: "Guida riduzioni misurabili Scope 1–3 in azienda" },
      contact: {
        person: "Talent Team — NordEst Climate",
        email: "careers@nordestclimate.example.org",
        website: "https://www.linkedin.com"
      }
    },
    {
      id: "greenjob-solar-project-eng",
      category: "green-jobs",
      department: "DFA",
      image: "",
      title: {
        en: "Graduate Solar & Agrivoltaic Project Engineer",
        it: "Project Engineer Fotovoltaico e Agrivoltaico (Neolaureati)"
      },
      summary: {
        en: "Design dual-use agrivoltaic plants that generate clean electricity while shading crops against heat stress.",
        it: "Progetta impianti agrivoltaici che producono energia solare proteggendo le colture dallo stress termico."
      },
      description: {
        en: "Work with electrical engineers and agronomists across Northern Italy to size PV arrays, run irradiance simulations (PVsyst), and manage grid connection permits.",
        it: "Collabora con ingegneri elettrici e agronomi nel Nord Italia per dimensionare impianti fotovoltaici, simulare la producibilità (PVsyst) e seguire le pratiche di connessione."
      },
      howToJoin: {
        en: "Email your CV with subject 'Graduate Agrivoltaics Padova'.",
        it: "Invia il CV con oggetto 'Graduate Agrivoltaics Padova'."
      },
      organization: { en: "SolareVivo Energy Srl", it: "SolareVivo Energy Srl" },
      location: { en: "Padova Est (remote flexibility)", it: "Padova Est (con smart working)" },
      commitment: { en: "Full-time Graduate Role", it: "Full-time per neolaureati" },
      impact: { en: "Expands clean solar generation without sacrificing farmland", it: "Espande il solare senza sottrarre suolo agricolo" },
      contact: {
        person: "Ing. Sofia Moretti",
        email: "hiring@solarevivo.example.org",
        website: "https://www.solarevivo.example.org"
      }
    },
    {
      id: "volunteering-piovego-banks",
      category: "volunteering",
      department: "CITY",
      image: "",
      title: {
        en: "Piovego Riverbank Care & Urban Tree Stewardship",
        it: "Cura degli Argini del Piovego e Alberi Urbani"
      },
      summary: {
        en: "Saturday morning student-led cleanups, invasive species monitoring, and young-tree watering along Padova canals.",
        it: "Sabati mattina tra studenti per pulizia argini, monitoraggio specie e irrigazione di giovani alberi lungo i canali."
      },
      description: {
        en: "A welcoming, outdoor community activity right behind the Portello university district. Meet fellow students from every faculty, restore canal ecosystems, and enjoy a zero-waste picnic afterwards.",
        it: "Un'attività accogliente all'aria aperta proprio dietro il polo universitario del Portello. Conosci studenti di altre facoltà, rigenera gli argini e condividi un picnic plastic-free."
      },
      howToJoin: {
        en: "No prior experience needed—gloves and tools provided. RSVP via email or Telegram group link.",
        it: "Nessuna esperienza richiesta: guanti e attrezzatura forniti. Iscriviti via email o gruppo Telegram."
      },
      organization: { en: "Amici del Piovego & Catharsis Volunteers", it: "Amici del Piovego & Volontari Catharsis" },
      location: { en: "Lungargine Piovego (Portello), Padova", it: "Lungargine Piovego (Portello), Padova" },
      commitment: { en: "2–3 hours / month (Flexible)", it: "2–3 ore al mese (Flessibile)" },
      impact: { en: "Protects urban biodiversity and cools city walkways", it: "Tutela la biodiversità urbana e i percorsi verdi" },
      contact: {
        person: "Matteo Rossi — Volunteer Lead",
        email: "piovego@catharsis-greenhub.example.org",
        website: "https://t.me/example"
      }
    },
    {
      id: "volunteering-repair-cafe",
      category: "volunteering",
      department: "CITY",
      image: "",
      title: {
        en: "Padova Student Repair Café & Bike Fix-It Hub",
        it: "Repair Café Studentesco & Ciclofficina Popolare Padova"
      },
      summary: {
        en: "Help students repair laptops, small appliances, clothes, and bicycles instead of throwing them away.",
        it: "Aiuta altri studenti a riparare computer, piccoli elettrodomestici, abiti e biciclette invece di buttarli."
      },
      description: {
        en: "Every second Thursday evening, volunteer tinkerers, cyclists, and curious beginners gather to extend the life of everyday student gear. Learn practical soldering, bike brake tuning, or sewing while cutting e-waste.",
        it: "Ogni due giovedì sera, volontari esperti e principianti curiosi si ritrovano per allungare la vita agli oggetti di uso quotidiano, riducendo rifiuti elettronici e favorendo la mobilità ciclabile."
      },
      howToJoin: {
        en: "Drop in at the next session or write to join the volunteer roster (even 1 evening a month helps!).",
        it: "Passa al prossimo incontro o scrivici per entrare tra i volontari (basta anche una sera al mese)."
      },
      organization: { en: "CicloOfficina & Repair Padova", it: "CicloOfficina & Repair Padova" },
      location: { en: "Quartiere Arcella / Vicolo Portello, Padova", it: "Quartiere Arcella / Vicolo Portello, Padova" },
      commitment: { en: "1–2 evenings / month", it: "1–2 sere al mese" },
      impact: { en: "Extends product lifespans & keeps 400+ bikes rolling", it: "Allunga la vita dei prodotti e mantiene 400+ bici attive" },
      contact: {
        person: "Sara Zanon",
        email: "repaircafe@padovagreen.example.org",
        website: "https://www.repaircafe.org"
      }
    },
    {
      id: "activism-campus-climate-network",
      category: "activism",
      department: "CITY",
      image: "",
      title: {
        en: "UniPd Student Climate Assembly & Green Campus Advocacy",
        it: "Assemblea Studentesca Clima & Advocacy Campus Sostenibile"
      },
      summary: {
        en: "Constructive student coalition proposing bike-lane upgrades, plant-forward canteens, and energy transparency at UniPd.",
        it: "Coalizione studentesca costruttiva per più ciclabili, mense plant-forward e trasparenza energetica in Ateneo."
      },
      description: {
        en: "Open bi-weekly working groups drafting evidence-based proposals for university governance and Padova City Council. Perfect if you want to practice public speaking, policy analysis, and collaborative organizing.",
        it: "Gruppi di lavoro aperti ogni due settimane per scrivere proposte basate su dati da presentare agli organi d'Ateneo e al Comune di Padova. Ideale per allenare public speaking, policy e lavoro di squadra."
      },
      howToJoin: {
        en: "Join the open onboarding meeting on campus or send a message to receive the next agenda.",
        it: "Partecipa al prossimo incontro aperto in campus o scrivici per ricevere l'ordine del giorno."
      },
      organization: { en: "Rete Studenti per la Transizione Padova", it: "Rete Studenti per la Transizione Padova" },
      location: { en: "Complesso Fiore di Botta / Palazzo Bo, Padova", it: "Complesso Fiore di Botta / Palazzo Bo, Padova" },
      commitment: { en: "2 hours every 2 weeks", it: "2 ore ogni 2 settimane" },
      impact: { en: "Drives institutional policy shifts across campus", it: "Promuove cambiamenti concreti nelle politiche d'Ateneo" },
      contact: {
        person: "Beatrice Galli",
        email: "assembly@unipdclimate.example.org",
        website: "https://www.instagram.com"
      }
    },
    {
      id: "event-padova-climathon",
      category: "events",
      department: "ICEA",
      image: "",
      title: {
        en: "Padova Climate Innovation Hackathon (24h Student Challenge)",
        it: "Hackathon per l'Innovazione Climatica a Padova (Sfida 24h)"
      },
      summary: {
        en: "Interdisciplinary weekend sprint where mixed student teams prototype solutions for Padova's net-zero roadmap.",
        it: "Maratona creativa interdisciplinare in cui team misti di studenti progettano soluzioni per Padova Net-Zero."
      },
      description: {
        en: "Engineers, biologists, economists, and designers team up with mentors from UniPd and local startups to tackle real challenges in circular food packaging, campus energy savings, and smart mobility.",
        it: "Ingegneri, biologi, economisti e designer collaborano con mentor di UniPd e startup locali su sfide reali: packaging circolare, risparmio energetico nei poli didattici e mobilità intelligente."
      },
      howToJoin: {
        en: "Register solo or as a team of 3–5 students; meals and coworking space included.",
        it: "Iscriviti singolarmente o in team da 3–5 studenti; pasti e spazi di coworking inclusi."
      },
      organization: { en: "Catharsis × UniPd Innovation Hub", it: "Catharsis × UniPd Innovation Hub" },
      location: { en: "Galileo Visionary District / Portello, Padova", it: "Galileo Visionary District / Portello, Padova" },
      commitment: { en: "1 Weekend (Spring Edition)", it: "1 Weekend (Edizione Primaverile)" },
      impact: { en: "Launches student prototypes into local pilot projects", it: "Trasforma idee studentesche in progetti pilota locali" },
      contact: {
        person: "Events Team — Catharsis",
        email: "climathon@catharsis-greenhub.example.org",
        website: "https://www.unipd.it"
      }
    },
    {
      id: "event-orto-botanico-dialogues",
      category: "events",
      department: "BIO",
      image: "",
      title: {
        en: "Orto Botanico Climate & Biodiversity Evening Dialogues",
        it: "Dialoghi su Clima e Biodiversità all'Orto Botanico"
      },
      summary: {
        en: "Monthly accessible talks with climate scientists, energy economists, and urban ecologists in the world's oldest botanical garden.",
        it: "Incontri mensili accessibili con climatologi, economisti dell'energia ed ecologi all'Orto Botanico di Padova."
      },
      description: {
        en: "Free entry for UniPd students. Each evening features a 30-minute clear scientific briefing followed by open Q&A and networking with local sustainability clubs.",
        it: "Ingresso gratuito per studenti UniPd. Ogni serata prevede 30 minuti di divulgazione scientifica chiara seguiti da domande aperte e incontro con le associazioni locali."
      },
      howToJoin: {
        en: "Reserve a free student seat via email or event link 48h in advance.",
        it: "Prenota un posto gratuito studenti via email o link evento con 48h di anticipo."
      },
      organization: { en: "Orto Botanico & Green Hub Speakers", it: "Orto Botanico & Green Hub Speakers" },
      location: { en: "Via Orto Botanico 15, Padova", it: "Via Orto Botanico 15, Padova" },
      commitment: { en: "1 evening / month", it: "1 serata al mese" },
      impact: { en: "Builds scientific climate literacy across faculties", it: "Diffonde cultura scientifica climatica tra le facoltà" },
      contact: {
        person: "Dr.ssa Anna Visentin",
        email: "dialogues@ortobotanicopd.example.org",
        website: "https://www.ortobotanicopd.it"
      }
    },
    {
      id: "habits-student-energy-kit",
      category: "habits",
      department: "CITY",
      image: "",
      title: {
        en: "Padova Student Flat Energy & Carbon Saving Guide",
        it: "Guida Risparmio Energetico & Bassa CO₂ per Case Studentesche"
      },
      summary: {
        en: "Practical steps to cut apartment heating/electricity waste by 20–30% while lowering your monthly utility bills.",
        it: "Azioni pratiche per ridurre del 20–30% i consumi elettrici e di riscaldamento in appartamento risparmiando in bolletta."
      },
      description: {
        en: "Heating accounts for the largest share of household emissions in Northern Italy. Simple upgrades—setting thermostatic valves to 19–20°C, bleeding radiators before winter, switching to LED bulbs, cold-water laundry cycles, and unplugging standby strips—save both ~350 kg CO₂/year and real money for shared flats.",
        it: "Il riscaldamento è la prima voce emissiva domestica nel Nord Italia. Piccoli accorgimenti — valvole termostatiche a 19–20°C, sfiato dei termosifoni, lampadine LED, lavaggi a 30°C ed eliminazione degli standby — fanno risparmiare circa 350 kg di CO₂/anno e riducono la bolletta."
      },
      howToJoin: {
        en: "Download the room-by-room checklist or request a free student peer energy checkup for your shared flat.",
        it: "Scarica la checklist stanza per stanza o richiedi un check-up energetico gratuito tra pari per il tuo appartamento."
      },
      organization: { en: "Green Hub Everyday Action Lab", it: "Green Hub — Laboratorio Abitudini Quotidiane" },
      location: { en: "All student flats in Padova", it: "Tutti gli appartamenti universitari a Padova" },
      commitment: { en: "Daily habit · Instant savings", it: "Abitudine quotidiana · Risparmio immediato" },
      impact: { en: "~350 kg CO₂e saved + lower bills per student/year", it: "~350 kg CO₂e risparmiati + bollette più leggere/anno" },
      contact: {
        person: "Catharsis Habits Team",
        email: "habits@catharsis-greenhub.example.org",
        website: "climate-change.html"
      }
    },
    {
      id: "habits-veg-vegan-padova",
      category: "habits",
      department: "CITY",
      image: "",
      title: {
        en: "Vegetarian & Vegan-Friendly Spots Map in Padova",
        it: "Mappa Locali Vegetariani e Vegan-Friendly a Padova"
      },
      summary: {
        en: "Curated student-budget cafés, trattorias, and ESU canteen tips for delicious plant-rich meals around campus.",
        it: "Locali, bistrot a misura di studente e consigli per pasti plant-based gustosi vicino ai poli universitari."
      },
      description: {
        en: "Shifting just 3–4 meals per week to plant-based options can cut your food carbon footprint by ~35%. Explore welcoming vegetarian/vegan-friendly places near Piazza delle Erbe, Portello, Prato della Valle, and Arcella—plus how to combine zero-waste containers and seasonal Mercato delle Erbe shopping.",
        it: "Sostituire anche solo 3–4 pasti a settimana con opzioni vegetali riduce di circa il 35% l'impronta carbonica alimentare. Scopri locali accoglienti tra Piazza delle Erbe, Portello, Prato della Valle e Arcella, insieme a consigli per fare spesa stagionale e sfusa in centro."
      },
      howToJoin: {
        en: "Try one new plant-based spot with friends this week—or suggest your favorite Padova vegan-friendly place via our Suggest page!",
        it: "Prova un nuovo locale plant-based con i tuoi amici questa settimana o segnalaci il tuo preferito dalla pagina Suggerisci!"
      },
      organization: { en: "Green Hub Community Map — Padova", it: "Green Hub Mappa Community — Padova" },
      location: { en: "Centro, Portello, Prato della Valle & Arcella, Padova", it: "Centro, Portello, Prato della Valle e Arcella, Padova" },
      commitment: { en: "3+ plant-rich meals / week", it: "3+ pasti vegetali a settimana" },
      impact: { en: "Up to 450 kg CO₂e saved/year per student", it: "Fino a 450 kg CO₂e risparmiati/anno a studente" },
      contact: {
        person: "Padova Food Map Curators",
        email: "foodmap@catharsis-greenhub.example.org",
        website: "suggest.html"
      }
    }
  ]
};
