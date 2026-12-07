import {cilindro,  Y_VITRINA, caja} from './Materiales';
import * as THREE from 'three';

function BrazoRobot(escala=1){ //EScala nos sirve para darle otro tamaño a nuestro brazo robot en otro archivo
    //creamos un propo, para reunir todas las piezas
    const robot=new THREE.Group();

    //Agregamos escala para que se pueda modificar su tamaño
    robot.scale.setScalar(escala)
    //calculamos la altura de la vitrina
    const alturaVitrina=Y_VITRINA+0.04;

    //Colocamos el robot en su pocision
    robot.position.set(0.5, alturaVitrina, -0.1);
    //Definimos los colores del robot
    const naranja='#F23F1F';
    const negro='#000000';
    const gris='#6e6e6e';

    //Cilindro de una articulación
    function crearArticulacion(radio:number){
        const articulacion=cilindro(
            radio,
            radio,
            0.22,
            naranja,
            0,
            0,
            0,
            {
                metalness:0.3
            }
        );

        // Giramos el cilindro de lado para que parezca el pasador de la articulación
        articulacion.rotation.x=Math.PI/2;

        return articulacion;
    }

    //Base fija del robot
    const plataforma=cilindro(0.3,0.3, 1, gris, 0, 0.05, 0, {metalness:0.6});
    //Revisar: el radio inferior es -1 (negativo), se dejó igual para no cambiar el aspecto del robot
    const base=cilindro(0.22,-1,0.2, negro, 0,0.2,0);

    robot.add(plataforma,base);

    //Creamos el torso del robot
    const torso = new THREE.Group();
    torso.position.set(0,0.3,0);

    const cuerpoTorso=caja(0.3, 0.4, 0.28, naranja, 0, 0.15,0);
    torso.add(cuerpoTorso);

    // Agregamos el torso al robot (sin esta línea solo se ve la base)
    robot.add(torso);

    //Creamos el brazo inferior
    const brazoInferior=new THREE.Group();
    brazoInferior.position.set(0,0.3,0);

    const cuerpoBrazo=caja(0.16, 0.8, 0.16, naranja, 0,0.4,0);
    brazoInferior.add(crearArticulacion(0.11), cuerpoBrazo);

    torso.add(brazoInferior);

    //Creamos el antebrazo
    const antebrazo=new THREE.Group();
    antebrazo.position.set(0,0.8,0);

    const cuerpoAntebrazo=caja(0.13, 0.6, 0.13, naranja, 0, 0.3, 0);
    antebrazo.add(crearArticulacion(0.09), cuerpoAntebrazo);

    brazoInferior.add(antebrazo);

    //Creamos la muñeca
    const muñeca= new THREE.Group();
    muñeca.position.set(0,0.6,0);

    const cuerpoMuñeca=cilindro(0.06, 0.04, 0.18, negro, 0, 0.09, 0, {metalness: 0.6});
    muñeca.add(cuerpoMuñeca);

    antebrazo.add(muñeca);

    //Creamos la pinza del brazo
    const pinza=new THREE.Group();
    pinza.position.set(0,0.18, 0);

    const soporte=caja(0.1, 0.06, 0.1, gris, 0, 0.03, 0, { metalness: 0.6 });
    const dedoIzquierdo=caja(0.02, 0.12, 0.04, '#d6d9dc', -0.035, 0.12, 0, { metalness: 0.8 })
    const dedoDerecho=caja(0.02, 0.12, 0.04, '#d6d9dc', 0.035, 0.12, 0, { metalness: 0.8 });

    pinza.add(soporte, dedoIzquierdo, dedoDerecho);

    muñeca.add(pinza);

    //Variables para controlar el movimiento
    let velocidad=3;
    let tiempo=0;
    let tiempoAnterior=0;

    // Función para modificar la velocidad de movimiento
    // 0 = detenido, 1 = velocidad normal, 2 = doble velocidad
    robot.userData.fijarVelocidad = (nuevaVelocidad: number) => {

        velocidad = nuevaVelocidad;

    };

    // Función para actualizar el movimiento del robot
    // Recibe el tiempo transcurrido en segundos
    robot.userData.actualizar = (tiempoActual: number) => {

        // Calculamos cuánto tiempo ha pasado desde la última actualización
        tiempo += (tiempoActual - tiempoAnterior) * velocidad;

        tiempoAnterior = tiempoActual;


        // El torso gira de un lado a otro
        torso.rotation.y = Math.sin(tiempo * 0.6) * 0.8;

        // El brazo inferior se inclina hacia adelante y hacia atrás
        brazoInferior.rotation.z = -0.4 + Math.sin(tiempo * 0.9) * 0.25;

        // El codo se dobla y se estira
        antebrazo.rotation.z = 1.7 + Math.sin(tiempo * 0.9 + 1) * 0.3;

        // La muñeca ajusta la inclinación de la herramienta
        muñeca.rotation.z = Math.sin(tiempo * 1.5) * 0.4;

        // La herramienta gira sobre sí misma
        pinza.rotation.y = Math.sin(tiempo * 1.2) * 1.2;

    };

    return robot;
}

export default BrazoRobot;