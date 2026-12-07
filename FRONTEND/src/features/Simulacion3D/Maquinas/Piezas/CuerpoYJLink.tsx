import * as THREE from 'three';
import Boton from './BotonEmergencia';
import { Y_PISO, caja, etiqueta } from '../Piezas/Materiales';


// Medidas del cuerpo de la máquina YJ Link
// ALTO_YJ también lo utiliza YJLink.tsx para colocar la torre de luz
export const ALTO_YJ = 3.4;
const FONDO_YJ = 1.6;
const ANCHO_BLOQUE = 1.8;
const ANCHO_COLUMNA = 1.15;
const ANCHO_GABINETE = 1.2;
const ALTO_GABINETE = 2.13;


// Función para crear el cuerpo de la máquina
// Incluye el bloque alto, la columna con ventana, el gabinete bajo y el bote de basura
// El origen del grupo queda en el piso, en la esquina izquierda del bloque
function CuerpoYJLink() {

    // Creamos un grupo para guardar todas las piezas del cuerpo
    const cuerpo = new THREE.Group();

    // Colocamos el cuerpo apoyado en el piso
    cuerpo.position.set(0, Y_PISO, 0);

    // Definimos los colores y la posición del frente
    const gris = '#d9dde0';
    const grisPuerta = '#c9ced2';
    const negro = '#1b1d1f';
    const zFrente = FONDO_YJ / 2;


    // Creamos el bloque alto con la esquina superior izquierda inclinada
    // Dibujamos su perfil de lado y lo extruimos a lo largo del fondo
    const perfil = new THREE.Shape();
    perfil.moveTo(0, 0);
    perfil.lineTo(ANCHO_BLOQUE, 0);
    perfil.lineTo(ANCHO_BLOQUE, ALTO_YJ);
    perfil.lineTo(0.5, ALTO_YJ);
    perfil.lineTo(0, 2.2);
    perfil.lineTo(0, 0);

    const bloque = new THREE.Mesh(
        new THREE.ExtrudeGeometry(perfil, { depth: FONDO_YJ, bevelEnabled: false }),
        new THREE.MeshStandardMaterial({ color: gris, metalness: 0.1, roughness: 0.6 })
    );

    // La extrusión crece hacia +z, la centramos
    bloque.position.z = -FONDO_YJ / 2;

    cuerpo.add(bloque);


    // Logo y línea de la puerta del bloque
    cuerpo.add(etiqueta('YJ LINK', 1.0, 0.25, gris, negro, 1.0, 2.8, zFrente + 0.01));
    cuerpo.add(caja(0.02, 2.0, 0.02, '#b3b9be', 0.55, 1.2, zFrente + 0.005));


    // Creamos la columna que lleva la ventana
    const xColumna = ANCHO_BLOQUE + ANCHO_COLUMNA / 2;

    cuerpo.add(caja(ANCHO_COLUMNA, ALTO_YJ - 0.03, FONDO_YJ, gris, xColumna, (ALTO_YJ - 0.03) / 2, 0));


    // Ventana pequeña: cuatro barras de marco, vidrio y fondo oscuro
    const xVentana = xColumna + 0.05;

    // Barras horizontales (arriba y abajo)
    for (const y of [-1, 1]) {
        cuerpo.add(caja(0.7, 0.05, 0.03, negro, xVentana, 2.8 + y * 0.35, zFrente + 0.015));
    }

    // Barras verticales (izquierda y derecha)
    for (const x of [-1, 1]) {
        cuerpo.add(caja(0.05, 0.75, 0.03, negro, xVentana + x * 0.325, 2.8, zFrente + 0.015));
    }

    cuerpo.add(caja(0.62, 0.68, 0.01, '#9fb1bd', xVentana, 2.8, zFrente + 0.01, { opacidad: 0.7 }));
    cuerpo.add(caja(0.45, 0.5, 0.01, '#2a2d30', xVentana, 2.8, zFrente + 0.005));


    // Etiqueta de precaución y manija de la columna
    cuerpo.add(etiqueta('CAUTION', 0.3, 0.3, '#e2c800', '#222222', xColumna - 0.4, 2.2, zFrente + 0.012));
    cuerpo.add(caja(0.04, 0.4, 0.05, negro, xColumna + 0.4, 1.4, zFrente + 0.03));


    // Creamos el gabinete bajo de la derecha
    const xGabinete = ANCHO_BLOQUE + ANCHO_COLUMNA + ANCHO_GABINETE / 2;

    cuerpo.add(caja(ANCHO_GABINETE, ALTO_GABINETE, FONDO_YJ, gris, xGabinete, ALTO_GABINETE / 2, 0));

    // Puerta superior y puerta inferior
    cuerpo.add(caja(ANCHO_GABINETE - 0.15, 0.75, 0.02, grisPuerta, xGabinete, 1.65, zFrente + 0.01));
    cuerpo.add(caja(ANCHO_GABINETE - 0.15, 1.2, 0.02, grisPuerta, xGabinete, 0.65, zFrente + 0.01));

    // Manijas y etiqueta P1
    cuerpo.add(caja(0.35, 0.06, 0.05, negro, xGabinete + 0.2, 1.65, zFrente + 0.04));
    cuerpo.add(caja(0.04, 0.3, 0.05, negro, xGabinete - 0.4, 0.8, zFrente + 0.04));
    cuerpo.add(etiqueta('P1', 0.2, 0.2, '#2a62c9', '#ffffff', xGabinete + 0.4, 1.05, zFrente + 0.025));


    // Botón de emergencia (reutilizamos la pieza existente)
    const emergencia = Boton();
    emergencia.position.set(xGabinete - 0.35, ALTO_GABINETE, zFrente - 0.2);

    cuerpo.add(emergencia);


    // Bote de basura al frente de la columna
    cuerpo.add(caja(0.6, 0.85, 0.5, '#b9bec3', 2.45, 0.425, 1.5, { metalness: 0.7, rugosidad: 0.4 }));
    cuerpo.add(caja(0.62, 0.04, 0.52, negro, 2.45, 0.87, 1.5));


    // Regresamos el grupo con todo el cuerpo
    return cuerpo;
}

export default CuerpoYJLink;