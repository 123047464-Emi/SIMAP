
import * as THREE from 'three';
import VitrinaRetrabajo from './Piezas/VitrinaRetrabajo';
import GabineteR from './Piezas/GabineteR';

function Retrabajo(){

    const retrabajo= new THREE.Group();

    //Agregamos la vitrina de retrabajo.
    const vitrina = VitrinaRetrabajo(1.5);
    vitrina.position.set(0, -0.5, 0)
    retrabajo.add(vitrina)

    const gabinete = GabineteR();
    gabinete.position.set(0, 0, -2);
    retrabajo.add(gabinete)

    const vitrina1= VitrinaRetrabajo();
    vitrina1.position.set(0, 0, -2)
    retrabajo.add(vitrina1)
    //Agrgamos rueditas a la vitrina

    return retrabajo;
}

export default Retrabajo;