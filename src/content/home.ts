import type { Localized } from "@/i18n/config";

/**
 * Copy for the home page and the platform editions.
 *
 * Rules this copy follows, so it stays trustworthy:
 * - No prices, durations, client counts, ratings or testimonials are invented.
 * - Every claim in `proof` points at something a visitor can open and check.
 * - Process statements describe how a project is run, not results that cannot be promised.
 */
const en = {
  meta: {
    title: "Big websites, factory systems, university sites and platforms",
    description:
      "Freelance web developer in Germany for large projects: factory systems, university websites, platforms and company sites, in English, German and Thai. Planned in phases, with a written scope, milestone approvals and code you own. Hire directly or through Upwork or Fastwork.",
  },
  hero: {
    title: "No website too big.",
    lede: "Factory systems, university websites, platforms and large company sites. I'm Chaiyaphol, Chap for short, and I build them in phases, each with its scope in writing and your approval at the end.",
    viewWork: "See the work",
    process: "How a project runs",
    promises: [
      { when: "Before work starts", what: "A written scope and a quote you agree to" },
      { when: "While I build", what: "A preview link at every milestone" },
      { when: "At the end", what: "The code in your own account" },
    ],
    hire: "Hire directly, or through Upwork or Fastwork",
  },
  /** Interface text of the 3D model that opens the page. */
  stage: {
    explore: "Look around the site",
    label: "A 3D model of a building site: a factory, a university, a platform and an office tower whose front is a web page, still being put together by a crane.",
    drag: "Drag to turn the model",
    day: "Switch to daylight",
    night: "Switch the lights on",
    dayShort: "Day",
    nightShort: "Night",
    next: "Next",
  },
  sheet: {
    title: "Scope of work",
    stamp: "Sample",
    intro: "This is the page you get before any work starts. Pick a project type to see what it would say.",
    typeLegend: "Project type",
    labels: {
      for: "For",
      youGet: "You get",
      milestones: "Milestones",
      check: "How you check it",
      excluded: "Not included unless we agree",
      payment: "Payment",
      client: "Client",
      date: "Date",
    },
    types: {
      factory: {
        label: "Factory system",
        for: "A manufacturer, workshop or warehouse that runs on paper, spreadsheets and phone calls.",
        youGet: [
          "The way work moves through your plant, mapped with you first",
          "Orders, stock and production status on one screen",
          "Roles and permissions for each department",
          "Connections to the systems you already use",
          "Training notes for the people who use it every day",
        ],
        build: "First module running with your sample data",
        excluded: [
          "Machines, sensors and other hardware",
          "Licences for third-party software",
        ],
      },
      university: {
        label: "University website",
        for: "A university, school or institute with many departments and many people who publish.",
        youGet: [
          "One structure for faculties, courses, news and staff",
          "Editing rights for each department",
          "Search across courses and people",
          "Several languages, readable with a screen reader",
          "Existing pages and links carried over",
        ],
        build: "First faculty live on a preview link",
        excluded: [
          "Writing all texts or supplying photos",
          "Student records and exam systems",
        ],
      },
      platform: {
        label: "Platform",
        for: "A company or founder with a service people sign up for: a marketplace, a booking system, a portal.",
        youGet: [
          "User accounts, roles and permissions",
          "The core flow, such as booking, ordering or publishing",
          "Payments through an established provider",
          "An admin area with reports",
          "Automated tests for everything that touches money or data",
        ],
        build: "Core flow working on a preview link",
        excluded: [
          "Fees of payment and hosting providers",
          "Marketing and customer support",
        ],
      },
      corporate: {
        label: "Company website",
        for: "A company or group with many pages, products, branches or languages.",
        youGet: [
          "Page structure agreed before any design",
          "One design system for every page",
          "Content management your team can use",
          "Several languages, managed in one place",
          "Old links redirected, so nothing breaks",
        ],
        build: "Main page types on a preview link",
        excluded: [
          "Domain, hosting and paid tools",
          "Writing all texts or supplying photos",
        ],
      },
    },
    /** The second step takes its title from the selected type's `build` line. */
    steps: [
      { title: "Scope and quote", you: "You approve before work starts" },
      { title: "", you: "You review it" },
      { title: "Changes from your review", you: "You confirm them" },
      { title: "Launch and handover", you: "You approve the result" },
    ],
    check: ["A link you can open on your phone at every milestone", "The source code in your own account", "Test results before launch"],
    payment: "Per approved milestone. On Upwork or Fastwork the platform holds the payment, and you review the work before it is released.",
    cta: "Ask for this scope",
    note: "A sample. Your real scope names your pages, features, dates and price.",
  },
  proof: {
    title: "{count} things you can check before you hire.",
    lede: "Anyone can write “reliable” on a website. These are the parts you can verify yourself, each in about a minute.",
    colClaim: "What I say",
    colCheck: "How you check it",
    items: {
      live: {
        claim: "A site I built is live and in use.",
        detail: "Wat Charoen Dham e.V., a Buddhist association in Germany. Built and maintained in German, English and Thai.",
        action: "Open wat-charoen-dham.de",
      },
      site: {
        claim: "This site is a working example.",
        detail: "Three languages, a contact form that delivers by email, and automated tests. The architecture is written down, with a live status check.",
        action: "See how this site is built",
      },
      source: {
        claim: "The code is public.",
        detail: "Read the source of this site, tests included.",
        action: "Open the repository on GitHub",
      },
      python: {
        claim: "The Python side is public too.",
        detail: "“Python, in practice”: an open-source learning site built with FastAPI, with a Dockerfile and tests.",
        action: "Open python-vibe-learning on GitHub",
      },
      speed: {
        claim: "It loads fast on a phone.",
        detail: "Run Google's speed test on this page. You see the score yourself, not my description of it.",
        action: "Run PageSpeed Insights",
      },
      security: {
        claim: "The security basics are set.",
        detail: "An independent scanner checks the security headers this site sends.",
        action: "Scan the security headers",
      },
    },
  },
  services: {
    title: "What I build",
    lede: "Large jobs, split into phases. Each phase has its own scope, price and approval, so you never have to commit to everything at once.",
    youGet: "You get",
    fit: "Good fit",
    example: "Example",
    items: {
      factory: {
        title: "Factory systems",
        outcome: "Orders, stock and production status in one place, so the office and the shop floor read the same numbers.",
        points: [
          "Dashboards for each line and shift",
          "Stock and order tracking",
          "Connections to ERP, spreadsheets and machine data",
          "Access rights for each department",
        ],
        fit: "Manufacturers, workshops and warehouses",
        example: "Invoice automation, a working prototype",
        cta: "Discuss a factory system",
      },
      university: {
        title: "University websites",
        outcome: "Faculties, courses, news and staff in one structure that every department can keep up to date itself.",
        points: [
          "Own areas for faculties and institutes",
          "Course and staff directories with search",
          "Editing rights for each department",
          "Several languages, readable with a screen reader",
        ],
        fit: "Universities, schools, institutes and public bodies",
        example: "Wat Charoen Dham e.V., live in German, English and Thai",
        cta: "Discuss a university website",
      },
      platform: {
        title: "Platforms",
        outcome: "Accounts, orders, payments and an admin side, built so it can keep growing after the first users arrive.",
        points: [
          "Sign-up, roles and user accounts",
          "Booking, ordering and marketplace flows",
          "Payments through an established provider",
          "Admin area with reports",
        ],
        fit: "Companies and founders with a digital service",
        example: "The contact pipeline of this site, with public code and tests",
        cta: "Discuss a platform",
      },
      corporate: {
        title: "Large company websites",
        outcome: "Many pages, several languages, and one design system that holds them together.",
        points: [
          "Structure agreed before design",
          "One design system for every page",
          "Content management your team can use",
          "Old content and links carried over",
        ],
        fit: "Companies with many products, branches or languages",
        example: "",
        cta: "Discuss a company website",
      },
    },
    limits: {
      title: "What I don't promise",
      items: [
        "Search rankings or revenue numbers. I build what makes them possible.",
        "Round-the-clock support. Response times are part of the written scope.",
        "AI output I haven't read and tested myself.",
      ],
    },
  },
  work: {
    title: "Selected work, labelled for what it is",
    lede: "Live means deployed and in use. Prototype means it works but is not a finished product. Experiments were built to learn.",
    all: "See all projects",
    details: "Project details",
    openSource: "Open source",
    summaries: {
      "wat-charoen-dham": "The website of a Buddhist association in Germany, in German, English and Thai. Built and maintained by me.",
      "this-portfolio": "The site you are reading: three languages, a contact form with email delivery and automated tests.",
      "automation-prototype": "A Python pipeline that reads invoice PDFs, checks every field and posts entries only after a person approves.",
    },
    python: {
      name: "Python, in practice",
      summary: "A project-based learning site built with FastAPI. Docker setup, API documentation and tests included.",
    },
  },
  process: {
    title: "How a project runs",
    lede: "Five steps. You see progress at each one, and nothing moves on without your say.",
    steps: [
      { title: "You describe the job", body: "A few lines are enough: what you need, what exists already and any deadline." },
      { title: "You get a written scope and a quote", body: "What is included, what is not, the milestones and the price. Nothing starts before you agree." },
      { title: "I build, you follow along", body: "Each milestone arrives as a link you can open on your phone. You comment, I adjust." },
      { title: "You approve, then it goes live", body: "Tested on real screen sizes first. Launch happens when you say so." },
      { title: "Handover", body: "The code in your own account, a short guide, and the fixes we agreed on." },
    ],
    payment: "Payment follows the milestones. If we work through Upwork or Fastwork, the platform holds the money, and you review the work before it is released.",
  },
  platforms: {
    title: "Hire me directly, or through a platform",
    body: "If you prefer a platform between us, that suits me. Your payment sits with the platform, and you review the work before it is released.",
    noProfile: "Tell me in your first message which platform you use.",
    items: {
      upwork: {
        audience: "For clients anywhere, in English or German",
        points: ["Fixed-price milestones or hourly", "Messages and files stay in one place", "Upwork handles invoices and disputes"],
        cta: "Open my Upwork profile",
      },
      fastwork: {
        audience: "For clients in Thailand, in Thai",
        points: ["Packages with a clear price", "Payment held until you have reviewed the work", "Fastwork keeps the paperwork and offers support"],
        cta: "Open my Fastwork profile",
      },
      direct: {
        title: "Directly",
        audience: "By email, in English, German or Thai",
        points: ["Written scope and quote", "Payment per approved milestone", "The same steps as on this page"],
        cta: "Start a project",
      },
    },
  },
  about: {
    title: "Who you'd be working with",
    body: [
      "I'm Chaiyaphol, Chap for short. I came to software from another field, and I say so plainly: I'm one developer, not an agency, and I don't pretend to be a ten-year veteran.",
      "What you get instead: you talk directly to the person who builds it, large jobs are split into phases you can check, and every claim here comes with proof. I use AI tools to work faster. I read, test and take responsibility for everything that ships.",
    ],
    facts: [
      { label: "Based in", value: "Germany" },
      { label: "Languages", value: "Thai (native), English (fluent), German (B1–B2)" },
      { label: "Works with", value: "Next.js, TypeScript, Python, PostgreSQL, Docker" },
    ],
    code: "Code",
    more: "More about me",
  },
  faq: {
    title: "Questions clients ask first",
    /** `topic: "platforms"` marks the question that compares marketplaces; platform editions leave it out. */
    items: [
      { topic: "", q: "Is my project too big?", a: "No. Factory systems, university websites, platforms and large company sites are what I want to build. A large job is split into phases, each with its own scope, price and approval. If a phase needs more people than me, the scope says so before you agree to it." },
      { topic: "", q: "What will it cost?", a: "It depends on the scope, so there is no price list here. Describe the job and you get a written quote. You pay what the quote says; anything extra is quoted before I start it." },
      { topic: "", q: "How long will it take?", a: "The quote gives a date for each milestone. If something puts a date at risk, you hear about it from me early, not on the deadline." },
      { topic: "platforms", q: "Can we work through Upwork or Fastwork?", a: "Yes. On both, the platform holds your payment, and you review the work before it is released. Tell me which one you use and we set the contract up there." },
      { topic: "", q: "Who owns the code and the design?", a: "You do. The code lives in your own account, not mine, and you get everything needed to run it without me." },
      { topic: "", q: "Do you use AI to write code?", a: "Yes, and I'm open about it. AI tools help me draft and test faster. I read, test and take responsibility for every line that ships." },
      { topic: "", q: "Which languages can we work in?", a: "English, German or Thai, for messages, calls and the website itself." },
      { topic: "", q: "What happens after launch?", a: "If something doesn't work the way the scope describes, I fix it. New ideas are new work, and you get a quote first." },
    ],
  },
  closing: {
    title: "What are we building?",
    body: "A few lines are enough. You get a reply with questions or a first outline of the phases.",
  },
  /** Platform editions (/via/upwork, /via/fastwork): the same work, without contact details. */
  via: {
    metaTitle: "Work samples for {platform} clients",
    metaDescription: "Work samples, services and process of Chaiyaphol, freelance web developer. This edition carries no contact details: before a contract, the conversation stays on {platform}.",
    notice: "{platform} edition. Work samples only: to talk about a project, message me on {platform}.",
    lede: "I'm Chaiyaphol, Chap for short. I build factory systems, university websites, platforms and large company sites, in English, German and Thai. The work runs in phases: you approve each milestone on a preview link, and the code ends up in your own account.",
    continue: "Continue on {platform}",
    closingTitle: "Like what you see? Continue on {platform}.",
    closingBody: "Send me a message or an invitation there. Scope, milestones and payment all stay inside {platform}, and you review each milestone before your payment is released.",
    profile: "Open my {platform} profile",
    back: "Go back to {platform} and message me from my profile or your job post.",
    footer: "This page has no contact details on purpose. Before a contract starts, everything is discussed on {platform}.",
    payment: "Payment follows the milestones. {platform} holds it, and you review the work before it is released.",
    sheetPayment: "Per approved milestone. {platform} holds the payment, and you review the work before it is released.",
  },
};

