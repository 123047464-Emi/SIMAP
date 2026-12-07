
import * as THREE from 'three';
import VitrinaRetrabajo from './Piezas/VitrinaRetrabajo';
import GabineteR from './Piezas/GabineteR';
import GabineteControl from '../Maquinas/Piezas/GabineteControl';
import Boton from './Piezas/BotonEmergencia';
import EstructuraMetalica from './Piezas/EstructuraMetalica';
import Botonera from './Piezas/Botonera';

function Retrabajo(){

    const retrabajo= new THREE.Group();

    //Agregamos la vitrina de retrabajo.
    const vitrina = VitrinaRetrabajo(2.3, 1, 2.5 );
    vitrina.position.set(0, -1.1, -0.5)

    const gabinete = GabineteR();
    gabinete.position.set(0, 0, -2);

    const vitrina1= VitrinaRetrabajo(2.4, 1.9, 0.4);
    vitrina1.position.set(0, 0, -2)

    const controlGabinete = GabineteControl(2, 2.3, 1);
    controlGabinete.position.set(0, 1.79, -0.5)

    const emergenciaBoton= Boton();
    emergenciaBoton.position.set(0, 2.6, 0.1);

    const gabinete2 = GabineteR(2.4, 2, 0.4); //ancho, fondo. alto
    gabinete2.position.set(0, 1.7, -2);

    const metal= EstructuraMetalica(1.9, 1.9, 2.5);
    metal.position.set(0.25, 0.9, -2)

    //Actualizamos la torre de luz
    retrabajo.userData.actualizar=(tiempoActual: number)=>{
        controlGabinete.userData.actualizar(tiempoActual);
    }

    //Agregamos botonera a la maquina
    const botoncitos=Botonera(3);
    botoncitos.position.set(-0.8, 1, -2);
    botoncitos.rotation.y=-Math.PI/2

    retrabajo.add(vitrina1, gabinete, vitrina, controlGabinete, emergenciaBoton, gabinete2, metal, botoncitos)
    //Agrgamos rueditas a la vitrina

    return retrabajo;
}

export default Retrabajo;