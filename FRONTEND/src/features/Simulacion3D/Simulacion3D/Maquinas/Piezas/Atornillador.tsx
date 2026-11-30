
import * as THREE from 'three';

import {
    ANCHO,
    Y_VITRINA,
    Y_TECHO,
    caja,
    cilindro
} from '../Piezas/Materiales';


// Función para crear el mecanismo de atornillado que va dentro de la vitrina
function Atornillado() {

    // Creamos un grupo para guardar todas las piezas del mecanismo
    const atornillado = new THREE.Group();

    // Calculamos las alturas que vamos a utilizar
    // 0.04 es el grosor del piso interior de la vitrina
    const alturaPiso = Y_VITRINA + 0.04;
    const altoMesa = 0.1;
    const alturaMesa = alturaPiso + altoMesa;
    const alturaRiel = Y_TECHO - 0.45;

    // Definimos la posición de trabajo (hacia el fondo de la vitrina)
    const posicionZ = -0.1;


    // Creamos la mesa de trabajo, donde se colocan las piezas a atornillar
    const mesa = caja(
        2.0,
        altoMesa,
        1.1,
        '#d9dde0',
        0,
        alturaPiso + altoMesa / 2,
        posicionZ
    );

    atornillado.add(mesa);


    // Creamos la placa metálica que cubre la mesa
    const placa = caja(
        2.0,
        0.04,
        1.1,
        '#9aa1a6',
        0,
        alturaMesa + 0.02,
        posicionZ,
        {
            metalness: 0.6,
            rugosidad: 0.4
        }
    );

    atornillado.add(placa);


    // Función para crear cada nido donde se coloca la pieza
    // Recibe su posición horizontal
    function crearNido(posicionX: number) {

        // Creamos un grupo para reunir las piezas del nido
        const nido = new THREE.Group();

        // Colocamos el nido sobre la placa de la mesa
        nido.position.set(posicionX, alturaMesa + 0.04, posicionZ);


        // Creamos el cuerpo del nido
        const cuerpo = caja(0.7, 0.2, 0.5, '#e8eaec', 0, 0.1, 0);

        nido.add(cuerpo);


        // Creamos la superficie oscura donde descansa la pieza
        const hueco = caja(0.6, 0.02, 0.4, '#2b2f33', 0, 0.205, 0);

        nido.add(hueco);


        // Creamos los cuatro tornillos de la pieza
        // Utilizamos dos ciclos para colocar uno en cada esquina
        for (const x of [-1, 1]) {
            for (const z of [-1, 1]) {

                const tornillo = cilindro(
                    0.02,
                    0.02,
                    0.05,
                    '#d6d9dc',
                    x * 0.2,
                    0.235,
                    z * 0.12,
                    {
                        metalness: 0.8
                    }
                );

                nido.add(tornillo);
            }
        }


        // Regresamos el grupo con todas las piezas del nido
        return nido;
    }


    // Creamos un nido en cada lado de la mesa
    const nidoIzquierdo = crearNido(-0.55);
    const nidoDerecho = crearNido(0.55);

    atornillado.add(nidoIzquierdo, nidoDerecho);


    // Creamos el riel horizontal por donde se desplaza el atornillador
    const riel = caja(
        ANCHO - 0.4,
        0.12,
        0.14,
        '#b9bec3',
        0,
        alturaRiel,
        posicionZ,
        {
            metalness: 0.7,
            rugosidad: 0.4
        }
    );

    atornillado.add(riel);


    // Creamos el cabezal que se desplaza de izquierda a derecha sobre el riel
    const cabezal = new THREE.Group();

    // Creamos el carro que se mueve sobre el riel
    const carro = caja(
        0.34,
        0.16,
        0.24,
        '#8f969c',
        0,
        alturaRiel,
        posicionZ,
        {
            metalness: 0.6
        }
    );

    cabezal.add(carro);


    // Creamos el grupo que sube y baja, con las piezas del atornillador
    const bajada = new THREE.Group();

    // Creamos el adaptador que une el carro con el motor
    const adaptador = cilindro(
        0.09,
        0.09,
        0.3,
        '#a9afb4',
        0,
        alturaRiel - 0.2,
        posicionZ,
        {
            metalness: 0.7
        }
    );

    // Creamos el motor del atornillador
    const motor = cilindro(
        0.11,
        0.11,
        0.5,
        '#2f3338',
        0,
        alturaRiel - 0.6,
        posicionZ,
        {
            metalness: 0.5,
            rugosidad: 0.5
        }
    );

    // Creamos la punta que sostiene la broca
    const punta = cilindro(
        0.05,
        0.03,
        0.15,
        '#8f969c',
        0,
        alturaRiel - 0.925,
        posicionZ,
        {
            metalness: 0.7
        }
    );

    bajada.add(adaptador, motor, punta);


    // Creamos la broca que gira para apretar los tornillos
    // Es cuadrada para que se note cuando gira
    const broca = caja(
        0.03,
        0.2,
        0.03,
        '#d6d9dc',
        0,
        alturaRiel - 1.09,
        posicionZ,
        {
            metalness: 0.9
        }
    );

    bajada.add(broca);

    cabezal.add(bajada);

    atornillado.add(cabezal);


    // Variables para controlar el movimiento del mecanismo
    let velocidad = 1;
    let tiempo = 0;
    let tiempoAnterior = 0;
    let giro = 0;


    // Función para modificar la velocidad de movimiento
    // 0 = detenido, 1 = velocidad normal, 2 = doble velocidad
    atornillado.userData.fijarVelocidad = (nuevaVelocidad: number) => {

        velocidad = nuevaVelocidad;

    };


    // Función para actualizar el movimiento del mecanismo
    // Recibe el tiempo transcurrido en segundos
    atornillado.userData.actualizar = (tiempoActual: number) => {

        // Calculamos cuánto tiempo ha pasado desde la última actualización
        const diferencia = (tiempoActual - tiempoAnterior) * velocidad;

        tiempo += diferencia;
        tiempoAnterior = tiempoActual;


        // Movemos el cabezal de un nido al otro
        // fase va de -1 (nido izquierdo) a 1 (nido derecho)
        const fase = Math.sin(tiempo * 0.6);

        cabezal.position.x = fase * 0.55;


        // Calculamos cuánto debe bajar el atornillador
        // Solo baja cuando está cerca de un nido (fase cercana a -1 o a 1)
        // descenso va de 0 (arriba) a 1 (abajo)
        const descenso = Math.max(0, Math.abs(fase) - 0.85) / 0.15;

        bajada.position.y = -descenso * 0.12;


        // La broca solo gira mientras está atornillando
        giro += diferencia * 30 * descenso;

        broca.rotation.y = giro;

    };


    // Regresamos el grupo con todo el mecanismo y su movimiento
    return atornillado;
}

export default Atornillado;