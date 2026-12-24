import type { Localized } from "@/i18n/config";
import type { ContactErrorCode, EnquiryType } from "@/lib/contact/schema";

const en = {
  meta: {
    title: "Start a project",
    description:
      "Describe your project to Chaiyaphol, freelance web developer: a factory system, a university website, a platform or a large company site. You get a reply with questions or a first outline of the scope, in English, German or Thai.",
  },
  hero: {
    eyebrow: "Contact",
    title: "Tell me about your project.",
    lede: "A few lines are enough: what you need, what exists already and any deadline. Write in English, German or Thai.",
  },
  next: {
    title: "What happens next",
    steps: [
      { label: "Inbox", body: "Your message goes straight to my inbox." },
      { label: "Reply", body: "I read it and reply, usually within a day or two, with questions or a first outline." },
      { label: "Scope", body: "You get a written scope and a quote. Nothing starts before you agree." },
    ],
  },
  direct: {
    title: "Prefer email or a call?",
    body: "Write or call directly, in English, German or Thai.",
  },
  platform: {
    title: "Prefer Upwork or Fastwork?",
    body: "Say so in your message and we set the contract up there. The platform holds your payment, and you review the work before it is released.",
    profile: "Open my {platform} profile",
  },
  privacy: "Your details are only used to answer this enquiry. They are not used for advertising or added to any mailing list.",
  privacyLink: "How your data is handled",
  form: {
    title: "Project enquiry",
    labels: {
      name: "Name",
      email: "Email",
      company: "Company or organisation",
      enquiryType: "What do you need?",
      message: "Your project",
      language: "Preferred language",
      consent: "I agree that my details are used to reply to this enquiry.",
      optional: "optional",
    },
    placeholders: {
      name: "Your name",
      email: "you@company.com",
      company: "Company or organisation",
      message: "What do you need, what exists already, and is there a deadline?",
    },
    select: "Select…",
    enquiryTypes: {
      factory: "A factory or production system",
      university: "A university or school website",
      platform: "A platform or web application",
      corporate: "A large company website",
      redesign: "A redesign of an existing site",
      feature: "A new feature or a fix",
      automation: "An automation or AI workflow",
      other: "Something else",
    } satisfies Record<EnquiryType, string>,
    languages: { en: "English", de: "Deutsch", th: "ไทย" },
    submit: "Send enquiry",
    sending: "Sending…",
    success: {
      stamp: "Received",
      title: "Enquiry received.",
      body: "Your message is in my inbox. The reply will go to the email address you entered.",
      acknowledged: "A confirmation email is on its way to you as well.",
      again: "Send another enquiry",
    },
    states: {
      invalid: "Please check the highlighted fields.",
      rateLimited: "Too many messages in a short time. Please try again in {minutes} minute(s).",
      unavailable: "The form can't deliver messages right now.",
      error: "Something went wrong on the server and the message was not sent.",
      fallback: "Please email or call directly:",
    },
    errors: {
      "name.short": "Please enter your name (at least 2 characters).",
      "name.long": "The name is too long (maximum 100 characters).",
      "email.invalid": "Please enter a valid email address.",
      "email.long": "The email address is too long.",
      "company.long": "The company name is too long (maximum 120 characters).",
      "enquiryType.invalid": "Please choose what you need.",
      "message.short": "Please describe your project in at least 20 characters.",
      "message.long": "The message is too long (maximum 4,000 characters).",
      "language.invalid": "Please choose a language.",
      "consent.required": "Please confirm to continue.",
    } satisfies Record<ContactErrorCode, string>,
  },
  mobileBar: "Contact directly",
};

export type ContactContent = typeof en;

