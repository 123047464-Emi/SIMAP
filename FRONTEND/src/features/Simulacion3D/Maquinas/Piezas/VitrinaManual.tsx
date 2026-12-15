import * as THREE from 'three';

import {ANCHO,FONDO,ALTO_VITRINA,Y_VITRINA,caja} from '../Piezas/Materiales'


// Función para crear la estructura de la vitrina de retrabajo

function VitrinaManual(ancho: number = ANCHO, fondo: number = FONDO, alto: number = ALTO_VITRINA) {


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

            // Franja negra del poste
            const franjaFrontal = caja(
                0.03,
                alto,
                0.01,
                '#111214',
                posicionX,
                centroVitrina,
                posicionZ + z * (perfil / 2 + 0.002)
            );

            estructura.add(franjaFrontal);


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
    
    const manija = caja(0.05, 0.55,0.07,'#1b1d1f', 0.8, centroVitrina, mitadFondo + 0.03);
    estructura.add(manija);

    const bisagra = caja(0.07, 0.18, 0.05, '#aeb4b9', -1, centroVitrina, mitadFondo + 0.04, {metalness: 0.8, rugosidad: 0.35 } );

    estructura.add(bisagra);

    // Creamos la puerta frontal y los vidrios fijos
    // La opacidad permite que podamos ver el interior de la máquina
    const vidrio = { opacidad: 0.16 };

    const altoVidrio = alto - 0.3;
    const anchoVidrio = ancho - 2 * perfil - 0.02;
    const fondoVidrio = fondo - 2 * perfil - 0.02;

    // Una sola puerta frontal, ajustada al espacio entre los postes
    const puerta = caja(
        anchoVidrio,
        altoVidrio,
        0.02,
        '#bfe3ef',
        0,
        centroVitrina,
        mitadFondo - perfil - 0.01,
        vidrio
    );

    estructura.add(puerta);

    // Vidrios laterales ajustados al fondo recibido
    for (const x of [-1, 1]) {
        const vidrioLateral = caja(
            0.02,
            altoVidrio,
            fondoVidrio,
            aluminio,
            x * (mitadAncho - perfil - 0.01),
            centroVitrina,
            0,
        
        );

        estructura.add(vidrioLateral);
    }

    const TapaTrasera = caja(
        anchoVidrio,
        altoVidrio,
        0.02,
        aluminio,
        0,
        centroVitrina,
        -mitadFondo + perfil + 0.01,
    );

    estructura.add(TapaTrasera);


    // Creamos la iluminación interior de la vitrina

    const luzInterior = caja(
        ancho - 0.5,
        0.03,
        0.25,
        '#ff0000',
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

export default VitrinaManual;