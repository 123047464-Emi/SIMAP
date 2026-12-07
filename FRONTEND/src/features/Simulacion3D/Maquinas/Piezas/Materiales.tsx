
import * as THREE from 'three';

// Medidas generales de la máquina
// Las utilizaremos para que todas las piezas mantengan las mismas proporciones
export const ANCHO = 2.4;
export const FONDO = 1.9;

// Alturas de cada sección de la máquina
export const Y_PISO = -1.0;
export const ALTO_RUEDA = 0.12;
export const ALTO_GABINETE = 1.2;
export const ALTO_VITRINA = 3.0;

// Calculamos la altura donde comienza cada sección
// Así no tenemos que escribir las posiciones manualmente
export const Y_GABINETE = Y_PISO + ALTO_RUEDA;
export const Y_VITRINA = Y_GABINETE + ALTO_GABINETE;
export const Y_TECHO = Y_VITRINA + ALTO_VITRINA;


// Opciones que podemos utilizar para modificar los materiales
type OpcionesMaterial = {
    metalness?: number;
    rugosidad?: number;
    opacidad?: number;
    emisivo?: string;
    // Si es true, la pieza recibe un material propio (no compartido)
    // Se usa cuando después se modifica el material, como en las lámparas de la torre
    unico?: boolean;
};


// Guardamos las geometrías y materiales ya creados para reutilizarlos
// Así, 100 piezas iguales usan 1 sola geometría y 1 solo material en la tarjeta gráfica
const geometriasCaja = new Map<string, THREE.BoxGeometry>();
const geometriasCilindro = new Map<string, THREE.CylinderGeometry>();
const materiales = new Map<string, THREE.MeshStandardMaterial>();
const materialesEtiqueta = new Map<string, THREE.MeshBasicMaterial>();
const geometriasPlano = new Map<string, THREE.PlaneGeometry>();


// Función para obtener una geometría rectangular (la crea solo si no existe)
export function obtenerGeometriaCaja(ancho: number, alto: number, fondo: number) {

    const clave = `${ancho}|${alto}|${fondo}`;

    if (!geometriasCaja.has(clave)) {
        geometriasCaja.set(clave, new THREE.BoxGeometry(ancho, alto, fondo));
    }

    return geometriasCaja.get(clave)!;
}


// Función para obtener una geometría cilíndrica (la crea solo si no existe)
function obtenerGeometriaCilindro(radioSuperior: number, radioInferior: number, alto: number) {

    const clave = `${radioSuperior}|${radioInferior}|${alto}`;

    if (!geometriasCilindro.has(clave)) {
        geometriasCilindro.set(
            clave,
            new THREE.CylinderGeometry(radioSuperior, radioInferior, alto, 32)
        );
    }

    return geometriasCilindro.get(clave)!;
}


// Función para liberar toda la memoria guardada
// El visor la llama al cerrarse, después de eliminar la escena
export function vaciarCache() {

    geometriasCaja.forEach((geometria) => geometria.dispose());
    geometriasCilindro.forEach((geometria) => geometria.dispose());
    geometriasPlano.forEach((geometria) => geometria.dispose());
    materiales.forEach((material) => material.dispose());

    materialesEtiqueta.forEach((material) => {
        material.map?.dispose();
        material.dispose();
    });

    geometriasCaja.clear();
    geometriasCilindro.clear();
    geometriasPlano.clear();
    materiales.clear();
    materialesEtiqueta.clear();
}


// Función para crear los materiales de las piezas
// Si ya existe uno igual, lo reutiliza (excepto cuando se pide un material único)
function crearMaterial(color: string, opciones: OpcionesMaterial = {}) {

    // Revisamos si el material tendrá transparencia
    const transparente = opciones.opacidad !== undefined;

    // Creamos una clave con todas las características del material
    const clave = [
        color,
        opciones.metalness,
        opciones.rugosidad,
        opciones.opacidad,
        opciones.emisivo
    ].join('|');

    // Si ya existe un material igual, lo reutilizamos
    if (!opciones.unico && materiales.has(clave)) {
        return materiales.get(clave)!;
    }

    // Creamos el material con las características que necesitamos
    const material = new THREE.MeshStandardMaterial({
        color: color,
        metalness: opciones.metalness ?? 0.1,
        roughness: opciones.rugosidad ?? 0.6,
        transparent: transparente,
        opacity: opciones.opacidad ?? 1,
        depthWrite: !transparente,
        emissive: opciones.emisivo ?? '#000000',
        emissiveIntensity: opciones.emisivo ? 1 : 0,
    });

    // Guardamos el material para poder reutilizarlo
    if (!opciones.unico) {
        materiales.set(clave, material);
    }

    return material;
}