const de: ContactContent = {
  meta: {
    title: "Projekt anfragen",
    description:
      "Beschreiben Sie Ihr Projekt: Fabriksystem, Hochschul-Website, Plattform oder große Unternehmensseite. Sie bekommen eine Antwort mit Rückfragen oder einem ersten Entwurf des Leistungsumfangs – auf Deutsch, Englisch oder Thai.",
  },
  hero: {
    eyebrow: "Kontakt",
    title: "Erzählen Sie mir von Ihrem Projekt.",
    lede: "Ein paar Zeilen genügen: was Sie brauchen, was es schon gibt und ob es einen Termin gibt. Schreiben Sie auf Deutsch, Englisch oder Thai.",
  },
  next: {
    title: "So geht es weiter",
    steps: [
      { label: "Postfach", body: "Ihre Nachricht landet direkt in meinem Postfach." },
      { label: "Antwort", body: "Ich lese sie und antworte, meist innerhalb von ein bis zwei Tagen, mit Rückfragen oder einem ersten Entwurf." },
      { label: "Umfang", body: "Sie bekommen Leistungsumfang und Angebot schriftlich. Nichts beginnt, bevor Sie zustimmen." },
    ],
  },
  direct: {
    title: "Lieber per E-Mail oder Anruf?",
    body: "Schreiben oder rufen Sie direkt an – auf Deutsch, Englisch oder Thai.",
  },
  platform: {
    title: "Lieber über Upwork oder Fastwork?",
    body: "Schreiben Sie es in Ihre Nachricht, dann legen wir den Vertrag dort an. Die Plattform hält Ihre Zahlung, und Sie prüfen die Arbeit, bevor sie freigegeben wird.",
    profile: "Mein {platform}-Profil öffnen",
  },
  privacy: "Ihre Angaben werden nur zur Beantwortung dieser Anfrage genutzt. Sie werden nicht für Werbung genutzt und landen in keinem Verteiler.",
  privacyLink: "So wird mit Ihren Daten umgegangen",
  form: {
    title: "Projektanfrage",
    labels: {
      name: "Name",
      email: "E-Mail",
      company: "Unternehmen oder Organisation",
      enquiryType: "Was brauchen Sie?",
      message: "Ihr Projekt",
      language: "Bevorzugte Sprache",
      consent: "Ich bin einverstanden, dass meine Angaben zur Beantwortung dieser Anfrage verwendet werden.",
      optional: "optional",
    },
    placeholders: {
      name: "Ihr Name",
      email: "sie@firma.de",
      company: "Unternehmen oder Organisation",
      message: "Was brauchen Sie, was gibt es schon, und gibt es einen Termin?",
    },
    select: "Auswählen …",
    enquiryTypes: {
      factory: "Ein System für Fabrik oder Produktion",
      university: "Eine Hochschul- oder Schul-Website",
      platform: "Eine Plattform oder Web-Anwendung",
      corporate: "Eine große Unternehmens-Website",
      redesign: "Redesign einer bestehenden Website",
      feature: "Neue Funktion oder Korrektur",
      automation: "Automatisierung oder KI-Workflow",
      other: "Etwas anderes",
    },
    languages: { en: "English", de: "Deutsch", th: "ไทย" },
    submit: "Anfrage senden",
    sending: "Wird gesendet …",
    success: {
      stamp: "Eingegangen",
      title: "Anfrage angekommen.",
      body: "Ihre Nachricht liegt in meinem Postfach. Die Antwort geht an die angegebene E-Mail-Adresse.",
      acknowledged: "Eine Bestätigung per E-Mail ist ebenfalls unterwegs.",
      again: "Weitere Anfrage senden",
    },
    states: {
      invalid: "Bitte prüfen Sie die markierten Felder.",
      rateLimited: "Zu viele Nachrichten in kurzer Zeit. Bitte versuchen Sie es in {minutes} Minute(n) erneut.",
      unavailable: "Das Formular kann gerade keine Nachrichten zustellen.",
      error: "Auf dem Server ist etwas schiefgelaufen, die Nachricht wurde nicht gesendet.",
      fallback: "Bitte schreiben oder rufen Sie direkt an:",
    },
    errors: {
      "name.short": "Bitte geben Sie Ihren Namen ein (mindestens 2 Zeichen).",
      "name.long": "Der Name ist zu lang (maximal 100 Zeichen).",
      "email.invalid": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      "email.long": "Die E-Mail-Adresse ist zu lang.",
      "company.long": "Der Name des Unternehmens ist zu lang (maximal 120 Zeichen).",
      "enquiryType.invalid": "Bitte wählen Sie aus, was Sie brauchen.",
      "message.short": "Bitte beschreiben Sie Ihr Projekt mit mindestens 20 Zeichen.",
      "message.long": "Die Nachricht ist zu lang (maximal 4.000 Zeichen).",
      "language.invalid": "Bitte wählen Sie eine Sprache.",
      "consent.required": "Bitte bestätigen Sie, um fortzufahren.",
    },
  },
  mobileBar: "Direkt kontaktieren",
};

