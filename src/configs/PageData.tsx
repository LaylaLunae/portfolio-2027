import type { PageData } from '../types/PageData';
import Home from '../pages/Home';
import Projects from '../pages/Projects';
import AboutMe from '../pages/AboutMe';
import Contact from '../pages/Contact';
import GraphicDesign from '../pages/GraphicDesign';
import ComputerScience from '../pages/ComputerScience';

const Pages: PageData[] = [
    {
        path: "/",
        name: "Accueil",
        page: <Home />,
        navbar: true
    },
    {
        path: "/projets",
        name: "Portfolio",
        page: <Projects />,
        navbar: true
    },
    {
        path: "/a-propos",
        name: "À propos",
        page: <AboutMe />,
        navbar: true
    },
    {
        path: "/contact",
        name: "Contact",
        page: <Contact />,
        navbar: true
    },
    {
        path: "/graphisme",
        name: "Graphisme",
        page: <GraphicDesign />,
        navbar: false
    },
    {
        path: "/projets-informatique",
        name: "Projets informatique",
        page: <ComputerScience />,
        navbar: false
    },
];

export const getAllPages = (): PageData[] => {
    return Pages;
};
