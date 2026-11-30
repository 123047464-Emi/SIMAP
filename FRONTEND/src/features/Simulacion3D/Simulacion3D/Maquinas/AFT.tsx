import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';

function AFT(){

    const MaquinaAFT= new THREE.Group();

    const base1=Gabinete();
    MaquinaAFT.add(base1);

    //Creamos la base 2
    const base2=Gabinete();
    base2.position.y=1.1;
    //MaquinaAFT.add(base2);
    base1.add(base2);

    //Creamos base 3
    const base3=Gabinete();
    base3.position.y=2.2;
    MaquinaAFT.add(base3);

    //Creamos base 4
    const base4=Gabinete();
    base4.position.y=3.3;

    MaquinaAFT.add(base4);

    //Creamos base 5
    const base5=Gabinete();
    base5.position.y=4.4;

    MaquinaAFT.add(base5);


    return MaquinaAFT;
}

export default AFT;