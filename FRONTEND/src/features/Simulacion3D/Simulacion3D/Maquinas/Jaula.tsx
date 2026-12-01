import * as THREE from 'three';
import {caja, Y_PISO} from './Piezas/Materiales';


// Función para crear la textura de la malla
// Dibujamos una cuadrícula de líneas delgadas sobre un fondo transparente
function crearTexturaMalla() {

    // Creamos un lienzo pequeño, que se repetirá muchas veces
    const lienzo = document.createElement('canvas');
    lienzo.width = 64;
    lienzo.height = 64;

    const contexto = lienzo.getContext('2d')!;

    // Dibujamos solo las líneas, el resto queda transparente
    contexto.strokeStyle = '#b9bec3';
    contexto.lineWidth = 10;
    contexto.strokeRect(0, 0, lienzo.width, lienzo.height);

    // Convertimos el lienzo en una textura de Three.js
    const textura = new THREE.CanvasTexture(lienzo);
    textura.colorSpace = THREE.SRGBColorSpace;

    // Indicamos que la textura se repita en lugar de estirarse
    textura.wrapS = THREE.RepeatWrapping;
    textura.wrapT = THREE.RepeatWrapping;

    return textura;
}


// Función para crear una cerca de seguridad con malla y panel cerrado
// Recibe el ancho, el fondo y el alto de la cerca
function Cerca(ancho = 8, fondo = 6, alto = 7.2) { //ancho= 4, fondo = 3, alto = 2.2

    // Creamos un grupo para guardar todas las piezas de la cerca
    const cerca = new THREE.Group();

    // Colocamos la cerca apoyada en el piso
    cerca.position.set(0, Y_PISO, 0);

    // Definimos las medidas y los colores
    const altoInferior = 0.9;
    const grosorPerfil = 0.06;
    const aluminio = '#e8eaec';

    // Tamaño de cada cuadro de la malla
    const tamanoCuadro = 0.1;

    // Creamos la textura una sola vez y la reutilizamos en todas las paredes
    const texturaBase = crearTexturaMalla();


    // Función para crear una pared de la cerca
    // Recibe el largo de la pared
    function ParedMaya(largo: number) {

        // Creamos un grupo para reunir las piezas de la pared
        const pared = new THREE.Group();


        // Creamos los postes verticales
        // Colocamos uno cada 1.5 de distancia, como mínimo en los dos extremos
        const divisiones = Math.max(1, Math.round(largo / 1.5));

        for (let i = 0; i <= divisiones; i++) {
            const poste = caja(grosorPerfil, alto, grosorPerfil, aluminio, -largo / 2 + (largo / divisiones) * i, alto / 2, 0);
            pared.add(poste);
        }


        // Creamos los tres rieles horizontales: abajo, en medio y arriba
        for (const alturaRiel of [0.03, altoInferior, alto - 0.03]) {
            const riel = caja(largo,0.06,grosorPerfil, aluminio, 0, alturaRiel,0 );
            pared.add(riel);
        }

        //Creamos el panel inferior cerrado
        const panelInferior = caja(largo, altoInferior - 0.06, 0.03, '#1b1d1f', 0, altoInferior / 2, 0);
        pared.add(panelInferior);


        // Creamos el panel superior de malla
        const altoMalla = alto - altoInferior - 0.06;

        // Clonamos la textura para poder repetirla según el tamaño de esta pared
        const textura = texturaBase.clone();
        textura.needsUpdate = true;
        textura.repeat.set(largo / tamanoCuadro, altoMalla / tamanoCuadro);

        // transparent permite ver a través de los huecos de la malla
        // depthWrite en false evita que la malla tape lo que está detrás
        const materialMalla = new THREE.MeshStandardMaterial({
            map: textura,
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            metalness: 0.6,
            roughness: 0.5
        });

        const malla= new THREE.Mesh(new THREE.PlaneGeometry(largo, altoMalla), materialMalla);

        malla.position.set(0, altoInferior + altoMalla / 2 + 0.03, 0);

        pared.add(malla);


        // Regresamos el grupo con todas las piezas de la pared
        return pared;
    }

    //Creamos las cuatro paredes de la cerca
    const paredfrente= ParedMaya(ancho);
    const paredAtras=ParedMaya(ancho);
    const paredIzquierda=ParedMaya(fondo);
    const paredDerecha=ParedMaya(fondo);

    //Calculamos la posicion ddde la pared para que quede una a lado de la otra
    paredfrente.position.set(0, 0, fondo / 2);
    paredAtras.position.set(0,0,-fondo/2);
    paredIzquierda.position.set(-ancho/2,0,0);
    paredIzquierda.rotation.y=Math.PI/2;
    paredDerecha.position.set(ancho/2,0,0);
    paredDerecha.rotation.y=Math.PI/2;  
    cerca.add(paredfrente, paredAtras, paredIzquierda, paredDerecha);
    // Regresamos el grupo con toda la cerca
    return cerca;
}

export default Cerca;