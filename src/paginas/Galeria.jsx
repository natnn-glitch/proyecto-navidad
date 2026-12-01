function Galeria()
{
    return(
        <div className="pagina">
            <h2>Galería navideña</h2>
            <p className="intro">
                Seis imágenes que no pueden faltar en esta época del año.
            </p>
            <div className="grilla">
                <div className="foto">
                    <img src="/img/arbol.svg" alt="El árbol de Navidad" />
                    <p>El árbol de Navidad</p>
                </div>
                <div className="foto">
                    <img src="/img/muneco.svg" alt="Muñeco de nieve" />
                    <p>Muñeco de nieve</p>
                </div>
                <div className="foto">
                    <img src="/img/casita.svg" alt="Casita de jengibre" />
                    <p>Casita de jengibre</p>
                </div>
                <div className="foto">
                    <img src="/img/calcetin.svg" alt="Calcetín en la chimenea" />
                    <p>Calcetín en la chimenea</p>
                </div>
                <div className="foto">
                    <img src="/img/campanas.svg" alt="Campanas doradas" />
                    <p>Campanas doradas</p>
                </div>
                <div className="foto">
                    <img src="/img/regalos.svg" alt="Regalos para todos" />
                    <p>Regalos para todos</p>
                </div>
            </div>
        </div>
    );
}
export default Galeria;