const th: ContactContent = {
  meta: {
    title: "เริ่มโปรเจกต์",
    description:
      "เล่ารายละเอียดงานของคุณ จะเป็นระบบโรงงาน เว็บมหาวิทยาลัย แพลตฟอร์ม หรือเว็บองค์กรขนาดใหญ่ แล้วรับคำตอบพร้อมคำถามหรือร่างขอบเขตงานเบื้องต้น ภาษาไทย อังกฤษ หรือเยอรมัน",
  },
  hero: {
    eyebrow: "ติดต่อ",
    title: "เล่าเรื่องงานของคุณให้ฟัง",
    lede: "ไม่กี่บรรทัดก็พอ ต้องการอะไร มีอะไรอยู่แล้ว และมีกำหนดส่งหรือไม่ เขียนเป็นภาษาไทย อังกฤษ หรือเยอรมันได้",
  },
  next: {
    title: "ขั้นตอนถัดไป",
    steps: [
      { label: "กล่องข้อความ", body: "ข้อความของคุณส่งตรงเข้ากล่องอีเมล" },
      { label: "ตอบกลับ", body: "อ่านแล้วตอบกลับ โดยปกติภายในหนึ่งถึงสองวัน พร้อมคำถามหรือร่างเบื้องต้น" },
      { label: "ขอบเขตงาน", body: "คุณได้รับขอบเขตงานและใบเสนอราคาเป็นลายลักษณ์อักษร ไม่เริ่มงานจนกว่าคุณจะตกลง" },
    ],
  },
  direct: {
    title: "สะดวกอีเมลหรือโทรมากกว่าไหม",
    body: "เขียนหรือโทรมาได้โดยตรง ภาษาไทย อังกฤษ หรือเยอรมัน",
  },
  platform: {
    title: "สะดวกผ่าน Fastwork หรือ Upwork มากกว่าไหม",
    body: "แจ้งในข้อความได้เลย แล้วทำสัญญากันบนแพลตฟอร์ม แพลตฟอร์มจะถือเงินไว้ และคุณตรวจงานก่อนที่เงินจะถูกโอนให้ผู้รับงาน",
    profile: "เปิดโปรไฟล์ {platform}",
  },
  privacy: "ข้อมูลที่กรอกใช้เพื่อตอบกลับคำขอนี้เท่านั้น ไม่ใช้เพื่อโฆษณาและไม่เพิ่มเข้ารายชื่อส่งอีเมลใด ๆ",
  privacyLink: "การดูแลข้อมูลของคุณ",
  form: {
    title: "รายละเอียดงาน",
    labels: {
      name: "ชื่อ",
      email: "อีเมล",
      company: "บริษัทหรือองค์กร",
      enquiryType: "ต้องการงานแบบไหน",
      message: "งานของคุณ",
      language: "ภาษาที่สะดวก",
      consent: "ยินยอมให้ใช้ข้อมูลนี้เพื่อตอบกลับคำขอนี้",
      optional: "ไม่บังคับ",
    },
    placeholders: {
      name: "ชื่อของคุณ",
      email: "you@company.com",
      company: "บริษัทหรือองค์กร",
      message: "ต้องการอะไร มีอะไรอยู่แล้ว และมีกำหนดส่งหรือไม่",
    },
    select: "เลือก…",
    enquiryTypes: {
      factory: "ระบบโรงงานหรือการผลิต",
      university: "เว็บมหาวิทยาลัยหรือโรงเรียน",
      platform: "แพลตฟอร์มหรือเว็บแอปพลิเคชัน",
      corporate: "เว็บองค์กรขนาดใหญ่",
      redesign: "ปรับปรุงเว็บไซต์เดิม",
      feature: "ฟีเจอร์ใหม่หรืองานแก้ไข",
      automation: "ระบบอัตโนมัติหรือเวิร์กโฟลว์ AI",
      other: "อื่น ๆ",
    },
    languages: { en: "English", de: "Deutsch", th: "ไทย" },
    submit: "ส่งรายละเอียดงาน",
    sending: "กำลังส่ง…",
    success: {
      stamp: "ได้รับแล้ว",
      title: "ได้รับรายละเอียดงานแล้ว",
      body: "ข้อความของคุณถึงอีเมลแล้ว จะตอบกลับไปยังอีเมลที่กรอกไว้",
      acknowledged: "และมีอีเมลยืนยันส่งถึงคุณด้วย",
      again: "ส่งรายละเอียดงานอีกครั้ง",
    },
    states: {
      invalid: "กรุณาตรวจสอบช่องที่ทำเครื่องหมายไว้",
      rateLimited: "ส่งข้อความถี่เกินไป กรุณาลองใหม่ในอีก {minutes} นาที",
      unavailable: "ขณะนี้แบบฟอร์มยังส่งข้อความไม่ได้",
      error: "เซิร์ฟเวอร์เกิดข้อผิดพลาด ข้อความยังไม่ถูกส่ง",
      fallback: "กรุณาส่งอีเมลหรือโทรโดยตรง:",
    },
    errors: {
      "name.short": "กรุณากรอกชื่อ (อย่างน้อย 2 ตัวอักษร)",
      "name.long": "ชื่อยาวเกินไป (ไม่เกิน 100 ตัวอักษร)",
      "email.invalid": "กรุณากรอกอีเมลให้ถูกต้อง",
      "email.long": "อีเมลยาวเกินไป",
      "company.long": "ชื่อบริษัทยาวเกินไป (ไม่เกิน 120 ตัวอักษร)",
      "enquiryType.invalid": "กรุณาเลือกประเภทงานที่ต้องการ",
      "message.short": "กรุณาอธิบายงานอย่างน้อย 20 ตัวอักษร",
      "message.long": "ข้อความยาวเกินไป (ไม่เกิน 4,000 ตัวอักษร)",
      "language.invalid": "กรุณาเลือกภาษา",
      "consent.required": "กรุณายืนยันเพื่อดำเนินการต่อ",
    },
  },
  mobileBar: "ติดต่อโดยตรง",
};

export const contactContent: Localized<ContactContent> = { en, de, th };
