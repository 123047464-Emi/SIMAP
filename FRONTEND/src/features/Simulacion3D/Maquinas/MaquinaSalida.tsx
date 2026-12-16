import * as THREE from 'three';
import {caja} from './Piezas/Materiales';
import Estructura from './Piezas/Estructuras';

function MaquinaSalida(){
    const maquina = new THREE.Group();

    //Cosas que vamos a necesitar
    const aluminio='#e8eaec';

    //Creamos la base de la maquina 
    const base= caja(5, 1.2, 2, aluminio)

    const base2= caja(2.5, 1.2, 1.9, aluminio, 0, 0, -1.75)

    const estr=Estructura();
    estr.position.set(0, 0.2, -1.75)

    const estruc=Estructura(5);
    estruc.position.set(0,0.2,0)
    maquina.add(base, estruc, base2, estr);
    

    return maquina;
}

export default MaquinaSalida;