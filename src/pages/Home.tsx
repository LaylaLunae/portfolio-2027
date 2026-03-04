import imageAccueil from '../assets/image-accueil.svg'
import css from './home.module.css';

function Home() {
    return (
        <div className={css.homeContainer}>
            <img src={imageAccueil} alt="image avec logo" className={css.centerLogo} />
            <h1 className={css.mainTitle}>Eliana Osborne</h1>
            <div className={css.spacer} />
        </div>
    )

}

export default Home