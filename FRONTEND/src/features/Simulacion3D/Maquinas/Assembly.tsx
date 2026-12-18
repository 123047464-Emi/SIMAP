
import * as THREE from 'three';

// Importamos las piezas que forman la máquina
import Base from './Piezas/Base';
import Gabinete from './Piezas/Gabinete';
import Estructura from './Piezas/Estructura';
//import Bascula from './Piezas/Bascula';
//import Cartuchos from './Piezas/Cartuchos';
import TorreLuz from './Piezas/TorreLuz';
import type { EstadoMaquina } from './Piezas/TorreLuz';
import BrazoRobot from './Piezas/BrazoRobot';
import { ANCHO } from './Piezas/Materiales';

// Función para construir la máquina Atornillador
function Assembly(ancho: number = ANCHO, colorBrazo: string= '#f6f6f6') {
    //como hago para ue el ancho de la maquina assemby pueda cambiarsela en el visor de la maquina3d sin akterar las otras que cree}
    // Creamos un grupo para reunir todas las piezas de la máquina
    const maquina = new THREE.Group();

    // Creamos el brazo robótico
    const brazo = BrazoRobot(1, colorBrazo);
    //brazo.position.set(0.5, 0, 0); // Posición inicial del brazo

    // Creamos la torre de luz
    const torre = TorreLuz();


    // Agregamos todas las piezas al grupo de la máquina
    // El orden importa porque el visor utiliza la primera pieza (Base)
    maquina.add(Base(ancho), Gabinete(ancho), Estructura(ancho), brazo, torre);

    // Definimos el estado inicial de la máquina
    let estado: EstadoMaquina = 'normal';

    // Función para cambiar el estado de la máquina
    maquina.userData.fijarEstado = (nuevoEstado: EstadoMaquina) => {

        // Actualizamos el estado actual
        estado = nuevoEstado;

        // Definimos la velocidad del brazo según el estado
        const velocidades = {normal: 1,advertencia: 0.5,falla: 0};

        // Aplicamos la velocidad correspondiente
        brazo.userData.fijarVelocidad(velocidades[nuevoEstado]);

    };


    // Función para actualizar los movimientos de la máquina
    // Recibe el tiempo transcurrido en segundos
    maquina.userData.actualizar = (tiempoActual: number) => {

        // Actualizamos el movimiento del brazo
        brazo.userData.actualizar(tiempoActual);

        // Actualizamos la torre de luz según el estado de la máquina
        torre.userData.actualizar(estado, tiempoActual);

    };


    // Regresamos el grupo con toda la máquina
    return maquina;
}

export default Assembly;