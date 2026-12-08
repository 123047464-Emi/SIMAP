import Cards from "../Componentes/Cards/Cards";
import './pages.css'
import VisorMaquina3D from "../features/Simulacion3D/Componentes/VisorMaquina3D";
import LeyendaEstado from "../Componentes/Leyendas/LeyendaEstado";
import { IoSettingsSharp } from "react-icons/io5";
import { CiCircleCheck } from "react-icons/ci";
import { GiAlarmClock } from "react-icons/gi";
import EtiquetaMaquina from "../features/Simulacion3D/Componentes/EtiquetasMaquinas";

function LineaProduccion(){
    return(
        <div className="card-line">
            <h1>BMW EVO</h1>
            <div className="card-style">
                <Cards titulo= 'Maquinas' valor= {9} color="#00A6CE" icono={<IoSettingsSharp/>}/>
                <Cards titulo='En funcionamiento' valor={9} color= "#19c70c" icono={<CiCircleCheck />} />
                <Cards titulo="Con alarma" valor={0} color= "#ffd426" icono={<GiAlarmClock />}/>
                <Cards titulo="Crítico" valor={0} color= "#a40202" icono={<GiAlarmClock />}/>
            </div>
            <div>
                <EtiquetaMaquina
                nombre='Gap Filler'
                variable="Presión"
                valor={125}
                unidad="kPa"
                estado='alerta'
                />
            </div>
            <div>
                <VisorMaquina3D/>
            </div>
            <LeyendaEstado/>
        </div>
    );
}

export default LineaProduccion;