import * as THREE from 'three';
import Banda from './conveyor';
import { Y_PISO, caja } from '../Piezas/Materiales';


// Función para crear las bandas de la máquina YJ Link
// Incluye la banda elevada con sus patas y la banda baja del piso
// El origen del grupo queda en el piso, pegado al costado izquierdo del bloque
function BandasYJLink() {

    // Creamos un grupo para guardar todas las piezas de las bandas
    const bandas = new THREE.Group();

    // Colocamos las bandas apoyadas en el piso
    bandas.position.set(0, Y_PISO, 0);

    // Definimos las medidas y el color de las patas
    const largo = 3.3;
    const aluminio = '#e8eaec';

    // La banda termina justo donde empieza el bloque (x = 0)
    const xBanda = -largo / 2;


    // Creamos la banda elevada
    // La banda original mide 1.5 de alto, por eso la subimos 0.4 para que quede a 1.9
    const bandaAlta = Banda(largo, 1);
    bandaAlta.position.set(xBanda, 0.4, 0);

    bandas.add(bandaAlta);


    // Creamos las patas de aluminio que completan la altura entre el piso y la banda
    // Utilizamos dos ciclos para colocar una en cada esquina
    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {

            const pata = caja(
                0.1,
                0.4,
                0.1,
                aluminio,
                xBanda + x * (largo / 2 - 0.15),
                0.2,
                z * 0.45
            );

            bandas.add(pata);
        }
    }


    // Creamos la banda baja
    // La bajamos para que solo asome 0.3 sobre el piso, en dirección contraria a la de arriba
    const bandaBaja = Banda(largo, -1);
    bandaBaja.position.set(xBanda, -1.2, 0);

    bandas.add(bandaBaja);


    // Función para modificar la velocidad de las dos bandas
    // 0 = detenidas, 1 = velocidad normal, 2 = doble velocidad
    bandas.userData.fijarVelocidad = (nuevaVelocidad: number) => {

        bandaAlta.userData.fijarVelocidad(nuevaVelocidad);
        bandaBaja.userData.fijarVelocidad(nuevaVelocidad);

    };


    // Función para actualizar el movimiento de las bandas
    // Recibe el tiempo transcurrido en segundos
    bandas.userData.actualizar = (tiempoActual: number) => {

        bandaAlta.userData.actualizar(tiempoActual);
        bandaBaja.userData.actualizar(tiempoActual);

    };


    // Regresamos el grupo con las bandas y su movimiento
    return bandas;
}

export default BandasYJLink;