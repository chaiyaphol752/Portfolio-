import type { Localized } from "@/i18n/config";

/**
 * Privacy notice. It describes what this codebase actually does: no analytics, no ad or
 * tracking scripts, self-hosted fonts, one language cookie, and a contact form. The
 * sentences about where an enquiry is delivered are chosen at build time from the
 * configured channels (see the privacy page), so the notice matches the deployment.
 * Review the wording with someone qualified before relying on it as legal text.
 */
const en = {
  meta: {
    title: "Privacy",
    description:
      "What this site does with your data: no analytics or tracking, one language cookie, and a contact form whose details are used only to answer your enquiry.",
  },
  title: "How your data is handled",
  lede: "Short version: this site has no analytics, no advertising and no tracking. It only handles personal data when you send an enquiry.",
  updated: "Last updated: {date}",
  controller: {
    title: "Who is responsible",
    body: "This site is run by {name}, a freelance web developer based in {location}. For any question about your data, write to:",
  },
  visiting: {
    title: "When you open a page",
    intro: "The site is hosted by Vercel. To deliver a page, the server has to process the usual technical data of a web request:",
    items: ["your IP address", "the page requested, and the date and time", "the browser and device type your browser reports"],
    outro:
      "This is needed to show the site and keep it secure. The hosting provider may keep it for a short time in technical logs. It is not combined with other data and not used to profile you.",
    none: {
      title: "What this site does not do",
      items: [
        "No analytics or visitor statistics",
        "No advertising or tracking cookies",
        "No fonts, scripts or images loaded from other companies' servers",
      ],
    },
  },
  cookie: {
    title: "The one cookie",
    body: "If you switch the language, a cookie named {cookie} remembers your choice (en, de or th) for one year, so the next visit opens in that language. It contains nothing else. If you never switch, it is not set.",
  },
  form: {
    title: "When you send an enquiry",
    intro: "The contact form asks for:",
    fields: ["your name and email address", "your company or organisation, if you enter it", "the kind of project and your message", "the language you prefer for the reply"],
    purpose: "These details are used to answer your enquiry and, if a project follows, to carry it out. They are not sold, not used for advertising and not added to a mailing list.",
    where: "Where your enquiry goes",
    channels: {
      email: "It is sent to my inbox by email through Resend, an email delivery service.",
      confirmation: "A confirmation email goes to the address you entered, through the same service.",
      database: "A copy is stored in this site's database (PostgreSQL, hosted by Neon), so no enquiry gets lost if an email fails.",
      webhook: "A notification with the content of your enquiry is sent to a private messaging channel that only I read.",
      none: "The form is not connected to a delivery service at the moment, so it sends nothing. Please use email or phone.",
    },
    limit:
      "To stop spam, the server counts enquiries per IP address and per email address for up to an hour. These counters are held in memory only and are not written to a database.",
    retention:
      "Enquiries are kept for as long as it takes to answer them and to handle a project that follows, then deleted, unless the law requires keeping them longer. You can ask for deletion at any time.",
    basis: "Legal basis under the GDPR: steps taken at your request before a contract (Art. 6(1)(b)), and the legitimate interest in running the site securely (Art. 6(1)(f)).",
  },
  processors: {
    title: "Service providers",
    body: "The providers named on this page process data on my behalf. They are based in the USA, so data may be processed there.",
  },
  external: {
    title: "Links to other sites",
    body: "This site links to GitHub, Google PageSpeed Insights, a security-header scanner, Upwork and Fastwork. Nothing is sent to them until you open a link. After that, their own privacy notices apply.",
  },
  rights: {
    title: "Your rights",
    intro: "Under the GDPR you can ask to:",
    items: [
      "see which data about you is held",
      "have it corrected or deleted",
      "have its use restricted, or object to its use",
      "receive it in a portable format",
    ],
    outro: "An email is enough. You can also complain to a data protection authority.",
  },
};

