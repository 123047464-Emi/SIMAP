import * as THREE from 'three';
import { ANCHO, obtenerGeometriaCaja } from './Materiales';

// Material compartido por todas las bases
const materialBase = new THREE.MeshStandardMaterial({color: '#6b7480'});

function Base(ancho: number = ANCHO) {
    // La geometría se reutiliza si ya existe una con las mismas medidas
    const figbase = obtenerGeometriaCaja(ancho, 0.4, 2.5);
    const base = new THREE.Mesh(figbase, materialBase);

    base.position.y = -1.2;
    return base;
}

export default Base;
