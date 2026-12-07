import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';


function EnsambleManual(ancho = 5) {

    const maquina = new THREE.Group();
    maquina.add(Gabinete(ancho));

    return maquina;
}

export default EnsambleManual;