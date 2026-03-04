import type { PageData } from '../types/PageData';
import Home from '../pages/Home';
import Projects from '../pages/Projects';
import AboutMe from '../pages/AboutMe';
import Contact from '../pages/Contact';

const Pages: PageData[] = [
    { path: "/", name: "Accueil", page: <Home/> },
    { path: "/projets", name: "Portfolio", page: <Projects/> },
    { path: "/a-propos", name: "À propos", page: <AboutMe/> },
    { path: "/contact", name: "Contact", page: <Contact/> },
];

export const getAllPages = (): PageData[] => {
    return Pages;
};
