import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';
import type { EstadoMaquina } from './Piezas/TorreLuz';
import TorreLuz from './Piezas/TorreLuz';
import { ANCHO } from './Piezas/Materiales';

function AFT(ancho: number = ANCHO){

    const MaquinaAFT = new THREE.Group();

    //Creamos la torre de luz
    const torre = TorreLuz();
    torre.position.set(0, 1.3, 0);
    MaquinaAFT.add(torre);

    //Creamos los 10 gabinetes en una distribución 2x5
    for (let columna = 0; columna < 2; columna++) {

        for (let fila = 0; fila < 5; fila++) {

            const base = Gabinete(ancho);

            //Asignamos la posición de cada gabinete
            base.position.set(
                columna * (ancho),
                fila * 1.1,
                0
            );

            MaquinaAFT.add(base);
        }
    }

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