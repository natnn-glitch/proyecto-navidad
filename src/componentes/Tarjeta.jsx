import { Link } from "react-router-dom";
import './Tarjeta.css';

function Tarjeta(props)
{
    return(
        <div className="tarjeta">
            <div className="tarjeta-foto">
                <img src={props.imagen} alt={props.titulo} />
            </div>
            <div className="tarjeta-cuerpo">
                <h3 className="tarjeta-titulo">{props.titulo}</h3>
                <p className="tarjeta-texto">{props.texto}</p>
                <Link to={props.ruta} className="tarjeta-boton">{props.boton}</Link>
            </div>
        </div>
    );
}
export default Tarjeta;
