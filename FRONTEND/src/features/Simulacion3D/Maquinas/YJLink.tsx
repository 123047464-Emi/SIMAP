import * as THREE from 'three';

// Importamos las piezas que forman la máquina
import CuerpoYJLink, { ALTO_YJ } from './Piezas/CuerpoYJLink';
import BandasYJLink from './Piezas/BandasYJLink';
import CarroRack from './Piezas/CarroRack';
import TorreLuz from './Piezas/TorreLuz';
import type { EstadoMaquina } from './Piezas/TorreLuz';
import { Y_PISO, Y_TECHO } from './Piezas/Materiales';


// Función para construir la máquina YJ Link
function YJLink() {

    // Creamos un grupo para reunir todas las piezas de la máquina
    const maquina = new THREE.Group();


    // Creamos el cuerpo y las bandas
    const cuerpo = CuerpoYJLink();
    const bandas = BandasYJLink();


    // Creamos los carros con racks
    // El primero va vacío y el segundo lleva dos racks
    const carro1 = CarroRack(0);
    carro1.position.set(-2.0, Y_PISO, 1.6);

    const carro2 = CarroRack(2);
    carro2.position.set(0.9, Y_PISO, 1.9);


    // Creamos la torre de luz
    const torre = TorreLuz();

    // La torre original calcula su altura desde Y_TECHO (el techo de las vitrinas)
    // Esta máquina es más baja, por eso compensamos la diferencia
    // 0.04 es el grosor de la tapa y 0.06 el que ya considera la torre
    torre.position.set(0.2, (Y_PISO + ALTO_YJ + 0.04) - (Y_TECHO + 0.06), -0.1);


    // Agregamos todas las piezas al grupo de la máquina
    maquina.add(cuerpo, bandas, carro1, carro2, torre);

    // Definimos el estado inicial de la máquina
    let estado: EstadoMaquina = 'normal';

    // Función para cambiar el estado de la máquina
    maquina.userData.fijarEstado = (nuevoEstado: EstadoMaquina) => {

        // Actualizamos el estado actual
        estado = nuevoEstado;

        // Definimos la velocidad de las bandas según el estado
        const velocidades = {
            normal: 1,
            advertencia: 0.5,
            falla: 0
        };

        // Aplicamos la velocidad correspondiente
        bandas.userData.fijarVelocidad(velocidades[nuevoEstado]);

    };


    // Función para actualizar los movimientos de la máquina
    // Recibe el tiempo transcurrido en segundos
    maquina.userData.actualizar = (tiempoActual: number) => {

        // Actualizamos el movimiento de las bandas
        bandas.userData.actualizar(tiempoActual);

        // Actualizamos la torre de luz según el estado de la máquina
        torre.userData.actualizar(estado, tiempoActual);

    };


    // Regresamos el grupo con toda la máquina
    return maquina;
}

export default YJLink;