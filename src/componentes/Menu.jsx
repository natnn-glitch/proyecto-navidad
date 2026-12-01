import { Link } from "react-router-dom";

function Menu()
{
    return(
        <ul className="menu">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/escenas">Escenas</Link></li>
            <li><Link to="/galeria">Galería</Link></li>
            <li><Link to="/arbol">Árbol mágico</Link></li>
            <li><Link to="/tradiciones">Tradiciones</Link></li>
        </ul>
    );
}
export default Menu;
