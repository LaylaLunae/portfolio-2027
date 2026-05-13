import styles from './Projects.module.css';
import Stars from '../components/Stars';

import lune from '../assets/lune.svg';
import nuage_moyen from '../assets/nuages/nuage-moyen.svg';
import petit_nuage from '../assets/nuages/petit-nuage.svg';
import soleil from '../assets/soleil.svg';
import nuage_allonge from '../assets/nuages/nuage-allonge.svg';


function Projects() {
    return (
        <div className={styles.projectsPage}>
            <Stars count={40} minSize={1} maxSize={3} margin={2} />


            <img
                src={nuage_moyen}
                alt="nuage moyen"
                className='absolute left-0 top-[28%] w-112.5 z-30'
            />
            <img
                src={lune}
                alt="lune"
                className='absolute left-[5%] top-0 w-112.5 z-20'
            />
            <img
                src={petit_nuage}
                alt="petit nuage"
                className='absolute left-[5%] top-[5%] w-87.5 z-10'
            />

            <h2 className='absolute left-[21%] top-[15%] text-white! text-7xl m-0 z-40 font-quattrocento'>
                Graphismes
            </h2>



            <img
                src={nuage_allonge}
                alt="nuage allonge"
                className='absolute right-[12%] bottom-0 w-112.5 z-20'
            />
            <img
                src={soleil}
                alt="soleil"
                className='absolute right-[5%] bottom-[1%] w-112.5 z-10'
            />

            <h2 className='absolute right-[36%] bottom-[20%] text-gold! text-7xl m-0 z-40 font-quattrocento'>
                Dev
            </h2>



        </div>
    )

}

export default Projects