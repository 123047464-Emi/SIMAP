import  * as THREE from 'three';
import {caja} from './Materiales'

function Caja(ancho: number=1.0, alto: number =0.4, fondo:number=0.7){

    const cajas= new THREE.Group();
    //Definimos el grosor de las paredes y el color 
    const grosor=0.03;
    const color='#000000';
    const colorfondo='#1f1f1f'

    //Creamos el fondo de la caja
    const cajaNegra= caja(ancho, grosor, fondo, colorfondo,0, grosor/2, -fondo/2)
    cajas.add(cajaNegra)

    //Creamos las paredes de frente y atras
    for (const z of [0, -fondo]){
        //Posicion a las paredes para que no salgan del fondo
        const posicion=z === 0 ? -grosor/2 : grosor/2;
        
        //Creamos las paredes
        const paredes = caja(ancho, alto, grosor, color, 0, alto /2,z+ posicion);
        cajas.add(paredes)
    }

    //Creamos las paredes faltantes
    for (const x of [-1, 1]){
        const faltantes=caja(grosor, alto, fondo, color, x *(ancho/2 - grosor/2), alto/2, -fondo/2);
        cajas.add(faltantes);
    }

    //Creamos los bordes superiores de la caja
    const bordes= caja(ancho +0.04, 0.03, grosor  +0.02, color,0,alto, -grosor/2)
    const bordesLados=caja(ancho+0.04, 0.03, grosor +0.02, color, 0, alto, -fondo + grosor/2);
    cajas.add(bordes, bordesLados);

    return cajas;

}

export default Caja;