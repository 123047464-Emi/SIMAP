import * as THREE from 'three';
import { caja, cilindro } from '../Piezas/Materiales';


// Función para crear la lámpara colgante: marco de aluminio, panel de luz y caja con ventilador
// Recibe el ancho y el fondo de la lámpara
// El origen del grupo queda en la parte de arriba, para colgarla desde el techo de la máquina
function Lampara(ancho: number = 1.4, fondo: number = 1.0) {

    // Creamos un grupo para guardar todas las piezas de la lámpara
    const lampara = new THREE.Group();

    // Definimos los colores
    const aluminio = '#e8eaec';
    const negro = '#111214';


    // Creamos los dos marcos de aluminio, uno sobre otro
    // El de abajo es un poco más chico que el de arriba
    const marcos = [
        { y: -0.06, ancho: ancho, fondo: fondo },
        { y: -0.2, ancho: ancho - 0.1, fondo: fondo - 0.1 }
    ];

    for (const marco of marcos) {

        // Barras del frente y de atrás
        for (const z of [-1, 1]) {

            lampara.add(caja(marco.ancho, 0.12, 0.12, aluminio, 0, marco.y, z * (marco.fondo / 2 - 0.06)));

            // Franja negra en el frente de cada barra
            lampara.add(caja(marco.ancho, 0.02, 0.005, negro, 0, marco.y, z * (marco.fondo / 2) + z * 0.003));
        }

        // Barras de los costados
        for (const x of [-1, 1]) {
            lampara.add(caja(0.12, 0.12, marco.fondo, aluminio, x * (marco.ancho / 2 - 0.06), marco.y, 0));
        }
    }


    // Creamos el panel de luz blanca que mira hacia abajo
    // El material emisivo hace que brille aunque no haya luz alrededor
    lampara.add(caja(ancho - 0.2, 0.04, fondo - 0.2, '#ffffff', 0, -0.3, 0, { emisivo: '#ffffff' }));

    // Círculo oscuro en el centro del panel
    lampara.add(cilindro(0.02, 0.06, 0.01, '#222222', 0, -0.325, 0));


    // Creamos la caja negra que cuelga debajo del panel
    lampara.add(caja(0.5, 0.4, 0.4, '#1b1d1f', 0, -0.52, -0.6));


    // Creamos el ventilador en el frente de la caja negra
    // Aro del ventilador, girado para que mire hacia el frente
    const aro = cilindro(0.15, 0.15, 0.02, '#373b3e', 0, -0.52, -0.39);
    aro.rotation.x = Math.PI / 2;
    lampara.add(aro);

    // Aspas en forma de cruz y centro del ventilador
    lampara.add(caja(0.26, 0.02, 0.01, '#6b7480', 0, -0.52, -0.36));
    lampara.add(caja(0.02, 0.26, 0.01, '#6b7480', 0, -0.52, -0.36));

    const centro = cilindro(0.03, 0.03, 0.02, '#111214', 0, -0.52,-0.35);
    centro.rotation.x = Math.PI / 2;
    lampara.add(centro);


    // Regresamos el grupo con toda la lámpara
    return lampara;
}

export default Lampara;