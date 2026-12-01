import ArbolMagico from "../componentes/ArbolMagico.jsx";

function Arbol()
{
    return(
        <div className="pagina">
            <h2>Árbol mágico</h2>
            <p className="intro">
                Haz clic en el botón para encender o apagar las luces de tu árbol.
            </p>
            <ArbolMagico/>
        </div>
    );
}
export default Arbol;