const de: typeof en = {
  meta: {
    title: "Datenschutz",
    description:
      "Was diese Website mit Ihren Daten macht: keine Analyse, kein Tracking, ein Sprach-Cookie und ein Kontaktformular, dessen Angaben nur zur Beantwortung Ihrer Anfrage dienen.",
  },
  title: "Wie mit Ihren Daten umgegangen wird",
  lede: "Kurz gesagt: Diese Website nutzt keine Analyse, keine Werbung und kein Tracking. Personenbezogene Daten werden nur verarbeitet, wenn Sie eine Anfrage senden.",
  updated: "Stand: {date}",
  controller: {
    title: "Verantwortlich",
    body: "Diese Website wird von {name} betrieben, Freelance-Webentwickler mit Sitz in {location}. Bei Fragen zu Ihren Daten schreiben Sie an:",
  },
  visiting: {
    title: "Wenn Sie eine Seite aufrufen",
    intro: "Die Website wird bei Vercel gehostet. Um eine Seite auszuliefern, muss der Server die üblichen technischen Daten einer Anfrage verarbeiten:",
    items: ["Ihre IP-Adresse", "die aufgerufene Seite sowie Datum und Uhrzeit", "Browser und Gerätetyp, die Ihr Browser übermittelt"],
    outro:
      "Das ist nötig, um die Website anzuzeigen und sicher zu betreiben. Der Hosting-Anbieter kann diese Daten kurzzeitig in technischen Protokollen speichern. Sie werden nicht mit anderen Daten zusammengeführt und nicht zur Profilbildung verwendet.",
    none: {
      title: "Was diese Website nicht tut",
      items: [
        "Keine Analyse und keine Besucherstatistik",
        "Keine Werbe- oder Tracking-Cookies",
        "Keine Schriften, Skripte oder Bilder von Servern anderer Unternehmen",
      ],
    },
  },
  cookie: {
    title: "Das einzige Cookie",
    body: "Wenn Sie die Sprache wechseln, speichert ein Cookie namens {cookie} Ihre Wahl (en, de oder th) für ein Jahr, damit der nächste Besuch in dieser Sprache startet. Es enthält nichts weiter. Ohne Sprachwechsel wird es nicht gesetzt.",
  },
  form: {
    title: "Wenn Sie eine Anfrage senden",
    intro: "Das Kontaktformular fragt nach:",
    fields: [
      "Ihrem Namen und Ihrer E-Mail-Adresse",
      "Ihrem Unternehmen oder Ihrer Organisation, falls Sie es angeben",
      "der Art des Projekts und Ihrer Nachricht",
      "der Sprache, in der Sie die Antwort wünschen",
    ],
    purpose:
      "Diese Angaben dienen dazu, Ihre Anfrage zu beantworten und ein daraus entstehendes Projekt durchzuführen. Sie werden nicht verkauft, nicht für Werbung genutzt und in keinen Verteiler aufgenommen.",
    where: "Wohin Ihre Anfrage geht",
    channels: {
      email: "Sie wird per E-Mail über Resend, einen E-Mail-Versanddienst, an mein Postfach gesendet.",
      confirmation: "Eine Bestätigung geht über denselben Dienst an die von Ihnen angegebene Adresse.",
      database: "Eine Kopie wird in der Datenbank dieser Website gespeichert (PostgreSQL, gehostet bei Neon), damit keine Anfrage verloren geht, falls eine E-Mail scheitert.",
      webhook: "Eine Benachrichtigung mit dem Inhalt Ihrer Anfrage geht an einen privaten Nachrichtenkanal, den nur ich lese.",
      none: "Das Formular ist derzeit mit keinem Versanddienst verbunden und sendet daher nichts. Bitte nutzen Sie E-Mail oder Telefon.",
    },
    limit:
      "Zum Schutz vor Spam zählt der Server Anfragen pro IP-Adresse und pro E-Mail-Adresse für höchstens eine Stunde. Diese Zähler liegen nur im Arbeitsspeicher und werden in keine Datenbank geschrieben.",
    retention:
      "Anfragen werden so lange aufbewahrt, wie es für die Beantwortung und ein daraus entstehendes Projekt nötig ist, und danach gelöscht, sofern keine gesetzliche Aufbewahrungspflicht besteht. Sie können jederzeit die Löschung verlangen.",
    basis:
      "Rechtsgrundlage nach der DSGVO: vorvertragliche Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b) und das berechtigte Interesse am sicheren Betrieb der Website (Art. 6 Abs. 1 lit. f).",
  },
  processors: {
    title: "Dienstleister",
    body: "Die auf dieser Seite genannten Anbieter verarbeiten Daten in meinem Auftrag. Sie haben ihren Sitz in den USA, Daten können also dort verarbeitet werden.",
  },
  external: {
    title: "Links zu anderen Websites",
    body: "Diese Website verlinkt auf GitHub, Google PageSpeed Insights, einen Security-Header-Scanner, Upwork und Fastwork. Dorthin wird nichts übertragen, bevor Sie einen Link öffnen. Danach gelten die Datenschutzhinweise des jeweiligen Anbieters.",
  },
  rights: {
    title: "Ihre Rechte",
    intro: "Nach der DSGVO können Sie verlangen:",
    items: [
      "Auskunft darüber, welche Daten über Sie gespeichert sind",
      "deren Berichtigung oder Löschung",
      "die Einschränkung der Verarbeitung oder ihr zu widersprechen",
      "die Herausgabe in einem übertragbaren Format",
    ],
    outro: "Eine E-Mail genügt. Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren.",
  },
};

