import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';
import EstructuraMetalica from './Piezas/EstructuraMetalica';
import Botonera from './Piezas/Botonera';



function EnsambleManual2(ancho = 5) {

    const maquina = new THREE.Group();
    maquina.add(Gabinete(ancho));

    //Agregamos estructura metalica
    const metal= EstructuraMetalica(5, 1, 2.5); //ANHCO, FONDO, ALTP
    metal.position.set(-0.2, 0, -0.5)


    //Agregamos botones
    const botones=Botonera(2.8);
    botones.position.set(-1.1, 0.3, 0.3)

    maquina.add(metal,botones);
    return maquina;
}

export default EnsambleManual2;