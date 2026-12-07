import * as THREE from 'three';

// Importamos las piezas que forman la máquina
import Base from './Piezas/Base';
import Gabinete from './Piezas/Gabinete';
import Estructura from './Piezas/Estructura';
import TorreLuz from './Piezas/TorreLuz';
import type { EstadoMaquina } from './Piezas/TorreLuz';

function LabelCheck(ancho: number) {

  // Creamos un grupo para reunir todas las piezas
  const maquina = new THREE.Group();

  // Creamos la esstructura
  const estructura = Estructura(ancho).clone();

  // Oscurecemos únicamente los paneles transparentes
  estructura.traverse((objeto) => {

    if (objeto instanceof THREE.Mesh) {

      const material = objeto.material;

      if (
        material instanceof THREE.MeshStandardMaterial &&
        material.transparent
      ) {

        // Clonamos el material para no afectar otras máquinas
        objeto.material = material.clone();

        const nuevoMaterial =
          objeto.material as THREE.MeshStandardMaterial;

        nuevoMaterial.color.set('#111111');
        nuevoMaterial.opacity = 0.85;
      }
    }
  });

  // Creamos la torre de luz
  const torre = TorreLuz();

  // Agregamos únicamente la carcasa de la máquina
  maquina.add(
    Base(ancho),
    Gabinete(ancho),
    estructura,
    torre
  );

  // Estado inicial
  let estado: EstadoMaquina = 'normal';

  // Actualización de animaciones
  maquina.userData.actualizar = (tiempoActual: number) => {

    torre.userData.actualizar(
      estado,
      tiempoActual
    );

  };

  return maquina;
}

export default LabelCheck;