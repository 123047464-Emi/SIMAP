
import * as THREE from 'three';
import VitrinaRetrabajo from './Piezas/VitrinaRetrabajo';
import GabineteR from './Piezas/GabineteR';
import GabineteControl from '../Maquinas/Piezas/GabineteControl';
import Boton from './Piezas/BotonEmergencia';
import EstructuraMetalica from './Piezas/EstructuraMetalica';
import Botonera from './Piezas/Botonera';
import TorreLuz, { type EstadoMaquina } from './Piezas/TorreLuz';
import PC from './Piezas/Pc';
import Elevador from './Elevador';

function Retrabajo(){

    const retrabajo= new THREE.Group();

    const torre=TorreLuz();
    //Agregamos la vitrina de retrabajo.
    const elevador = Elevador(2.3, 1, 2.7 );
    elevador.position.set(0, 0.1, -0.5)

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

    //Definimos posicion de la torre 
    torre.position.set(1,0.4,-2)
        //definimos estado de la torre
    let estado: EstadoMaquina= 'normal';
    
    retrabajo.userData.actualizar = (tiempoActual: number)=>{
        //Actualizamo la torre
        torre.userData.actualizar(estado, tiempoActual);
    }

    retrabajo.userData.animar = (tiempo: number) => {
        elevador.userData.animar(tiempo);
    }

    

    //Agregamos botonera a la maquina
    const botoncitos=Botonera(3);
    botoncitos.position.set(-0.8, 1, -2);
    botoncitos.rotation.y=-Math.PI/2

    //Agregamos pc
    const pcs= PC();
    pcs.position.set(0,2.5, -2.6);
    pcs.rotation.y= -Math.PI/3
    retrabajo.add(vitrina1, gabinete, elevador, controlGabinete, emergenciaBoton, gabinete2, metal, botoncitos, torre, pcs)
    //Agrgamos rueditas a la vitrina

    return retrabajo;
}

export default Retrabajo;