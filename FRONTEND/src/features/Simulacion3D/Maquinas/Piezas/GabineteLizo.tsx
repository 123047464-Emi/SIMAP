import * as THREE from 'three';
import {caja} from './Materiales'
//import BotonNegro from './BotonNegro';
//import TorreLuz, { type EstadoMaquina } from './TorreLuz';

function GabineteLiso(alto: number, ancho: number, fondo:number){
    //Creamos el grupo para unir las piezas
    const Gabinete = new THREE.Group();

    //const Torre=TorreLuz();
    const centroY= alto / 2; 

    const mitadAncho= ancho/2;
    const mitadFondo= fondo / 2;

    //Creamos el cuerpo del gabinete
    const cuerpo = caja(ancho, alto, fondo, '#d9d9d9', 0, centroY, 0);

    Gabinete.add(cuerpo);

    //Creamos la puerta frontal
    const puerta = caja( ancho -  0.08, alto- 0.08, 0.025, '#dedede', 0, centroY, mitadFondo+0.015);

    Gabinete.add(puerta);

    //Creamos la regilla de ventilacion
    for (let i = 0; i < 5;  i++){
        const rejilla2= caja(0.35, 0.025,0.2, '#cecece', mitadAncho - 0.8, centroY - 0.9 +i *0.07, mitadFondo +  0.04);
        Gabinete.add(rejilla2);
    }

    return Gabinete;


}

export default GabineteLiso;