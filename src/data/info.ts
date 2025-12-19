// Definimos las interfaces para tener tipado estricto (Buenas prácticas TS)
interface Project {
    title: string;
    description: string;
    tags: string[];
    link?: string;
    github?: string;
    image?: string;
    credentials?: {
        username: string;
        password: string;
      };
  }
  
  interface Experience {
    role: string;
    company: string;
    period: string;
    description: string[];
  }
  
  // src/data/info.ts

export const personalInfo = {
    name: "Tu Nombre", // ¡No olvides poner tu nombre real!
    role: "Senior Fullstack Developer",
    about: "Desarrollador apasionado por crear soluciones escalables. Especialista en React, Node.js y arquitecturas Cloud con enfoque en experiencia de usuario y rendimiento.",
    email: "contacto@tuemail.com",
    socials: {
      github: "https://github.com/wolfiito", // <--- ¡Actualizado!
      linkedin: "https://linkedin.com/in/tu-usuario",
    }
  };
  
  export const projects: Project[] = [
    {
      title: "Healthy Finances PWA",
      description: "Aplicación Web Progresiva para control de finanzas personales. Features: Offline-first, sincronización en tiempo real y reportes de gastos.",
      tags: ["React", "Firebase", "PWA", "Tailwind"],
      github: "https://github.com/wolfiito/healthy-finances-pwa",
      link: "https://finanzas.tazcito.com",
      credentials: { // Tu usuario demo
        "username": "Finanzas",
        "password": "123456"
      }
    },
    {
      title: "SaaS Event Planner", 
      // He redactado esto para que suene a arquitectura de alto nivel
      description: "Plataforma SaaS para la gestión y creación de invitaciones digitales. Arquitectura modular orientada a componentes reutilizables y temas dinámicos.",
      tags: ["React", "Clean Architecture", "Node.js", "Stripe"],
      // 👇 SI TIENES EL REPO, PEGA EL LINK AQUÍ, SI NO, BORRA ESTA LÍNEA
      github: "https://github.com/wolfiito/tu-repo-de-invitaciones", // Ojo: pon una imagen o deja que la API genere la captura si tienes link
    },
    {
      title: "POS System (Punto de Venta)",
      description: "Sistema de gestión de inventarios y ventas para sector gastronómico. Manejo de estados complejos, impresión de tickets y cortes de caja.",
      tags: ["TypeScript", "SQL", "Express", "React"],
      // 👇 PEGA EL LINK DE TU PROYECTO DE CREPERÍA AQUÍ
      github: "https://github.com/wolfiito/tu-repo-pos",
    },
    {
        title: "Juego '100 Mexicanos Dijeron' (Fullstack)",
        // Redactamos la descripción para resaltar la complejidad técnica
        description: "Clon interactivo del juego de TV. Desarrollo Fullstack enfocado en la sincronización de estado en tiempo real entre múltiples clientes y el servidor mediante WebSockets.",
        // Ajusta los tags si usaste otras tecnologías
        tags: ["React", "Node.js", "Socket.io", "WebSockets"], 
        github: "https://github.com/wolfiito/Juego100Mx",
        // NOTA IMPORTANTE: Aquí NO ponemos 'link', así que nuestra ProjectCard 
        // sabrá que NO debe intentar generar una captura automática.
        
        // IMPORTANTE: Debes poner esta imagen manualmente en public/images/
        image: "/images/juego-100mx.webp" 
      },
  ];
  
  export const experience: Experience[] = [
    {
      role: "Senior Frontend Engineer",
      company: "Tech Solutions Inc.",
      period: "2021 - Presente",
      description: [
        "Lideré la migración de un monolito a micro-frontends.",
        "Mejoré el rendimiento del sitio principal en un 40%."
      ]
    },
    {
      role: "Fullstack Developer",
      company: "StartUp Innovadora",
      period: "2018 - 2021",
      description: [
        "Desarrollo de API RESTful con Express y PostgreSQL.",
        "Implementación de CI/CD pipelines."
      ]
    }
  ];