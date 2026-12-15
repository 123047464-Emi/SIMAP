import *as THREE from 'three';
import {caja} from './Materiales'

function PC (alto:number= 0.65, ancho:number=1.1, x=0, y=0, z=0){

    //Creamos grupo
    const pcs= new THREE.Group();
    //Definimos tamaño de la pantalla
    const anchoPantalla= ancho - 0.10;
    const altoPantalla= alto - 0.10;

    //Definimos colores
    const colorMarco= '#202326';
    const colorPantalla= '#e5e9ec';
    const colorsoporte='#777e83';

    //Creamos el marco exterior de la pantalla
    const marco=caja(ancho,alto, 0.08, colorMarco );
    pcs.add(marco);

    //Creamos la pantalla
    const pantalla = caja(anchoPantalla, altoPantalla,  0.01, colorPantalla, 0, 0, 0.04);
    pcs.add(pantalla);

    //Creamos soporte 

    return pcs;
}

export default PC;