const th: typeof en = {
  meta: {
    title: "ความเป็นส่วนตัว",
    description: "เว็บไซต์นี้ทำอะไรกับข้อมูลของคุณ ไม่มีระบบวิเคราะห์หรือติดตามผู้เข้าชม มีคุกกี้ภาษาเพียงตัวเดียว และแบบฟอร์มติดต่อที่ใช้ข้อมูลเพื่อตอบคำถามของคุณเท่านั้น",
  },
  title: "การดูแลข้อมูลของคุณ",
  lede: "สรุปสั้น ๆ เว็บไซต์นี้ไม่มีระบบวิเคราะห์ผู้เข้าชม ไม่มีโฆษณา และไม่มีการติดตาม ข้อมูลส่วนบุคคลถูกใช้เฉพาะเมื่อคุณส่งข้อความติดต่อเข้ามา",
  updated: "ปรับปรุงล่าสุด {date}",
  controller: {
    title: "ผู้รับผิดชอบข้อมูล",
    body: "เว็บไซต์นี้ดูแลโดย {name} นักพัฒนาเว็บอิสระ อยู่ที่{location} หากมีคำถามเกี่ยวกับข้อมูลของคุณ ติดต่อได้ที่",
  },
  visiting: {
    title: "เมื่อเปิดหน้าเว็บ",
    intro: "เว็บไซต์นี้โฮสต์อยู่ที่ Vercel การแสดงหน้าเว็บจำเป็นต้องประมวลผลข้อมูลทางเทคนิคตามปกติของการเรียกหน้าเว็บ ได้แก่",
    items: ["หมายเลข IP ของคุณ", "หน้าที่เรียกดู พร้อมวันและเวลา", "ชนิดของเบราว์เซอร์และอุปกรณ์ที่เบราว์เซอร์แจ้งมา"],
    outro: "ข้อมูลนี้จำเป็นต่อการแสดงเว็บไซต์และการรักษาความปลอดภัย ผู้ให้บริการโฮสติ้งอาจเก็บไว้ชั่วคราวในบันทึกทางเทคนิค โดยไม่นำไปรวมกับข้อมูลอื่นและไม่ใช้สร้างโปรไฟล์ของคุณ",
    none: {
      title: "สิ่งที่เว็บไซต์นี้ไม่ทำ",
      items: ["ไม่มีระบบวิเคราะห์หรือสถิติผู้เข้าชม", "ไม่มีคุกกี้โฆษณาหรือคุกกี้ติดตาม", "ไม่โหลดฟอนต์ สคริปต์ หรือรูปภาพจากเซิร์ฟเวอร์ของบริษัทอื่น"],
    },
  },
  cookie: {
    title: "คุกกี้เพียงตัวเดียว",
    body: "เมื่อเปลี่ยนภาษา คุกกี้ชื่อ {cookie} จะจำภาษาที่เลือก (en, de หรือ th) ไว้หนึ่งปี เพื่อให้ครั้งถัดไปเปิดเป็นภาษานั้น โดยไม่มีข้อมูลอื่นอยู่ในคุกกี้ หากไม่เคยเปลี่ยนภาษา คุกกี้นี้จะไม่ถูกสร้าง",
  },
  form: {
    title: "เมื่อส่งข้อความติดต่อ",
    intro: "แบบฟอร์มติดต่อขอข้อมูลต่อไปนี้",
    fields: ["ชื่อและอีเมลของคุณ", "ชื่อบริษัทหรือองค์กร หากกรอก", "ประเภทงานและข้อความของคุณ", "ภาษาที่ต้องการให้ตอบกลับ"],
    purpose: "ข้อมูลเหล่านี้ใช้เพื่อตอบข้อความของคุณ และใช้ดำเนินงานหากมีโปรเจกต์ตามมา ไม่มีการขาย ไม่ใช้เพื่อโฆษณา และไม่นำไปใส่ในรายชื่อส่งอีเมล",
    where: "ข้อความของคุณถูกส่งไปที่ไหน",
    channels: {
      email: "ข้อความถูกส่งเข้ากล่องอีเมลของผู้ดูแลเว็บไซต์ผ่าน Resend ซึ่งเป็นบริการส่งอีเมล",
      confirmation: "มีอีเมลยืนยันส่งกลับไปยังอีเมลที่คุณกรอก ผ่านบริการเดียวกัน",
      database: "สำเนาถูกเก็บในฐานข้อมูลของเว็บไซต์นี้ (PostgreSQL โฮสต์ที่ Neon) เพื่อไม่ให้ข้อความสูญหายหากการส่งอีเมลล้มเหลว",
      webhook: "การแจ้งเตือนพร้อมเนื้อหาข้อความถูกส่งไปยังช่องทางส่วนตัวที่มีเพียงผู้ดูแลเว็บไซต์อ่าน",
      none: "ขณะนี้แบบฟอร์มยังไม่ได้เชื่อมกับบริการส่งข้อความ จึงไม่มีการส่งข้อมูลใด ๆ กรุณาติดต่อทางอีเมลหรือโทรศัพท์",
    },
    limit: "เพื่อป้องกันสแปม เซิร์ฟเวอร์นับจำนวนข้อความต่อหมายเลข IP และต่ออีเมลไว้ไม่เกินหนึ่งชั่วโมง ตัวนับนี้อยู่ในหน่วยความจำเท่านั้น ไม่ได้บันทึกลงฐานข้อมูล",
    retention: "ข้อความถูกเก็บไว้เท่าที่จำเป็นต่อการตอบกลับและการดำเนินโปรเจกต์ที่ตามมา จากนั้นจะถูกลบ เว้นแต่กฎหมายกำหนดให้เก็บนานกว่านั้น คุณขอให้ลบได้ทุกเมื่อ",
    basis: "ฐานทางกฎหมายตาม GDPR คือการดำเนินการตามคำขอของคุณก่อนทำสัญญา (มาตรา 6(1)(b)) และประโยชน์อันชอบธรรมในการดูแลเว็บไซต์ให้ปลอดภัย (มาตรา 6(1)(f))",
  },
  processors: {
    title: "ผู้ให้บริการ",
    body: "ผู้ให้บริการที่ระบุในหน้านี้ประมวลผลข้อมูลแทนผู้ดูแลเว็บไซต์ และตั้งอยู่ในสหรัฐอเมริกา ข้อมูลจึงอาจถูกประมวลผลที่นั่น",
  },
  external: {
    title: "ลิงก์ไปยังเว็บไซต์อื่น",
    body: "เว็บไซต์นี้มีลิงก์ไปยัง GitHub, Google PageSpeed Insights, เครื่องมือตรวจ security header, Upwork และ Fastwork ไม่มีข้อมูลถูกส่งไปที่นั่นจนกว่าคุณจะเปิดลิงก์ หลังจากนั้นจะเป็นไปตามนโยบายความเป็นส่วนตัวของผู้ให้บริการแต่ละราย",
  },
  rights: {
    title: "สิทธิของคุณ",
    intro: "ตาม GDPR คุณขอได้ดังนี้",
    items: ["ดูว่ามีข้อมูลใดของคุณถูกเก็บไว้", "ให้แก้ไขหรือลบข้อมูล", "ให้จำกัดการใช้ หรือคัดค้านการใช้ข้อมูล", "รับข้อมูลในรูปแบบที่นำไปใช้ต่อได้"],
    outro: "ส่งอีเมลมาก็เพียงพอ และคุณร้องเรียนต่อหน่วยงานคุ้มครองข้อมูลส่วนบุคคลได้เช่นกัน",
  },
};

export const privacyContent: Localized<typeof en> = { en, de, th };
