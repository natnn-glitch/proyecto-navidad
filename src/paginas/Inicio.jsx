import Tarjeta from "../componentes/Tarjeta.jsx";

function Inicio()
{
    return(
        <div className="pagina">
            <img className="banner" src="/img/escena1.svg" alt="Pueblo nevado en Navidad" />

            <h2>¡Bienvenidos a la Navidad!</h2>
            <p className="intro">
                La Navidad es tiempo de luces, de reunirse con la familia y de compartir
                momentos especiales. En este sitio vas a encontrar escenas de invierno,
                una galería de imágenes, un árbol que puedes decorar tú mismo y algunas
                tradiciones navideñas para disfrutar en casa.
            </p>
            <p className="intro">
                Usa el menú de arriba o elige una de las tarjetas para empezar el recorrido.
            </p>

            <div className="tarjetas">
                <Tarjeta
                    titulo="Escenas"
                    imagen="/img/escena2.svg"
                    texto="Un carrusel con paisajes nevados, bosques y noches de luces."
                    ruta="/escenas"
                    boton="Ver escenas"
                />
                <Tarjeta
                    titulo="Galería"
                    imagen="/img/regalos.svg"
                    texto="Seis imágenes navideñas: regalos, campanas, muñeco de nieve y más."
                    ruta="/galeria"
                    boton="Ver galería"
                />
                <Tarjeta
                    titulo="Árbol mágico"
                    imagen="/img/arbol.svg"
                    texto="Enciende las luces y decora tu propio árbol de Navidad."
                    ruta="/arbol"
                    boton="Decorar"
                />
                <Tarjeta
                    titulo="Tradiciones"
                    imagen="/img/casita.svg"
                    texto="Misa del Gallo, picana, panetón y otras costumbres de Nochebuena."
                    ruta="/tradiciones"
                    boton="Conocer más"
                />
            </div>
        </div>
    );
}
export default Inicio;
