import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';
import EstructuraMetalica from './Piezas/EstructuraMetalica';
import Botonera from './Piezas/Botonera';
import Lampara from './Piezas/Lampara';
import PC from './Piezas/Pc';

function EnsambleManual2(ancho = 6.5) {

    const maquina = new THREE.Group();
    maquina.add(Gabinete(ancho));

    //Agregamos estructura metalica
    const metal= EstructuraMetalica(6.5, 1, 4); //ANHCO, FONDO, ALTP
    metal.position.set(-0.18, 0, -0.5)


    //Agregamos botones
    const botones=Botonera(2.8);
    botones.position.set(-1.1, 0.3, 0.3);

    //Agregamos lampara
    const lamp=Lampara(2, 1); //ancho, fondo
    lamp.position.set(-1, 4, 0)

    //Agregamos la pc1
    const pc1=PC(1, 1.5); //Alto, ancho
    pc1.position.set(-2.3, 2, 0);
    pc1.rotation.y=Math.PI/12

    //Agregamos la pc2
    const pc2=PC(1, 1.5);
    pc2.position.set(0.3, 2, 0);
    pc2.rotation.y=-Math.PI/12

    //Agregamos la pc3
    const pc3=PC(1, 1.5);
    pc3.position.set(2.6, 1.5, 0);
    pc3.rotation.y=-Math.PI/15

    maquina.add(metal,botones, lamp, pc1, pc2, pc3);
    return maquina;
}

export default EnsambleManual2;