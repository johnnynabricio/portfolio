export const portfolioData = {
  hero: {
    name: "Johnny",
    title: "Développeur Front-End Freelance",
    tagline: "Je construis des interfaces web modernes et animées.",
    location: "Madagascar · Remote",
    isAvailable: true,
    cta: {
      primary:   { label: "Voir mes projets", href: "#projects" },
      secondary: { label: "Me contacter",     href: "#contact"  },
    },
  },

  about: {
    bio: "Développeur front-end basé à Madagascar, spécialisé en React et animations web. Je construis des interfaces rapides, propres et agréables à utiliser — avec une attention particulière aux détails visuels.",
    availability: "Disponible pour missions freelance",
    responseTime: "Réponse sous 24h",
  },

  skills: [
    { category: "Frontend",    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind"] },
    { category: "Animations",  items: ["GSAP", "Framer Motion", "ScrollTrigger"]         },
    { category: "Outils",      items: ["Vite", "Git", "Figma", "VS Code"]                },
    { category: "En cours",    items: ["Three.js", "TypeScript"]                         },
  ],

  projects: [
    {
      id: 1,
      title: "Portfolio Créatif",
      description: "Portfolio personnel avec animations GSAP et Framer Motion.",
      tags: ["React", "GSAP", "Framer Motion", "Tailwind"],
      github: "#",
      demo: "#",
      image: null,
      featured: true,
    },
    {
      id: 2,
      title: "Projet 2",
      description: "À venir.",
      tags: ["React", "JavaScript"],
      github: "#",
      demo: "#",
      image: null,
      featured: false,
    },
    {
      id: 3,
      title: "Projet 3",
      description: "À venir.",
      tags: ["React", "CSS"],
      github: "#",
      demo: "#",
      image: null,
      featured: false,
    },
  ],

  process: [
    { step: "01", title: "Comprendre",  description: "J'étudie ton besoin, tes objectifs et ton audience avant d'écrire une ligne de code." },
    { step: "02", title: "Proposer",    description: "Je présente une direction visuelle claire avant de développer." },
    { step: "03", title: "Développer",  description: "Code propre, maintenable, avec des animations qui ont du sens." },
    { step: "04", title: "Livrer",      description: "Déploiement, documentation, et suivi après livraison." },
  ],

  contact: {
    email: "johnny@email.com",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/in/",
  },

  socials: [
    { label: "GitHub",   href: "https://github.com/"       },
    { label: "LinkedIn", href: "https://linkedin.com/in/"  },
    { label: "Malt",     href: "https://malt.fr/"          },
  ],
}