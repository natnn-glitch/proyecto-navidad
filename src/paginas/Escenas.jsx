import Carrusel from "../componentes/Carrusel.jsx";

function Escenas()
{
    return(
        <div className="pagina">
            <h2>Escenas de Navidad</h2>
            <p className="intro">
                Recorre estas cuatro escenas con las flechas o con los puntitos de abajo.
            </p>
            <Carrusel/>
        </div>
    );
}
export default Escenas;
