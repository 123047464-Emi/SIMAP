import * as THREE from 'three';
import {caja, cilindro} from './Materiales'
function BotonNegro(){

    const boton= new THREE.Group();

    //Definimos los colores 
    const oscuro = '#2b2f33';
    const negro= '#1b1d1f';
    const blanco= '#f4f4f4';

    //creamos la placa oscura que esta en el gabinete
    const base = caja (
        0.2, 0.3, 0.04, oscuro, 0, 0, 0.02, {metalness: 0.3}
    );
    boton.add(base)

    //creamos la ventana
    const ventana= caja( 0.13, 0.16, 0.01, blanco, 0, 0.03, 0.045);

    boton.add(ventana);

    //Creamos la tapa
    const tapa= caja(0.17, 0.24, 0.03,  '#bfe3ef', 0,0.02, 0.06, {opacidad: 0.03})
    boton.add(tapa);

    //Creamos el seguro negro
    const seguro=caja(0.05, 0.06, .05, negro, 0.05, -0.11, 0.075);
    boton.add(seguro);

    //Creamos el gancho redondo del segur
    const gancho= cilindro(0.015, 0.015, 0.08, negro, 0.05, -0.15, 0.075 );
    boton.add(gancho);

    return boton;
}

export default BotonNegro;
