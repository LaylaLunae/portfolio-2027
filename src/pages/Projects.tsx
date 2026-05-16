import styles from './Projects.module.css';
import Stars from '../components/Stars';

import lune from '../assets/lune.svg';
import nuage_moyen from '../assets/nuages/nuage-moyen.svg';
import petit_nuage from '../assets/nuages/petit-nuage.svg';
import soleil from '../assets/soleil.svg';
import nuage_allonge from '../assets/nuages/nuage-allonge.svg';
import ProjectsButton from '../components/ProjectsButton';


function Projects() {
    return (
        <div className={styles.projectsPage}>
            <Stars count={40} minSize={1} maxSize={3} margin={2} />



            {/* Graphics section */}
            <ProjectsButton
                onClick={() => console.log('Direction la page Graphismes')}
                text={{
                    text: "Graphismes",
                    color: "!text-white",
                    position: "left-[55%] top-[25%]",
                    size: "text-7xl",
                    zIndex: 40
                }}
                principal_image={{
                    src: lune,
                    alt: "lune",
                    position: "left-[2%] top-0",
                    size: "w-112.5",
                    zIndex: 20
                }}
                clouds={[
                    {
                        src: nuage_moyen,
                        alt: "nuage moyen",
                        position: "left-[-15%] top-[43%]",
                        size: "w-112.5",
                        zIndex: 30
                    },
                    {
                        src: petit_nuage,
                        alt: "petit nuage",
                        position: "left-[15%] top-[20%]",
                        size: "w-60",
                        zIndex: 10
                    }
                ]}
            />



            {/* Dev section */}
            <ProjectsButton
                onClick={() => console.log('Direction la page Dev')}
                text={{
                    text: "Dev",
                    color: "!text-gold",
                    position: "right-[100%] bottom-[30%]",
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
                        position: "right-[20%] bottom-[-7%]",
                        size: "w-112.5",
                        zIndex: 20
                    }
                ]}
            />



        </div>
    )

}

export default Projects