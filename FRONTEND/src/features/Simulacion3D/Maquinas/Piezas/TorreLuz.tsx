
import * as THREE from 'three';

import {
    ANCHO,
    Y_TECHO,
    cilindro
} from '../Piezas/Materiales';

// Estados que puede tener la máquina
export type EstadoMaquina = 'normal' | 'advertencia' | 'falla';

function TorreLuz() {

    const torre = new THREE.Group();

    const alturaTorre = Y_TECHO + 0.06;

    torre.position.set(ANCHO / 2 - 0.3, 0, -0.3);

    const soporte = cilindro(
        0.04,
        0.04,
        0.3,
        '#8f969c',
        0,
        alturaTorre + 0.15,
        0,
        {
            metalness: 0.7
        }
    );

    torre.add(soporte);

    // Crear cada lámpara
    function crearLampara(
        colorEncendido: string,
        colorApagado: string,
        altura: number
    ) {

        const lampara = cilindro(
            0.07,
            0.07,
            0.14,
            colorApagado,
            0,
            altura,
            0,
            {
                emisivo: colorEncendido,
                unico: true
            }
        );

        fijarLampara(
            lampara,
            false,
            colorEncendido,
            colorApagado
        );

        return lampara;
    }

    // Encender o apagar una lámpara
    function fijarLampara(
        lampara: THREE.Mesh,
        encendida: boolean,
        colorEncendido: string,
        colorApagado: string
    ) {

        if (lampara.userData.encendida === encendida) return;

        lampara.userData.encendida = encendida;

        const material = lampara.material as THREE.MeshStandardMaterial;

        material.color.set(
            encendida ? colorEncendido : colorApagado
        );

        material.emissiveIntensity = encendida ? 1.5 : 0;
    }

    // Colores
    const verdeEncendido = '#22ee55';
    const verdeApagado = '#14502a';

    const amarilloEncendido = '#ffd21f';
    const amarilloApagado = '#5c4c10';

    const rojoEncendido = '#ff2a2a';
    const rojoApagado = '#5a1414';

    // Crear lámparas
    const lamparaVerde = crearLampara(
        verdeEncendido,
        verdeApagado,
        alturaTorre + 0.37
    );

    const lamparaAmarilla = crearLampara(
        amarilloEncendido,
        amarilloApagado,
        alturaTorre + 0.51
    );

    const lamparaRoja = crearLampara(
        rojoEncendido,
        rojoApagado,
        alturaTorre + 0.65
    );

    torre.add(
        lamparaVerde,
        lamparaAmarilla,
        lamparaRoja
    );

    // Tapa superior
    const tapa = cilindro(
        0.05,
        0.07,
        0.04,
        '#1b1d1f',
        0,
        alturaTorre + 0.74,
        0
    );

    torre.add(tapa);

    // Identificador para localizar la torre desde el visor
    torre.userData.esTorreLuz = true;

    let usaVariables = false;

    // Actualización tradicional por estado
    torre.userData.actualizar = (
        estado: EstadoMaquina,
        tiempoActual: number
    ) => {

        // Una torre controlada por variables no debe volver a verde
        // en cada frame del bucle de animación de la máquina.
        if (usaVariables) return;

        const parpadeo = Math.sin(tiempoActual * 8) > 0;

        fijarLampara(
            lamparaVerde,
            estado === 'normal',
            verdeEncendido,
            verdeApagado
        );

        fijarLampara(
            lamparaAmarilla,
            estado === 'advertencia',
            amarilloEncendido,
            amarilloApagado
        );

        fijarLampara(
            lamparaRoja,
            estado === 'falla' && parpadeo,
            rojoEncendido,
            rojoApagado
        );
    };

    // NUEVO: actualización independiente mediante variables reales
    torre.userData.actualizarPorVariables = (
        verde: boolean,
        amarillo: boolean,
        rojo: boolean
    ) => {

        usaVariables = true;

        fijarLampara(
            lamparaVerde,
            verde,
            verdeEncendido,
            verdeApagado
        );

        fijarLampara(
            lamparaAmarilla,
            amarillo,
            amarilloEncendido,
            amarilloApagado
        );

        fijarLampara(
            lamparaRoja,
            rojo,
            rojoEncendido,
            rojoApagado
        );
    };

    return torre;
}

export default TorreLuz;
