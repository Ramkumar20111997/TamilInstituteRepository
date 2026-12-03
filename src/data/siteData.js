// All website content lives here. Edit this file to change text, numbers and images.
// Images use picsum.photos placeholders — replace with your own files in /public later.

const img = (seed, w = 800, h = 500) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const contact = {
    phones: ["+91 93606 51360", "+91 98765 43210"],
    email: "tamizhinstitute@gmail.com",
    address: "12, Anna Nagar Main Road, Madurai - 625 020, Tamil Nadu, India.",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
};

export const navMenu = [
    { label: "Home", to: "/" },
    {
        label: "About Us",
        to: "/about",
        children: [
            { label: "Our History", to: "/about#history" },
            { label: "Vision & Mission", to: "/about#vision" },
            { label: "Our Team", to: "/about#team" },
        ],
    },
    {
        label: "Courses",
        to: "/courses",
        children: [
            { label: "TNPSC Group Exams", to: "/courses" },
            { label: "Banking & SSC", to: "/courses" },
            { label: "Spoken English", to: "/courses" },
            { label: "Computer Training", to: "/courses" },
        ],
    },
    {
        label: "Facilities",
        to: "/about#facilities",
        children: [
            { label: "Library", to: "/about#facilities" },
            { label: "Computer Lab", to: "/about#facilities" },
            { label: "Hostel", to: "/about#facilities" },
            { label: "Transport", to: "/about#facilities" },
        ],
    },
    { label: "Gallery", to: "/gallery" },
    { label: "Contact", to: "/contact" },
];

export const heroSlides = [
    {
        image: img("tamizh-hero1", 1600, 700),
        title: "Building a Strong Foundation",
        text: "Quality coaching that builds knowledge, confidence and discipline for every student.",
    },
    {
        image: img("tamizh-hero2", 1600, 700),
        title: "Top Results Every Year",
        text: "Hundreds of our students clear government and competitive exams every year.",
    },
    {
        image: img("tamizh-hero3", 1600, 700),
        title: "Learn Beyond the Classroom",
        text: "Workshops, mock tests and seminars that prepare you for real-world success.",
    },
];

export const about = {
    title: "About Us",
    text: "Tamizh Institute was started with one goal: to give every student access to quality education and expert guidance. With experienced faculty, modern classrooms and regular mock tests, we help students reach their goals in competitive exams, languages and technical skills. Success here is not a rare event, it is a habit.",
};

export const founder = {
    image: img("tamizh-founder", 500, 600),
    name: "Dr. K. Senthil Kumar",
    role: "Founder & Chairman",
    org: "Tamizh Group of Institutions",
    message:
        "Education is the most powerful tool to change a life. At Tamizh Institute we believe every student has the potential to succeed when given the right guidance, environment and encouragement. Our mission is to nurture talent, build character and create leaders who serve society with knowledge and integrity. I welcome you to be a part of our growing family.",
};

export const stats = [
    { label: "Expert Faculty", value: 45, icon: "bi-person-video3" },
    { label: "Support Staff", value: 20, icon: "bi-people" },
    { label: "Students Trained", value: 5000, icon: "bi-mortarboard" },
    { label: "Branches", value: 8, icon: "bi-building" },
];

export const messages = [
    {
        image: img("tamizh-p1", 400, 400),
        title: "Director's Message",
        text: "Hard work beats talent when talent doesn't work hard. We push every student to give their best, every single day.",
    },
    {
        image: img("tamizh-p2", 400, 400),
        title: "Principal's Message",
        text: "Our faculty focus on concepts, not just memory. Strong basics lead to strong results in every examination.",
    },
    {
        image: img("tamizh-p3", 400, 400),
        title: "Academic Head's Message",
        text: "With structured study plans and weekly assessments, we track each student's progress and support them personally.",
    },
];

export const events = [
    { image: img("tamizh-e1"), title: "Annual Day Celebration – 2026", date: "15 Jan 2026" },
    { image: img("tamizh-e2"), title: "Pongal Festival – 2026", date: "14 Jan 2026" },
    { image: img("tamizh-e3"), title: "Tamil Day – 2025", date: "12 Dec 2025" },
    { image: img("tamizh-e4"), title: "Sports Meet – 2025", date: "28 Nov 2025" },
];

export const featuredEvent = {
    tag: "Tamizh Institute - Madurai",
    title: "Career Guidance Seminar for Students",
    text: "Over 500 students and parents attended our free career guidance seminar. Experts from government services, banking and IT shared tips on choosing the right path, preparing for exams and building a successful career.",
    image: img("tamizh-featured", 700, 450),
};

export const news = [
    { image: img("tamizh-n1", 300, 200), title: "25 students cleared TNPSC Group 4 exam – 2025", date: "10 Nov 2025" },
    { image: img("tamizh-n2", 300, 200), title: "New batch for Banking & SSC starts this month", date: "01 Nov 2025" },
    { image: img("tamizh-n3", 300, 200), title: "Free spoken English workshop every Saturday", date: "20 Oct 2025" },
];

export const courses = [
    { icon: "bi-bank", title: "TNPSC Group Exams", duration: "6 Months", text: "Complete coaching for Group 1, 2 & 4 with mock tests." },
    { icon: "bi-cash-coin", title: "Banking & SSC", duration: "4 Months", text: "Aptitude, reasoning and English for IBPS, SBI and SSC." },
    { icon: "bi-chat-quote", title: "Spoken English", duration: "3 Months", text: "Build fluency and confidence for interviews and work." },
    { icon: "bi-laptop", title: "Computer Training", duration: "3 Months", text: "MS Office, Tally, typing and basic programming." },
    { icon: "bi-shield-check", title: "Police & Army Exams", duration: "5 Months", text: "Written exam coaching plus physical training guidance." },
    { icon: "bi-translate", title: "Tamil Eligibility Test", duration: "2 Months", text: "Focused preparation for Tamil language papers." },
];

export const facilities = [
    { icon: "bi-book", title: "Library", text: "Over 10,000 books and exam guides." },
    { icon: "bi-pc-display", title: "Computer Lab", text: "60 systems with high-speed internet." },
    { icon: "bi-house-door", title: "Hostel", text: "Safe and clean hostel for boys and girls." },
    { icon: "bi-bus-front", title: "Transport", text: "Bus facility covering all major routes." },
];

export const gallery = Array.from({ length: 9 }, (_, i) => ({
    image: img(`tamizh-g${i + 1}`, 600, 400),
    caption: `Campus moment ${i + 1}`,
}));

export const quote = "From a little seed grows a mighty tree";
