import styles from './projects.module.css';
import Stars from '../components/Stars';
import ProjectsSection from '../components/ProjectsSection';
import PageContent from '../components/PageContent';


function Projects() {
    return (
        <div className={styles.projectsPage}>
            <Stars count={40} minSize={1} maxSize={3} margin={2} />
            <PageContent>
                <ProjectsSection />
            </PageContent>
        </div>
    )

}

export default Projects
