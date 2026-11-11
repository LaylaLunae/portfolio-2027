import ProjectsButton from "./ProjectsButton"
import lune from '../assets/images/lune.svg';
import nuage_moyen from '../assets/images/nuages/nuage-moyen.svg';
import petit_nuage from '../assets/images/nuages/petit-nuage.svg';
import soleil from '../assets/images/soleil.svg';
import nuage_allonge from '../assets/images/nuages/nuage-allonge.svg';
import { getAllPages } from "../configs/PageData";

function ProjectsSection() {
    const sub_pages = getAllPages().filter(page => !page.navbar);
    const graphicPath = sub_pages.find(p => p.id == 4)?.path || '/';
    const computerPath = sub_pages.find(p => p.id == 5)?.path || '/';

    return (
        <div className="grid w-full h-full *:col-start-1 *:row-start-1">
            {/* Graphics section */}
            <ProjectsButton
                to={graphicPath}
                text={{
                    text: "Graphismes",
                    color: "text-white",
                    position: "left-[55%] top-[25%]",
                    size: "text-[16cqw]",
                    zIndex: 40
                }}
                principal_image={{
                    src: lune,
                    alt: "lune",
                    position: "self-start justify-self-start ml-[2%]",
                    size: "w-[min(450px,40vw)]",
                    zIndex: 20
                }}
                clouds={[
                    {
                        src: nuage_moyen,
                        alt: "nuage moyen",
                        position: "left-[-15%] top-[43%]",
                        size: "w-full",
                        zIndex: 30
                    },
                    {
                        src: petit_nuage,
                        alt: "petit nuage",
                        position: "left-[15%] top-[20%]",
                        size: "w-[53.33%]",
                        zIndex: 10
                    }
                ]}
            />



            {/* Dev section */}
            <ProjectsButton
                to={computerPath}
                text={{
                    text: "Dev",
                    color: "text-gold",
                    position: "right-[100%] bottom-[30%]",
                    size: "text-[16cqw]",
                    zIndex: 40
                }}
                principal_image={{
                    src: soleil,
                    alt: "soleil",
                    position: "self-end justify-self-end mr-[5%] mb-[1vh]",
                    size: "w-[min(450px,40vw)]",
                    zIndex: 10
                }}
                clouds={[
                    {
                        src: nuage_allonge,
                        alt: "nuage allonge",
                        position: "right-[20%] bottom-[-7%]",
                        size: "w-full",
                        zIndex: 20
                    }
                ]}
            />
        </div>
    );
}


export default ProjectsSection;