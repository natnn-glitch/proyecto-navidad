function Tradiciones()
{
    return(
        <div className="pagina">
            <h2>Tradiciones de Nochebuena</h2>
            <p className="intro">
                Cada familia tiene sus costumbres. Estas son algunas de las más queridas:
            </p>

            <div className="accordion" id="acordeonNavidad">
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#tradicion1" aria-expanded="true" aria-controls="tradicion1">
                            La Misa del Gallo
                        </button>
                    </h2>
                    <div id="tradicion1" className="accordion-collapse collapse show" data-bs-parent="#acordeonNavidad">
                        <div className="accordion-body">
                            En la noche del 24 de diciembre muchas familias asisten a la misa de medianoche, conocida como Misa del Gallo, para esperar juntas el nacimiento de Jesús.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#tradicion2" aria-expanded="false" aria-controls="tradicion2">
                            La picana navideña
                        </button>
                    </h2>
                    <div id="tradicion2" className="accordion-collapse collapse" data-bs-parent="#acordeonNavidad">
                        <div className="accordion-body">
                            Es un plato típico de Nochebuena en Bolivia, muy popular en La Paz: un caldo festivo con distintas carnes, papa, choclo y vino, que se comparte en familia pasada la medianoche.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#tradicion3" aria-expanded="false" aria-controls="tradicion3">
                            Panetón y chocolate caliente
                        </button>
                    </h2>
                    <div id="tradicion3" className="accordion-collapse collapse" data-bs-parent="#acordeonNavidad">
                        <div className="accordion-body">
                            Para la sobremesa no pueden faltar el panetón, un pan dulce con frutas confitadas, y una taza de chocolate caliente bien espumoso.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#tradicion4" aria-expanded="false" aria-controls="tradicion4">
                            El nacimiento o pesebre
                        </button>
                    </h2>
                    <div id="tradicion4" className="accordion-collapse collapse" data-bs-parent="#acordeonNavidad">
                        <div className="accordion-body">
                            Muchas casas arman un nacimiento con las figuras de María, José y el Niño Jesús, acompañado de villancicos.
                        </div>
                    </div>
                </div>
            </div>

            <div className="mensaje-final">
                <h3>¡Feliz Navidad!</h3>
                <p>Que estas fiestas estén llenas de paz, salud y mucho cariño.</p>
            </div>
        </div>
    );
}
export default Tradiciones;
