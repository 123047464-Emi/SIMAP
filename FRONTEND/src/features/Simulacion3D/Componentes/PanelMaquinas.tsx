
import './PanelMaquinas.css';
import Comportamiento from '../../../Graficas/GraficaComportamiento';

interface DatoMaquina {
    nombre: string;
    valor: string | number;
    unidad?: string;
}

interface DatoGrafica {
    ciclo: string;
    valor: number;
}

interface PanelMaquinaProps {
    maquina: string;
    datos: DatoMaquina[];
    datosGrafica: DatoGrafica[];
    nombreVariableGrafica: string;
    estado?: string;
}

function PanelMaquina({
    maquina,
    datos,
    datosGrafica,
    estado = 'Esperando datos'
}: PanelMaquinaProps) {

    return (
        <div className="panel-maquina">

            <div className="encabezado-panel">
                <h2>{maquina}</h2>

                <span className="estado-maquina">
                    {estado}
                </span>
            </div>

            <div className="seccion-variables">
                <h3>Variables de la máquina</h3>

                <div className="contenedor-variables">

                    {datos.length > 0 ? (
                        datos.map((dato, index) => (
                            <div className="tarjeta-variable" key={index}>
                                <span>{dato.nombre}</span>

                                <strong>
                                    {dato.valor} {dato.unidad || ''}
                                </strong>
                            </div>
                        ))
                    ) : (
                        <p>Esperando datos...</p>
                    )}

                </div>
            </div>

            <div className="seccion-analisis">
                <h3>Análisis del comportamiento</h3>

                <Comportamiento
                    datos={datosGrafica}
                />
            </div>

        </div>
    );
}

export default PanelMaquina;
