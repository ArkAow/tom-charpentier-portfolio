export const redirectLinks = [
    {
      id: "github",
      title: "Github",
      image_path: "logos/github-logo.svg",
      link: "https://github.com/ArkAow",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      image_path: "logos/linkedin-logo.svg",
      link: "https://www.linkedin.com/in/tom-charpentier-b53ab725b/",
    },
  ];

export const navLinks = [
  {
    id: "projects",
    title: "Home",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const companies = [
  {
    id: "biotonix",
    name: "Biotonix (Canada)",
    logo: "logos/biotonix.png",
    url: "https://biotonix.com/",
    urlLabel: "biotonix.com",
    description: [
      "During my second year in computer science, I had the opportunity to intern in Canada, thanks to a partnership between my IUT and the CEGEP of Trois-Rivières, near Montreal. I took this chance to work in Quebec as a Junior Full Stack Developer at Biotonix, a company specializing in health technology, where I contributed to their BTX app.",
      "In this role, I developed new features and debugged the application using tools like Angular and .NET. Working in a foreign country improved my adaptability and cross-cultural communication skills, making this a valuable professional and personal experience.",
    ],
  },
  {
    id: "limoges",
    name: "Université de Limoges (France)",
    logo: "logos/iut.svg",
    url: "https://www.iut.unilim.fr/",
    urlLabel: "iut.unilim.fr",
    description: [
      "During my studies, I worked on various group projects, known as SAEs (Situations d'Apprentissage Évaluées), which were an integral part of my school curriculum.",
      "Among all the SAEs I participated in, the most significant was a development project in my third year. I am currently working on a course scheduling project for my IUT, where my primary responsibility is to create a detailed course planning desktop application. This project leverages web technologies such as React and Symfony to deliver a functional and user-friendly solution.",
      "These experiences have allowed me to strengthen my project management skills, effectively communicate with clients, and consistently deliver solutions that met the requirements of my IUT across all SAEs.",
    ],
  },
  {
    id: "webprocoder",
    name: "WebProCoder (France)",
    logo: "logos/WebProCoder-logo.png",
    url: "https://webprocoder.com/",
    urlLabel: "webprocoder.com",
    description: [
      "During my third year of computer science studies at IUT of Limoges, I completed a 16-week internship at WebProCoder, a freelance web development company specialized in WordPress and Shopify.",
      "My main mission involved the full migration of a large e-commerce website to Shopify, including the automation of product imports, metadata generation, and SEO optimization using tools like Python and the GraphQL API. I also participated in multiple smaller projects such as debugging, plugin development, and UI redesigns using technologies like WordPress, WooCommerce, Elementor, and Figma.",
      "This experience allowed me to deepen my technical skills in web development, scripting, and client-oriented project management. It also sparked my interest in freelance work and confirmed my passion for building efficient and user-focused web solutions.",
    ],
  },
  {
    id: "lias",
    name: "ISAE-ENSMA's LIAS laboratory (France)",
    logo: "logos/lias.png",
    url: "https://www.lias-lab.fr/",
    urlLabel: "www.lias-lab.fr",
    description: [
      "At the end of my third year of computer science degree, I completed a 12-week internship at the LIAS laboratory of ISAE-ENSMA. The Laboratory of Computer Science and Automation for Systems (LIAS) is a research laboratory affiliated with the University of Poitiers and ISAE-ENSMA.",
      "During this internship, I worked on AI-related topics, focusing on benchmarking speech-to-text models for automated meeting minutes generation tools. My task was to define evaluation criteria, design a benchmarking protocol, and develop a program to evaluate the models.",
      "This experience helped me strengthen my project management skills, develop my ability to work independently, and improve my attention to data quality, reliability, and the overall quality of deliverables.",
    ],
  },
];

export const logos = [
  { name: "Javascript", url: "logos/js.svg" },
  { name: "HTML", url: "logos/html.svg" },
  { name: "CSS", url: "logos/css.svg" },
  { name: "React", url: "logos/react.svg" },
  { name: "Angular", url: "logos/angular.svg" },
  { name: "Ionic", url: "logos/ionic.svg" },
  { name: "Bash", url: "logos/bash.svg" },
  { name: "C", url: "logos/c.svg" },
  { name: "C++", url: "logos/cpp.svg" },
  { name: "C#", url: "logos/cs.svg" },
  { name: "Ocaml", url: "logos/ocaml.svg" },
  { name: "SQL Databases (mySQL, postGre, ...)", url: "logos/db.svg" },
  { name: "MongoDB", url: "logos/mongodb.svg" },
  { name: "Cassandra", url: "logos/cassandra.svg" },
  { name: "Docker", url: "logos/docker.svg" },
  { name: "Dotnet", url: "logos/dotnet.svg" },
  { name: "Git", url: "logos/git.svg" },
  { name: "Godot", url: "logos/godot.svg" },
  { name: "Java", url: "logos/java.svg" },
  { name: "Kotlin", url: "logos/kotlin.svg" },
  { name: "PHP", url: "logos/php.svg" },
  { name: "Laravel", url: "logos/laravel.svg" },
  { name: "Symfony", url: "logos/symfony.svg" },
  { name: "Python", url: "logos/python.svg" },
  { name: "Redis", url: "logos/redis.svg" },
  { name: "Rust", url: "logos/rust.svg" },
  { name: "TailwindCSS", url: "logos/tailwind.svg" },
  { name: "Unity", url: "logos/unity.svg" },
  { name: "ViteJS", url: "logos/vitejs.svg" },
  { name: "Figma", url: "logos/figma.svg" },
  { name: "Azure DevOps", url: "logos/azure-devops.svg" },
  { name: "Wordpress", url: "logos/wordpress.svg" },
  { name: "Shopify", url: "logos/shopify.svg" },
  { name: "Arduino", url: "logos/arduino.svg" },
];

export const projects = [
  {
    id: "sae-escapegame",
    title: "AR Mobile Escape Game",
    tags: ["study related", "mobile", "group project", "augmented reality"],
    repo: "https://github.com/ArkAow/SAE-EscapeGame",
    images: ["escape-game.png"],
    description:
      "For the 2024 open day at the IUT du Limousin, we developed a mobile escape game set in one of the classrooms. Players had to find and scan QR codes using their phones to solve puzzles and discover clues. The game was designed to introduce future students to some of the most influential figures in computer science and their inventions.",
  },
  {
    id: "yomih-mod",
    title: "Custom Character Mod for a Fighting Game",
    tags: ["ongoing", "video games", "modding", "Godot"],
    repo: "https://github.com/ArkAow/YomiHustle-Mod-Shirohige",
    images: ["yomi.jpg", "yomi-exemple.gif", "yomi-sprite.png"],
    description:
      "Your Only Move Is HUSTLE (YOMI Hustle) is a turn-based fighting game in which players control stick-figure characters by planning their moves frame by frame. I wanted to bring one of my favorite One Piece characters, Whitebeard, into the game as a playable character. It's quite a challenging project, especially for someone with little animation experience like me, but that's part of the fun!",
  },
  {
    id: "pkm-allegiance",
    title: "Pokémon Fan Game with Unique Mechanics",
    tags: ["ongoing", "video games", "Godot"],
    repo: "https://github.com/ArkAow/pokemon-allegiance",
    images: ["pa-fight.png", "pa-npc.png"],
    description:
      "One day, I wondered what a mix of Pokémon and Riot Games' Teamfight Tactics might look like. That idea eventually turned into this project! I'm working on a Pokémon fan game that combines elements of both games while introducing its own mechanics. More details to come as development progresses.",
  },
];