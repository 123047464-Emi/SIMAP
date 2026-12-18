import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';
import EstructuraMetalica from './Piezas/EstructuraMetalica';
import GabineteControl from './Piezas/GabineteControl';
import Botonera from './Piezas/Botonera';
import GabineteLiso from './Piezas/GabineteLizo';
import Caja from './Piezas/Caja';
import Lampara from './Piezas/Lampara';
import VitrinaManual from './Piezas/VitrinaManual';
import PC from './Piezas/Pc';
//import { caja } from './Piezas/Materiales';

function EnsambleManual2() {

    const maquina = new THREE.Group();
    maquina.add(Gabinete(10));

    //Agregamos estructura metalica
    const metal= EstructuraMetalica(4.1, 1, 1.5); //ANHCO, FONDO, ALTP
    metal.position.set(3, 0, -0.5)

    //Agregamos gabinetes
    const gabineteEtiquetas=GabineteControl(2, 2.5, 1); //ALTO, ANCHO, FONDO
    gabineteEtiquetas.position.set(3.8,1.9,-0.5);

    //Agregamos botones
    const botones=Botonera(2.8);
    botones.position.set(-0.2, 0.3, 0.3)

    //Agregamos gabinete liso
    const liso=GabineteLiso(2, 1.5, 1);
    liso.position.set(1.7,1.9,-0.5)

    //Agregamos estructura metalica
    const metal2= EstructuraMetalica(2, 1, 2); //ANHCO, FONDO, ALTP
    metal2.position.set(-2.7, 0, -0.5)

    //Agregamos las cajas
    const cajaNegra=Caja(1.8,0.6, 0.8);
    cajaNegra.position.set(2.1, 0.7, 0);
    cajaNegra.rotation.y=Math.PI/2;
    cajaNegra.rotation.x=Math.PI/6;

    const cajaNegra2=Caja(1.8, 0.6, 0.9); //ancho, alto, fondo
    cajaNegra2.position.set(3.1, 0.7, 0);
    cajaNegra2.rotation.y=Math.PI/2;
    cajaNegra2.rotation.x=Math.PI/6;

    const cajaNegra3=Caja(1.6 ,0.6, 0.9);
    cajaNegra3.position.set(4, 1.1, -1);
    cajaNegra3.rotation.y=-Math.PI;
    cajaNegra3.rotation.x=Math.PI/6;

    const cajaNegra4=Caja(1.6,0.6, 0.9);
    cajaNegra4.position.set(4, 0.7, 0);
    cajaNegra4.rotation.y=-Math.PI;
    cajaNegra4.rotation.x=Math.PI/6;

    const cajaNegra5=Caja(1.6,0.6, 0.9);
    cajaNegra5.position.set(-2.7, 0.75, 0);
    cajaNegra5.rotation.y=-Math.PI;
    cajaNegra5.rotation.x=Math.PI/6;

    const cajaNegraRecta=Caja(1.6, 0.9, 0.9);
    cajaNegraRecta.position.set(-2.7, 0.5, -1);
    cajaNegraRecta.rotation.y=-Math.PI;

    const lamp=Lampara(2.4);
    lamp.position.set(-0.3, 4, -0.5);

    const vitrina=VitrinaManual(2, 1, 1.5); // ancho, fondo, alto
    vitrina.position.set(-2.7, 2, -0.5)

    //Agregamos pc
    const pc=PC(1, 1.5);
    pc.position.set(-0.2, 2, -0.7);
    pc.rotation.x=-Math.PI/12

    const pc1=PC(1, 1.5);
    pc1.position.set(-4.5, 2, 0.5)
    pc1.rotation.y=Math.PI/6

    //const bandas= caja(1.8, 1, 2, '#c9ced2')
    //bandas.position.set(-5.9,  -0.4, 0)

    maquina.add(metal, gabineteEtiquetas,botones, liso, metal2,cajaNegra, cajaNegra2, cajaNegra3, cajaNegra4, cajaNegra5, 
        cajaNegraRecta, lamp, vitrina, pc, pc1);
    return maquina;
}

export default EnsambleManual2;