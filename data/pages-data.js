/* ==========================================================================
   Green Hub — Content Data for Climate Quiz, Stay Informed, About & FAQ
   ========================================================================== */

window.GREENHUB_PAGES_DATA = {
  /* ---------------- Climate Change Page ---------------- */
  climate: {
    quizQuestions: [
      {
        id: "q1",
        question: {
          en: "Which single sector produces the largest share of global greenhouse gas emissions (~73% overall when counting energy used across power, transport, and buildings)?",
          it: "Quale macro-settore produce la quota maggiore delle emissioni globali di gas serra (~73% includendo elettricità, calore, trasporti ed edifici)?"
        },
        options: [
          { id: "energy", label: { en: "Energy (Electricity, Heat & Transport)", it: "Energia (Elettricità, Calore e Trasporti)" } },
          { id: "waste", label: { en: "Landfills & Wastewater", it: "Rifiuti e Acque Reflue" } },
          { id: "aviation", label: { en: "Commercial Aviation alone", it: "Solo Aviazione Commerciale" } },
          { id: "cement", label: { en: "Cement Production alone", it: "Solo Produzione di Cemento" } }
        ],
        correctId: "energy",
        explanation: {
          en: "Energy (electricity, heating, transport, and industrial fuel use) accounts for roughly 73% of global GHG emissions. Aviation is ~2.5%, cement ~3%, and waste ~3.2%—which is why clean electricity + electrification is the #1 lever.",
          it: "L'energia (elettricità, riscaldamento, trasporti e usi industriali) pesa per circa il 73% delle emissioni globali. L'aviazione vale ~2,5%, il cemento ~3% e i rifiuti ~3,2%: per questo rinnovabili ed elettrificazione sono la leva principale."
        }
      },
      {
        id: "q2",
        question: {
          en: "Outside fossil energy, which sector is the second-largest source of global greenhouse gases (~18–22% including land-use change)?",
          it: "Al di fuori dell'energia fossile, qual è il secondo settore più impattante sulle emissioni globali (~18–22% includendo uso del suolo)?"
        },
        options: [
          { id: "agriculture", label: { en: "Agriculture, Livestock & Land Use", it: "Agricoltura, Allevamento e Uso del Suolo" } },
          { id: "shipping", label: { en: "Maritime Shipping", it: "Trasporto Marittimo" } },
          { id: "datacenters", label: { en: "Internet & Data Centers", it: "Internet e Data Center" } },
          { id: "textiles", label: { en: "Fast Fashion Packaging", it: "Imballaggi Tessili" } }
        ],
        correctId: "agriculture",
        explanation: {
          en: "Food systems, livestock methane, fertilizers, and deforestation represent roughly a fifth of global emissions—making plant-rich diets and regenerative farming hugely impactful.",
          it: "Sistemi alimentari, metano da allevamenti, fertilizzanti e deforestazione rappresentano circa un quinto delle emissioni globali: per questo diete più vegetali e agricoltura sostenibile hanno un impatto enorme."
        }
      },
      {
        id: "q3",
        question: {
          en: "Inside the energy & industrial breakdown, which sub-sector produces MORE emissions than global road transport (~11.9%)?",
          it: "Dentro il bilancio energetico e industriale, quale sottosettore emette PIÙ del trasporto su strada globale (~11,9%)?"
        },
        options: [
          { id: "power-buildings", label: { en: "Electricity & Heat used in Buildings & Industry (~41%+ combined)", it: "Elettricità e Calore in Edifici e Industria (~41%+ combinati)" } },
          { id: "trains", label: { en: "Global Rail Transport", it: "Trasporto Ferroviario Globale" } },
          { id: "plastics", label: { en: "Plastic Bottles alone", it: "Solo Bottiglie di Plastica" } },
          { id: "bicycles", label: { en: "E-bike Battery Manufacturing", it: "Produzione Batterie per E-bike" } }
        ],
        correctId: "power-buildings",
        explanation: {
          en: "Powering and heating buildings (~17.5%) plus energy & processes in industry (~29%) vastly exceed road transport (~11.9%). Heat pumps, building insulation, and clean grids transform all three at once!",
          it: "Energia e riscaldamento degli edifici (~17,5%) insieme ai processi industriali (~29%) superano nettamente il trasporto su strada (~11,9%). Pompe di calore, isolamento e reti rinnovabili incidono su tutti questi fronti."
        }
      }
    ],
    sectorBreakdown: [
      { label: { en: "Energy in Industry & Manufacturing (steel, chemicals, cement)", it: "Energia e Processi Industriali (acciaio, chimica, cemento)" }, pct: 29.4 },
      { label: { en: "Agriculture, Forestry & Land Use", it: "Agricoltura, Foreste e Uso del Suolo" }, pct: 18.4 },
      { label: { en: "Buildings (Heating, Cooling & Electricity)", it: "Edifici (Riscaldamento, Raffrescamento ed Elettricità)" }, pct: 17.5 },
      { label: { en: "Transport (Road, Aviation, Shipping)", it: "Trasporti (Strada, Aviazione, Navi)" }, pct: 16.2 },
      { label: { en: "Unallocated Fuel Combustion & Fugitive Emissions", it: "Altra Combustione & Emissioni Fuggitive" }, pct: 15.3 },
      { label: { en: "Waste (Landfills & Wastewater)", it: "Rifiuti (Discariche e Acque Reflue)" }, pct: 3.2 }
    ],
    globalSolutions: [
      {
        title: { en: "Clean Electricity & Storage", it: "Elettricità Pulita e Accumulo" },
        desc: {
          en: "Scaling solar, wind, hydro, and grid-scale batteries—now the cheapest new electricity sources in most countries.",
          it: "Espandere fotovoltaico, eolico, idroelettrico e batterie di rete, oggi le fonti elettriche più economiche in gran parte del mondo."
        }
      },
      {
        title: { en: "Electrifying Transport & Buildings", it: "Elettrificare Trasporti ed Edifici" },
        desc: {
          en: "Replacing fossil boilers and combustion cars with heat pumps, efficient trains, trams, e-bikes, and electric buses.",
          it: "Sostituire caldaie fossili e motori termici con pompe di calore, treni, tram, bici elettriche e autobus a zero emissioni."
        }
      },
      {
        title: { en: "Sustainable Food & Nature Restoration", it: "Sistemi Alimentari e Natura" },
        desc: {
          en: "Halving food waste, shifting toward plant-rich diets, protecting forests, and restoring wetlands and soil carbon.",
          it: "Dimezzare lo spreco alimentare, privilegiare diete ricche di vegetali, tutelare le foreste e rigenerare suoli e zone umide."
        }
      },
      {
        title: { en: "Circular Industry & Green Materials", it: "Industria Circolare e Materiali Green" },
        desc: {
          en: "Low-carbon steel and cement, recycled metals, green hydrogen for hard-to-abate processes, and repairable product design.",
          it: "Acciaio e cemento a basse emissioni, riciclo dei metalli, idrogeno verde per settori hard-to-abate e design riparabile."
        }
      }
    ],
    lifestyleActions: [
      {
        title: { en: "Pedal, Walk & Ride Transit in Padova", it: "Bici, Piedi e Mezzi Pubblici a Padova" },
        impact: { en: "High impact · -0.5 to -1.5 tCO₂/yr", it: "Alto impatto · -0,5 / -1,5 tCO₂/anno" },
        desc: {
          en: "Padova is built for cycling and the tram. Swap solo car commutes for bike rides or regional trains.",
          it: "Padova è ideale per bici e tram. Preferisci la bicicletta e i treni regionali agli spostamenti singoli in auto."
        }
      },
      {
        title: { en: "Embrace Plant-Rich, Seasonal Meals", it: "Scegli Piatti Vegetali e di Stagione" },
        impact: { en: "High impact · -0.4 to -0.8 tCO₂/yr", it: "Alto impatto · -0,4 / -0,8 tCO₂/anno" },
        desc: {
          en: "Explore vegetarian/vegan meals at ESU canteens and Padova bistros, and reduce food waste with weekly meal prep.",
          it: "Prova più opzioni vegetali in mensa ESU o nei locali padovani e riduci gli sprechi alimentari pianificando la spesa."
        }
      },
      {
        title: { en: "Cut Home Heating & Standby Waste", it: "Ottimizza Riscaldamento e Consumi in Casa" },
        impact: { en: "Medium-High · -0.35 tCO₂/yr + savings", it: "Medio-Alto · -0,35 tCO₂/anno + risparmio" },
        desc: {
          en: "Lower thermostats by 1–2°C, use cold laundry cycles, switch to green electricity tariffs, and bleed radiators.",
          it: "Abbassa il termostato di 1–2°C, lava a 30°C, scegli contratti 100% rinnovabili e sfiatamento termosifoni."
        }
      },
      {
        title: { en: "Amplify Through Study & Community", it: "Moltiplica l'Impatto con Studio e Rete" },
        impact: { en: "Multiplier effect · 10x reach", it: "Effetto moltiplicatore · Portata 10x" },
        desc: {
          en: "Your thesis topic, internship, or student project can influence entire organizations—far beyond personal habits alone.",
          it: "La tua tesi, un tirocinio o un progetto studentesco possono orientare intere organizzazioni ben oltre le sole abitudini individuali."
        }
      }
    ]
  },

  /* ---------------- Stay Informed Page ---------------- */
  informed: {
    checklist: [
      {
        step: "01",
        title: { en: "Check Primary Peer-Reviewed Sources", it: "Verifica la Fonte Primaria" },
        desc: {
          en: "Look for references to IPCC assessments, IEA datasets, or peer-reviewed journals rather than recycled headlines.",
          it: "Cerca riferimenti ai rapporti IPCC, ai dati IEA o a riviste peer-reviewed invece di titoli sensazionalistici."
        }
      },
      {
        step: "02",
        title: { en: "Look at Long-Term Trends, Not Single Days", it: "Osserva i Trend, Non il Singolo Giorno" },
        desc: {
          en: "Weather fluctuates daily; climate and energy transitions show up clearly across 10–30 year curves.",
          it: "Il meteo cambia ogni giorno; clima e transizione energetica si leggono chiaramente su serie decennali."
        }
      },
      {
        step: "03",
        title: { en: "Compare Both Emissions AND Solutions", it: "Guarda Sia le Emissioni Sia le Soluzioni" },
        desc: {
          en: "Good climate journalism tracks clean-tech growth curves (solar, batteries, EVs) alongside emission challenges.",
          it: "Una buona informazione segue tanto le emissioni quanto la crescita esponenziale di rinnovabili, batterie ed efficienza."
        }
      },
      {
        step: "04",
        title: { en: "Watch Out for Doomism & Greenwashing", it: "Diffida di Catastrofismo e Greenwashing" },
        desc: {
          en: "Fatalism ('it is too late') and vague corporate pledges both discourage action. Demand numbers and timelines.",
          it: "Sia il fatalismo ('è troppo tardi') sia gli slogan vaghi frenano l'azione. Chiedi sempre numeri e scadenze."
        }
      }
    ],
    resources: [
      {
        type: "website",
        name: "Carbon Brief",
        tag: { en: "Website & Newsletters", it: "Sito & Newsletter" },
        url: "https://www.carbonbrief.org/",
        desc: {
          en: "Award-winning UK-based publication covering the latest developments in climate science, energy policy, and clean technology with unmatched clarity.",
          it: "Testata di riferimento internazionale su scienza del clima, politiche energetiche e tecnologie pulite con analisi chiare e rigorose."
        }
      },
      {
        type: "website",
        name: "Our World in Data — CO₂ & Energy",
        tag: { en: "Open Data & Charts", it: "Dati Aperti & Grafici" },
        url: "https://ourworldindata.org/co2-and-greenhouse-gas-emissions",
        desc: {
          en: "Interactive, open-access charts on global emissions by sector and country, renewable costs, and long-term progress.",
          it: "Grafici interattivi open-access sulle emissioni per settore e paese, costi delle rinnovabili e trend storici."
        }
      },
      {
        type: "report",
        name: "IEA — International Energy Agency",
        tag: { en: "Energy Data & Reports", it: "Dati & Report Energia" },
        url: "https://www.iea.org/",
        desc: {
          en: "Authoritative global data on clean energy investment, renewables growth, electricity grids, and Net Zero by 2050 roadmaps.",
          it: "Dati autorevoli su investimenti in energia pulita, crescita delle rinnovabili, reti elettriche e scenari Net Zero 2050."
        }
      },
      {
        type: "website",
        name: "Ember Energy",
        tag: { en: "Clean Electricity Think Tank", it: "Think Tank Elettricità Pulita" },
        url: "https://ember-energy.org/",
        desc: {
          en: "Independent energy think tank publishing real-time European and global electricity transition data (including Italy's solar/wind mix).",
          it: "Think tank indipendente con dati aggiornati sulla transizione elettrica europea e globale, incluso il mix italiano."
        }
      },
      {
        type: "report",
        name: "IPCC — Intergovernmental Panel on Climate Change",
        tag: { en: "UN Scientific Assessments", it: "Rapporti Scientifici ONU" },
        url: "https://www.ipcc.ch/",
        desc: {
          en: "The gold-standard scientific synthesis of climate physics, impacts, adaptation, and mitigation pathways written by thousands of scientists.",
          it: "La sintesi scientifica di riferimento su fisica del clima, impatti, adattamento e mitigazione redatta da migliaia di scienziati."
        }
      },
      {
        type: "newsletter",
        name: "Carbon Brief Daily & Cropped",
        tag: { en: "Newsletter", it: "Newsletter" },
        url: "https://www.carbonbrief.org/subscribe/",
        desc: {
          en: "Free daily climate & energy briefing plus weekly deep-dives on food, land, and biodiversity policy.",
          it: "Rassegna gratuita quotidiana su clima ed energia, più approfondimenti settimanali su cibo, suolo e biodiversità."
        }
      },
      {
        type: "newsletter",
        name: "Volts (David Roberts)",
        tag: { en: "Newsletter & Podcast", it: "Newsletter & Podcast" },
        url: "https://www.volts.wtf/",
        desc: {
          en: "Deep, optimistic, policy-savvy reporting and interviews on clean energy, heat pumps, batteries, and grid decarbonization.",
          it: "Approfondimenti tecnici e positivi su energia pulita, pompe di calore, batterie e decarbonizzazione delle reti."
        }
      },
      {
        type: "youtube",
        name: "Dr. Simon Clark",
        tag: { en: "YouTube Channel", it: "Canale YouTube" },
        url: "https://www.youtube.com/@SimonClark",
        desc: {
          en: "Atmospheric physicist explaining climate science, clean tech breakthroughs, and how climate action actually works.",
          it: "Fisico dell'atmosfera che spiega scienza del clima, innovazioni clean-tech e funzionamento reale delle soluzioni."
        }
      },
      {
        type: "youtube",
        name: "Climate Town",
        tag: { en: "YouTube Channel", it: "Canale YouTube" },
        url: "https://www.youtube.com/@ClimateTown",
        desc: {
          en: "Engaging, thoroughly researched video essays dissecting energy systems, urban design, and climate policy with humor.",
          it: "Video-inchieste brillanti e documentate su sistemi energetici, urbanistica e politiche climatiche."
        }
      },
      {
        type: "youtube",
        name: "Kurzgesagt — Climate & Energy Series",
        tag: { en: "YouTube Channel", it: "Canale YouTube" },
        url: "https://www.youtube.com/@kurzgesagt",
        desc: {
          en: "Beautifully animated, rigorously fact-checked explainers on why climate optimism and technological progress matter.",
          it: "Video animati rigorosi e verificati che spiegano perché ottimismo informato e progresso tecnologico fanno la differenza."
        }
      }
    ]
  },

  /* ---------------- About Us (Catharsis) ---------------- */
  about: {
    objectives: [
      {
        title: { en: "Centralize Local Pathways", it: "Centralizzare i Percorsi Locali" },
        desc: {
          en: "Bring UniPd theses, labs, internships, and Padova civic initiatives into one clean, searchable catalog.",
          it: "Raccogliere tesi, laboratori, tirocini UniPd e iniziative padovane in un unico catalogo chiaro e ricercabile."
        }
      },
      {
        title: { en: "Empower Positive Agency", it: "Promuovere Azione Positiva" },
        desc: {
          en: "Replace passive climate anxiety with constructive, motivating, and scientifically credible first steps.",
          it: "Sostituire l'ansia climatica passiva con primi passi costruttivi, motivanti e scientificamente solidi."
        }
      },
      {
        title: { en: "Bridge Campus & City", it: "Unire Ateneo e Città" },
        desc: {
          en: "Connect University of Padova departments with local sustainability businesses, NGOs, and everyday urban life.",
          it: "Collegare i dipartimenti dell'Università di Padova con imprese sostenibili, associazioni e vita di quartiere."
        }
      },
      {
        title: { en: "Measure Collective Impact", it: "Misurare l'Impatto Collettivo" },
        desc: {
          en: "Evolve our modular CO₂ model into real, transparent tracking of student-led sustainability initiatives.",
          it: "Evolvere il modello modulare di CO₂ in un monitoraggio reale e trasparente delle iniziative studentesche."
        }
      }
    ],
    team: [
      {
        name: "Giulia Trevvisan",
        role: { en: "Project Coordinator · Catharsis", it: "Coordinatrice Progetto · Catharsis" },
        dept: { en: "Environmental Engineering (ICEA)", it: "Ingegneria per l'Ambiente e il Territorio (ICEA)" },
        bio: {
          en: "Coordinates partnerships between UniPd research groups, student clubs, and Padova municipal networks.",
          it: "Coordina le collaborazioni tra gruppi di ricerca UniPd, associazioni studentesche e realtà del territorio."
        }
      },
      {
        name: "Luca Alberti",
        role: { en: "Science & Data Lead", it: "Responsabile Scienza & Dati" },
        dept: { en: "Physics of Data (DFA)", it: "Physics of Data (DFA)" },
        bio: {
          en: "Curates climate science explainers, the emission quiz dataset, and the modular CO₂ impact model.",
          it: "Cura la divulgazione scientifica, i dati del quiz sulle emissioni e il modello modulare di impatto CO₂."
        }
      },
      {
        name: "Chiara De Luca",
        role: { en: "Community & Opportunities Editor", it: "Redazione Opportunità & Community" },
        dept: { en: "Sustainable Territorial Development", it: "Sviluppo Sostenibile del Territorio" },
        bio: {
          en: "Reviews incoming student and organization proposals and curates Padova everyday sustainable habits.",
          it: "Esamina le nuove proposte inviate dalla community e cura la sezione dedicata alle abitudini sostenibili a Padova."
        }
      },
      {
        name: "Marco Santoro",
        role: { en: "Digital Platform & Design", it: "Piattaforma Digitale & Design" },
        dept: { en: "Computer Engineering (DEI)", it: "Ingegneria Informatica (DEI)" },
        bio: {
          en: "Builds fast, accessible bilingual web tools so every student can discover opportunities in seconds.",
          it: "Sviluppa strumenti web bilingue veloci e accessibili per trovare in pochi secondi l'iniziativa giusta."
        }
      }
    ]
  },

  /* ---------------- FAQ ---------------- */
  faq: [
    {
      q: { en: "Who is Green Hub built for?", it: "A chi è rivolto Green Hub?" },
      a: {
        en: "Green Hub is designed primarily for University of Padova (UniPd) students across all bachelor's, master's, and PhD programs, as well as anyone living in Padova who wants practical, positive ways to contribute to climate mitigation.",
        it: "Green Hub è pensato principalmente per gli studenti dell'Università di Padova (triennale, magistrale e dottorato), ma è aperto a chiunque viva a Padova e cerchi modi concreti e positivi per contribuire alla mitigazione climatica."
      }
    },
    {
      q: { en: "What is Catharsis?", it: "Cos'è Catharsis?" },
      a: {
        en: "Catharsis is the student-led initiative behind Green Hub. Our goal is to transform climate concern into collaborative, optimistic, and scientifically grounded action across campus and city.",
        it: "Catharsis è l'iniziativa studentesca che ha ideato e coordina Green Hub, con l'obiettivo di trasformare la preoccupazione climatica in azione collaborativa, ottimista e scientificamente fondata tra ateneo e città."
      }
    },
    {
      q: { en: "Does submitting a new opportunity publish it immediately?", it: "Inviare una nuova opportunità la pubblica subito sul sito?" },
      a: {
        en: "No. For quality and safety, the 'Submit' button on the Suggest page does not publish content directly. Every submission goes through editorial review by the Catharsis team to verify relevance to UniPd/Padova and confirm active contact details.",
        it: "No. Per garantire qualità e affidabilità, il pulsante 'Invia' nella pagina Suggerisci NON pubblica direttamente il contenuto. Ogni segnalazione viene verificata dal team di Catharsis prima dell'eventuale pubblicazione."
      }
    },
    {
      q: { en: "Are the numbers in the Homepage CO₂ cube real live data?", it: "I numeri del cubo di CO₂ in homepage sono dati reali?" },
      a: {
        en: "Currently, the CO₂ cube displays an illustrative placeholder model to visualize how small individual actions scale across ~70,000 UniPd students. Its codebase (data/impact-config.js) is modular so verified Ateneo datasets can replace the placeholder seamlessly.",
        it: "Attualmente il cubo di CO₂ mostra un modello illustrativo (placeholder) per visualizzare l'effetto scala su ~70.000 studenti UniPd. Il componente (data/impact-config.js) è modulare e progettato per essere sostituito facilmente con dati reali."
      }
    },
    {
      q: { en: "Can professors, companies, or local associations post opportunities?", it: "Docenti, aziende o associazioni locali possono proporre iniziative?" },
      a: {
        en: "Yes! Thesis supervisors, research groups, green startups, NGOs, and sustainable local venues in Padova are warmly invited to send proposals through the 'Suggest Opportunity' page.",
        it: "Certamente! Relatori di tesi, gruppi di ricerca, aziende sostenibili, associazioni e locali green di Padova possono inviare la propria proposta tramite la pagina 'Suggerisci Opportunità'."
      }
    },
    {
      q: { en: "How can I switch between English and Italian?", it: "Come passo dalla versione inglese a quella italiana?" },
      a: {
        en: "English is the default base language, and you can switch to Italian (and back) anytime using the EN | IT toggle in the top navigation bar. Your preference is saved in your browser.",
        it: "La versione base del sito è in inglese; puoi passare all'italiano (e viceversa) in qualsiasi momento dal selettore EN | IT nella barra in alto. La scelta viene salvata nel browser."
      }
    }
  ]
};