export type HomeContent = typeof en;

const de: HomeContent = {
  meta: {
    title: "Große Websites, Fabriksysteme, Hochschulseiten und Plattformen",
    description:
      "Freelance-Webentwickler in Deutschland für große Projekte: Systeme für Fabriken, Hochschul-Websites, Plattformen und Unternehmensseiten, auf Deutsch, Englisch und Thai. In Phasen geplant, mit schriftlichem Leistungsumfang, Abnahme je Meilenstein und Code, der Ihnen gehört. Direkt oder über Upwork und Fastwork.",
  },
  hero: {
    title: "Keine Website ist zu groß.",
    lede: "Fabriksysteme, Hochschul-Websites, Plattformen und große Unternehmensseiten. Ich bin Chaiyaphol, kurz Chap, und baue sie in Phasen – jede mit schriftlichem Leistungsumfang und Ihrer Abnahme am Ende.",
    viewWork: "Arbeiten ansehen",
    process: "So läuft ein Projekt",
    promises: [
      { when: "Vor Beginn", what: "Leistungsumfang und Angebot schriftlich, mit Ihrer Zustimmung" },
      { when: "Während der Arbeit", what: "Ein Vorschau-Link zu jedem Meilenstein" },
      { when: "Am Ende", what: "Der Code in Ihrem eigenen Konto" },
    ],
    hire: "Direkt beauftragen oder über Upwork und Fastwork",
  },
  /** Interface text of the 3D model that opens the page. */
  stage: {
    explore: "Baustelle ansehen",
    label: "Ein 3D-Modell einer Baustelle: eine Fabrik, eine Universität, eine Plattform und ein Büroturm, dessen Fassade eine Webseite ist und an dem noch ein Kran baut.",
    drag: "Ziehen, um das Modell zu drehen",
    day: "Auf Tageslicht umschalten",
    night: "Licht einschalten",
    dayShort: "Tag",
    nightShort: "Nacht",
    next: "Weiter",
  },
  sheet: {
    title: "Leistungsumfang",
    stamp: "Muster",
    intro: "Dieses Blatt bekommen Sie, bevor die Arbeit beginnt. Wählen Sie eine Projektart und sehen Sie, was darin steht.",
    typeLegend: "Projektart",
    labels: {
      for: "Für",
      youGet: "Sie bekommen",
      milestones: "Meilensteine",
      check: "So prüfen Sie es",
      excluded: "Nicht enthalten, außer vereinbart",
      payment: "Zahlung",
      client: "Auftraggeber",
      date: "Datum",
    },
    types: {
      factory: {
        label: "Fabriksystem",
        for: "Ein Hersteller, eine Werkstatt oder ein Lager, das mit Papier, Tabellen und Telefon arbeitet.",
        youGet: [
          "Der Weg der Arbeit durch Ihren Betrieb, zuerst mit Ihnen erfasst",
          "Aufträge, Bestand und Produktionsstand auf einem Bildschirm",
          "Rollen und Rechte für jede Abteilung",
          "Anbindung an die Systeme, die Sie schon nutzen",
          "Anleitungen für alle, die täglich damit arbeiten",
        ],
        build: "Erstes Modul läuft mit Ihren Beispieldaten",
        excluded: [
          "Maschinen, Sensoren und andere Hardware",
          "Lizenzen für Software von Drittanbietern",
        ],
      },
      university: {
        label: "Hochschul-Website",
        for: "Eine Hochschule, Schule oder ein Institut mit vielen Abteilungen und vielen Redakteuren.",
        youGet: [
          "Eine Struktur für Fakultäten, Studiengänge, Neuigkeiten und Personal",
          "Redaktionsrechte für jede Abteilung",
          "Suche über Studiengänge und Personen",
          "Mehrere Sprachen, mit Screenreader lesbar",
          "Bestehende Seiten und Links übernommen",
        ],
        build: "Erste Fakultät als Vorschau-Link",
        excluded: [
          "Alle Texte schreiben oder Fotos liefern",
          "Studierendenverwaltung und Prüfungssysteme",
        ],
      },
      platform: {
        label: "Plattform",
        for: "Ein Unternehmen oder Gründer mit einem Dienst, bei dem man sich anmeldet: Marktplatz, Buchungssystem, Portal.",
        youGet: [
          "Benutzerkonten, Rollen und Rechte",
          "Der Kernablauf, etwa Buchen, Bestellen oder Veröffentlichen",
          "Zahlungen über einen etablierten Anbieter",
          "Ein Verwaltungsbereich mit Auswertungen",
          "Automatisierte Tests für alles, was Geld oder Daten berührt",
        ],
        build: "Kernablauf funktioniert als Vorschau-Link",
        excluded: [
          "Gebühren von Zahlungs- und Hosting-Anbietern",
          "Marketing und Kundendienst",
        ],
      },
      corporate: {
        label: "Firmen-Website",
        for: "Ein Unternehmen oder eine Gruppe mit vielen Seiten, Produkten, Standorten oder Sprachen.",
        youGet: [
          "Seitenstruktur vor dem Design abgestimmt",
          "Ein Designsystem für alle Seiten",
          "Inhaltspflege, die Ihr Team selbst übernimmt",
          "Mehrere Sprachen, an einem Ort gepflegt",
          "Alte Links weitergeleitet, damit nichts ins Leere führt",
        ],
        build: "Die wichtigsten Seitentypen als Vorschau-Link",
        excluded: [
          "Domain, Hosting und kostenpflichtige Tools",
          "Alle Texte schreiben oder Fotos liefern",
        ],
      },
    },
    steps: [
      { title: "Leistungsumfang und Angebot", you: "Sie stimmen zu, bevor die Arbeit beginnt" },
      { title: "", you: "Sie prüfen" },
      { title: "Änderungen aus Ihrer Prüfung", you: "Sie bestätigen" },
      { title: "Start und Übergabe", you: "Sie nehmen ab" },
    ],
    check: ["Zu jedem Meilenstein ein Link, den Sie auf dem Handy öffnen können", "Der Quellcode in Ihrem eigenen Konto", "Testergebnisse vor dem Start"],
    payment: "Je abgenommenem Meilenstein. Über Upwork oder Fastwork hält die Plattform die Zahlung, und Sie prüfen die Arbeit, bevor sie freigegeben wird.",
    cta: "Diesen Umfang anfragen",
    note: "Ein Muster. Ihr tatsächlicher Leistungsumfang nennt Ihre Seiten, Funktionen, Termine und den Preis.",
  },
  proof: {
    title: "{count} Dinge, die Sie prüfen können, bevor Sie beauftragen.",
    lede: "„Zuverlässig“ kann jeder auf seine Website schreiben. Diese Punkte können Sie selbst nachprüfen, jeweils in etwa einer Minute.",
    colClaim: "Was ich sage",
    colCheck: "So prüfen Sie es",
    items: {
      live: {
        claim: "Eine von mir gebaute Website ist live und in Benutzung.",
        detail: "Wat Charoen Dham e.V., ein buddhistischer Verein in Deutschland. Gebaut und betreut auf Deutsch, Englisch und Thai.",
        action: "wat-charoen-dham.de öffnen",
      },
      site: {
        claim: "Diese Website ist selbst ein Arbeitsbeispiel.",
        detail: "Drei Sprachen, ein Kontaktformular mit E-Mail-Zustellung und automatisierte Tests. Die Architektur ist dokumentiert, mit Live-Statusprüfung.",
        action: "Aufbau dieser Website ansehen",
      },
      source: {
        claim: "Der Code ist öffentlich.",
        detail: "Lesen Sie den Quellcode dieser Website, Tests inklusive.",
        action: "Repository auf GitHub öffnen",
      },
      python: {
        claim: "Die Python-Seite ist ebenfalls öffentlich.",
        detail: "„Python, in practice“: eine Open-Source-Lernseite auf FastAPI, mit Dockerfile und Tests.",
        action: "python-vibe-learning auf GitHub öffnen",
      },
      speed: {
        claim: "Sie lädt schnell auf dem Handy.",
        detail: "Lassen Sie Googles Geschwindigkeitstest über diese Seite laufen. Sie sehen den Wert selbst, nicht meine Beschreibung.",
        action: "PageSpeed Insights starten",
      },
      security: {
        claim: "Die Sicherheitsgrundlagen sind gesetzt.",
        detail: "Ein unabhängiger Scanner prüft die Sicherheits-Header, die diese Website sendet.",
        action: "Sicherheits-Header scannen",
      },
    },
  },
  services: {
    title: "Was ich baue",
    lede: "Große Aufträge, aufgeteilt in Phasen. Jede Phase hat ihren eigenen Umfang, Preis und ihre eigene Abnahme, damit Sie sich nie auf alles auf einmal festlegen müssen.",
    youGet: "Sie bekommen",
    fit: "Passt gut für",
    example: "Beispiel",
    items: {
      factory: {
        title: "Fabriksysteme",
        outcome: "Aufträge, Bestand und Produktionsstand an einem Ort, damit Büro und Halle dieselben Zahlen lesen.",
        points: [
          "Übersichten für jede Linie und Schicht",
          "Verfolgung von Bestand und Aufträgen",
          "Anbindung an ERP, Tabellen und Maschinendaten",
          "Zugriffsrechte für jede Abteilung",
        ],
        fit: "Hersteller, Werkstätten und Lager",
        example: "Rechnungsautomatisierung, ein funktionierender Prototyp",
        cta: "Fabriksystem besprechen",
      },
      university: {
        title: "Hochschul-Websites",
        outcome: "Fakultäten, Studiengänge, Neuigkeiten und Personal in einer Struktur, die jede Abteilung selbst aktuell hält.",
        points: [
          "Eigene Bereiche für Fakultäten und Institute",
          "Verzeichnisse für Studiengänge und Personal, mit Suche",
          "Redaktionsrechte für jede Abteilung",
          "Mehrere Sprachen, mit Screenreader lesbar",
        ],
        fit: "Hochschulen, Schulen, Institute und öffentliche Stellen",
        example: "Wat Charoen Dham e.V., live auf Deutsch, Englisch und Thai",
        cta: "Hochschul-Website besprechen",
      },
      platform: {
        title: "Plattformen",
        outcome: "Konten, Bestellungen, Zahlungen und Verwaltung – so gebaut, dass die Plattform nach den ersten Nutzern weiter wachsen kann.",
        points: [
          "Anmeldung, Rollen und Benutzerkonten",
          "Buchungs-, Bestell- und Marktplatzabläufe",
          "Zahlungen über einen etablierten Anbieter",
          "Verwaltungsbereich mit Auswertungen",
        ],
        fit: "Unternehmen und Gründer mit einem digitalen Dienst",
        example: "Die Kontaktstrecke dieser Website, mit öffentlichem Code und Tests",
        cta: "Plattform besprechen",
      },
      corporate: {
        title: "Große Unternehmensseiten",
        outcome: "Viele Seiten, mehrere Sprachen und ein Designsystem, das alles zusammenhält.",
        points: [
          "Struktur vor dem Design abgestimmt",
          "Ein Designsystem für alle Seiten",
          "Inhaltspflege, die Ihr Team selbst übernimmt",
          "Bestehende Inhalte und Links übernommen",
        ],
        fit: "Unternehmen mit vielen Produkten, Standorten oder Sprachen",
        example: "",
        cta: "Firmen-Website besprechen",
      },
    },
    limits: {
      title: "Was ich nicht verspreche",
      items: [
        "Suchmaschinen-Platzierungen oder Umsatzzahlen. Ich baue, was sie möglich macht.",
        "Betreuung rund um die Uhr. Reaktionszeiten stehen im schriftlichen Leistungsumfang.",
        "KI-Ergebnisse, die ich nicht selbst gelesen und getestet habe.",
      ],
    },
  },
  work: {
    title: "Ausgewählte Arbeiten, ehrlich gekennzeichnet",
    lede: "Live heißt: im Einsatz. Prototyp heißt: funktioniert, ist aber kein fertiges Produkt. Experimente sind zum Lernen entstanden.",
    all: "Alle Projekte ansehen",
    details: "Projektdetails",
    openSource: "Open Source",
    summaries: {
      "wat-charoen-dham": "Die Website eines buddhistischen Vereins in Deutschland, auf Deutsch, Englisch und Thai. Von mir gebaut und betreut.",
      "this-portfolio": "Die Website, die Sie gerade lesen: drei Sprachen, Kontaktformular mit E-Mail-Zustellung und automatisierte Tests.",
      "automation-prototype": "Eine Python-Pipeline, die Rechnungs-PDFs liest, jedes Feld prüft und erst nach menschlicher Freigabe bucht.",
    },
    python: {
      name: "Python, in practice",
      summary: "Eine projektbasierte Lernseite auf FastAPI, mit Docker-Setup, API-Dokumentation und Tests.",
    },
  },
  process: {
    title: "So läuft ein Projekt",
    lede: "Fünf Schritte. Bei jedem sehen Sie den Stand, und nichts geht weiter ohne Ihr Okay.",
    steps: [
      { title: "Sie beschreiben die Aufgabe", body: "Ein paar Zeilen genügen: was Sie brauchen, was es schon gibt und ob es einen Termin gibt." },
      { title: "Sie bekommen Leistungsumfang und Angebot schriftlich", body: "Was enthalten ist, was nicht, die Meilensteine und der Preis. Nichts beginnt, bevor Sie zustimmen." },
      { title: "Ich baue, Sie verfolgen den Stand", body: "Jeder Meilenstein kommt als Link, den Sie auf dem Handy öffnen können. Sie kommentieren, ich passe an." },
      { title: "Sie nehmen ab, dann geht es live", body: "Vorher auf echten Bildschirmgrößen getestet. Der Start erfolgt, wenn Sie es sagen." },
      { title: "Übergabe", body: "Der Code in Ihrem eigenen Konto, eine kurze Anleitung und die vereinbarten Korrekturen." },
    ],
    payment: "Die Zahlung folgt den Meilensteinen. Arbeiten wir über Upwork oder Fastwork, hält die Plattform das Geld, und Sie prüfen die Arbeit, bevor es freigegeben wird.",
  },
  platforms: {
    title: "Direkt beauftragen oder über eine Plattform",
    body: "Wenn Sie lieber eine Plattform dazwischen haben, ist mir das recht. Ihre Zahlung liegt bei der Plattform, und Sie prüfen die Arbeit, bevor sie freigegeben wird.",
    noProfile: "Schreiben Sie mir in Ihrer ersten Nachricht, welche Plattform Sie nutzen.",
    items: {
      upwork: {
        audience: "Für Auftraggeber weltweit, auf Englisch oder Deutsch",
        points: ["Festpreis-Meilensteine oder Stundenbasis", "Nachrichten und Dateien an einem Ort", "Upwork übernimmt Rechnungen und Streitfälle"],
        cta: "Mein Upwork-Profil öffnen",
      },
      fastwork: {
        audience: "Für Auftraggeber in Thailand, auf Thai",
        points: ["Pakete mit klarem Preis", "Zahlung liegt bei Fastwork, bis Sie die Arbeit geprüft haben", "Fastwork führt die Unterlagen und bietet Support"],
        cta: "Mein Fastwork-Profil öffnen",
      },
      direct: {
        title: "Direkt",
        audience: "Per E-Mail, auf Deutsch, Englisch oder Thai",
        points: ["Leistungsumfang und Angebot schriftlich", "Zahlung je abgenommenem Meilenstein", "Dieselben Schritte wie auf dieser Seite"],
        cta: "Projekt anfragen",
      },
    },
  },
  about: {
    title: "Mit wem Sie arbeiten würden",
    body: [
      "Ich bin Chaiyaphol, kurz Chap. Ich bin Quereinsteiger in der Softwareentwicklung und sage das offen: Ich bin ein einzelner Entwickler, keine Agentur, und gebe mich nicht als Veteran mit zehn Jahren Erfahrung aus.",
      "Dafür sprechen Sie direkt mit dem, der baut, große Aufträge sind in prüfbare Phasen aufgeteilt, und jede Aussage hier hat einen Nachweis. Ich nutze KI-Werkzeuge, um schneller zu arbeiten. Ich lese, teste und verantworte alles, was live geht.",
    ],
    facts: [
      { label: "Sitz", value: "Deutschland" },
      { label: "Sprachen", value: "Thai (Muttersprache), Englisch (fließend), Deutsch (B1–B2)" },
      { label: "Arbeitet mit", value: "Next.js, TypeScript, Python, PostgreSQL, Docker" },
    ],
    code: "Code",
    more: "Mehr über mich",
  },
  faq: {
    title: "Was Auftraggeber zuerst fragen",
    items: [
      { topic: "", q: "Ist mein Projekt zu groß?", a: "Nein. Fabriksysteme, Hochschul-Websites, Plattformen und große Unternehmensseiten sind genau das, was ich bauen will. Ein großer Auftrag wird in Phasen aufgeteilt, jede mit eigenem Umfang, Preis und eigener Abnahme. Braucht eine Phase mehr Leute als mich, steht das im Leistungsumfang, bevor Sie zustimmen." },
      { topic: "", q: "Was kostet das?", a: "Das hängt vom Umfang ab, deshalb gibt es hier keine Preisliste. Beschreiben Sie die Aufgabe, und Sie bekommen ein schriftliches Angebot. Sie zahlen, was im Angebot steht; alles Weitere wird angeboten, bevor ich damit beginne." },
      { topic: "", q: "Wie lange dauert es?", a: "Das Angebot nennt für jeden Meilenstein einen Termin. Gerät ein Termin in Gefahr, erfahren Sie es früh von mir, nicht erst am Stichtag." },
      { topic: "platforms", q: "Können wir über Upwork oder Fastwork arbeiten?", a: "Ja. Auf beiden hält die Plattform Ihre Zahlung, und Sie prüfen die Arbeit, bevor sie freigegeben wird. Sagen Sie mir, welche Sie nutzen, und wir legen den Vertrag dort an." },
      { topic: "", q: "Wem gehören Code und Design?", a: "Ihnen. Der Code liegt in Ihrem eigenen Konto, nicht in meinem, und Sie bekommen alles, was Sie brauchen, um ihn ohne mich zu betreiben." },
      { topic: "", q: "Nutzen Sie KI beim Programmieren?", a: "Ja, und ich gehe offen damit um. KI-Werkzeuge helfen mir, schneller zu entwerfen und zu testen. Ich lese, teste und verantworte jede Zeile, die live geht." },
      { topic: "", q: "In welchen Sprachen können wir arbeiten?", a: "Deutsch, Englisch oder Thai, für Nachrichten, Gespräche und die Website selbst." },
      { topic: "", q: "Was passiert nach dem Start?", a: "Funktioniert etwas nicht so, wie es im Leistungsumfang steht, behebe ich es. Neue Ideen sind neue Arbeit, dafür bekommen Sie zuerst ein Angebot." },
    ],
  },
  closing: {
    title: "Was bauen wir?",
    body: "Ein paar Zeilen genügen. Sie bekommen eine Antwort mit Rückfragen oder einem ersten Entwurf der Phasen.",
  },
  via: {
    metaTitle: "Arbeitsproben für Auftraggeber auf {platform}",
    metaDescription: "Arbeitsproben, Leistungen und Ablauf von Chaiyaphol, Freelance-Webentwickler. Diese Ausgabe enthält keine Kontaktdaten: Vor einem Vertrag bleibt das Gespräch auf {platform}.",
    notice: "{platform}-Ausgabe. Nur Arbeitsproben: Für ein Projekt schreiben Sie mir bitte auf {platform}.",
    lede: "Ich bin Chaiyaphol, kurz Chap. Ich baue Fabriksysteme, Hochschul-Websites, Plattformen und große Unternehmensseiten – auf Deutsch, Englisch und Thai. Die Arbeit läuft in Phasen: Sie nehmen jeden Meilenstein über einen Vorschau-Link ab, und der Code liegt am Ende in Ihrem eigenen Konto.",
    continue: "Weiter auf {platform}",
    closingTitle: "Passt das? Dann weiter auf {platform}.",
    closingBody: "Schreiben Sie mir dort eine Nachricht oder schicken Sie eine Einladung. Leistungsumfang, Meilensteine und Zahlung bleiben auf {platform}, und Sie prüfen jeden Meilenstein, bevor Ihre Zahlung freigegeben wird.",
    profile: "Mein {platform}-Profil öffnen",
    back: "Gehen Sie zurück zu {platform} und schreiben Sie mir über mein Profil oder Ihre Ausschreibung.",
    footer: "Diese Seite enthält bewusst keine Kontaktdaten. Vor Vertragsbeginn wird alles auf {platform} besprochen.",
    payment: "Die Zahlung folgt den Meilensteinen. {platform} hält sie, und Sie prüfen die Arbeit, bevor sie freigegeben wird.",
    sheetPayment: "Je abgenommenem Meilenstein. {platform} hält die Zahlung, und Sie prüfen die Arbeit, bevor sie freigegeben wird.",
  },
};

