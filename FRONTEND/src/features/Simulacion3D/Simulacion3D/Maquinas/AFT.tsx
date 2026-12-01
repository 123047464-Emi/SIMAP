import * as THREE from 'three';
import Gabinete from './Piezas/Gabinete';
import type { EstadoMaquina } from './Piezas/TorreLuz';
import TorreLuz from './Piezas/TorreLuz';

function AFT(){

    const MaquinaAFT= new THREE.Group();

    //Creamos la  torre de luz
    const torre = TorreLuz();
    torre.position.set(0, 1.3, 0);
    MaquinaAFT.add(torre);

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

    let estado: EstadoMaquina = 'normal';

     // Recibe el tiempo transcurrido en segundos
    MaquinaAFT.userData.actualizar = (tiempoActual: number) => {
        // Actualizamos la torre de luz según el estado de la máquina
        torre.userData.actualizar(estado, tiempoActual);

    };


    return MaquinaAFT;

    
}

export default AFT;