import * as THREE from 'three';
import {caja, cilindro} from './Materiales';

function Lampara(ancho: number, fondo: number, alto: number){

    const piezasLampara = new THREE.Group();

    //Definimos los colores que vamos a utilizar
    const aluminio='#e8eaec';
    const negro='#000000';

    //creamos dos marcos de aluminio
    const marcos=[
        {y: -0.06, ancho: ancho, fondo:fondo},
        {y: -0.02, ancho: ancho-0.1, fondo:fondo-0.1}
    ]

    for (const marco of marcos){
        //Barra de frente y de atras
        for (const z of [-1,1]){
            const frente=caja(marco.ancho, 0.12, 0.13, aluminio, 0, marco.y, z * (marco.fondo/2 - 0.06))
            const atras=caja(marco.ancho,0.02,  0.006, negro, 0, marco.y, z*(marco.fondo/2)+ z * 0.003 );

            piezasLampara.add(frente, atras)
        }

        //Creamos los marcos de los costados
        for (const x of [-1, 1]){
            const costados = caja(0.12, 0.12, marco.fondo, aluminio, x * (marco.ancho/2-0.06), marco.y, 0)
            piezasLampara.add(costados)
        }
    }

    //Creamos el panel de uz
    const panel= caja(ancho-0.2, 0.04, fondo-0.2, '#ffff', 0, 0.3, 0, {emisivo: '#ffff'});
    piezasLampara.add(panel)

    //Creamos el circulo central de la lampara
    const centro= cilindro(0.06, 0.06, 0.01, '#1b1d1f', 0, -0.325,0);
    piezasLampara.add(centro);

    //Creamos el ventilador negro
    const ventilador = caja(0.5,0.5, 0.2, '#000000', 0,  0.52, 0)
    piezasLampara.add(ventilador);

    //creamos el espiral del ventilador
    const espiral = caja()
    piezasLampara.add(espiral)

    return piezasLampara;
}

export default Lampara;