import * as THREE from 'three';
import GabineteR from './Piezas/GabineteR';
import { Y_GABINETE, caja, cilindro, etiqueta} from './Piezas/Materiales';
import Boton from './Piezas/BotonEmergencia';
import BotonNegro from './Piezas/BotonNegro';

function MaquinaBanda(
    ancho: number = 6.8,
    fondo: number = 1.8,
    altoBase: number = 0.75
) {

    const maquina = new THREE.Group();

    const gris = '#d9dcde';
    const grisOscuro = '#92999d';
    const frente = fondo / 2;

    // Función para agregar cajas
    const agregarCaja = (
        w: number, h: number, d: number,
        color: string, x: number, y: number, z: number
    ) => {
        const pieza = caja(w, h, d, color, x, y, z);
        maquina.add(pieza);
        return pieza;
    };

    // 1. GABINETE INFERIOR
    const base = GabineteR(ancho, fondo, altoBase);
    maquina.add(base);

    const yBase = Y_GABINETE + altoBase;

    // 2. COMPARTIMENTO DE COMPONENTES
    const altoComponentes = 1.05;
    const yComponentes = yBase + altoComponentes / 2;

    // Fondo del compartimento
    agregarCaja(
        ancho, altoComponentes, 0.10,
        gris, 0, yComponentes, -fondo / 2
    );

    // Laterales
    for (const lado of [-1, 1]) {
        agregarCaja(0.10, altoComponentes, fondo, grisOscuro,lado * (ancho / 2 - 0.05),yComponentes, 0);
    }

    // División central
    agregarCaja(
        0.06, altoComponentes, fondo,
        grisOscuro, 0, yComponentes, 0
    );

    // Cristales transparentes
    for (const lado of [-1, 1]) {

        const cristal = caja(
            ancho / 2 - 0.12,
            altoComponentes - 0.12,
            0.025,
            '#a9b7bc',
            lado * ancho / 4,
            yComponentes,
            frente + 0.025,
            {opacidad: 0.22}
        );

        maquina.add(cristal);
    }

    // Componentes neumáticos
    for (const lado of [-1, 1]) {

        const x = lado * ancho / 4;

        // Bloque superior
        agregarCaja(
            ancho * 0.29, 0.16, 0.18,
            '#858e93',
            x, yComponentes + 0.22, frente - 0.25
        );

        // Válvulas
        for (let i = 0; i < 5; i++) {
            agregarCaja(
                0.065, 0.24, 0.13,
                '#bfc4c6',
                x - 0.16 + i * 0.08,
                yComponentes - 0.02,
                frente - 0.25
            );
        }

        // Conectores
        for (let i = 0; i < 4; i++) {
            const conexion = cilindro(
                0.025, 0.025, 0.18,
                '#2682a6',
                x - 0.13 + i * 0.09,
                yComponentes - 0.24,
                frente - 0.20
            );

            maquina.add(conexion);
        }

        // Módulo lateral
        agregarCaja(
            0.16, 0.30, 0.17,
            '#aeb5b9',
            x + lado * 0.28,
            yComponentes + 0.02,
            frente - 0.24
        );
    }

    // 3. PANEL CERRADO INFERIOR
    agregarCaja(
        ancho, 0.70, fondo,
        gris, 0, yBase - 0.35, 0
    );

    // 4. VENTANA CENTRAL
    const altoVentana = 0.40;
    const yVentana = yBase + altoComponentes + altoVentana / 2;

    // Marco
    agregarCaja(
        ancho, altoVentana + 0.12, fondo,
        gris, 0, yVentana, 0
    );

    // Cristal oscuro
    const cristalCentral = caja(
        ancho - 0.16,
        altoVentana - 0.08,
        0.035,
        '#283136',
        0, yVentana, frente + 0.025,
        {opacidad: 0.75}
    );

    maquina.add(cristalCentral);

    // División vertical
    agregarCaja(
        0.045, altoVentana, 0.06,
        grisOscuro, 0, yVentana, frente + 0.045
    );

    // 5. GABINETE SUPERIOR
    const altoSuperior = 1.90;
    const ySuperior = yVentana + altoVentana / 2 + altoSuperior / 2 + 0.06;

    // Cuerpo principal
    agregarCaja(
        ancho, altoSuperior, fondo,
        gris, 0, ySuperior, 0
    );

    // Puertas
    for (const lado of [-1, 1]) {

        const x = lado * ancho / 4;

        agregarCaja(
            ancho / 2 - 0.045,
            altoSuperior - 0.10,
            0.055,
            '#e1e3e4',
            x, ySuperior, frente + 0.035
        );

        // Bisagras
        for (const y of [-0.75, 0.75]) {
            agregarCaja(
                0.055, 0.10, 0.045,
                '#92999d',
                lado * (ancho / 2 - 0.12),
                ySuperior + y,
                frente + 0.075
            );
        }
    }

    // División entre puertas
    agregarCaja(
        0.045, altoSuperior, 0.07,
        '#aab0b3', 0, ySuperior, frente + 0.07
    );

    // 6. REJILLAS DE VENTILACIÓN
    for (let i = 0; i < 6; i++) {

        // Rejilla izquierda
        agregarCaja(
            0.42, 0.035, 0.025,
            '#8e969a',
            -ancho * 0.32,
            ySuperior - 0.10 - i * 0.065,
            frente + 0.085
        );

        // Rejilla derecha
        agregarCaja(
            0.42, 0.035, 0.025,
            '#8e969a',
            ancho * 0.32,
            ySuperior + 0.55 - i * 0.065,
            frente + 0.085
        );
    }

    // 7. PANEL DE BOTONES
    const yBotones = ySuperior - 0.75;

    agregarCaja(
        0.70, 0.24, 0.10,
        '#bfc4c6',
        -ancho / 2 - 0.05,
        yBotones - 0.30,
        frente
    );

    const colores = [
        '#19c70c',
        '#19c70c',
        '#ffd426',
        '#d52b25'
    ];

    for (let i = 0; i < 4; i++) {

        const boton = cilindro(
            0.065, 0.065, 0.045,
            colores[i],
            -ancho / 2 - 0.27 + i * 0.15,
            yBotones - 0.30,
            frente + 0.08
        );

        boton.rotation.x = Math.PI / 2;
        maquina.add(boton);
    }

    // 8. TORRETA VERDE
    const xTorreta = ancho / 2 - 0.30;
    const yTorreta = ySuperior + altoSuperior / 2 + 0.25;

    agregarCaja(
        0.12, 0.18, 0.12,
        '#33383c',
        xTorreta, yTorreta - 0.13, 0
    );

    //Agregamos las etiquetas
    const Main = etiqueta('Main switch', 0.2, 0.3,'#077518','#ffffff', -0.5, 2, 1)
    const E1 = etiqueta('E1', 0.2, 0.3,'#e20e0e','#ffffff', -0.8, 2.3, 1)
    const blanco=etiqueta('blanco', 0.2, 0.3,'#e9e9e9','#645d5d', -3, 2.9, 1)
    const blanco2=etiqueta('blanco', 0.2, 0.3,'#ffffff','#645d5d', -0.17, 2.3, 1)
    const precaucion = etiqueta('Precaucion', 0.2, 0.3,'#e2c60e','#000000', 1.7, 2.7, 1)
    
    //Agregamos boton de emergencia
    const emergencia=Boton();
    emergencia.position.set(-0.5, 2.3, 1)
    //Agregamos boton
    const negro= BotonNegro();
    negro.position.set(2.2, 2.1, 1)
    maquina.add(Main, E1, emergencia, precaucion, negro, blanco, blanco2)

    return maquina;
}

export default MaquinaBanda;