
import * as THREE from 'three';

import {FONDO,Y_PISO,ALTO_RUEDA,ALTO_GABINETE,Y_GABINETE,caja,cilindro} from '../Piezas/Materiales';
import { ANCHO } from '../Piezas/Materiales';


// Función para crear el gabinete inferior de la máquina
function GabineteR(ancho: number = ANCHO, fondo: number = FONDO, alto: number= ALTO_GABINETE) {

    // Creamos un grupo para guardar todas las piezas del gabinete
    const gabinete = new THREE.Group();

    // Calculamos las posiciones y medidas que vamos a utilizar
    const centroGabinete = Y_GABINETE + alto / 2;
    const mitadAncho = ancho / 2;
    const mitadFondo = fondo / 2;

    // Definimos los colores del gabinete
    const colorCuerpo = '#d9dde0';


    // Creamos el cuerpo principal del gabinete
    const cuerpo = caja(
        ancho,
        alto,
        FONDO,
        colorCuerpo,
        0,
        centroGabinete,
        0
    );

    gabinete.add(cuerpo);

    // Creamos las cuatro ruedas de la máquina
    // El diámetro de cada rueda es igual a ALTO_RUEDA
    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {

            const rueda = cilindro(
                ALTO_RUEDA / 2,
                ALTO_RUEDA / 2,
                0.06,
                '#2a2d30',
                x * (mitadAncho - 0.2),
                Y_PISO + ALTO_RUEDA / 2,
                z * (mitadFondo - 0.2)
            );

            // Giramos el cilindro para que quede de lado, como una rueda
            rueda.rotation.z = Math.PI / 2;

            gabinete.add(rueda);
        }
    }


    // Regresamos el grupo con todas las piezas del gabinete
    return gabinete;
}

export default GabineteR;
