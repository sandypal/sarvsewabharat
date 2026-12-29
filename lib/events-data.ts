import aarti from "@/assets/images/team-aarti.webp";
import binakshiMahi from "@/assets/images/team-binakshi-mahi.webp";
import blood from "@/assets/images/blood.webp";
import anshArora from "@/assets/images/team-ansh-arora.webp";
import dimanshuRana from "@/assets/images/team-dimanshu-rana.webp";
import gaurav from "@/assets/images/team-gaurav.webp";
import preetHanda from "@/assets/images/team-preethanda.webp";
import gurwinderSingh from "@/assets/images/team-gurwinder-singh.webp";
import harmanKamboj from "@/assets/images/team-harman-kamboj.webp";
import harshkamalKansal from "@/assets/images/team-harshkamal-kansal.webp";
import intership from "@/assets/images/poster-internship.webp";
import jagchananSingh from "@/assets/images/team-jagchanansingh.webp";
import jobanSohi from "@/assets/images/team-joban-sohi.webp";
import jujharSingh from "@/assets/images/team-jujhar-singh.webp";
import karanBatti from "@/assets/images/team-karan-batti.webp";
import karanSama from "@/assets/images/team-karan-sama.webp";
import kohinoor from "@/assets/images/team-kohinoor.webp";
import lifeSaversLogo from "@/assets/images/life-savers-logo.webp";
import run4_1 from "@/assets/images/run4-1.webp";
import run4_2 from "@/assets/images/run4-2.webp";
import run4_3 from "@/assets/images/run4-3.webp";
import run4_4 from "@/assets/images/run4-4.webp";
import sansad from "@/assets/images/poster-sansad.webp";
import shakti from "@/assets/images/shakti.webp";
import shikshaGal1 from "@/assets/images/shiksha-gal-1.webp";
import shikshaGal2 from "@/assets/images/shiksha-gal-2.webp";
import shikshaGal3 from "@/assets/images/shiksha-gal-3.webp";
import shikshaGal4 from "@/assets/images/shiksha-gal-4.webp";
import shiksha from "@/assets/images/shiksha.webp";
import marathon from "@/assets/images/poster-run-for-sindhu.webp";
import cricket from "@/assets/images/poster-operation-sindoor.webp";
import runStartWide from "@/assets/images/run-start-wide.webp";

import { StaticImageData } from "next/image";

export type EventDetails = {
  slug: string;
  title: string;
  /** Search result title and description. Without them, the page uses its title and text. */
  seo?: { title: string; description: string };
  tag: string;
  tagline: string;
  /** Shown to visitors, for example "October 2026". */
  date: string;
  /** Last day of the event (YYYY-MM-DD). Decides upcoming vs past. */
  endDate?: string;
  location: string;
  img: StaticImageData;
  description: string[];
  highlights: string[];
  contactEmail: string;
  contactPhone: string;
  /** The programme's own website, if it has one. */
  website?: string;
  gallery?: StaticImageData[];
  pressReleases?: { title: string; date: string; url?: string }[];
  logo?: StaticImageData;
  coordinators?: { role: string; name: string; phone: string; photo?: StaticImageData; description?: string }[];
};