// Función para configurar la posición y las sombras de una pieza
function preparar(pieza: THREE.Mesh, opciones: OpcionesMaterial, x: number, y: number, z: number) {

    // Colocamos la pieza en las coordenadas indicadas
    pieza.position.set(x, y, z);

    // Indicamos si la pieza puede proyectar sombras
    pieza.castShadow = opciones.opacidad === undefined;

    // Permitimos que la pieza reciba sombras
    pieza.receiveShadow = true;

    return pieza;
}


// Función para crear piezas rectangulares
export function caja(
    ancho: number,
    alto: number,
    fondo: number,
    color: string,
    x = 0,
    y = 0,
    z = 0,
    opciones: OpcionesMaterial = {}
) {
    // Obtenemos la geometría rectangular con sus medidas (se reutiliza si ya existe)
    const geometria = obtenerGeometriaCaja(ancho, alto, fondo);

    // Creamos el material que tendrá la pieza
    const material = crearMaterial(color, opciones);

    // Unimos la geometría con el material
    const pieza = new THREE.Mesh(geometria, material);

    // Configuramos su posición y sus sombras
    return preparar(pieza, opciones, x, y, z);
}


// Función para crear piezas cilíndricas
export function cilindro(
    radioSuperior: number,
    radioInferior: number,
    alto: number,
    color: string,
    x = 0,
    y = 0,
    z = 0,
    opciones: OpcionesMaterial = {}
) {
    // Obtenemos la geometría del cilindro (se reutiliza si ya existe)
    const geometria = obtenerGeometriaCilindro(
        radioSuperior,
        radioInferior,
        alto
    );

    // Creamos el material de la pieza
    const material = crearMaterial(color, opciones);

    // Unimos la geometría con el material
    const pieza = new THREE.Mesh(geometria, material);

    // Configuramos su posición y sus sombras
    return preparar(pieza, opciones, x, y, z);
}


// Función para crear etiquetas con texto
// Si ya existe una etiqueta igual, reutiliza su textura y su geometría
export function etiqueta(
    texto: string,
    ancho: number,
    alto: number,
    colorFondo: string,
    colorTexto: string,
    x = 0,
    y = 0,
    z = 0
) {
    // Creamos una clave con todas las características de la etiqueta
    const clave = [texto, ancho, alto, colorFondo, colorTexto].join('|');

    // Obtenemos la geometría de la superficie (se reutiliza si ya existe)
    const claveGeometria = `${ancho}|${alto}`;

    if (!geometriasPlano.has(claveGeometria)) {
        geometriasPlano.set(claveGeometria, new THREE.PlaneGeometry(ancho, alto));
    }

    const geometria = geometriasPlano.get(claveGeometria)!;

    // Si la textura todavía no existe, la dibujamos
    if (!materialesEtiqueta.has(clave)) {

        // Creamos un lienzo para dibujar el texto
        const lienzo = document.createElement('canvas');

        // Definimos el tamaño del lienzo
        lienzo.width = 256;
        lienzo.height = Math.max(32, Math.round(256 * (alto / ancho)));

        // Obtenemos el espacio donde dibujaremos
        const contexto = lienzo.getContext('2d')!;

        // Dibujamos el fondo de la etiqueta
        contexto.fillStyle = colorFondo;
        contexto.fillRect(0, 0, lienzo.width, lienzo.height);

        // Definimos el color del texto
        contexto.fillStyle = colorTexto;

        // Calculamos el tamaño del texto para que quepa en la etiqueta
        const tamano = Math.min(
            lienzo.height * 0.6,
            (lienzo.width * 0.9) / Math.max(1, texto.length * 0.62)
        );

        // Configuramos la apariencia y alineación del texto
        contexto.font = `bold ${Math.round(tamano)}px sans-serif`;
        contexto.textAlign = 'center';
        contexto.textBaseline = 'middle';

        // Dibujamos el texto en el centro del lienzo
        contexto.fillText(
            texto,
            lienzo.width / 2,
            lienzo.height / 2 + 2
        );

        // Convertimos el lienzo en una textura para Three.js
        const textura = new THREE.CanvasTexture(lienzo);
        textura.colorSpace = THREE.SRGBColorSpace;

        // Guardamos el material de la etiqueta para reutilizarlo
        materialesEtiqueta.set(
            clave,
            new THREE.MeshBasicMaterial({
                map: textura
            })
        );
    }

    // Unimos la geometría y el material
    const pieza = new THREE.Mesh(geometria, materialesEtiqueta.get(clave)!);

    // Colocamos la etiqueta en la posición indicada
    pieza.position.set(x, y, z);

    return pieza;
}
