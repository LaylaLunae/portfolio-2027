import imageAccueil from '../assets/image-accueil.svg'

function Accueil(){
    return(
        <div>
            <img src={imageAccueil} alt="image avec logo"/>
            <h1 className="titleHome">Eliana Osborne</h1>
        </div>
    )

}

export default Accueil