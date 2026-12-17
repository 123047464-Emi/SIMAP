import * as THREE from 'three';

import {FONDO, Y_PISO, Y_VITRINA, ALTO_VITRINA, Y_TECHO, caja } from '../Piezas/Materiales';

// Función para crear la estructura exterior en forma de T
// La barra va al frente (+z) y el tronco va detrás, centrado
// El frente de la barra queda abierto porque se pega con otra máquina
function EstructuraT(anchoBarra: number = 5, anchoTronco: number = 2.5, anchoTunel: number = 1.2) {

    // Creamos un grupo para guardar todas las piezas
    const estructura = new THREE.Group();

    // Colores y medidas que vamos a utilizar
    const aluminio = '#e8eaec';
    const negro = '#111214';
    const perfil = 0.12;
    const mitadFondo = FONDO / 2;
    const centroVitrina = Y_VITRINA + ALTO_VITRINA / 2;
    const altoVidrio = ALTO_VITRINA - 0.3;
    const altoBase = Y_VITRINA - Y_PISO;
    const yBase = Y_PISO + altoBase / 2;

    // El tronco queda pegado detrás de la barra
    const zTronco = -FONDO;


    const secciones = [
        { ancho: anchoBarra, z: 0 },
        { ancho: anchoTronco, z: zTronco }
    ];

    for (const seccion of secciones) {

        const anchoBloque = (seccion.ancho - anchoTunel) / 2;

        for (const lado of [-1, 1]) {

            const x = lado * (anchoTunel / 2 + anchoBloque / 2);

            estructura.add(caja(anchoBloque, altoBase, FONDO, aluminio, x, yBase, seccion.z));
        }
    }

    const a = anchoBarra / 2 - perfil / 2;
    const t = anchoTronco / 2 - perfil / 2;
    const zFrente = mitadFondo - perfil / 2;
    const zUnion = -mitadFondo + perfil / 2;
    const zFinal = zTronco - mitadFondo + perfil / 2;

    const puntos = [
        { x: -a, z: zFrente, sx: -1, sz: 1 },
        { x: -a, z: zUnion, sx: -1, sz: -1 },
        { x: -t, z: zUnion, sx: -1, sz: -1 },
        { x: -t, z: zFinal, sx: -1, sz: -1 },
        { x: t, z: zFinal, sx: 1, sz: -1 },
        { x: t, z: zUnion, sx: 1, sz: -1 },
        { x: a, z: zUnion, sx: 1, sz: -1 },
        { x: a, z: zFrente, sx: 1, sz: 1 }
    ];


    // Postes de las esquinas con sus franjas negras
    for (const p of puntos) {

        estructura.add(caja(perfil, ALTO_VITRINA, perfil, aluminio, p.x, centroVitrina, p.z));

        estructura.add(caja(0.03, ALTO_VITRINA, 0.01, negro, p.x, centroVitrina, p.z + p.sz * (perfil / 2 + 0.002)));
        estructura.add(caja(0.01, ALTO_VITRINA, 0.03, negro, p.x + p.sx * (perfil / 2 + 0.002), centroVitrina, p.z));
    }


    // Función para medir un tramo entre dos puntos (todos van derechos, en x o en z)
    const largo = (p1: { x: number; z: number }, p2: { x: number; z: number }) => ({
        dx: Math.abs(p2.x - p1.x),
        dz: Math.abs(p2.z - p1.z),
        cx: (p1.x + p2.x) / 2,
        cz: (p1.z + p2.z) / 2
    });


    // Barras de arriba y de abajo en todo el contorno (el frente también lleva barra)
    for (const y of [Y_VITRINA + 0.08, Y_TECHO - 0.08]) {

        for (let i = 0; i < puntos.length; i++) {

            const tramo = largo(puntos[i], puntos[(i + 1) % puntos.length]);

            estructura.add(caja(tramo.dx || perfil, 0.1, tramo.dz || perfil, aluminio, tramo.cx, y, tramo.cz));
        }
    }


    // Vidrios: todo el contorno menos el frente (el último tramo)
    const vidrio = { opacidad: 0.16 };

    for (let i = 0; i < puntos.length - 1; i++) {

        const tramo = largo(puntos[i], puntos[i + 1]);

        estructura.add(caja(tramo.dx || 0.02, altoVidrio, tramo.dz || 0.02, '#bfe3ef', tramo.cx, centroVitrina, tramo.cz, vidrio));
    }


    // Piso interior oscuro y tapa de arriba (una por cada sección de la T)
    for (const seccion of secciones) {

        estructura.add(caja(seccion.ancho - 0.1, 0.04, FONDO - 0.1, '#2b2f33', 0, Y_VITRINA + 0.02, seccion.z));
        estructura.add(caja(seccion.ancho, 0.06, FONDO, aluminio, 0, Y_TECHO + 0.03, seccion.z));

        // Luz interior
        estructura.add(caja(seccion.ancho - 0.5, 0.03, 0.25, '#ffffff', 0, Y_TECHO - 0.06, seccion.z, { emisivo: '#ffffff' }));
    }

    //Creamos la tapa delantera
    const TapaTrasera = caja(
        2.5,
        altoVidrio+0.05,
        0.02,
        aluminio,
        0,
        centroVitrina,
        -mitadFondo + perfil - 2,
    );

    estructura.add(TapaTrasera)

    // Regresamos el grupo con toda la estructura
    return estructura;
}

export default EstructuraT;