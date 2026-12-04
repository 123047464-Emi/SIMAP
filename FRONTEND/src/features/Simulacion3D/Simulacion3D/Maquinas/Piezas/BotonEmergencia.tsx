import * as THREE from 'three';
import {caja} from './Materiales';

function Boton (){
    const boton = new THREE.Group();

    //creamos base amarilla
    const BaseAmarrilla= caja(0.20, 0.18, 0.035, '#e6b800', 0,0,0)
    boton.add(BaseAmarrilla);

    //Creamos el soporte negro del boton
    const soporte = new THREE.Mesh(
        new THREE.CylinderGeometry( 0.055, 0.055, 0.035, 0.032) , new THREE.MeshStandardMaterial({
            color: '#222222', metalness:  0.4, roughness: 0.4
        })
    );

    soporte.rotation.x= Math.PI/2;
    soporte.position.set(0,0, 0.035);
    boton.add(soporte);

    //Creamos boton rojo
    const botonRojo= new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.045, 32), new THREE.MeshStandardMaterial({
        color: '#e00000', metalness: 0.3, roughness: 0.2})
    ); 

    soporte.rotation.x=Math.PI/2;
    botonRojo.position.set(0, 0, 0.075);
    boton.add(botonRojo);

    return boton;
}

export default Boton;