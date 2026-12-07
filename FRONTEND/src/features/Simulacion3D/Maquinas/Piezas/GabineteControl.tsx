import * as THREE from 'three';
import {caja, etiqueta} from './Materiales'
import BotonNegro from './BotonNegro';
import TorreLuz, { type EstadoMaquina } from './TorreLuz';

function GabineteControl(alto: number, ancho: number, fondo:number){
    //Creamos el grupo para unir las piezas
    const Gabinete = new THREE.Group();

    const Torre=TorreLuz();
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
        const rejilla= caja(0.35, 0.025,0.2, '#cecece', mitadAncho - 0.3, centroY + 0.5 +i *0.07, mitadFondo +  0.04);
        Gabinete.add(rejilla);
    }

    for (let i = 0; i < 5;  i++){
        const rejilla2= caja(0.35, 0.025,0.2, '#cecece', mitadAncho - 2, centroY - 0.9 +i *0.07, mitadFondo +  0.04);
        Gabinete.add(rejilla2);
    }

    //Agregamos la etiqueta danger
    const Precaucion = etiqueta('Precaución', 0.2, 0.3,'#e2c800','#222222', 0 , alto - 0.4, mitadFondo + 0.04)
    Gabinete.add(Precaucion)

    const danger = etiqueta('Danger! 400 W', 0.2, 0.3,'#dbe200','#222222', 0 , alto - 0.8, mitadFondo + 0.04)
    Gabinete.add(danger)

    //Agregamos la etiqueta main
    const Main = etiqueta('Main switch', 0.2, 0.3,'#077518','#ffffff', 0 , centroY - 0.5, mitadFondo + 0.04)

    //Agregamos el boton negro
    const botoncito= BotonNegro();
    botoncito.position.set(mitadAncho - 1.9, centroY - 0.3, mitadFondo + 0.0275);

    //Definimos posicion de la torre 
    Torre.position.set(1,-1.4,-2)
    //definimos estado de la torre
    let estado: EstadoMaquina= 'normal';
    
    Gabinete.userData.actualizar = (tiempoActual: number)=>{
        //Actualizamo la torre
        Torre.userData.actualizar(estado, tiempoActual);
    }

    Gabinete.add(Main, botoncito, Torre)

    return Gabinete;


}

export default GabineteControl;