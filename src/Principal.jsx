import { Routes, Route } from "react-router-dom";
import './Principal.css'
import './paginas/paginas.css'
import Titulo from "./componentes/Titulo.jsx";
import Menu from "./componentes/Menu.jsx";
import Redes from "./componentes/Redes.jsx";
import Footer from "./componentes/Footer.jsx";
import Inicio from "./paginas/Inicio.jsx";
import Escenas from "./paginas/Escenas.jsx";
import Galeria from "./paginas/Galeria.jsx";
import Arbol from "./paginas/Arbol.jsx";
import Tradiciones from "./paginas/Tradiciones.jsx";

function Principal()
{
    return(
        <div className="maqueta">
            <div className="zona-titulo">
                <Titulo/>
            </div>
            <div className="zona-menu">
                <Menu/>
            </div>
            <div className="zona-contenido">
                <Routes>
                    <Route path="/" element={<Inicio/>}></Route>
                    <Route path="/escenas" element={<Escenas/>}></Route>
                    <Route path="/galeria" element={<Galeria/>}></Route>
                    <Route path="/arbol" element={<Arbol/>}></Route>
                    <Route path="/tradiciones" element={<Tradiciones/>}></Route>
                </Routes>
            </div>
            <div className="zona-redes">
                <Redes/>
            </div>
            <div className="zona-footer">
                <Footer/>
            </div>
        </div>
    );
}
export default Principal;
