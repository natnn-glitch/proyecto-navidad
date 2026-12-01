function Carrusel()
{
    return(
        <div id="carruselNavidad" className="carousel slide carrusel-navidad">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carruselNavidad" data-bs-slide-to="0" className="active" aria-label="Escena 1"></button>
                <button type="button" data-bs-target="#carruselNavidad" data-bs-slide-to="1" aria-label="Escena 2"></button>
                <button type="button" data-bs-target="#carruselNavidad" data-bs-slide-to="2" aria-label="Escena 3"></button>
                <button type="button" data-bs-target="#carruselNavidad" data-bs-slide-to="3" aria-label="Escena 4"></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src="/img/escena1.svg" className="d-block w-100" alt="Pueblo nevado" />
                    <div className="carousel-caption">
                        <h5>Noche nevada en el pueblo</h5>
                        <p>Las casitas se llenan de luz mientras la nieve cae suave.</p>
                    </div>
                </div>
                <div className="carousel-item">
                    <img src="/img/escena2.svg" className="d-block w-100" alt="Bosque encantado" />
                    <div className="carousel-caption">
                        <h5>El bosque encantado</h5>
                        <p>Pinos cubiertos de nieve y una cabaña acogedora bajo la luna.</p>
                    </div>
                </div>
                <div className="carousel-item">
                    <img src="/img/escena3.svg" className="d-block w-100" alt="Luces y adornos" />
                    <div className="carousel-caption">
                        <h5>Luces y adornos</h5>
                        <p>Guirnaldas de colores que iluminan la noche.</p>
                    </div>
                </div>
                <div className="carousel-item">
                    <img src="/img/escena4.svg" className="d-block w-100" alt="Nochebuena en casa" />
                    <div className="carousel-caption">
                        <h5>Nochebuena en casa</h5>
                        <p>El árbol, los regalos y la nieve afuera: lo mejor es estar en familia.</p>
                    </div>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carruselNavidad" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Anterior</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carruselNavidad" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Siguiente</span>
            </button>
        </div>
    );
}
export default Carrusel;
