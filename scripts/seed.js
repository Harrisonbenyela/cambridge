/**
 * Seed script — run once after connecting to your MongoDB Atlas database:
 *   node scripts/seed.js
 *
 * It creates your admin login and pre-fills each page with starter content
 * taken from the school's flyers, so the site isn't empty on first launch.
 * Everything it writes can then be edited from the admin panel.
 */
require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_USERNAME = process.env.ADMIN_SEED_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_SEED_PASSWORD || "changeme123";

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env.local — add it before seeding.");
  process.exit(1);
}

const SiteContentSchema = new mongoose.Schema(
  { key: String, en: mongoose.Schema.Types.Mixed, fr: mongoose.Schema.Types.Mixed },
  { timestamps: true }
);
const EventSchema = new mongoose.Schema(
  {
    title_en: String,
    title_fr: String,
    description_en: String,
    description_fr: String,
    date: Date,
    category: String,
    pinned: Boolean,
  },
  { timestamps: true }
);
const AdminSchema = new mongoose.Schema(
  { username: String, passwordHash: String, name: String },
  { timestamps: true }
);

const SiteContent = mongoose.model("SiteContent", SiteContentSchema);
const Event = mongoose.model("Event", EventSchema);
const Admin = mongoose.model("Admin", AdminSchema);

const content = {
  contact: {
    en: {
      phones: ["+237 677 859 970", "+237 672 142 723", "+237 676 573 633"],
      emails: ["info@cambridgebilingual-iyde.cm", "ecolecambridgeafanayo@gmail.com"],
      address: "Nguem Afanayo I, Yaoundé, Région du Centre, Cameroon",
    },
    fr: {
      phones: ["+237 677 859 970", "+237 672 142 723", "+237 676 573 633"],
      emails: ["info@cambridgebilingual-iyde.cm", "ecolecambridgeafanayo@gmail.com"],
      address: "Nguem Afanayo I, Yaoundé, Région du Centre, Cameroun",
    },
  },
  home: {
    en: {
      welcomeTitle: "Quality education for our children",
      intro: "Anglo-Saxon and Francophone systems of education — English, French and German — in Nguem Afanayo I, Yaoundé.",
      about: "Cambridge Bilingual Nursery and Primary School offers both the Anglo-Saxon and Francophone systems of education, from Day Care to Class 6, in a safe and nurturing environment.",
      advantages: [
        "Free uniforms",
        "Free sport wears",
        "Experienced, qualified teachers",
        "Instalment payment of fees",
        "German language classes",
        "School bus facilities",
      ],
    },
    fr: {
      welcomeTitle: "Une éducation de qualité pour nos enfants",
      intro: "Systèmes éducatifs anglophone et francophone — anglais, français et allemand — à Nguem Afanayo I, Yaoundé.",
      about: "L'École Maternelle et Primaire Bilingue Cambridge offre les systèmes éducatifs anglophone et francophone, de la garderie au CM2, dans un environnement sûr et bienveillant.",
      advantages: [
        "Uniformes scolaires gratuits",
        "Tenues de sport gratuites",
        "Enseignants qualifiés et expérimentés",
        "Paiement des frais par tranches",
        "Cours de langue allemande",
        "Bus scolaires disponibles",
      ],
    },
  },
  about: {
    en: {
      title: "Cambridge Bilingual Nursery and Primary School",
      foundedYear: "2025",
      decree: "N° 787/1417/PM/A/MINEDUB/SG/DSEPB/SDAAP of 10 Dec 2025",
      location: "Nguem Afanayo I, Yaoundé",
      history: "Cambridge Bilingual Nursery and Primary School was established in Nguem Afanayo I, Yaoundé, to provide quality, affordable, bilingual education combining the Anglo-Saxon and Francophone systems.",
      mission: "To provide quality education that prepares every child to succeed with discipline and creativity.",
      vision: "To become a reference school for bilingual excellence in Cameroon.",
      uniqueness: [
        "Anglo-Saxon and Francophone systems of education",
        "German language classes",
        "Free uniforms and sport wear",
        "Flexible instalment fee payment",
        "School bus facilities",
        "Qualified, experienced staff",
      ],
    },
    fr: {
      title: "École Maternelle et Primaire Bilingue Cambridge",
      foundedYear: "2025",
      decree: "N° 787/1417/PM/A/MINEDUB/SG/DSEPB/SDAAP du 10 déc 2025",
      location: "Nguem Afanayo I, Yaoundé",
      history: "L'École Maternelle et Primaire Bilingue Cambridge a été créée à Nguem Afanayo I, Yaoundé, pour offrir une éducation bilingue de qualité et abordable, combinant les systèmes anglophone et francophone.",
      mission: "Offrir une éducation de qualité qui prépare chaque enfant à réussir avec discipline et créativité.",
      vision: "Devenir une école de référence pour l'excellence bilingue au Cameroun.",
      uniqueness: [
        "Systèmes éducatifs anglophone et francophone",
        "Cours de langue allemande",
        "Uniformes et tenues de sport gratuits",
        "Paiement des frais de scolarité par tranches",
        "Bus scolaires disponibles",
        "Personnel qualifié et expérimenté",
      ],
    },
  },
  admissions: {
    en: {
      intro: "Admissions are open from Day Care to Class 6 for the 2026/2027 academic year. Bring 3 new parents to register their children and get a 15% reduction on your child's school fees.",
      feeNote: "Parents who pay the full fees at registration receive a 2,500 FCFA reduction.",
      feeTable: [
        { level: "Day Care", registration: "30,000F", firstInstalment: "45,000F", secondInstalment: "30,000F", total: "75,000F" },
        { level: "Pre-Nursery", registration: "18,000F", firstInstalment: "40,000F", secondInstalment: "20,000F", total: "60,000F" },
        { level: "Nursery 1 & 2", registration: "17,000F", firstInstalment: "40,000F", secondInstalment: "25,000F", total: "65,000F" },
        { level: "Class 1 – 5", registration: "17,000F", firstInstalment: "40,000F", secondInstalment: "25,000F", total: "65,000F" },
        { level: "Class 6", registration: "20,000F", firstInstalment: "40,000F", secondInstalment: "40,000F", total: "80,000F" },
      ],
    },
    fr: {
      intro: "Les inscriptions sont ouvertes de la garderie au CM2 pour l'année scolaire 2026/2027. Amenez 3 nouveaux parents pour inscrire leurs enfants et bénéficiez d'une réduction de 15% sur les frais de scolarité.",
      feeNote: "Le parent qui règle la totalité des frais à l'inscription bénéficie d'une réduction de 2 500 F CFA.",
      feeTable: [
        { level: "Garderie", registration: "30 000F", firstInstalment: "45 000F", secondInstalment: "30 000F", total: "75 000F" },
        { level: "T.P.S", registration: "18 000F", firstInstalment: "40 000F", secondInstalment: "20 000F", total: "60 000F" },
        { level: "Maternelle", registration: "17 000F", firstInstalment: "40 000F", secondInstalment: "25 000F", total: "65 000F" },
        { level: "CP à CM1", registration: "17 000F", firstInstalment: "40 000F", secondInstalment: "25 000F", total: "65 000F" },
        { level: "CM2", registration: "20 000F", firstInstalment: "40 000F", secondInstalment: "40 000F", total: "80 000F" },
      ],
    },
  },
};

