import Stars from '../components/Stars';
import ProjectsSection from '../components/ProjectsSection';
import PageContent from '../components/PageContent';


function Projects() {
    return (
        <div className="relative h-screen w-full overflow-hidden bg-linear-to-tl from-red via-deep-purple via-50% to-deep-purple">
            <Stars count={40} minSize={1} maxSize={3} margin={2} />
            <PageContent>
                <ProjectsSection />
            </PageContent>
        </div>
    )

}

export default Projects
