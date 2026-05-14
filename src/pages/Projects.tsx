import styles from './Projects.module.css';
import Stars from '../components/Stars';

import lune from '../assets/lune.svg';
import nuage_moyen from '../assets/nuages/nuage-moyen.svg';
import petit_nuage from '../assets/nuages/petit-nuage.svg';
import soleil from '../assets/soleil.svg';
import nuage_allonge from '../assets/nuages/nuage-allonge.svg';
import ProjectsSection from '../components/ProjectsSection';


function Projects() {
    return (
        <div className={styles.projectsPage}>
            <Stars count={40} minSize={1} maxSize={3} margin={2} />


            <ProjectsSection
                text={{
                    text: "Graphismes",
                    color: "!text-white",
                    position: "left-[21%] top-[15%]",
                    size: "text-7xl",
                    zIndex: 40
                }}
                principal_image={{
                    src: lune,
                    alt: "lune",
                    position: "left-[5%] top-0",
                    size: "w-112.5",
                    zIndex: 20
                }}
                clouds={[
                    {
                        src: nuage_moyen,
                        alt: "nuage moyen",
                        position: "left-0 top-[28%]",
                        size: "w-112.5",
                        zIndex: 30
                    },
                    {
                        src: petit_nuage,
                        alt: "petit nuage",
                        position: "left-[5%] top-[5%]",
                        size: "w-87.5",
                        zIndex: 10
                    }
                ]}
            />


            <ProjectsSection
                text={{
                    text: "Dev",
                    color: "!text-gold",
                    position: "right-[36%] bottom-[20%]",
                    size: "text-7xl",
                    zIndex: 40
                }}
                principal_image={{
                    src: soleil,
                    alt: "soleil",
                    position: "right-[5%] bottom-[1%]",
                    size: "w-112.5",
                    zIndex: 10
                }}
                clouds={[
                    {
                        src: nuage_allonge,
                        alt: "nuage allonge",
                        position: "right-[12%] bottom-0",
                        size: "w-112.5",
                        zIndex: 20
                    }
                ]}
            />



        </div>
    )

}

export default Projects