export const eventsData: Record<string, EventDetails> = {
  "operation-sindoor-2": {
    slug: "operation-sindoor-2",
    title: "Operation Sindoor 2.0",
    tag: "Cricket",
    tagline: "The second edition of our community cricket tournament",
    date: "October 2026",
    endDate: "2026-10-31",
    location: "Chandigarh",
    img: cricket,
    description: [
      "Operation Sindoor 2.0 was the second edition of our community cricket tournament, held in Chandigarh in October 2026.",
      "It brought local teams together for a month of sportsmanship and neighbourhood pride.",
    ],
    highlights: [
      "32 teams from across the state",
      "Live broadcast of all matches",
      "Celebrity guest appearances",
      "Enhanced prize pool and MVP awards",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-90563-33759",
    pressReleases: [
      { title: "Operation Sindoor 2.0 Announced", date: "Sep 2026" },
    ],
  },

  "operation-sindoor": {
    slug: "operation-sindoor",
    title: "Operation Sindoor Cricket Cup 1.0",
    tag: "Cricket",
    tagline: "Community Cricket Tournament",
    date: "2025",
    location: "Chandigarh",
    img: cricket,
    description: [
      "Operation Sindoor Cricket Cup is a community-built tape-ball tournament that turns local maidans into festivals of sport, sportsmanship and neighbourhood pride.",
      "Registration includes team kits, umpiring fees and ground charges. Knockouts and finals are streamed live to give every player their moment.",
    ],
    highlights: [
      "16 players per squad, team registration",
      "League + knockout format with district playoffs",
      "Winner's purse + scholarships for MVPs",
      "Free coaching clinic for the youngest 4 teams",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-90563-33759",
    pressReleases: [
      { title: "Operation Sindoor 1.0 Concludes", date: "Nov 2025" },
    ],
  },
  "run-for-sindhu-1": {
    slug: "run-for-sindhu-1",
    title: "Run For Sindhu Marathon 1.0",
    date: "2023",
    tag: "Marathon",
    tagline: "10K Marathon for Education",
    location: "Chandigarh",
    img: marathon,
    description: [
      "Run for Sindhu is our flagship annual marathon — a sunrise run through city streets in tribute to the resilience and spirit of Sindhu, a young girl whose story inspired our education fund.",
      "Every registration directly sponsors school supplies, uniforms and exam fees for underprivileged children in the Sangthan's adopted schools.",
    ],
    highlights: [
      "10K and a 3K Family Fun Run",
      "Chip-timed race with finisher medal & dri-fit t-shirt",
      "Hydration stations every 2.5 km, medical support on course",
      "Pre-race carb-loading dinner the night before",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-90563-33759",
    pressReleases: [
      {
        title: "Run For Sindhu Marathon 1.0 Highlights",
        date: "Dec 2023" },
    ],
  },
  "run-for-sindhu-2": {
    slug: "run-for-sindhu-2",
    title: "Run For Sindhu Marathon 2.0",
    date: "2024",
    tag: "Marathon",
    tagline: "10K Marathon for Education",
    location: "Chandigarh",
    img: marathon,
    description: [
      "Run for Sindhu is our flagship annual marathon — a sunrise run through city streets in tribute to the resilience and spirit of Sindhu, a young girl whose story inspired our education fund.",
      "Every registration directly sponsors school supplies, uniforms and exam fees for underprivileged children in the Sangthan's adopted schools.",
    ],
    highlights: [
      "10K and a 3K Family Fun Run",
      "Chip-timed race with finisher medal & dri-fit t-shirt",
      "Hydration stations every 2.5 km, medical support on course",
      "Pre-race carb-loading dinner the night before",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-90563-33759",
    pressReleases: [
      {
        title: "Run For Sindhu Marathon 2.0 Highlights",
        date: "Dec 2024" },
    ],
  },
  "run-for-sindhu-3": {
    slug: "run-for-sindhu-3",
    title: "Run For Sindhu Marathon 3.0",
    date: "2025",
    tag: "Marathon",
    tagline: "10K Marathon for Education",
    location: "Chandigarh",
    img: marathon,
    description: [
      "Run for Sindhu is our flagship annual marathon — a sunrise run through city streets in tribute to the resilience and spirit of Sindhu, a young girl whose story inspired our education fund.",
      "Every registration directly sponsors school supplies, uniforms and exam fees for underprivileged children in the Sangthan's adopted schools.",
    ],
    highlights: [
      "10K and a 3K Family Fun Run",
      "Chip-timed race with finisher medal & dri-fit t-shirt",
      "Hydration stations every 2.5 km, medical support on course",
      "Pre-race carb-loading dinner the night before",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-90563-33759",
    pressReleases: [
      {
        title: "Run For Sindhu Marathon 3.0 Highlights",
        date: "Dec 2025" },
    ],
  },
  "run-for-sindhu-4": {
    slug: "run-for-sindhu-4",
    title: "Run For Sindhu Marathon 4.0",
    date: "2026",
    tag: "Marathon",
    tagline: "10K Marathon for Education",
    location: "Chandigarh",
    img: runStartWide,
    description: [
      "Run for Sindhu is our flagship annual marathon — a sunrise run through city streets in tribute to the resilience and spirit of Sindhu, a young girl whose story inspired our education fund.",
      "Every registration directly sponsors school supplies, uniforms and exam fees for underprivileged children in the Sangthan's adopted schools.",
    ],
    highlights: [
      "10K and a 3K Family Fun Run",
      "Chip-timed race with finisher medal & dri-fit t-shirt",
      "Hydration stations every 2.5 km, medical support on course",
      "Pre-race carb-loading dinner the night before",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-90563-33759",
    gallery: [run4_1, run4_2, run4_3, run4_4],
    pressReleases: [
      {
        title: "Run For Sindhu Marathon 4.0 Highlights",
        date: "Dec 2026" },
    ],
  },
  "sansad-darshan-yatra": {
    slug: "sansad-darshan-yatra",
    title: "Sansad Darshan Yatra",
    tag: "Excursion",
    tagline: "A Journey to the Heart of Democracy",
    date: "2024",
    location: "New Delhi",
    img: sansad,
    description: [
      "Sansad Darshan Yatra is an educational excursion taking youth and community members to witness the vibrant democratic process at the Parliament of India.",
      "This initiative aims to inspire the next generation of leaders by giving them firsthand exposure to the nation's legislative heart.",
    ],
    highlights: [
      "Guided tour of the Parliament building",
      "Interactive sessions with policymakers and leaders",
      "Educational workshops on the Indian Constitution",
      "Travel and accommodation provided for rural youth",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-90563-33759",
  },

};

export const initiativesData: Record<string, EventDetails> = {
  "shiksha-sankalp": {
    slug: "shiksha-sankalp",
    seo: {
      title: "Sponsor a Student's Education in India | Shiksha Sankalp",
      description: "Shiksha Sankalp helps deserving students in India with fees, scholarships, books and mentoring. Donate, volunteer or fund the programme through CSR.",
    },
    title: "Shiksha Sankalp: One Lakh Students, One Lakh Smiles",
    tag: "National Education Initiative",
    tagline:
      "A focused education movement helping deserving students continue learning with dignity, confidence, and opportunity.",
    date: "Ongoing",
    location: "Pan-India (28 States, 8 UTs)",
    img: shiksha,
    description: [
      "Shiksha Sankalp is the education initiative of Sarv Sewa Sashktikarn Sangthan. It supports deserving students with higher education fee assistance, scholarships, study material, books, stationery, mentorship and academic support.",
      "Our goal is to help one lakh students across India. We work to remove the financial barriers to school and university, make sure deserving students do not drop out midway, and build confidence through one-to-one mentorship, career guidance and life skills.",
      "We are appointing a State Education Ambassador for each of the 28 states and 8 union territories. Gold medalists, university toppers, research scholars and student leaders can apply to represent their state.",
      "Companies, educational institutions and trusts can partner with us through CSR to fund higher education for deserving students.",
    ],
    highlights: [
      "Higher education: scholarships, fee assistance and university sponsorship",
      "Books and material: study resources, stationery and essentials",
      "Career guidance: mentorship and competitive exam preparation",
      "Personality growth: confidence, leadership and communication",
      "Rural empowerment: reaching talent beyond the big cities",
      "Student community: peer network and alumni support",
      "80G, 12A and CSR-1 registered (CSR00111802)",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-98551-09159",
    website: "https://shikshasankalpbharat.com/",
    coordinators: [
      {
        role: "CONVENOR",
        name: "KARAN SAMA",
        phone: "+91 98551 09159",
        photo: karanSama,
        description:
          "A dedicated leader guiding the vision of Shiksha Sankalp and working towards creating meaningful educational opportunities for students. His leadership helps drive the campaign forward with commitment, purpose, and a strong focus on empowering young learners.",
      },
      {
        role: "CO-CONVENOR",
        name: "KARAN BATTI",
        phone: "+91 95927 43434",
        photo: karanBatti,
        description:
          "A committed leader who works alongside the Convenor to transform the vision of Shiksha Sankalp into meaningful action. Through strategic coordination, collaboration, and dedicated execution, he plays a vital role in expanding educational opportunities and creating lasting impact.",
      },
    ],
    gallery: [shikshaGal1, shikshaGal2, shikshaGal3, shikshaGal4],
  },
  "shakti-sankalp": {
    slug: "shakti-sankalp",
    seo: {
      title: "Women's Skill Training NGO in Punjab | Shakti Sankalp",
      description: "Shakti Sankalp helps women learn tailoring, computer, digital and business skills and become financially independent. Donate or fund it through CSR.",
    },
    title: "Shakti Sankalp: Women Empowerment Mission",
    tag: "Empowerment",
    tagline: "Empowering women, strengthening communities.",
    date: "Ongoing",
    location: "Various Locations",
    img: shakti,
    description: [
      "Shakti Sankalp is a women empowerment mission that creates opportunities through education, vocational training, digital literacy, entrepreneurship, safety awareness and leadership development.",
      "It encourages women to become educated, skilled, financially independent and confident members of society.",
      "Our vision is an inclusive society where every woman has access to education, skills, safety, equal opportunities and the freedom to make independent decisions.",
      "Courses include tailoring and sewing, beauty and wellness, computer and office skills, digital and financial literacy, and embroidery and handicrafts.",
    ],
    highlights: [
      "Shakti Shiksha: education for women and girls at every stage of life",
      "Shakti Kaushal: job-ready vocational training",
      "Shakti Udyam: help to start, run and grow a business",
      "Shakti Suraksha: safety, legal rights and cyber safety",
      "Shakti Digital: computers, online banking and digital payments",
      "Shakti Netratva: leadership, public speaking and mentorship",
    ],
    contactEmail: "info@shaktisankalpbharat.com",
    contactPhone: "+91-90563-33759",
    website: "https://shaktisankalpbharat.com/",
    coordinators: [
      {
        role: "CONVENOR",
        name: "MS. AARTI ICHHPUJANI",
        phone: "",
        photo: aarti,
        description:
          "A Panjab University alumna and University Topper, Internationally Certified Youth Facilitator, and former UGC Student Ambassador, she has dedicated over nine years to community service, youth leadership, women’s empowerment and social impact. Recognised as a Youth Icon by the Ministry of Youth Affairs & Sports, Government of India, she has represented India at national and international platforms and received numerous honours, including the prestigious World Record of Excellence, England. She is committed to empowering women to lead with confidence, achieve self-reliance and attain financial independence.",
      },
      {
        role: "CO-CONVENOR",
        name: "BINAKSHI MAHI",
        phone: "",
        photo: binakshiMahi,
        description:
          "Binakshi Mahi is passionate about social development, women’s empowerment, and community engagement. Through her work with different NGOs and within the skill development industry, she is committed to creating opportunities for learning, growth, and self-reliance. She strongly believes in women’s rights, dignity, safety, and equal opportunities, and continues to stand for a society where every woman can live with confidence, independence, and respect.",
      },
    ],
  },
  "sarv-sewa-life-savers": {
    slug: "sarv-sewa-life-savers",
    seo: {
      title: "Blood Donors in Punjab and Chandigarh | Sarv Sewa",
      description: "Need blood in Punjab or Chandigarh? Sarv Sewa Life Savers connects voluntary blood donors with patients. Call a coordinator, give blood or donate.",
    },
    title: "Sarv Sewa Life Savers",
    tag: "Blood Donation",
    tagline: "Connecting Voluntary Blood Donors with Patients in Urgent Need",
    date: "Ongoing",
    location: "Various Locations",
    img: blood,
    logo: lifeSaversLogo,
    description: [
      "Sarv Sewa Life Savers is an initiative by Sarv Sewa Sashktikarn Sangthan, dedicated to connecting voluntary blood donors with patients who require blood in critical and urgent situations.",
      "Our aim is to ensure that the right donor reaches the right patient at the right time, helping save lives and strengthening the spirit of voluntary blood donation.",
      "Our Mission: Donate Blood • Save Lives • Serve Humanity",
      "We believe that a single blood donation can become a lifeline for someone in need. Through this initiative, we work towards building a responsive network of voluntary donors and making timely blood support accessible to patients and their families.",
    ],
    highlights: [
      "24/7 Voluntary Blood Donation Support",
      "Network of Verified Donors",
      "Emergency Medical Assistance",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-98551-99173",
    coordinators: [
      {
        role: "PUNJAB COORDINATOR",
        name: "JAGCHANAN SINGH",
        phone: "+91 98551 99173",
        photo: jagchananSingh,
        description:
          "Leading the Sarv Sewa Life Savers network across Punjab, dedicated to connecting voluntary blood donors with patients in urgent need and coordinating emergency medical support.",
      },
      {
        role: "CHANDIGARH COORDINATOR",
        name: "KOHINOOR",
        phone: "+91 98159 77922",
        photo: kohinoor,
        description:
          "Coordinating active voluntary donors and hospital outreach across Chandigarh for emergency blood requirements.",
      },
      {
        role: "CO-COORDINATOR",
        name: "JUJHAR SINGH",
        phone: "+91 70090 30826",
        photo: jujharSingh,
        description:
          "Dedicated co-coordinator actively assisting with donor mobilization and urgent blood requests.",
      },
      {
        role: "CO-COORDINATOR",
        name: "ANSH ARORA",
        phone: "+91 83603 00070",
        photo: anshArora,
        description:
          "Active co-coordinator supporting helpline management and voluntary blood donation drives.",
      },
      {
        role: "CO-COORDINATOR",
        name: "PREET HANDA",
        phone: "+91 95012 38216",
        photo: preetHanda,
        description:
          "Committed co-coordinator helping manage donor networks and rapid response coordination.",
      },
      {
        role: "CO-COORDINATOR",
        name: "HARMAN KAMBOJ",
        phone: "+91 62839 09650",
        photo: harmanKamboj,
        description:
          "Committed co-coordinator facilitating emergency donor connections and hospital assistance.",
      },
      {
        role: "CO-COORDINATOR",
        name: "DIMANSHU RANA",
        phone: "+91 62832 68650",
        photo: dimanshuRana,
        description:
          "Dedicated co-coordinator connecting voluntary donors with patients in urgent need across local centers.",
      },
    ],
  },
  "social-work-internship": {
    slug: "social-work-internship",
    seo: {
      title: "Social Work Internship in Chandigarh | Sarv Sewa",
      description: "A social work internship for students in and around Chandigarh, with field experience, teamwork and leadership in real community projects.",
    },
    title: "Social Work Internship Program",
    tag: "Internship",
    tagline: "Learn • Serve • Lead",
    date: "Ongoing",
    location: "Various Locations",
    img: intership,
    description: [
      "Empowering students with practical training, field exposure, and meaningful opportunities to contribute to society.",
      "Through our Social Work Internship Program, students are encouraged to develop leadership, teamwork, social responsibility, and a strong sense of patriotism while actively participating in community-focused initiatives.",
      "From Learning to Nation Building: Students get opportunities to participate in large-scale social and nation-building programs, including initiatives conducted in collaboration with government institutions and various organizations.",
    ],
    highlights: [
      "Practical Field Exposure",
      "Community Building",
      "Leadership Development",
    ],
    contactEmail: "info@sarvsewabharat.org",
    contactPhone: "+91-90415-40053",
    coordinators: [
      {
        role: "COORDINATOR",
        name: "GOURAV CHOUDHARY",
        phone: "+91 90415 40053",
        photo: gaurav,
        description:
          "Leading the Social Work Internship Program, mentoring student cohorts in community service, fieldwork, and nation-building initiatives.",
      },
      {
        role: "CO-COORDINATOR",
        name: "GURBAAZ SINGH",
        phone: "+91 99145 92081",
        description:
          "Coordinating student engagement, logistics, and field program activities for intern batches.",
      },
      {
        role: "CO-COORDINATOR",
        name: "JOBANPREET SINGH SOHI",
        phone: "+91 75085 09507",
        photo: jobanSohi,
        description:
          "Assisting with student mentorship, community projects, and ground-level program coordination.",
      },
      {
        role: "CO-COORDINATOR",
        name: "HARSHKAMAL KANSAL",
        phone: "+91 77194 33921",
        photo: harshkamalKansal,
        description:
          "Managing internship partner relations, student documentation, and project schedules.",
      },
      {
        role: "CO-COORDINATOR",
        name: "GURVINDER SINGH",
        phone: "+91 90564 76430",
        photo: gurwinderSingh,
        description:
          "Supporting community outreach, social service campaigns, and fieldwork supervision.",
      },
    ],
  },
};

/**
 * The first three runs have the same text and no photos of their own, so search
 * engines are pointed to the permanent page. Remove one once it has its own content.
 */
const sameAsMain = ["run-for-sindhu-1", "run-for-sindhu-2", "run-for-sindhu-3"];
export const sharedPage = (slug: string) => (sameAsMain.includes(slug) ? "/run-for-sindhu/" : undefined);

/** Newest first. */
export const eventsList = Object.values(eventsData).sort((a, b) =>
  yearOf(b) === yearOf(a)
    ? (b.endDate ?? "").localeCompare(a.endDate ?? "")
    : yearOf(b) - yearOf(a),
);
export const initiativesList = Object.values(initiativesData);

function yearOf(event: EventDetails) {
  return Number(event.date.match(/\d{4}/)?.[0] ?? 0);
}

/**
 * An event is upcoming only if it has an endDate that has not passed.
 * Evaluated at build time, so rebuild the site after an event ends.
 */
export function isUpcoming(event: EventDetails, today = new Date()) {
  return !!event.endDate && event.endDate >= today.toISOString().slice(0, 10);
}
