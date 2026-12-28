import blood from "@/assets/images/blood.webp";
import cricket from "@/assets/images/cricket.webp";
import runStartWide from "@/assets/images/run-start-wide.webp";
import runStartLine from "@/assets/images/run-start-line.webp";
import run4_1 from "@/assets/images/run4-1.webp";
import run4_2 from "@/assets/images/run4-2.webp";
import run4_3 from "@/assets/images/run4-3.webp";
import run4_4 from "@/assets/images/run4-4.webp";
import shikshaGal1 from "@/assets/images/shiksha-gal-1.webp";
import shikshaGal2 from "@/assets/images/shiksha-gal-2.webp";
import shikshaGal3 from "@/assets/images/shiksha-gal-3.webp";
import trees from "@/assets/images/trees.webp";
import { StaticImageData } from "next/image";

export type Album = {
    id: string;
    title: string;
    date: string;
    category: string;
    location: string;
    description: string;
    volunteerCount?: number;
    /** Only photos taken at this activity. Leave empty until you have some. */
    images: StaticImageData[];
};

export const galleryData: Album[] = [
    {
        id: "run-for-sindhu-4",
        title: "Run For Sindhu Marathon 4.0",
        date: "2026",
        category: "Events",
        location: "Chandigarh",
        description: "Runners, wheelchair participants and volunteers at the fourth edition of our annual run.",
        images: [runStartWide, runStartLine, run4_2, run4_4, run4_1, run4_3],
    },
    {
        id: "cleanliness-drive-2026",
        title: "Cleanliness Drive 2026",
        date: "March 15, 2026",
        category: "Cleanliness Drives",
        location: "Sector 17, Chandigarh",
        description: "Over 150 volunteers came together to clean the central plaza and surrounding areas, collecting over 500kg of waste and spreading awareness about waste segregation.",
        volunteerCount: 154,
        images: [],
    },
    {
        id: "blood-donation-camp",
        title: "Mega Blood Donation Camp",
        date: "February 10, 2026",
        category: "Health",
        location: "PGIMER, Chandigarh",
        description: "A successful blood donation drive that collected over 200 units of blood for emergency trauma patients.",
        volunteerCount: 45,
        images: [blood],
    },
    {
        id: "tree-plantation",
        title: "Green City Tree Plantation",
        date: "January 22, 2026",
        category: "Environment",
        location: "Sukhna Lake Park",
        description: "Planting 1,000 indigenous saplings to increase the green cover and fight urban pollution.",
        volunteerCount: 89,
        images: [trees],
    },
    {
        id: "shiksha-sankalp-dist",
        title: "Shiksha Sankalp Book Distribution",
        date: "December 05, 2025",
        category: "Education",
        location: "Government School, Mohali",
        description: "Distributed free textbooks and winter uniforms to over 500 deserving students.",
        volunteerCount: 32,
        images: [shikshaGal1, shikshaGal2, shikshaGal3],
    },
    {
        id: "operation-sindoor",
        title: "Operation Sindoor Cricket Tournament",
        date: "October 18, 2025",
        category: "Events",
        location: "Sector 16 Stadium",
        description: "Annual community cricket tournament bringing together 32 local teams for a month of sportsmanship.",
        volunteerCount: 120,
        images: [cricket],
    }
];

export const galleryCategories = ["All", ...new Set(galleryData.map((a) => a.category))];