const events = [
  { title_en: "Registration opens", title_fr: "Ouverture des inscriptions", date: new Date("2026-06-06"), category: "admissions" },
  { title_en: "1st instalment due", title_fr: "1er versement dû", date: new Date("2026-09-30"), category: "admissions" },
  { title_en: "2nd instalment due", title_fr: "2e versement dû", date: new Date("2026-12-30"), category: "admissions" },
  { title_en: "Holiday classes begin", title_fr: "Début des cours de vacances", date: new Date("2026-07-06"), category: "academic_calendar" },
  { title_en: "Holiday classes end", title_fr: "Fin des cours de vacances", date: new Date("2026-08-07"), category: "academic_calendar" },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB.");

  for (const [key, value] of Object.entries(content)) {
    await SiteContent.findOneAndUpdate(
      { key },
      { $set: { en: value.en, fr: value.fr } },
      { upsert: true }
    );
    console.log(`Seeded content: ${key}`);
  }

  for (const ev of events) {
    const exists = await Event.findOne({ title_en: ev.title_en, category: ev.category });
    if (!exists) {
      await Event.create(ev);
      console.log(`Seeded event: ${ev.title_en}`);
    }
  }

  const existingAdmin = await Admin.findOne({ username: ADMIN_USERNAME });
  if (!existingAdmin) {
    const passwordHash = bcrypt.hashSync(ADMIN_PASSWORD, 10);
    await Admin.create({ username: ADMIN_USERNAME, passwordHash, name: "School Admin" });
    console.log(`Created admin user "${ADMIN_USERNAME}" — CHANGE THIS PASSWORD after first login.`);
  } else {
    console.log(`Admin user "${ADMIN_USERNAME}" already exists — skipped.`);
  }

  console.log("\nSeeding complete.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
