export const languages = {
    en: 'English',
    es: 'Español',
};

export const defaultLang = 'es';

export const ui = {
    en: {
        'nav.home': 'Home',
        'nav.work': 'Work',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        'hero.title': "Hey, I'm Carlos Urrutia.",
        'hero.desc': 'Frontend developer with experience in backend and data management to create complete web products.',
        'hero.button': "Let's Talk",
        'projects.title': 'FEATURED PROJECTS',
        'projects.desc': 'A selection of projects where I combine frontend, backend and data management to build complete web solutions.',
        'projects.filter.all': 'All',
        'projects.filter.front': 'Frontend',
        'projects.filter.back': 'Backend',
        'projects.info': 'PROJECT INFO',
        'projects.tech': 'Technologies:',
        'projects.los-pingos.title': 'Los Pingos — Website and capture platform',
        'projects.los-pingos.desc': 'Website developed for the Los Pingos brand, built with Astro and Tailwind CSS. I implemented custom forms connected to a proprietary API for registration management, with automatic sending of leads to HubSpot for follow-up and marketing automation.',
        'projects.regio.title': 'Regio — Landing page',
        'projects.regio.desc': 'Landing page developed for a Regio promotional campaign, built with Tailwind CSS and Alpine.js. I implemented forms connected to a proprietary web service for receiving and processing registrations.',
        'projects.saba.title': 'SABA V-Bio — Landing page',
        'projects.saba.desc': 'Landing page developed for the V-Bio campaign, built with Tailwind CSS and Alpine.js. I implemented scroll animations with AOS and visual improvements with interaction libraries, as well as forms integrated into a lead registration flow.',
    },
    es: {
        'nav.home': 'Inicio',
        'nav.work': 'Trabajo',
        'nav.about': 'Sobre mí',
        'nav.contact': 'Contacto',
        'hero.title': 'Hey, soy Carlos Urrutia.',
        'hero.desc': 'Desarrollador frontend con experiencia en backend y manejo de datos para crear productos web completos.',
        'hero.button': 'Hablemos',
        'projects.title': 'PROYECTOS DESTACADOS',
        'projects.desc': 'Una selección de proyectos donde combino frontend, backend y manejo de datos para construir soluciones web completas.',
        'projects.filter.all': 'Todos',
        'projects.filter.front': 'Frontend',
        'projects.filter.back': 'Backend',
        'projects.info': 'INFO DEL PROYECTO',
        'projects.tech': 'Tecnologías:',
        'projects.los-pingos.title': 'Los Pingos — Sitio web y plataforma de captación',
        'projects.los-pingos.desc': 'Sitio web desarrollado para la marca Los Pingos, construido con Astro y Tailwind CSS. Implementé formularios personalizados conectados a una API propia para la gestión de registros, con envío automático de leads a HubSpot para su seguimiento y automatización de marketing.',
        'projects.regio.title': 'Regio — Landing page',
        'projects.regio.desc': 'Landing page desarrollada para una campaña promocional de Regio, construida con Tailwind CSS y Alpine.js. Implementé formularios conectados a un servicio web propio para la recepción y procesamiento de registros.',
        'projects.saba.title': 'SABA V-Bio — Landing page',
        'projects.saba.desc': 'Landing page desarrollada para la campaña V-Bio, construida con Tailwind CSS y Alpine.js. Implementé animaciones en scroll con AOS y mejoras visuales con librerías de interacción, además de formularios integrados a un flujo de registro de leads.',
    },
} as const;

export function useTranslations(lang: keyof typeof ui) {
    return function t(key: keyof typeof ui[typeof defaultLang]) {
        return ui[lang][key] || ui[defaultLang][key];
    }
}
