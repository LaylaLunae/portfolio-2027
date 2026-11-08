import imageAccueil from '../assets/images/image-accueil.svg'
import Stars from '../components/Stars';
import PageContent from '../components/PageContent';

function Home() {
    return (
        <div className="relative h-screen w-full overflow-hidden bg-linear-to-t from-red via-deep-purple via-50% to-deep-purple">
            <Stars count={40} minSize={1} maxSize={3} margin={2} />
            <PageContent>
                <div className="relative flex min-h-full w-full flex-col items-center justify-center">
                    <img src={imageAccueil} alt="image avec logo" className="h-auto w-62.5" />
                    <h1 className="text-[4rem]">Eliana Osborne</h1>
                    <div className="flex-[0_0_25vh]" />
                </div>
            </PageContent>
        </div>
    )

}

export default Home
