import * as THREE from 'three';

import {ALTO_RUEDA,caja,cilindro} from '../Piezas/Materiales';


// Medidas del rack de magazines
const ANCHO_RACK = 0.6;
const ALTO_RACK = 0.75;
const FONDO_RACK = 0.5;


// Función para crear un rack de magazines
function Rack() {

    // Creamos un grupo para guardar todas las piezas del rack
    const rack = new THREE.Group();

    // Definimos los colores del rack
    const azul = '#3fa9d8';
    const negro = '#17191b';


    // Creamos la base y la tapa del marco
    for (const y of [0.02, ALTO_RACK - 0.02]) {
        rack.add(caja(ANCHO_RACK, 0.04, FONDO_RACK, azul, 0, y, 0));
    }


    // Creamos los cuatro postes del marco
    // Utilizamos dos ciclos para colocar uno en cada esquina
    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {

            const poste = caja(
                0.04,
                ALTO_RACK,
                0.04,
                azul,
                x * (ANCHO_RACK / 2 - 0.02),
                ALTO_RACK / 2,
                z * (FONDO_RACK / 2 - 0.02)
            );

            rack.add(poste);
        }
    }


    // Creamos los magazines, uno sobre otro
    const niveles = 12;
    const espacio = (ALTO_RACK - 0.2) / (niveles - 1);

    for (let i = 0; i < niveles; i++) {

        const magazine = caja(
            ANCHO_RACK - 0.1,
            0.035,
            FONDO_RACK - 0.08,
            negro,
            0,
            0.1 + i * espacio,
            0
        );

        rack.add(magazine);
    }


    // Regresamos el grupo con todas las piezas del rack
    return rack;
}


// Función para crear un carro de alambre que transporta racks
// Recibe la cantidad de racks que lleva (1 o 2)
// El origen del grupo queda a nivel del piso
function CarroRack(cantidadRacks: number = 1) {

    // Creamos un grupo para guardar todas las piezas del carro
    const carro = new THREE.Group();

    // Definimos las medidas y el color del metal
    const ancho = 0.8;
    const fondo = 0.8;
    const alturaPostes = 1.1;
    const cromo = '#c8ccd0';

    // Alturas de las dos repisas
    const nivelInferior = 0.2;
    const nivelSuperior = 1.05;


    // Creamos los cuatro postes y las cuatro ruedas
    // Utilizamos dos ciclos para colocar uno en cada esquina
    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {

            // Poste de metal
            const poste = cilindro(
                0.02,
                0.02,
                alturaPostes,
                cromo,
                x * (ancho / 2 - 0.02),
                alturaPostes / 2,
                z * (fondo / 2 - 0.02),
                {
                    metalness: 0.8,
                    rugosidad: 0.3
                }
            );

            carro.add(poste);

            // Rueda del carro
            // El diámetro de cada rueda es igual a ALTO_RUEDA
            const rueda = cilindro(
                ALTO_RUEDA / 2,
                ALTO_RUEDA / 2,
                0.04,
                '#2a2d30',
                x * (ancho / 2 - 0.02),
                ALTO_RUEDA / 2,
                z * (fondo / 2 - 0.02)
            );

            // Giramos el cilindro para que quede de lado, como una rueda
            rueda.rotation.z = Math.PI / 2;

            carro.add(rueda);
        }
    }


    // Creamos las dos repisas
    for (const nivel of [nivelInferior, nivelSuperior]) {

        const repisa = caja(
            ancho,
            0.03,
            fondo,
            '#d5d9dc',
            0,
            nivel,
            0,
            {
                metalness: 0.7,
                rugosidad: 0.4
            }
        );

        carro.add(repisa);
    }


    // Colocamos los racks sobre las repisas
    // El primero va abajo y el segundo arriba
    const niveles = [nivelInferior, nivelSuperior];

    // Math.min evita que se pidan más racks de los que caben en el carro
    for (let i = 0; i < Math.min(cantidadRacks, niveles.length); i++) {

        const rack = Rack();

        // Sumamos la mitad del grosor de la repisa para que el rack quede apoyado encima
        rack.position.y = niveles[i] + 0.015;

        carro.add(rack);
    }


    // Regresamos el grupo con todo el carro
    return carro;
}

export default CarroRack;