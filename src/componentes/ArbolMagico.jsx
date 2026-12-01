import { useState } from "react";
import './ArbolMagico.css';

// Componente propio que usa ESTADOS (useState), como el contador de clase
function ArbolMagico()
{
    const [luces, setLuces] = useState(false);

    const cambiarLuces = () =>
    {
        setLuces(!luces);
    }

    // Segun el estado de las luces cambia la clase y el texto
    let clase = "foto-arbol";
    let texto = "Las luces están apagadas";
    if (luces)
    {
        clase = "foto-arbol encendido";
        texto = "¡Las luces están encendidas!";
    }

    return(
        <div className="arbol-magico">
            <img src="/img/arbol.svg" className={clase} alt="Árbol de Navidad" />
            <h3>{texto}</h3>
            <button onClick={cambiarLuces}>
                Encender / apagar luces
            </button>
        </div>
    );
}
export default ArbolMagico;