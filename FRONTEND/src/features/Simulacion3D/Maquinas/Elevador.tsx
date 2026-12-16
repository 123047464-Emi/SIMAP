import * as THREE from 'three';
import { Y_PISO, caja, cilindro } from './Piezas/Materiales';

// Función para crear el elevador
function Elevador(
    ancho: number = 2.1,
    fondo: number = 1.5,
    alto: number = 3.2
) {

    // Creamos un grupo para guardar todas las piezas del elevador
    const elevador = new THREE.Group();

    // Calculamos las posiciones y medidas
    const mitadAncho = ancho / 2;
    const mitadFondo = fondo / 2;
    const centro = Y_PISO + alto / 2;

    // Definimos los colores
    const Aluminio = '#e8eaec';
    const colorRanura = '#1f2326';
    const colorCristal = '#bfe3ef';
    const colorInterior = '#8a9195';

    // Medidas de los perfiles de aluminio
    const perfil = 0.07;

    // Calculamos las medidas interiores
    const anchoInterior = ancho - perfil * 2;
    const fondoInterior = fondo - perfil * 2;
    const altoCristal = alto - perfil * 2;

    // Creamos los cuatro postes verticales de la estructura con sus ranuras negras
    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {

            const poste = caja(
                perfil,
                alto,
                perfil,
                Aluminio,
                x * (mitadAncho - perfil / 2),
                centro,
                z * (mitadFondo - perfil / 2)
            );

            elevador.add(poste);

            // Creamos las ranuras negras de cada poste
            for (const lado of [-1, 1]) {

                const ranuraLateral = caja(
                    0.006,
                    alto,
                    0.02,
                    colorRanura,
                    x * (mitadAncho - perfil / 2) + lado * perfil / 2,
                    centro,
                    z * (mitadFondo - perfil / 2)
                );

                elevador.add(ranuraLateral);

                const ranuraFrontal = caja(
                    0.02,
                    alto,
                    0.006,
                    colorRanura,
                    x * (mitadAncho - perfil / 2),
                    centro,
                    z * (mitadFondo - perfil / 2) + lado * perfil / 2
                );

                elevador.add(ranuraFrontal);
            }
        }
    }

    // Definimos las alturas de los marcos horizontales (abajo y arriba)
    const alturasMarcos = [
        Y_PISO + perfil / 2,
        Y_PISO + alto - perfil / 2
    ];

    // Creamos los marcos horizontales del frente y de atrás
    for (const y of alturasMarcos) {
        for (const z of [-1, 1]) {

            const marco = caja(
                anchoInterior,
                perfil,
                perfil,
                Aluminio,
                0,
                y,
                z * (mitadFondo - perfil / 2)
            );

            elevador.add(marco);

            // Creamos la ranura negra del marco
            const ranuraMarco = caja(
                anchoInterior,
                0.02,
                0.006,
                colorRanura,
                0,
                y,
                z * mitadFondo
            );

            elevador.add(ranuraMarco);
        }
    }

    // Creamos los marcos horizontales de los laterales
    for (const y of alturasMarcos) {
        for (const x of [-1, 1]) {

            const marco = caja(
                perfil,
                perfil,
                fondoInterior,
                Aluminio,
                x * (mitadAncho - perfil / 2),
                y,
                0
            );

            elevador.add(marco);

            // Creamos la ranura negra del marco
            const ranuraMarco = caja(
                0.006,
                0.02,
                fondoInterior,
                colorRanura,
                x * mitadAncho,
                y,
                0
            );

            elevador.add(ranuraMarco);
        }
    }

    // Creamos el panel transparente de la puerta frontal
    const cristal = caja(
        anchoInterior,
        altoCristal,
        0.012,
        colorCristal,
        0,
        centro,
        mitadFondo - perfil / 2,
        { opacidad: 0.16 }
    );

    elevador.add(cristal);

    // Creamos el panel transparente de atrás
    const cristalTrasero = caja(
        anchoInterior,
        altoCristal,
        0.012,
        colorCristal,
        0,
        centro,
        -(mitadFondo - perfil / 2),
        { opacidad: 0.18 }
    );

    elevador.add(cristalTrasero);

    // Creamos los paneles transparentes de los laterales
    for (const x of [-1, 1]) {

        const cristalLateral = caja(
            0.012,
            altoCristal,
            fondoInterior,
            colorCristal,
            x * (mitadAncho - perfil / 2),
            centro,
            0,
            { opacidad: 0.18 }
        );

        elevador.add(cristalLateral);
    }

    // Creamos el letrero de la puerta dibujando el texto en un canvas
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;

    const contexto = canvas.getContext('2d')!;
    contexto.fillStyle = '#e6e9ea';
    contexto.fillRect(0, 0, canvas.width, canvas.height);
    contexto.fillStyle = '#1b1f21';
    contexto.font = 'bold 40px Arial';
    contexto.textAlign = 'center';
    contexto.textBaseline = 'middle';
    contexto.fillText('DOOR 5', canvas.width / 2, canvas.height / 2);

    const letrero = new THREE.Mesh(
        new THREE.PlaneGeometry(0.42, 0.1),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas) })
    );

    letrero.position.set(
        0,
        Y_PISO + alto - perfil - 0.12,
        mitadFondo - perfil / 2 + 0.01
    );

    elevador.add(letrero);

    // Definimos la posición de las guías y el recorrido de la plataforma
    const zGuia = -mitadFondo + perfil + 0.09;
    const xGuia = 0.55;
    const yMin = Y_PISO + 0.35;
    const yMax = Y_PISO + alto - 0.45;

    // Creamos las dos guías verticales del mecanismo interior
    const guias = new THREE.Group();

    for (const x of [-1, 1]) {

        const guia = caja(
            0.05,
            alto - perfil * 2,
            0.05,
            colorInterior,
            x * xGuia,
            centro,
            zGuia
        );

        guias.add(guia);
    }

    elevador.add(guias);

    // Creamos el grupo del mecanismo que sube y baja
    const plataformaElevadora = new THREE.Group();

    // Creamos los carros que abrazan las guías
    for (const x of [-1, 1]) {

        const carro = caja(
            0.12,
            0.30,
            0.12,
            Aluminio,
            x * xGuia,
            0,
            0
        );

        plataformaElevadora.add(carro);
    }

    // Creamos la placa trasera que une los dos carros
    const placa = caja(
        xGuia * 2,
        0.10,
        0.04,
        Aluminio,
        0,
        0,
        0.04
    );

    plataformaElevadora.add(placa);

    // Creamos las vigas laterales de la charola
    const largoCharola = 0.9;

    for (const x of [-1, 1]) {

        const viga = caja(
            0.07,
            0.07,
            largoCharola,
            Aluminio,
            x * (xGuia - 0.05),
            -0.10,
            largoCharola / 2 + 0.05
        );

        plataformaElevadora.add(viga);
    }

    // Creamos los travesaños de la charola
    for (let i = 0; i < 6; i++) {

        const travesano = caja(
            xGuia * 2 - 0.1,
            0.03,
            0.06,
            colorInterior,
            0,
            -0.07,
            0.12 + i * 0.15
        );

        plataformaElevadora.add(travesano);
    }

    // Creamos el tope frontal de la charola
    const tope = caja(
        xGuia * 2 - 0.1,
        0.12,
        0.04,
        '#25292c',
        0,
        -0.04,
        largoCharola + 0.05
    );

    plataformaElevadora.add(tope);

    // Creamos la luz verde del mecanismo
    const luz = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 12, 12),
        new THREE.MeshBasicMaterial({ color: '#2cff5a' })
    );

    luz.position.set(xGuia - 0.12, 0.08, 0.08);

    plataformaElevadora.add(luz);

    // Colocamos el mecanismo dentro de las guías
    plataformaElevadora.position.set(
        0,
        yMin,
        zGuia
    );

    // Le damos un nombre para poder localizarlo y animarlo
    plataformaElevadora.name = 'plataformaElevadora';

    elevador.add(plataformaElevadora);

    // Creamos las bisagras de la puerta (lado derecho)
    for (const y of [Y_PISO + 0.35, Y_PISO + alto - 0.35]) {

        const bisagra = caja(
            0.05,
            0.14,
            0.03,
            '#a9aeb0',
            mitadAncho - perfil / 2,
            y,
            mitadFondo + 0.02
        );

        elevador.add(bisagra);
    }

    // Creamos la manija de la puerta (lado izquierdo)
    const xManija = -mitadAncho + perfil / 2 + 0.01;

    const manija = caja(
        0.035,
        0.40,
        0.035,
        '#1b1f21',
        xManija,
        centro,
        mitadFondo + 0.075
    );

    elevador.add(manija);

    // Creamos los soportes de la manija
    for (const y of [-1, 1]) {

        const soporte = caja(
            0.035,
            0.035,
            0.07,
            '#1b1f21',
            xManija,
            centro + y * 0.18,
            mitadFondo + 0.04
        );

        elevador.add(soporte);
    }

    // Creamos las patas de nivelación
    for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {

            const pata = cilindro(
                0.04,
                0.04,
                0.10,
                '#555b5e',
                x * (mitadAncho - 0.1),
                Y_PISO - 0.05,
                z * (mitadFondo - 0.1)
            );

            elevador.add(pata);
        }
    }

    // Guardamos una función para colocar la plataforma (0 = abajo, 1 = arriba)
    elevador.userData.mover = (valor: number) => {

        const limite = Math.min(1, Math.max(0, valor));

        plataformaElevadora.position.y = yMin + (yMax - yMin) * limite;
    };

    // Guardamos una función para que la plataforma suba y baje sola con el tiempo
    elevador.userData.animar = (tiempo: number, velocidad: number = 0.6) => {

        const valor = 0.5 + 0.5 * Math.sin(tiempo * velocidad);

        elevador.userData.mover(valor);
    };

    // Regresamos el grupo completo
    return elevador;
}

export default Elevador;