
import './EtiquetasMaquinas.css'

interface Props{
    nombre: string;
    variable?:string;
    valor?: number;
    unidad?:string;
    estado:  'normal' | 'alerta'  | 'critico'
}

function EtiquetaMaquina({nombre, variable, valor, unidad, estado}: Props){
    return (
        <div className={`etiqueta-maquina ${estado}`}>
            <div className="etiqueta-encabezado">
                <h3>{nombre}</h3>
                <span>{estado.toUpperCase()}</span>
            </div>

            <div className="etiqueta-lectura">
            {valor !== undefined ? (
                <>
                <small>{variable}</small>
                <p>{valor.toFixed(2)} {unidad}</p>
                </>
            ) : (
                <p>Esperando datos...</p>
            )}
            </div>
        </div>
    );
}

export default EtiquetaMaquina;