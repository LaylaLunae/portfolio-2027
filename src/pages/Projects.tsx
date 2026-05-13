import styles from './Projects.module.css';
import Stars from '../components/Stars';

function Projects() {
    return (
        <div className={styles.projectsPage}>
            <Stars count={30} minSize={1} maxSize={3} margin={2} />
        </div>
    )

}

export default Projects