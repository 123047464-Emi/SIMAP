import * as THREE from 'three';

import {ANCHO,FONDO,ALTO_VITRINA,Y_VITRINA,caja} from '../Piezas/Materiales'


// Función para crear la estructura de la vitrina de retrabajo

function VitrinaRetrabajo(ancho: number = ANCHO, fondo: number = FONDO, alto: number = ALTO_VITRINA) {


    // Creamos un grupo para guardar todas las piezas de la estructura

    const estructura = new THREE.Group();


    // Calculamos las posiciones y medidas que vamos a utilizar

    const techo = Y_VITRINA + alto;

    const centroVitrina = Y_VITRINA + alto / 2;

    const mitadAncho = ancho / 2;

    const mitadFondo = fondo / 2;


    // Definimos el grosor y color de los perfiles

    const perfil = 0.12;

    const aluminio = '#e8eaec';


    // Creamos el piso interior de la vitrina

    const pisoInterior = caja(
        ancho - 0.1,
        0.04,
        fondo - 0.1,
        '#2b2f33',
        0,
        Y_VITRINA + 0.02,
        0
    );

    estructura.add(pisoInterior);


    // Creamos la tapa superior de la vitrina

    const tapaSuperior = caja(
        ancho,
        0.06,
        fondo,
        aluminio,
        0,
        techo + 0.03,
        0
    );

    estructura.add(tapaSuperior);


    // Creamos los cuatro postes de las esquinas

    // Utilizamos dos ciclos para colocar uno en cada esquina

    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {

            const posicionX = x * (mitadAncho - perfil / 2);

            const posicionZ = z * (mitadFondo - perfil / 2);


            // Poste de aluminio

            const poste = caja(
                perfil,
                alto,
                perfil,
                aluminio,
                posicionX,
                centroVitrina,
                posicionZ
            );

            estructura.add(poste);


            // Segunda franja negra del poste

            const franjaLateral = caja(
                0.01,
                alto,
                0.03,
                '#111214',
                posicionX + x * (perfil / 2 + 0.002),
                centroVitrina,
                posicionZ
            );

            estructura.add(franjaLateral);

        }
    }


    // Creamos las barras superiores e inferiores de la vitrina

    for (const posicionY of [Y_VITRINA + 0.08, techo - 0.08]) {


        // Barras del frente y de la parte trasera

        for (const z of [-1, 1]) {

            const barra = caja(
                ancho,
                0.1,
                perfil,
                aluminio,
                0,
                posicionY,
                z * (mitadFondo - perfil / 2)
            );

            estructura.add(barra);

        }


        // Barras de los costados

        for (const x of [-1, 1]) {

            const barra = caja(
                perfil,
                0.1,
                fondo,
                aluminio,
                x * (mitadAncho - perfil / 2),
                posicionY,
                0
            );

            estructura.add(barra);

        }
    }


    // Creamos los vidrios de los costados

    // La opacidad permite que podamos ver el interior de la máquina

    const vidrio = { opacidad: 0.16 };

    const altoVidrio = alto - 0.3;


    for (const x of [-1, 1]) {

        // Vidrios de los costados

        const vidrioLateral = caja(
            0.02,
            altoVidrio,
            fondo - 0.3,
            '#bfe3ef',
            x * (mitadAncho - 0.03),
            centroVitrina,
            0,
            vidrio
        );

        estructura.add(vidrioLateral);

    }


    // Creamos el fondo opaco de la vitrina

    // Esto ayuda a darle profundidad al interior de la máquina

    const VidrioTrasero = caja(
        ancho - 0.2,
        altoVidrio,
        0.02,
        '#bfe3ef',
        0,
        centroVitrina,
        -mitadFondo + 0.3,
        vidrio
    );

    estructura.add(VidrioTrasero);

    // Creamos la iluminación interior de la vitrina

    const luzInterior = caja(
        ancho - 0.5,
        0.03,
        0.25,
        '#ffffff',
        0,
        techo - 0.06,
        0,
        {
            emisivo: '#ffffff'
        }
    );

    estructura.add(luzInterior);


    // Regresamos el grupo con todas las piezas de la estructura

    return estructura;

}

export default VitrinaRetrabajo;