const th: HomeContent = {
  meta: {
    title: "รับทำเว็บใหญ่ ระบบโรงงาน เว็บมหาวิทยาลัย และแพลตฟอร์ม",
    description:
      "ฟรีแลนซ์พัฒนาเว็บในเยอรมนี รับงานใหญ่ทุกประเภท ทั้งระบบโรงงาน เว็บมหาวิทยาลัย แพลตฟอร์ม และเว็บองค์กร ทำได้ทั้งภาษาไทย อังกฤษ และเยอรมัน แบ่งงานเป็นเฟส มีขอบเขตงานเป็นลายลักษณ์อักษร ตรวจรับเป็นงวด และโค้ดเป็นของคุณ จ้างตรงหรือผ่าน Fastwork และ Upwork ได้",
  },
  hero: {
    title: "เว็บใหญ่แค่ไหน ก็รับสร้าง",
    lede: "ระบบโรงงาน เว็บมหาวิทยาลัย แพลตฟอร์ม และเว็บองค์กรขนาดใหญ่ รับทั้งหมด ชัยพล (Chap) แบ่งงานเป็นเฟส ทุกเฟสมีขอบเขตงานเป็นลายลักษณ์อักษร และคุณตรวจรับก่อนไปต่อ",
    viewWork: "ดูผลงาน",
    process: "ดูขั้นตอนการทำงาน",
    promises: [
      { when: "ก่อนเริ่มงาน", what: "ขอบเขตงานและใบเสนอราคาเป็นลายลักษณ์อักษร ที่คุณตกลงแล้ว" },
      { when: "ระหว่างทำ", what: "ลิงก์ตัวอย่างให้ตรวจทุกงวดงาน" },
      { when: "เมื่อจบงาน", what: "โค้ดอยู่ในบัญชีของคุณเอง" },
    ],
    hire: "จ้างตรง หรือผ่าน Fastwork และ Upwork",
  },
  /** Interface text of the 3D model that opens the page. */
  stage: {
    explore: "สำรวจไซต์งาน",
    label: "โมเดล 3 มิติของไซต์ก่อสร้าง มีโรงงาน มหาวิทยาลัย แพลตฟอร์ม และตึกสำนักงานที่ด้านหน้าเป็นหน้าเว็บ ซึ่งเครนกำลังยกชิ้นส่วนขึ้นไปประกอบ",
    drag: "ลากเพื่อหมุนโมเดล",
    day: "เปลี่ยนเป็นกลางวัน",
    night: "เปิดไฟกลางคืน",
    dayShort: "กลางวัน",
    nightShort: "กลางคืน",
    next: "ถัดไป",
  },
  sheet: {
    title: "ขอบเขตงาน",
    stamp: "ตัวอย่าง",
    intro: "เอกสารหน้านี้คือสิ่งที่คุณจะได้รับก่อนเริ่มงาน เลือกประเภทงานเพื่อดูว่าจะระบุอะไรบ้าง",
    typeLegend: "ประเภทงาน",
    labels: {
      for: "เหมาะกับ",
      youGet: "สิ่งที่ได้รับ",
      milestones: "งวดงาน",
      check: "วิธีตรวจงาน",
      excluded: "ไม่รวม เว้นแต่ตกลงกันเพิ่ม",
      payment: "การชำระเงิน",
      client: "ผู้ว่าจ้าง",
      date: "วันที่",
    },
    types: {
      factory: {
        label: "ระบบโรงงาน",
        for: "โรงงาน โรงผลิต หรือคลังสินค้าที่ยังทำงานด้วยกระดาษ ไฟล์ตาราง และโทรศัพท์",
        youGet: [
          "ไล่ขั้นตอนการทำงานในโรงงานร่วมกับคุณก่อน",
          "ดูออเดอร์ สต็อก และสถานะการผลิตได้ในหน้าจอเดียว",
          "กำหนดสิทธิ์การใช้งานแยกตามแผนก",
          "เชื่อมต่อกับระบบที่ใช้อยู่แล้ว",
          "คู่มือสำหรับคนที่ใช้งานจริงทุกวัน",
        ],
        build: "โมดูลแรกทำงานได้กับข้อมูลตัวอย่างของคุณ",
        excluded: [
          "เครื่องจักร เซนเซอร์ และฮาร์ดแวร์อื่น ๆ",
          "ค่าลิขสิทธิ์ซอฟต์แวร์ภายนอก",
        ],
      },
      university: {
        label: "เว็บมหาวิทยาลัย",
        for: "มหาวิทยาลัย โรงเรียน หรือสถาบันที่มีหลายคณะและมีคนลงข้อมูลหลายคน",
        youGet: [
          "โครงสร้างเดียวสำหรับคณะ หลักสูตร ข่าว และบุคลากร",
          "สิทธิ์แก้ไขเนื้อหาแยกตามหน่วยงาน",
          "ค้นหาหลักสูตรและบุคลากรได้",
          "หลายภาษา และรองรับโปรแกรมอ่านหน้าจอ",
          "ย้ายหน้าและลิงก์เดิมมาให้ครบ",
        ],
        build: "คณะแรกเปิดดูได้บนลิงก์ตัวอย่าง",
        excluded: [
          "การเขียนเนื้อหาทั้งหมดหรือจัดหารูปภาพ",
          "ระบบทะเบียนนักศึกษาและระบบสอบ",
        ],
      },
      platform: {
        label: "แพลตฟอร์ม",
        for: "บริษัทหรือผู้ก่อตั้งที่มีบริการให้คนสมัครใช้งาน เช่น มาร์เก็ตเพลส ระบบจอง หรือพอร์ทัล",
        youGet: [
          "บัญชีผู้ใช้ บทบาท และสิทธิ์การเข้าถึง",
          "ขั้นตอนหลักของบริการ เช่น จอง สั่งซื้อ หรือลงประกาศ",
          "รับชำระเงินผ่านผู้ให้บริการที่น่าเชื่อถือ",
          "หลังบ้านสำหรับผู้ดูแล พร้อมรายงาน",
          "เทสต์อัตโนมัติในทุกส่วนที่เกี่ยวกับเงินและข้อมูล",
        ],
        build: "ขั้นตอนหลักใช้งานได้บนลิงก์ตัวอย่าง",
        excluded: [
          "ค่าธรรมเนียมรับชำระเงินและโฮสติ้ง",
          "งานการตลาดและดูแลลูกค้า",
        ],
      },
      corporate: {
        label: "เว็บองค์กร",
        for: "บริษัทหรือกลุ่มบริษัทที่มีหลายหน้า หลายสินค้า หลายสาขา หรือหลายภาษา",
        youGet: [
          "ตกลงโครงสร้างหน้าเว็บก่อนเริ่มออกแบบ",
          "ระบบดีไซน์เดียวที่ใช้กับทุกหน้า",
          "ระบบจัดการเนื้อหาที่ทีมของคุณใช้เองได้",
          "หลายภาษา ดูแลได้จากที่เดียว",
          "ตั้งค่าให้ลิงก์เก่ายังใช้งานได้",
        ],
        build: "หน้าหลักทุกแบบเปิดดูได้บนลิงก์ตัวอย่าง",
        excluded: [
          "ค่าโดเมน โฮสติ้ง และเครื่องมือที่มีค่าใช้จ่าย",
          "การเขียนเนื้อหาทั้งหมดหรือจัดหารูปภาพ",
        ],
      },
    },
    steps: [
      { title: "ขอบเขตงานและใบเสนอราคา", you: "คุณอนุมัติก่อนเริ่มงาน" },
      { title: "", you: "คุณตรวจ" },
      { title: "แก้ไขตามที่ตรวจ", you: "คุณยืนยัน" },
      { title: "เปิดใช้งานและส่งมอบ", you: "คุณตรวจรับ" },
    ],
    check: ["ลิงก์ที่เปิดดูบนมือถือได้ทุกงวดงาน", "ซอร์สโค้ดในบัญชีของคุณเอง", "ผลการทดสอบก่อนเปิดใช้งาน"],
    payment: "จ่ายตามงวดงานที่ตรวจรับแล้ว หากจ้างผ่าน Fastwork หรือ Upwork แพลตฟอร์มจะถือเงินไว้ และคุณตรวจงานก่อนที่เงินจะถูกโอนให้ผู้รับงาน",
    cta: "สอบถามงานแบบนี้",
    note: "เอกสารนี้เป็นตัวอย่าง ขอบเขตงานจริงจะระบุหน้า ฟีเจอร์ กำหนดส่ง และราคาของงานคุณ",
  },
  proof: {
    title: "{count} เรื่องที่ตรวจสอบได้ก่อนตัดสินใจจ้าง",
    lede: "ใครก็เขียนคำว่า “ไว้ใจได้” บนเว็บไซต์ได้ รายการด้านล่างคือสิ่งที่คุณตรวจสอบเองได้ ใช้เวลาเรื่องละประมาณหนึ่งนาที",
    colClaim: "สิ่งที่บอก",
    colCheck: "วิธีตรวจสอบ",
    items: {
      live: {
        claim: "มีเว็บไซต์ที่ทำแล้วเปิดใช้งานจริง",
        detail: "Wat Charoen Dham e.V. สมาคมชาวพุทธในเยอรมนี ทำและดูแลเป็นภาษาเยอรมัน อังกฤษ และไทย",
        action: "เปิด wat-charoen-dham.de",
      },
      site: {
        claim: "เว็บไซต์นี้เองก็เป็นตัวอย่างงาน",
        detail: "สามภาษา แบบฟอร์มติดต่อที่ส่งอีเมลจริง และมีเทสต์อัตโนมัติ อธิบายสถาปัตยกรรมไว้ พร้อมหน้าตรวจสถานะสด",
        action: "ดูโครงสร้างของเว็บไซต์นี้",
      },
      source: {
        claim: "โค้ดเปิดเผยทั้งหมด",
        detail: "อ่านซอร์สโค้ดของเว็บไซต์นี้ได้ รวมถึงเทสต์",
        action: "เปิด repository บน GitHub",
      },
      python: {
        claim: "งานฝั่ง Python ก็เปิดเผยเช่นกัน",
        detail: "“Python, in practice” เว็บสอน Python แบบลงมือทำ เป็นโอเพนซอร์ส สร้างด้วย FastAPI มี Dockerfile และเทสต์",
        action: "เปิด python-vibe-learning บน GitHub",
      },
      speed: {
        claim: "โหลดเร็วบนมือถือ",
        detail: "ลองใช้เครื่องมือวัดความเร็วของ Google กับหน้านี้ จะเห็นคะแนนเอง ไม่ต้องเชื่อคำบรรยาย",
        action: "ทดสอบด้วย PageSpeed Insights",
      },
      security: {
        claim: "ตั้งค่าความปลอดภัยพื้นฐานครบ",
        detail: "เครื่องมือตรวจจากภายนอกจะสแกน security header ที่เว็บไซต์นี้ส่งออกไป",
        action: "สแกน security header",
      },
    },
  },
  services: {
    title: "งานที่รับสร้าง",
    lede: "งานใหญ่แบ่งเป็นเฟส แต่ละเฟสมีขอบเขตงาน ราคา และการตรวจรับของตัวเอง คุณจึงไม่ต้องตัดสินใจทุกอย่างพร้อมกันในครั้งเดียว",
    youGet: "สิ่งที่ได้รับ",
    fit: "เหมาะกับ",
    example: "ตัวอย่าง",
    items: {
      factory: {
        title: "ระบบโรงงาน",
        outcome: "ออเดอร์ สต็อก และสถานะการผลิตอยู่ในที่เดียว ออฟฟิศกับหน้างานจึงเห็นตัวเลขชุดเดียวกัน",
        points: [
          "แดชบอร์ดแยกตามไลน์ผลิตและกะ",
          "ติดตามสต็อกและออเดอร์",
          "เชื่อมต่อ ERP ไฟล์ตาราง และข้อมูลเครื่องจักร",
          "สิทธิ์การเข้าถึงแยกตามแผนก",
        ],
        fit: "โรงงาน โรงผลิต และคลังสินค้า",
        example: "ระบบจัดการใบแจ้งหนี้ ต้นแบบที่ใช้งานได้",
        cta: "ปรึกษาระบบโรงงาน",
      },
      university: {
        title: "เว็บมหาวิทยาลัย",
        outcome: "คณะ หลักสูตร ข่าว และบุคลากรอยู่ในโครงสร้างเดียว ทุกหน่วยงานอัปเดตข้อมูลของตัวเองได้",
        points: [
          "พื้นที่แยกสำหรับแต่ละคณะและสถาบัน",
          "ค้นหาหลักสูตรและบุคลากรได้",
          "สิทธิ์แก้ไขเนื้อหาแยกตามหน่วยงาน",
          "หลายภาษา และรองรับโปรแกรมอ่านหน้าจอ",
        ],
        fit: "มหาวิทยาลัย โรงเรียน สถาบัน และหน่วยงานรัฐ",
        example: "Wat Charoen Dham e.V. เปิดใช้งานจริง 3 ภาษา",
        cta: "ปรึกษาเว็บมหาวิทยาลัย",
      },
      platform: {
        title: "แพลตฟอร์ม",
        outcome: "บัญชีผู้ใช้ คำสั่งซื้อ การชำระเงิน และหลังบ้าน วางโครงสร้างให้โตต่อได้หลังมีผู้ใช้กลุ่มแรก",
        points: [
          "สมัครสมาชิก บทบาท และบัญชีผู้ใช้",
          "ระบบจอง สั่งซื้อ และมาร์เก็ตเพลส",
          "รับชำระเงินผ่านผู้ให้บริการที่น่าเชื่อถือ",
          "หลังบ้านสำหรับผู้ดูแล พร้อมรายงาน",
        ],
        fit: "บริษัทและผู้ก่อตั้งที่มีบริการดิจิทัล",
        example: "ระบบติดต่อของเว็บไซต์นี้ เปิดโค้ดและเทสต์ให้ดูได้",
        cta: "ปรึกษาแพลตฟอร์ม",
      },
      corporate: {
        title: "เว็บองค์กรขนาดใหญ่",
        outcome: "หลายหน้า หลายภาษา แต่เป็นเรื่องเดียวกันทั้งเว็บด้วยระบบดีไซน์ชุดเดียว",
        points: [
          "ตกลงโครงสร้างก่อนออกแบบ",
          "ระบบดีไซน์เดียวที่ใช้กับทุกหน้า",
          "ระบบจัดการเนื้อหาที่ทีมของคุณใช้เองได้",
          "ย้ายเนื้อหาและลิงก์เดิมมาให้ครบ",
        ],
        fit: "บริษัทที่มีหลายสินค้า หลายสาขา หรือหลายภาษา",
        example: "",
        cta: "ปรึกษาเว็บองค์กร",
      },
    },
    limits: {
      title: "สิ่งที่ไม่รับปาก",
      items: [
        "อันดับบนเสิร์ชเอนจินหรือตัวเลขยอดขาย งานที่ทำคือวางพื้นฐานให้ไปถึงได้",
        "การดูแลตลอด 24 ชั่วโมง ระยะเวลาตอบกลับจะระบุไว้ในขอบเขตงาน",
        "ผลงานจาก AI ที่ยังไม่ได้อ่านและทดสอบเอง",
      ],
    },
  },
  work: {
    title: "ผลงานที่คัดมา พร้อมป้ายบอกสถานะตามจริง",
    lede: "โปรเจกต์ที่ใช้งานจริงคือเปิดใช้งานและมีผู้ใช้ ต้นแบบคือทำงานได้แต่ยังไม่ใช่ผลิตภัณฑ์สมบูรณ์ ส่วนโปรเจกต์ทดลองทำขึ้นเพื่อเรียนรู้",
    all: "ดูผลงานทั้งหมด",
    details: "รายละเอียดโปรเจกต์",
    openSource: "โอเพนซอร์ส",
    summaries: {
      "wat-charoen-dham": "เว็บไซต์ของสมาคมชาวพุทธในเยอรมนี มีภาษาเยอรมัน อังกฤษ และไทย ทำและดูแลเองทั้งหมด",
      "this-portfolio": "เว็บไซต์ที่กำลังอ่านอยู่นี้ สามภาษา แบบฟอร์มติดต่อที่ส่งอีเมลจริง และมีเทสต์อัตโนมัติ",
      "automation-prototype": "ระบบ Python ที่อ่าน PDF ใบแจ้งหนี้ ตรวจทุกช่องข้อมูล และบันทึกรายการหลังมีคนอนุมัติเท่านั้น",
    },
    python: {
      name: "Python, in practice",
      summary: "เว็บสอน Python แบบลงมือทำ สร้างด้วย FastAPI มีชุด Docker เอกสาร API และเทสต์ครบ",
    },
  },
  process: {
    title: "ขั้นตอนการทำงาน",
    lede: "ห้าขั้นตอน เห็นความคืบหน้าทุกขั้น และไม่มีอะไรเดินหน้าต่อโดยที่คุณยังไม่ตกลง",
    steps: [
      { title: "คุณเล่ารายละเอียดงาน", body: "ไม่กี่บรรทัดก็พอ ต้องการอะไร มีอะไรอยู่แล้ว และมีกำหนดส่งหรือไม่" },
      { title: "รับขอบเขตงานและใบเสนอราคาเป็นลายลักษณ์อักษร", body: "ระบุว่ารวมอะไร ไม่รวมอะไร แบ่งงวดอย่างไร และราคาเท่าไร ไม่เริ่มงานจนกว่าคุณจะตกลง" },
      { title: "ลงมือทำ คุณติดตามได้ตลอด", body: "ทุกงวดงานส่งเป็นลิงก์ที่เปิดดูบนมือถือได้ คุณให้ความเห็น แล้วปรับแก้ตามนั้น" },
      { title: "คุณตรวจรับ แล้วจึงเปิดใช้งาน", body: "ทดสอบบนหน้าจอขนาดจริงก่อน และเปิดใช้งานเมื่อคุณพร้อม" },
      { title: "ส่งมอบ", body: "โค้ดอยู่ในบัญชีของคุณ มีคู่มือฉบับย่อ และแก้ไขตามที่ตกลงกันไว้" },
    ],
    payment: "ชำระเงินตามงวดงาน หากจ้างผ่าน Fastwork หรือ Upwork แพลตฟอร์มจะถือเงินไว้ และคุณตรวจงานก่อนที่เงินจะถูกโอนให้ผู้รับงาน",
  },
  platforms: {
    title: "จ้างตรง หรือจ้างผ่านแพลตฟอร์มก็ได้",
    body: "หากสบายใจที่จะมีแพลตฟอร์มเป็นตัวกลาง ก็ยินดี เงินของคุณจะอยู่กับแพลตฟอร์ม และคุณตรวจงานก่อนที่เงินจะถูกโอนให้ผู้รับงาน",
    noProfile: "แจ้งในข้อความแรกได้เลยว่าใช้แพลตฟอร์มไหน",
    items: {
      upwork: {
        audience: "สำหรับลูกค้าทั่วโลก สื่อสารเป็นภาษาอังกฤษหรือเยอรมัน",
        points: ["จ้างแบบราคาคงที่เป็นงวด หรือรายชั่วโมง", "ข้อความและไฟล์อยู่ในที่เดียว", "Upwork ดูแลใบแจ้งหนี้และข้อพิพาท"],
        cta: "เปิดโปรไฟล์ Upwork",
      },
      fastwork: {
        audience: "สำหรับลูกค้าในไทย สื่อสารเป็นภาษาไทย",
        points: ["แพ็กเกจราคาชัดเจน", "Fastwork ถือเงินไว้จนคุณได้ตรวจงาน", "Fastwork ดูแลเอกสารและมีทีมช่วยเหลือ"],
        cta: "เปิดโปรไฟล์ Fastwork",
      },
      direct: {
        title: "จ้างตรง",
        audience: "ทางอีเมล ภาษาไทย อังกฤษ หรือเยอรมัน",
        points: ["ขอบเขตงานและใบเสนอราคาเป็นลายลักษณ์อักษร", "ชำระเงินตามงวดงานที่ตรวจรับแล้ว", "ขั้นตอนเดียวกับที่อธิบายในหน้านี้"],
        cta: "เริ่มโปรเจกต์",
      },
    },
  },
  about: {
    title: "คนที่คุณจะร่วมงานด้วย",
    body: [
      "ชัยพล (Chap) ย้ายสายงานมาเป็นนักพัฒนาซอฟต์แวร์ และบอกตามตรงว่าเป็นนักพัฒนาคนเดียว ไม่ใช่เอเจนซี และไม่ได้อ้างว่ามีประสบการณ์เป็นสิบปี",
      "สิ่งที่คุณได้คือ คุยตรงกับคนที่ลงมือสร้าง งานใหญ่แบ่งเป็นเฟสที่ตรวจสอบได้ และทุกคำกล่าวในหน้านี้มีหลักฐาน ใช้เครื่องมือ AI เพื่อให้ทำงานเร็วขึ้น โดยอ่าน ทดสอบ และรับผิดชอบทุกอย่างที่ส่งมอบ",
    ],
    facts: [
      { label: "อยู่ที่", value: "เยอรมนี" },
      { label: "ภาษา", value: "ไทย (ภาษาแม่) อังกฤษ (คล่อง) เยอรมัน (B1–B2)" },
      { label: "เครื่องมือหลัก", value: "Next.js, TypeScript, Python, PostgreSQL, Docker" },
    ],
    code: "โค้ด",
    more: "ข้อมูลเพิ่มเติม",
  },
  faq: {
    title: "คำถามที่ลูกค้ามักถามก่อน",
    items: [
      { topic: "", q: "งานใหญ่เกินไปไหม", a: "ไม่ใหญ่เกินไป ระบบโรงงาน เว็บมหาวิทยาลัย แพลตฟอร์ม และเว็บองค์กรขนาดใหญ่คืองานที่รับ งานใหญ่จะแบ่งเป็นเฟส แต่ละเฟสมีขอบเขตงาน ราคา และการตรวจรับของตัวเอง หากเฟสไหนต้องใช้คนมากกว่าหนึ่งคน จะระบุไว้ในขอบเขตงานก่อนที่คุณจะตกลง" },
      { topic: "", q: "ค่าใช้จ่ายเท่าไร", a: "ขึ้นอยู่กับขอบเขตงาน จึงไม่มีตารางราคาในหน้านี้ เล่ารายละเอียดงานมา แล้วจะได้รับใบเสนอราคาเป็นลายลักษณ์อักษร คุณจ่ายตามใบเสนอราคา งานเพิ่มเติมจะเสนอราคาให้ก่อนเริ่มทำเสมอ" },
      { topic: "", q: "ใช้เวลานานแค่ไหน", a: "ใบเสนอราคาจะระบุกำหนดส่งของแต่ละงวดงาน หากมีอะไรทำให้กำหนดส่งเสี่ยงล่าช้า จะแจ้งให้ทราบล่วงหน้า ไม่ใช่แจ้งในวันครบกำหนด" },
      { topic: "platforms", q: "จ้างผ่าน Fastwork หรือ Upwork ได้ไหม", a: "ได้ ทั้งสองแพลตฟอร์มจะถือเงินไว้ และคุณตรวจงานก่อนที่เงินจะถูกโอนให้ผู้รับงาน แจ้งมาว่าใช้แพลตฟอร์มไหน แล้วทำสัญญากันบนนั้น" },
      { topic: "", q: "โค้ดและดีไซน์เป็นของใคร", a: "เป็นของคุณ โค้ดอยู่ในบัญชีของคุณเอง และคุณจะได้ทุกอย่างที่จำเป็นสำหรับดูแลต่อได้เอง" },
      { topic: "", q: "ใช้ AI เขียนโค้ดหรือไม่", a: "ใช้ และบอกอย่างเปิดเผย เครื่องมือ AI ช่วยให้ร่างและทดสอบได้เร็วขึ้น โดยทุกบรรทัดที่ส่งมอบผ่านการอ่าน ทดสอบ และรับผิดชอบเอง" },
      { topic: "", q: "สื่อสารภาษาอะไรได้บ้าง", a: "ไทย อังกฤษ หรือเยอรมัน ทั้งข้อความ การโทร และตัวเว็บไซต์" },
      { topic: "", q: "หลังเปิดใช้งานแล้วเป็นอย่างไร", a: "หากมีส่วนใดทำงานไม่ตรงกับขอบเขตงานที่ตกลงไว้ จะแก้ไขให้ ส่วนไอเดียใหม่ถือเป็นงานใหม่ และจะเสนอราคาให้ก่อน" },
    ],
  },
  closing: {
    title: "จะสร้างอะไรดี",
    body: "ไม่กี่บรรทัดก็พอ จะตอบกลับพร้อมคำถามหรือร่างแผนงานแบ่งเฟสเบื้องต้น",
  },
  via: {
    metaTitle: "ตัวอย่างผลงานสำหรับลูกค้าบน {platform}",
    metaDescription: "ตัวอย่างผลงาน บริการ และขั้นตอนการทำงานของชัยพล ฟรีแลนซ์พัฒนาเว็บ หน้านี้ไม่มีช่องทางติดต่อ เพราะก่อนเริ่มสัญญาจะพูดคุยกันบน {platform} เท่านั้น",
    notice: "ฉบับสำหรับ {platform} แสดงเฉพาะตัวอย่างผลงาน หากต้องการคุยงาน กรุณาส่งข้อความผ่าน {platform}",
    lede: "ชัยพล (Chap) รับทำระบบโรงงาน เว็บมหาวิทยาลัย แพลตฟอร์ม และเว็บองค์กรขนาดใหญ่ ทำงานได้ทั้งภาษาไทย อังกฤษ และเยอรมัน แบ่งงานเป็นเฟส คุณตรวจรับทุกงวดผ่านลิงก์ตัวอย่าง และโค้ดอยู่ในบัญชีของคุณเอง",
    continue: "คุยต่อบน {platform}",
    closingTitle: "สนใจใช่ไหม คุยต่อบน {platform} ได้เลย",
    closingBody: "ส่งข้อความหรือคำเชิญมาบนแพลตฟอร์ม ขอบเขตงาน งวดงาน และการชำระเงินทั้งหมดอยู่บน {platform} และคุณตรวจงานแต่ละงวดก่อนที่เงินจะถูกโอนให้ผู้รับงาน",
    profile: "เปิดโปรไฟล์ {platform}",
    back: "กลับไปที่ {platform} แล้วส่งข้อความจากหน้าโปรไฟล์หรือประกาศงานของคุณ",
    footer: "หน้านี้ตั้งใจไม่ใส่ช่องทางติดต่อ ก่อนเริ่มสัญญา ทุกอย่างพูดคุยกันบน {platform}",
    payment: "ชำระเงินตามงวดงาน โดย {platform} จะถือเงินไว้ และคุณตรวจงานก่อนที่เงินจะถูกโอนให้ผู้รับงาน",
    sheetPayment: "จ่ายตามงวดงานที่ตรวจรับแล้ว {platform} จะถือเงินไว้ และคุณตรวจงานก่อนที่เงินจะถูกโอนให้ผู้รับงาน",
  },
};

export const homeContent: Localized<HomeContent> = { en, de, th };
