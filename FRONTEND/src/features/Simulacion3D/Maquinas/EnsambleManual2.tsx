import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';
import EstructuraMetalica from './Piezas/EstructuraMetalica';
import GabineteControl from './Piezas/GabineteControl';
import Botonera from './Piezas/Botonera';
import GabineteLiso from './Piezas/GabineteLizo';
import Caja from './Piezas/Caja';


function EnsambleManual2(ancho = 5) {

    const maquina = new THREE.Group();
    maquina.add(Gabinete(ancho));

    //Agregamos estructura metalica
    const metal= EstructuraMetalica(4.1, 1, 1.5); //ANHCO, FONDO, ALTP
    metal.position.set(1.9, 0, -0.5)

    //Agregamos gabinetes
    const gabineteEtiquetas=GabineteControl(2, 2.5, 1); //ALTO, ANCHO, FONDO
    gabineteEtiquetas.position.set(2.7,1.9,-0.5);

    //Agregamos botones
    const botones=Botonera(2.8);
    botones.position.set(-1.1, 0.3, 0.3)

    //Agregamos gabinete liso
    const liso=GabineteLiso(2, 1.5, 1);
    liso.position.set(0.65,1.9,-0.5)

    //Agregamos estructura metalica
    const metal2= EstructuraMetalica(2, 1, 1.5); //ANHCO, FONDO, ALTP
    metal2.position.set(-3, 0, -0.5)

    //Agregamos las cajas
    const cajaNegra=Caja(1.8,0.6, 0.8);
    cajaNegra.position.set(1, 0.7, 0);
    cajaNegra.rotation.y=Math.PI/2;
    cajaNegra.rotation.x=Math.PI/6;

    const cajaNegra2=Caja(1.8, 0.6, 0.9); //ancho, alto, fondo
    cajaNegra2.position.set(2, 0.7, 0);
    cajaNegra2.rotation.y=Math.PI/2;
    cajaNegra2.rotation.x=Math.PI/6;

    const cajaNegra3=Caja(1.6 ,0.6, 0.9);
    cajaNegra3.position.set(3, 1.1, -1);
    cajaNegra3.rotation.y=-Math.PI;
    cajaNegra3.rotation.x=Math.PI/6;

    const cajaNegra4=Caja(1.6,0.6, 0.9);
    cajaNegra4.position.set(3, 0.7, 0);
    cajaNegra4.rotation.y=-Math.PI;
    cajaNegra4.rotation.x=Math.PI/6;

    const cajaNegra5=Caja(1.6,0.6, 0.9);
    cajaNegra5.position.set(-3, 0.75, 0);
    cajaNegra5.rotation.y=-Math.PI;
    cajaNegra5.rotation.x=Math.PI/6;

    const cajaNegraRecta=Caja(1.6, 0.9, 0.9);
    cajaNegraRecta.position.set(-3, 0.5, -1);
    cajaNegraRecta.rotation.y=-Math.PI;


    maquina.add(metal, gabineteEtiquetas,botones, liso, metal2,cajaNegra, cajaNegra2, cajaNegra3, cajaNegra4, cajaNegra5, cajaNegraRecta);
    return maquina;
}

export default EnsambleManual2;