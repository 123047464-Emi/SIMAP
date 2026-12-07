import * as THREE from 'three';

import {
    Y_PISO,
    caja,
    cilindro
} from '../Piezas/Materiales';


// Función para crear una banda transportadora
// Recibe el largo de la banda (por defecto 6)
function Banda(largo = 4, direccion=1) {

    // Creamos un grupo para guardar todas las piezas de la banda
    const banda = new THREE.Group();

    // Colocamos la banda apoyada en el piso
    banda.position.set(0, Y_PISO, 0);

    // Definimos las medidas de la banda
    const ancho = 0.9;
    const alturaBanda = 1.5;

    // Definimos los colores
    const metal = '#b9bec3';
    const gris = '#8f969c';
    const colorBanda = '#2b2f33';


    // Creamos los dos rieles laterales que sostienen la banda
    for (const z of [-1, 1]) {

        const riel = caja(
            largo,
            0.12,
            0.08,
            metal,
            0,
            alturaBanda - 0.06,
            z * (ancho / 2),
            {
                metalness: 0.7,
                rugosidad: 0.4
            }
        );

        banda.add(riel);
    }


    // Creamos la superficie de la banda, por donde viajan las piezas
    const superficie = caja(
        largo,
        0.04,
        ancho - 0.08,
        colorBanda,
        0,
        alturaBanda - 0.02,
        0
    );

    banda.add(superficie);


    // Creamos los cuatro soportes (patas) de la banda
    // Utilizamos dos ciclos para colocar uno en cada esquina
    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {

            const pata = caja(
                0.08,
                alturaBanda - 0.12,
                0.08,
                gris,
                x * (largo / 2 - 0.15),
                (alturaBanda - 0.12) / 2,
                z * (ancho / 2)
            );

            banda.add(pata);
        }
    }


    // Creamos los rodillos de los extremos
    // Los giramos de lado para que queden atravesados
    for (const x of [-1, 1]) {

        const rodillo = cilindro(
            0.06,
            0.06,
            ancho,
            gris,
            x * (largo / 2),
            alturaBanda - 0.06,
            0,
            {
                metalness: 0.6
            }
        );

        rodillo.rotation.x = Math.PI / 2;

        banda.add(rodillo);
    }


    // Creamos las marcas de la banda
    // Al moverse, hacen que se note que la superficie avanza
    const espacioMarcas = 0.4;
    const cantidadMarcas = Math.floor(largo / espacioMarcas);

    const marcas: THREE.Mesh[] = [];

    for (let i = 0; i < cantidadMarcas; i++) {

        const marca = caja(
            0.04,
            0.006,
            ancho - 0.12,
            '#444a50',
            0,
            alturaBanda + 0.003,
            0
        );

        marcas.push(marca);
        banda.add(marca);
    }


    // Creamos las piezas que viajan sobre la banda
    const cantidadPiezas = 3;
    const espacioPiezas = largo / cantidadPiezas;

    const piezas: THREE.Group[] = [];

    for (let i = 0; i < cantidadPiezas; i++) {

        // Cada pieza es un grupo con un cuerpo y una tapa
        const pieza = new THREE.Group();

        const cuerpo = caja(0.3, 0.1, 0.22, '#e8eaec', 0, 0.05, 0);
        const tapa = caja(0.24, 0.02, 0.16, '#2f6fd0', 0, 0.11, 0);

        pieza.add(cuerpo, tapa);

        // La colocamos sobre la superficie de la banda
        pieza.position.y = alturaBanda;

        piezas.push(pieza);
        banda.add(pieza);
    }


    // Variables para controlar el movimiento de la banda
    let velocidad = 1;
    let tiempo = 0;
    let tiempoAnterior = 0;

    // Distancia que avanza la banda cada segundo
    const avance = 0.5;


    // Función para modificar la velocidad de movimiento
    // 0 = detenida, 1 = velocidad normal, 2 = doble velocidad
    banda.userData.fijarVelocidad = (nuevaVelocidad: number) => {

        velocidad = nuevaVelocidad;

    };


    // Función para actualizar el movimiento de la banda
    // Recibe el tiempo transcurrido en segundos
    banda.userData.actualizar = (tiempoActual: number) => {

        // Calculamos cuánto tiempo ha pasado desde la última actualización
        tiempo += (tiempoActual - tiempoAnterior) * velocidad;

        tiempoAnterior = tiempoActual;

        // Calculamos cuánto se ha desplazado la banda en total
        const desplazamiento = tiempo * avance;


        // Movemos las marcas hacia la derecha
        // El operador % hace que, al llegar al final, regresen al inicio
        // // Movemos las marcas hacia la dirección indicada
        marcas.forEach((marca, i) => {
        const posicion = ((i * espacioMarcas + desplazamiento * direccion) % largo + largo) % largo;
        marca.position.x = posicion - largo / 2;
        });


        // Movemos los paquetes hacia la dirección indicada
        piezas.forEach((pieza, i) => {

        const posicion =((i * espacioPiezas + desplazamiento * direccion) % largo + largo) % largo;
        pieza.position.x = posicion - largo / 2;
        });

    };


    // Regresamos el grupo con toda la banda y su movimiento
    return banda;
}

export default Banda;