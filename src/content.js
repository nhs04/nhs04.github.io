/* ──────────────────────────────────────────────────────────────────────────
   ✦  CONTENT — edit everything about the site from this one file.  ✦

   IMAGES
   Drop photos into /public/images/ using the file names below (or change the
   paths). A missing image shows a pretty labelled placeholder, so you can add
   photos one at a time. See /public/images/README.md for sizes.

   NOTE: filled from your CV.
   ────────────────────────────────────────────────────────────────────────── */

export const site = {
  firstName: "Nour",
  lastName: "Safa",
  signature: "Nour Safa",
  tagline: "An engineer by mind, a creative by heart.",
  role: "AI Engineer & Cybersecurity Researcher",
  affiliation: "MSc Computer Science · McGill University",
  heroPortrait: "/images/portrait-hero-cutout.png", // transparent PNG (background removed)
  heroPolaroid: "/images/hero-polaroid.jpg",
  heroPolaroidCaption: "montréal ♡",
  ring: "AI Engineer ✦ Cybersecurity Researcher ✦ McGill ✦ ",
  stickers: ["AI Engineer", "Security Researcher", "Lebanese-Canadian"],
  marqueeA: ["Generative AI", "Cybersecurity", "AI Agents", "Responsible AI", "Research"],
  marqueeB: ["LLMs", "RAG", "Knowledge Graphs", "PyTorch", "LangChain", "Product Strategy"],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Research", href: "#work" },
  { label: "Career", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Awards", href: "#awards" },
  { label: "Moments", href: "#moments" },
];

export const about = {
  portrait: "/images/portrait-about.jpg",
  portraitCaption: "me, being curious",
  secondaryImage: "/images/about-detail.jpg",
  secondaryCaption: "beirut",
  note: "born in Beirut, made in Montréal",
  ringText: "Lebanese ✦ Canadian ✦ Ambitious ✦ ",
  name: "Nour Huda",
  nameArabic: "نور الهدى",
  nameMeaning: "the light of guidance",
  paragraphs: [
    "In Arabic, my name, Nour Huda, means “the light of guidance.” I like to think I’ve been following that light my whole life, chasing the small sparks of curiosity that lead somewhere new. I’m a creative person at heart, and I love taking an idea and finding a way to bring it to life with my own personal touch. That is what led me to artificial intelligence, and especially to generative AI.",
    "I love designing systems, solving complex problems and understanding why things work the way they do. Exploring generative AI feels almost like studying the psychology of an artificial mind. I want to understand what shapes its behaviour, how it reaches an answer and why it reacts differently in different situations. My passion for cybersecurity grew from that same curiosity, and from wanting the technology I love to be safe and trustworthy.",
    "Today I’m doing my master’s in Computer Science at McGill University, where I bring AI, cybersecurity and research together. What I love most about this field is how much room it leaves for imagination. There is always another question to ask or something that hasn’t been built yet, and every moment of discovery feels like a light switching on.",
  ],
  obsessions: [
    { title: "Artificial Intelligence", text: "Learning systems that are robust, interpretable and genuinely useful." },
    { title: "Cybersecurity", text: "Thinking like the adversary, and designing defences one step ahead." },
    { title: "Innovation", text: "Turning research into products, and ideas into impact." },
  ],
  lovesIntro: "Lebanese, Canadian and a little bit of everywhere. Outside the lab, this is what fills my world.",
  // icon: moon, code, matcha, sunset, wave, plane, compass, globe, book, heart, speech, star
  loves: [
    { label: "late-night research", icon: "moon" },
    { label: "building websites", icon: "code" },
    { label: "matcha lattes", icon: "matcha" },
    { label: "Beirut sunsets", icon: "sunset" },
    { label: "the ocean", icon: "wave" },
    { label: "travelling", icon: "plane" },
    { label: "discovering new places", icon: "compass" },
    { label: "people from every culture", icon: "globe" },
    { label: "a good book", icon: "book" },
    { label: "everything pink", icon: "heart" },
    { label: "English, French & Arabic", icon: "speech" },
    { label: "big ambitions", icon: "star" },
  ],
};

export const experience = [
  {
    company: "KPMG",
    role: "Cybersecurity Consultant, Internship",
    period: "Sept 2026 to Dec 2026",
    year: "2026",
    location: "Montréal, QC",
    logo: "/images/logos/kpmg.svg",
    highlights: [
      "Partner with enterprise clients on AI adoption challenges and product security requirements",
      "Assess GenAI products against security controls and build roadmaps that balance business and security priorities",
    ],
    tags: ["AI Security", "Risk", "GenAI", "Advisory"],
  },
  {
    company: "IBM",
    role: "AI Specialist, Client Engineering, Internship",
    period: "May 2026 to Aug 2026",
    year: "2026",
    location: "Montréal, QC",
    logo: "/images/logos/ibm.svg",
    highlights: [
      "Prototyped AI solutions with enterprise clients, including a GenAI knowledge assistant",
      "Turned client workflows into agentic AI features with Python, MCP and enterprise APIs",
    ],
    tags: ["Agentic AI", "MCP", "RAG", "Python"],
  },
  {
    company: "Intact",
    role: "AI Developer, Internship",
    period: "Sept 2025 to May 2026",
    year: "2025",
    location: "Montréal, QC",
    logo: "/images/logos/intact.svg",
    highlights: [
      "Delivered an AI document-intelligence solution for legal and insurance teams",
      "Engineered scalable data pipelines with Databricks, Spark, Delta Lake and MLflow",
    ],
    tags: ["Document AI", "Databricks", "Spark", "MLflow"],
  },
  {
    company: "McGill University",
    monogram: "McG",
    role: "AI & Cybersecurity Researcher",
    period: "Aug 2025 to Present",
    year: "2025",
    location: "Montréal, QC",
    logo: "/images/logos/mcgill.svg",
    highlights: [
      "Built AI prototypes for vulnerability analysis using Python, RAG, knowledge graphs and SQL-backed pipelines",
      "Define evaluation criteria and analyse failure patterns to make models more reliable",
    ],
    tags: ["Research", "RAG", "Knowledge Graphs", "Security"],
  },
  {
    company: "Bennett Ranville & Bdeir",
    monogram: "BRB",
    role: "AI Engineer",
    period: "Jan 2025 to Aug 2025",
    year: "2025",
    location: "Remote",
    logo: "/images/logos/brb.png",
    logoTile: true,
    highlights: [
      "Built an LLM-powered clinical Q&A platform used by clinicians in hospitals",
      "Coordinated the engineering team from requirements and prototyping to launch",
    ],
    tags: ["LLMs", "Healthcare", "APIs", "Product"],
  },
  {
    company: "Acksession",
    role: "Software Engineer, Internship",
    period: "April 2024 to Sept 2024",
    year: "2024",
    location: "Remote",
    logo: "/images/logos/acksession.png",
    highlights: [
      "Built reusable React and TypeScript components for customer-facing features",
      "Improved quality through accessibility, unit and integration testing",
    ],
    tags: ["React", "TypeScript", "Testing"],
  },
  {
    company: "American University of Beirut",
    monogram: "AUB",
    role: "Teaching Assistant",
    period: "Sept 2023 to Dec 2023",
    year: "2023",
    location: "Beirut, Lebanon",
    logo: "/images/logos/aub.png",
    logoFill: true,
    highlights: ["Led weekly Java and Python labs for undergraduate students", "Made complex concepts simple with hands-on technical guidance"],
    tags: ["Teaching", "Java", "Python"],
  },
];

export const education = [
  {
    school: "American University of Beirut",
    monogram: "AUB",
    degree: "BS, Computer Science",
    period: "2022 to 2025",
    location: "Beirut, Lebanon",
    logo: "/images/logos/aub.png",
    logoFill: true,
    image: "/images/education-aub.jpg",
    imageCaption: "AUB campus",
    // photo: marviikad, CC BY-SA 2.0, via Wikimedia Commons
    description: "AUB is Lebanon’s leading university and ranked among the top universities in the Middle East.",
    details: [
      { label: "GPA", value: "3.8 / 4.0" },
      { label: "Distinction", value: "Dean’s Honour List" },
      { label: "Capstone", value: "Best Final Year Project, Innovation Award" },
      { label: "Award", value: "Best Presentation & Best Poster, DAAD" },
    ],
  },
  {
    school: "McGill University",
    monogram: "McG",
    degree: "MSc, Computer Science",
    period: "2025 to 2027",
    location: "Montréal, Canada",
    logo: "/images/logos/mcgill.svg",
    image: "/images/education-mcgill.jpg",
    imageCaption: "McGill campus",
    // photo: Guilhermeduartegarcia, CC BY-SA 3.0, via Wikimedia Commons
    description: "Supervised by Dr. Benjamin Fung, Canada Research Chair in Data Mining for Cybersecurity.",
    details: [
      { label: "GPA", value: "4.0 / 4.0" },
      { label: "Thesis", value: "AI for Cybersecurity" },
      { label: "Leadership", value: "Director of Events, 961 Lebanese Club · Mentor, Scientista" },
      { label: "Training", value: "NSERC CREATE, Responsible AI & Cybersecurity" },
    ],
  },
];

export const research = [
  {
    title: "CDOR",
    fullName: "Claim-Directed Obstruction Refinement",
    kind: "MSc Thesis",
    year: "2026",
    institution: "McGill University",
    supervisor: "Supervised by Dr. Benjamin Fung",
    logo: "/images/logos/mcgill.svg",
    description:
      "LLMs are increasingly used to reason about compiled, often stripped binaries and flag potential vulnerabilities, but their output is unverified and prone to hallucination, and most pipelines treat the model’s answer as the final result. CDOR treats every LLM-generated security claim as a hypothesis to be verified. It translates the claim into concrete verification goals over the binary, then collects evidence through program analysis of the disassembled code, reasoning over control flow and data flow. When verification is blocked by an obstruction, such as an unresolved indirect call, missing type information or unknown library behaviour, CDOR isolates that obstruction and refines the analysis around it instead of guessing. The loop ends in a grounded verdict (supported, contradicted or inconclusive) together with an evidence trace that explains why. By combining LLM reasoning with reverse engineering and formal verification, CDOR makes AI-driven binary analysis verifiable and explainable.",
  },
];

/* Click a project card on the site to open its full showcase.
   fit: "contain" shows the whole screenshot (good for phone screens). */
export const projects = [
  {
    title: "Byblos Citadel",
    art: "/images/projects/art-citadel.svg", // drawing shown on the card
    subtitle: "An immersive digital museum for a historic landmark",
    category: "AI · 3D · Heritage",
    year: "Sept 2024 to May 2025",
    image: "/images/projects/citadel-1.webp",
    gallery: [
      "/images/projects/citadel-1.webp",
      "/images/projects/citadel-2.webp",
      "/images/projects/citadel-5.webp",
      "/images/projects/citadel-6.webp",
      "/images/projects/citadel-4.png",
      "/images/projects/citadel-3.png",
    ],
    badges: ["Best Final Year Project, CS 2025", "Best Presentation & Best Poster, DAAD"],
    sections: [
      ["the idea", "Preserving and presenting the historic Byblos Citadel through immersive technology, so anyone can explore it from anywhere."],
      ["what we built", "An interactive website with 3D models, rendered images and videos, and a VR museum tour. An AI virtual guide answers any question about the citadel, and a smart itinerary planner helps visitors organise their trip, alongside history, tourist information and visitor reviews."],
      ["how", "React on the frontend, a Mistral LLM served through a Flask API for the AI features, and Firebase for data and backend services. The 3D reconstructions were made with Blender, Lumion, Metashape and FrameVR."],
    ],
    stack: ["React", "Mistral LLM", "Flask", "Firebase", "Blender", "Lumion", "Metashape", "FrameVR"],
  },
  {
    title: "HouseIt",
    art: "/images/projects/art-houseit.svg", // drawing shown on the card
    subtitle: "AI price estimation for buying and selling homes",
    category: "AI · Mobile",
    image: "/images/projects/houseit-2.png",
    fit: "contain",
    gallery: [
      "/images/projects/houseit-1.png",
      "/images/projects/houseit-2.png",
      "/images/projects/houseit-3.png",
      "/images/projects/houseit-4.png",
    ],
    sections: [
      ["the idea", "A real estate marketplace that uses AI price estimation to help buyers make informed decisions and sellers set competitive asking prices."],
      ["how it works", "It analyses property features, location and market trends to estimate a value tailored to each user’s criteria. Buyers can explore and filter listings, while sellers can create and manage their ads."],
      ["the stack", "React Native on the frontend, Python with FastAPI for the backend, PostgreSQL for storage, and an XGBoost model trained on historical property transactions to predict prices."],
    ],
    stack: ["React Native", "FastAPI", "PostgreSQL", "XGBoost"],
  },
  {
    title: "Mood Playlist",
    art: "/images/projects/art-mood.svg", // drawing shown on the card
    subtitle: "A serverless app that turns how you feel into music",
    category: "Cloud · System Design",
    image: "/images/projects/mood-1.png",
    gallery: ["/images/projects/mood-1.png", "/images/projects/mood-2.png", "/images/projects/mood-3.webp"],
    sections: [
      ["the idea", "Users type how they feel, like “I’m stressed from exams”, and the app detects their mood and shows a matching Spotify playlist. Logged-in users can save, view and delete playlists, and get an email whenever one is saved."],
      ["my focus", "This project was mostly about designing the system architecture on AWS."],
      ["the architecture", "Lambda handles mood detection and playlist generation behind API Gateway, with Comprehend detecting sentiment and DynamoDB storing user data and history. Cognito manages login, S3 and CloudFront host and deliver the frontend, SNS sends the email notifications, IAM controls access, and a VPC isolates the backend in a private network."],
    ],
    stack: ["AWS Lambda", "API Gateway", "DynamoDB", "Comprehend", "Cognito", "S3", "CloudFront", "SNS", "VPC"],
  },
  {
    title: "Food Recognition",
    art: "/images/projects/art-food.svg", // drawing shown on the card
    subtitle: "A CNN that classifies food images into nine categories",
    category: "Deep Learning · Vision",
    image: "/images/projects/food-cnn.svg",
    gallery: ["/images/projects/food-cnn.svg"],
    sections: [
      ["the idea", "A computer vision model that recognises food from a photo and classifies it into one of nine categories."],
      ["how I built it", "I preprocessed thousands of images (resizing, normalising and cleaning corrupted files) and split them into training, validation and test sets. Then I built and trained a CNN with TensorFlow and Keras, tuning the layers and using dropout and early stopping to prevent overfitting."],
      ["what I learned", "Evaluating the model with accuracy, precision and recall strengthened my skills in computer vision, model evaluation and end-to-end deep learning workflows."],
    ],
    stack: ["Python", "TensorFlow", "Keras", "CNNs", "Google Colab"],
  },
];

/* Photos from internships, conferences, presentations and campus life.
   ratio: "portrait" or "landscape" */
export const moments = [
  { image: "/images/moments/ibm.webp", caption: "at IBM", place: "Montréal", year: "2026", ratio: "portrait", position: "center 30%" },
  { image: "/images/moments/paphos-researchers.webp", caption: "talking research", place: "Paphos, Cyprus", year: "2025", ratio: "landscape" },
  { image: "/images/moments/eeda-certificate.jpg", caption: "AI autumn school", place: "Bonn, Germany", year: "2023", ratio: "portrait", contain: true },
  { image: "/images/moments/eeda-bonn.jpg", caption: "EEDA cohort", place: "Bonn, Germany", year: "2023", ratio: "landscape" },
  { image: "/images/moments/citadel-poster.jpg", caption: "our Byblos Citadel poster", place: "Paphos, Cyprus", year: "2025", ratio: "landscape", position: "75% center" },
  { image: "/images/moments/graduation.jpg", caption: "graduation day", place: "AUB", year: "2025", ratio: "portrait", position: "center 40%" },
  { image: "/images/moments/innovation-award.webp", caption: "innovation award", place: "AUB", year: "2025", ratio: "portrait", position: "center 55%" },
];

export const awards = [
  {
    year: "2025",
    title: "Best Final Year Project in Computer Science",
    short: "Best Project",
    issuer: "Faculty of Arts & Sciences, American University of Beirut",
    category: "Academic",
    description: "Awarded for winning the Best Final Year Project Competition in the Computer Science Department.",
    image: "/images/awards/innovation-certificate.webp",
    fit: "contain",
    ratio: "aspect-[7/5]",
    imageCaption: "innovation award",
  },
  {
    year: "2025",
    title: "Best Poster & Presentation Award",
    short: "Best Poster",
    issuer: "International Conference on the Digitalization of Cultural Heritage · AUB Mediterraneo, Paphos",
    category: "International",
    description: "I presented my final year project at the conference, where our project was selected as one of three winning teams out of 25 teams from 11 countries.",
    image: "/images/awards/daad-poster.webp",
    position: "62% center",
    imageCaption: "Paphos, Cyprus",
  },
  {
    year: "2025",
    title: "Graduated with Distinction",
    short: "Distinction",
    issuer: "American University of Beirut · BS Computer Science",
    category: "Academic",
    description: "Bachelor of Science in Computer Science, conferred with distinction.",
    image: "/images/awards/distinction-diploma.webp",
    fit: "contain",
    imageCaption: "with distinction",
  },
];

export const contact = {
  greeting: "Dear future collaborator,",
  heading: "Let’s create something extraordinary.",
  intro: "Open to research collaborations, speaking invitations and exceptional opportunities in AI and cybersecurity.",
  email: "nour.safa@mail.mcgill.ca",
  socials: [
    { label: "LinkedIn", handle: "in/nourhudasafa", href: "https://www.linkedin.com/in/nourhudasafa/" },
    { label: "GitHub", handle: "@nhs04", href: "https://github.com/nhs04" },
    { label: "Instagram", handle: "@_noursafa", href: "https://www.instagram.com/_noursafa/" },
    { label: "Email", handle: "say hello", href: "mailto:nour.safa@mail.mcgill.ca" },
  ],
};
