import * as THREE from 'three';
import EstructuraT from './Piezas/EstructuraT';
import Banda from './Piezas/conveyor';
import Elevador from './Elevador';
import TorreLuz from './Piezas/TorreLuz';
import type { EstadoMaquina } from './Piezas/TorreLuz';
import PC from './Piezas/Pc';

function MaquinaSalida(){
    const maquina = new THREE.Group();

    //Cosas que vamos a necesitar
    //const aluminio='#e8eaec';

    //Agregamos la banda
    const banda1=Banda();
    banda1.position.set(0, -0.9,-0.65);
    banda1.rotation.y=Math.PI/2;

    //Agregamos elevador
    const elevador=Elevador(1.3, 1.5, 1.1);
    elevador.position.set(0,0.4,-3.6);
    elevador.rotation.y=Math.PI

    //Agregamos la torre
    const torre=TorreLuz();

    let estado: EstadoMaquina= 'normal';
    
    maquina.userData.actualizar = (tiempoActual: number)=>{
        //Actualizamo la torre
        torre.userData.actualizar(estado, tiempoActual);
    }

    maquina.userData.animar = (tiempo: number) => {
        elevador.userData.animar(tiempo);
        banda1.userData.actualizar(tiempo);
    }

    const pc=PC()
    pc.position.set(0, 2, -3.3)
    pc.rotation.y=Math.PI
    pc.rotation.x=Math.PI/12

    maquina.add(EstructuraT(), banda1, elevador, torre, pc);

    return maquina;
}

export default MaquinaSalida;