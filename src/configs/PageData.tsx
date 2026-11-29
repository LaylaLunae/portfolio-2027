import type { PageData } from '../types/PageData';
import Home from '../pages/Home';
import Projects from '../pages/Projects';
import AboutMe from '../pages/AboutMe';
import Contact from '../pages/Contact';
import GraphicDesign from '../pages/GraphicDesign';
import ComputerScience from '../pages/ComputerScience';

const Pages: PageData[] = [
    {
        id: 0,
        path: "/",
        name: "Accueil",
        page: <Home />,
        navbar: true
    },
    {
        id: 1,
        path: "/projets",
        name: "Portfolio",
        page: <Projects />,
        navbar: true
    },
    {
        id: 2,
        path: "/a-propos",
        name: "À propos",
        page: <AboutMe />,
        navbar: true
    },
    {
        id: 3,
        path: "/contact",
        name: "Contact",
        page: <Contact />,
        navbar: true
    },
    {
        id: 4,
        path: "/graphisme",
        name: "Graphismes",
        page: <GraphicDesign />,
        navbar: false
    },
    {
        id: 5,
        path: "/projets-informatique",
        name: "Projets informatiques",
        page: <ComputerScience />,
        navbar: false
    },
];

export const getAllPages = (): PageData[] => {
    return Pages;
};

export const getNavbarPages = (): PageData[] => {
    return Pages.filter(page => page.navbar);
};
