import imageAccueil from '../assets/image-accueil.svg'
import Stars from '../components/Stars';
import css from './home.module.css';

function Home() {
    return (
        <div className={css.homePage}>
            <Stars count={40} minSize={1} maxSize={3} margin={2} />
            <div className={css.homeContainer}>
                <img src={imageAccueil} alt="image avec logo" className={css.centerLogo} />
                <h1 className={css.mainTitle}>Eliana Osborne</h1>
                <div className={css.spacer} />
            </div>
        </div>
    )

}

export default Home
