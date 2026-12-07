import * as THREE from 'three';
import {caja, cilindro} from './Materiales';

function Botonera(escala=1){

    const Botones = new THREE.Group();

    Botones.scale.setScalar(escala);

    //Creamos medidas y colores a usar
    const ancho= 0.6;
    const alto= 0.16;
    const fondo=0.3;

    const crema = '#e6e3d8';
    const cremaOscuro = '#d6d3c8';
    const gris = '#8f969c';
    const blanco = '#ffffff';
    const rojo = '#d71f1f';
    const verde = '#1fa03a';
    const amarillo = '#e6c300';

    //Creamos el cuerpo
    const cuerpo= caja(ancho, alto, fondo, crema, 0, alto/2, 0);
    Botones.add(cuerpo);

    //Creamos el grupo de botones
    const panel = new THREE.Group();

    panel.position.set(0, alto+0.01, 0);
    panel.rotation.x=0.2; //Inclinacion

    const tableroBotones = caja(ancho - 0.04, 0.02, fondo -0.06, cremaOscuro, 0,0,0);
    panel.add(tableroBotones);

    //Creamos los botones pequeños
    const botonesPequenos=[
        {color: verde, x: -0.08},
        {color: blanco, x: 0.1},
        {color: rojo, x: 0.01}
    ];

    for (const datos of botonesPequenos){
        const boton = cilindro( 0.025, 0.025, 0.03, datos.color, datos.x, 0.02, -0.02, {rugosidad: 0.3});
        panel.add(boton);
    }

    //Creamos el boton grande negro con su anillo
    const anillo= cilindro(0.075, 0.075, 0.01, gris, -0.2, 0.015, 0, {metalness: 0.6});
    const perilla= cilindro(0.06, 0.06, 0.045, rojo, -0.2, 0.035, 0, {rugosidad: 0.3});
    panel.add(anillo, perilla);

    //Creamos la etiqueta amarilla
    const etiquetaAmarilla= caja(0.1, 0.012, 0.07, amarillo, -0.22, 0.016, 0.08);
    panel.add(etiquetaAmarilla);

    Botones.add(panel);


    return Botones;
}

export default Botonera;