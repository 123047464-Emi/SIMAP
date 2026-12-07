import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';
import type { EstadoMaquina } from './Piezas/TorreLuz';
import TorreLuz from './Piezas/TorreLuz';
import { ANCHO } from './Piezas/Materiales';

function AFT(ancho: number = ANCHO){

    const MaquinaAFT= new THREE.Group();

    //Creamos la  torre de luz
    const torre = TorreLuz();
    torre.position.set(0, 1.3, 0);
    MaquinaAFT.add(torre);

    const base1=Gabinete(ancho);
    MaquinaAFT.add(base1);

    //Creamos la base 2
    const base2=Gabinete(ancho);
    base2.position.y=1.1;
    MaquinaAFT.add(base2);

    //Creamos base 3
    const base3=Gabinete(ancho);
    base3.position.y=2.2;
    MaquinaAFT.add(base3);

    //Creamos base 4
    const base4=Gabinete(ancho);
    base4.position.y=3.3;

    MaquinaAFT.add(base4);

    //Creamos base 5
    const base5=Gabinete(ancho);
    base5.position.y=4.4;

    MaquinaAFT.add(base5);

    let estado: EstadoMaquina = 'normal';

    // Función para cambiar el estado de la máquina
    MaquinaAFT.userData.fijarEstado = (nuevoEstado: EstadoMaquina) => {

        // Actualizamos el estado actual
        estado = nuevoEstado;

    };

     // Recibe el tiempo transcurrido en segundos
    MaquinaAFT.userData.actualizar = (tiempoActual: number) => {
        // Actualizamos la torre de luz según el estado de la máquina
        torre.userData.actualizar(estado, tiempoActual);

    };


    return MaquinaAFT;

    
}

export default AFT;