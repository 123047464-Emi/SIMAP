import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';
import EstructuraMetalica from './Piezas/EstructuraMetalica';
import GabineteControl from './Piezas/GabineteControl';
import Botonera from './Piezas/Botonera';
import GabineteLiso from './Piezas/GabineteLizo';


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

    maquina.add(metal, gabineteEtiquetas,botones, liso, metal2);
    return maquina;
}

export default EnsambleManual2;