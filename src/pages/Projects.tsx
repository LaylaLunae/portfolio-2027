import styles from './projects.module.css';
import Stars from '../components/Stars';
import ProjectsSection from '../components/ProjectsSection';


function Projects() {
    return (
        <div className={styles.projectsPage}>
            <Stars count={40} minSize={1} maxSize={3} margin={2} />
            <ProjectsSection />
        </div>
    )

}

export default Projects
