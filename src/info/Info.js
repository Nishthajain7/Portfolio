import self from "../img/self.png";

/* Hi there! Thanks for checking out my portfolio template. Be sure to read the comments to get a better understanding of
how to make this template work best for you! */

export let colors = ["rgb(0,255,164)", "rgb(166,104,255)"];
/*
I highly recommend using a gradient generator like https://gradientgenerator.paytonpierce.dev/ to generate a pair of colors that you like.
These colors will be used to style your name on the homepage, the background of your picture, and some other accents throughout
the site.
 */

/*
This variable will change the layout of the website from multipage to single, scrollable page
*/
export let singlePage = false;

/*
So let's get started! Some of the info below is pretty self-explanatory, like 'firstName' and 'bio'. I'll try to explain anything
that might not be obvious right off the bat :) I recommend looking at the template example live using "npm start" to get an idea
of what each of the values mean.
 */

export const info = {
    firstName: "Nishtha",
    lastName: "Jain",
    initials: "nj",
    position: "I build things that make sense and write about things that don’t",
    selfPortrait: self,
    gradient: `-webkit-linear-gradient(135deg, ${colors})`,
    baseColor: colors[0],
    miniBio: [
        {
            emoji: "🎓",
            text: "B.Tech AI & Data Science, Amrita Vishwa Vidyapeetham (2024–28)",
        },
        {
            emoji: "📍",
            text: "Hyderabad, India",
        },
        {
            emoji: "💡",
            text: "Open-source contributor & former mentor @amFOSS — https://amfoss.in",
        },
        {
            emoji: "📧",
            text: "jnishtha305@gmail.com",
        },
    ],
    socials: [
        {
            link: "https://github.com/Nishthajain7",
            icon: "fa fa-github",
            label: "github",
        },
        {
            link: "https://www.linkedin.com/in/nishtha-jain-44b6b32a1/",
            icon: "fa fa-linkedin",
            label: "linkedin",
        },
        {
            link: "https://x.com/Nishtha_jain_",
            icon: "fa fa-twitter",
            label: "twitter",
        },
        {
            link: "https://gitlab.com/jnishtha305",
            icon: "fa fa-gitlab",
            label: "gitlab",
        },
    ],
    bio: "I love spending time in open-source communities, solving math, or teaching something cool to someone else. Unofficial title: favorite mentor of my juniors.",
    skills: {
        proficientWith: [
            "Python",
            "C++20",
            "TypeScript",
            "JavaScript",
            "React",
            "Next.js",
            "FastAPI",
            "Kotlin",
            "Flutter",
            "SwiftUI",
            "PostgreSQL",
            "Redis",
            "Docker",
            "ONNX Runtime",
            "Git & GitHub",
            "LaTeX",
        ],
        exposedTo: [
            "Node.js",
            "OpenCV",
            "Celery",
            "SQLAlchemy",
            "Apache Spark",
            "Hadoop",
            "MediaPipe",
            "YOLO 11",
            "Adobe Illustrator",
        ],
    },
    hobbies: [
        {
            label: "Writing",
            emoji: "📝",
        },
        {
            label: "Playing guitar",
            emoji: "🎵",
        },
        {
            label: "Crochet",
            emoji: "🧶",
        },
    ],
    projects: [
        {
            name: "Vaani",
            description:
                "Open-source, offline-first semantic understanding runtime for Romanized and code-switched Indic languages (Hinglish) using a C++20 phonetic normalizer and quantized ONNX model (83.1% accuracy on Hinglish-TOP, 0.6 ms p50 CPU latency, Android arm64-v8a support).",
            stack: ["C++20", "ONNX Runtime", "Kotlin", "Android", "Python"],
            code: "https://github.com/Nishthajain7/Vaani",
        },
        {
            name: "AI Video Proctoring System (ICPC 2026)",
            description:
                "Real-time exam malpractice detection and video integrity scoring pipeline built for ICPC 2027 online contests.",
            stack: [
                "FastAPI",
                "Celery",
                "Redis",
                "OpenCV",
                "YOLO 11",
                "MediaPipe",
                "ArcFace",
            ],
            code: "https://github.com/amfoss/proctoring-ai",
        },
        {
            name: "Student Skill Development Tracking System",
            description:
                "Built and deployed for Amrita University's Corporate & Industry Relations (CIR) department to manage student skill development, mentorship, and insights.",
            stack: ["Next.js", "Tailwind", "GraphQL", "Figma"],
            code: "https://cirtracker.amritaskills.com/auth/login"
        },
        {
            name: "Sym-Hanabi",
            description:
                "IEEE-formatted research paper and scaling benchmarks on exact symbolic belief representation and probabilistic inference in multi-agent systems using Binary and Algebraic Decision Diagrams (BDDs/ADDs) up to 500 players.",
            stack: ["Python", "BDD/ADD", "LaTeX"],
        },
        {
            name: "Retentia",
            description:
                "Full-stack active-recall and spaced-repetition learning platform with Redis-cached backend quiz generation and Google OAuth.",
            stack: [
                "FastAPI",
                "Next.js",
                "PostgreSQL",
                "Redis",
                "SQLAlchemy",
            ],
            code: "https://github.com/amfoss/retentia-frontend",
        },
        {
            name: "p5.js Web Editor (Processing Foundation)",
            description:
                "Open-source contributions including bug fixes, accessibility and UI improvements, and migrating from JSHint to ESLint with CodeMirror 6.",
            stack: ["JavaScript", "React", "CodeMirror 6", "ESLint"],
            code: "https://github.com/processing/p5.js-web-editor/issues?q=is%3Apr+state%3Amerged+author%3A%40me"
        },
        {
            name: "Scribe-Android (Wikimedia)",
            description:
                "Open-source Android keyboard pack for language learners; contributed predictive auto-suggest features, currency symbol configuration options, bug fixes, and unit tests.",
            stack: ["Kotlin"],
            code: "https://github.com/scribe-org/Scribe-Android/issues?q=is%3Apr+state%3Amerged+author%3A%40me",
        },
    ],
    hackathons: [
        {
            title: "Indic Wikimedia Hackathon Hyderabad 2026",
            date: "June 2026",
            description:
                "Worked on integrating TranslateTagger into MediaWiki's Translate extension.",
            role: "Contributor",
            image: require("../img/Indic_Wikimedia_Hackathon_Hyderabad_2026.jpg"),
            links: {
                certificate: require("../img/Wikimedia Hyderabad.png")
            },
        },
        {
            title: "Indic Wikimedia Hackathon Kochi",
            date: "July 2025",
            description:
                "Contributed to Scribe-Android, an open-source keyboard pack for language learners, providing tools like verb conjugation and word annotation.",
            role: "",
            image: require("../img/wikimedia.png"),
            links: {
                code: "https://github.com/scribe-org/Scribe-Android",
                certificate: require("../img/Indic Wikimedia Kochi.jpg"),
            },
        },
        {
            title: "Define3 Hackathon",
            date: "March 2025",
            description:
                "Built Binit, a geo-tagged civic waste reporting and cleanup tracking platform with real-time progress on OpenStreetMap.",
            role: "1st Prize + Fresher's Prize",
            image: require("../img/define.jpeg"),
            links: {
                code: "https://github.com/Nishthajain7/Eureka",
                certificate: require("../img/Define.png"),
            },
        },
        {
            title: "Olabs Hackathon",
            date: "March 2025",
            description:
                "Built Vidya, an AI-powered virtual teacher designed to assist students in performing and understanding experiments on the OLabs platform.",
            role: "Consolation Prize",
            image: require("../img/olabs.jpeg"),
            links: {
                code: "https://github.com/ItsAbhinavM/Vidya/tree/main",
                certificate: require("../img/olabs.pdf"),
            },
        },
    ],
};