import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import './VisorMaquina3D.css';

import GapFiller from "../Maquinas/GapFiller";
import Atornillador from "../Maquinas/Atornillador";
import Assembly from "../Maquinas/Assembly";
import { vaciarCache } from "../Maquinas/Piezas/Materiales";
import AFT from "../Maquinas/AFT";
import BrazoRobot from "../Maquinas/Piezas/BrazoRobot";
import Router from "../Maquinas/Router";
import Banda from "../Maquinas/Piezas/conveyor";
import LabelCheck from "../Maquinas/Labelcheck";
import Jaula from "../Maquinas/Jaula";
import EnsambleManual2 from "../Maquinas/EnsambleManual2";
import Retrabajo from "../Maquinas/Retrabajo";
import YJLink from "../Maquinas/YJLink";
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import CrearEtiqueta from "./CrearEtiqueta";
import EnsambleManual from "../Maquinas/EnsambleManual";
import MaquinaBanda from "../Maquinas/MaquinaBanda";
import Elevador from "../Maquinas/Elevador";
import MaquinaSalida from "../Maquinas/MaquinaSalida";
import PanelMaquinas from "./PanelMaquinas";
import Boton from "../Maquinas/Piezas/BotonEmergencia";

const variablesAtornillador: Record<string, string> = {
  G_Variable2: 'Resultado OK/NOK',
  G_Variable3: 'Tiempo Atornillado',
  G_Variable4: 'Torque Actual',
  G_Variable6: 'Torque objetivo',
  G_Variable8: 'Angulo Actual'
};

function VisorMaquina3D() {

  const contenedorRef = useRef<HTMLDivElement>(null);

  //Guarda el nombre de la maquina seleccionada 
  const [maquinaSeleccionada, setMaquinaSeleccionada] = useState<string | null> (null);

  const [datosAtornillador1, setDatosAtornillador1] = useState<Record<string, string | number>>({});
  const [datosGrafica, setDatosGrafica] = useState<{ ciclo: string; valor: number }[]>([]);
  const [estadoAtornillador1, setEstadoAtornillador1] = useState('Esperando datos');



  useEffect(() => {

    if (!contenedorRef.current) return;

    const contenedor = contenedorRef.current;

    const socket = new WebSocket(
      "wss://pogo-dosage-erasable.ngrok-free.dev/ws"
    );

    const valoresAtornillador1: Record<string, string | number> = {
      G_Variable2: 'Sin dato',
      G_Variable3: 0,
      G_Variable4: 0,
      G_Variable6: 0,
      G_Variable8: 0,
      G_Variable11: 1,
      G_Variable12: 0,
      G_Variable13: 0
    };

    const diccionario: Record<string, string> = {
      G_Variable2: 'Resultado OK/NOK',
      G_Variable3: 'Tiempo Atornillado',
      G_Variable4: 'Torque Actual',
      G_Variable6: 'Torque objetivo',
      G_Variable8: 'Angulo Actual'
    };

    const etiquetaAtornillador1 = CrearEtiqueta('Atornillador 01', 'normal');
    const etiquetaAtornillador3 = CrearEtiqueta('Atornillador 03', 'normal');
    let cicloGrafica = 0;
    let tieneEstadoAtornillador = false;

    let torreAtornillador1: THREE.Object3D | undefined;

    const actualizarLecturaAtornillador1 = (
      variable: string,
      valor: string | number
    ) => {
      etiquetaAtornillador1?.actualizarLectura(
        diccionario[variable] ?? variable,
        valor
      );
      etiquetaAtornillador3?.actualizarLectura(
        diccionario[variable] ?? variable,
        valor
      );
    };

    // ACTUALIZAR TORRETA Y ESTADO DE ETIQUETA

    const actualizarAtornillador1 = () => {

      // Verde: Variable 11.
      const verde = valoresAtornillador1.G_Variable11 !== 0;

      // Amarillo: Variable 12.
      const amarillo = valoresAtornillador1.G_Variable13 !== 0;

      // Rojo: Variable 13.
      const rojo = valoresAtornillador1.G_Variable12 !== 0;

      // Actualizar torreta.
      torreAtornillador1?.userData.actualizarPorVariables?.(
        verde,
        amarillo,
        rojo
      );

      // Prioridad: rojo, amarillo y verde.
      const estadoEtiqueta =
        rojo
          ? 'critico'
          : amarillo
            ? 'alerta'
            : 'normal';

      etiquetaAtornillador1?.actualizarEstado(estadoEtiqueta);
      etiquetaAtornillador3?.actualizarEstado(estadoEtiqueta);
      if (!tieneEstadoAtornillador) return;
      setEstadoAtornillador1(estadoEtiqueta === 'critico'
        ? 'Crítico'
        : estadoEtiqueta === 'alerta'
          ? 'Con alarma'
          : 'En funcionamiento');
    };

    socket.onopen = () => {
      console.log("Conectado al WebSocket");
    };

    socket.onmessage = (evento) => {
      try {
        const datos = JSON.parse(evento.data);
        const variable = typeof datos.key === 'string'
          ? datos.key.split('.').pop()?.replace(/\s+/g, '')
          : undefined;
        const valor = datos.value;

        if (!variable || (typeof valor !== 'string' && typeof valor !== 'number')) return;

        if (variable in variablesAtornillador) {
          valoresAtornillador1[variable] = valor;
          setDatosAtornillador1((datosAnteriores) => ({
            ...datosAnteriores,
            [variable]: valor
          }));
          actualizarLecturaAtornillador1(variable, valor);

          if (variable === 'G_Variable4') {
            const valorNumerico = Number(valor);
            if (Number.isFinite(valorNumerico)) {
              cicloGrafica += 1;
              setDatosGrafica((datosAnteriores) => [
                ...datosAnteriores,
                { ciclo: String(cicloGrafica), valor: valorNumerico }
              ].slice(-30));
            }
          }
        }

        if (['G_Variable11', 'G_Variable12', 'G_Variable13'].includes(variable)) {
          const valorNumerico = Number(valor);
          if (!Number.isFinite(valorNumerico)) return;
          valoresAtornillador1[variable] = valorNumerico;
          tieneEstadoAtornillador = true;
          actualizarAtornillador1();
        }
      } catch (error) {
        console.error("Error al procesar mensaje:", error);
      }
    };

    socket.onerror = (error) => {
      console.error("Error WebSocket", error);
    };

    socket.onclose = () => {
      console.log("Conexión cerrada");
    };

    // ==========================================
    // MEDIDAS DEL VISOR
    // ==========================================

    const ancho = contenedor.clientWidth || 1450;
    const alto = contenedor.clientHeight || 600;

    // Escena.
    const escena = new THREE.Scene();

    escena.background = new THREE.Color("#ffffff");

    // Cámara.
    const camara = new THREE.PerspectiveCamera(
      45,
      ancho / alto,
      0.1,
      1000
    );

    camara.position.set(10, 8, 12);
    camara.lookAt(0, 0, 0);

    // Renderizador.
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
    });

    const labelRenderizador = new CSS2DRenderer();

    labelRenderizador.setSize(ancho, alto);

    labelRenderizador.domElement.style.position = 'absolute';
    labelRenderizador.domElement.style.top = '0';
    labelRenderizador.domElement.style.pointerEvents = 'none';

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(ancho, alto);

    contenedor.replaceChildren(
      renderer.domElement,
      labelRenderizador.domElement
    );

    // ==========================================
    // REDIMENSIONAR VISOR
    // ==========================================

    const observador = new ResizeObserver(() => {

      const nuevoAncho = contenedor.clientWidth;
      const nuevoAlto = contenedor.clientHeight;

      if (nuevoAncho === 0 || nuevoAlto === 0) return;

      camara.aspect = nuevoAncho / nuevoAlto;
      camara.updateProjectionMatrix();

      renderer.setSize(nuevoAncho, nuevoAlto);
      labelRenderizador.setSize(nuevoAncho, nuevoAlto);

    });

    observador.observe(contenedor);

    // ==========================================
    // CONTROLADOR DE CÁMARA
    // ==========================================

    const controlador = new OrbitControls(
      camara,
      renderer.domElement
    );

    controlador.enableDamping = true;
    controlador.dampingFactor = 0.05;
    controlador.target.set(0, 0, 0);

    // ==========================================
    // PISO
    // ==========================================

    const gpiso = new THREE.PlaneGeometry(70, 50);

    const materialpiso = new THREE.MeshStandardMaterial({
      color: '#6b7480'
    });

    const piso = new THREE.Mesh(gpiso, materialpiso);

    piso.rotation.x = -Math.PI / 2;
    piso.position.y = -1;

    escena.add(piso);

    // ==========================================
    // ILUMINACIÓN
    // ==========================================

    const ambientLight = new THREE.AmbientLight(0xffffff, 1);

    escena.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(
      0xffffff,
      2
    );

    directionalLight.position.set(5, 4, 7);

    escena.add(directionalLight);

    // ==========================================
    // CREAR MÁQUINAS
    // ==========================================

    const GapFiller1 = GapFiller();
    const GapFiller2 = GapFiller();
    const GapFiller3 = GapFiller();
    const gapFillers = [GapFiller1, GapFiller2, GapFiller3];
    const torresGapFiller: THREE.Object3D[] = [];

    gapFillers.forEach((maquina) => {
      maquina.traverse((objeto) => {
        if (objeto.userData.esTorreLuz) torresGapFiller.push(objeto);
      });
    });

    let estadoSimulacion = true;
    torresGapFiller.forEach((torre) => {
      torre.userData.actualizarPorVariables?.(true, false, false);
    });
    const tiempoCambioGapFiller = window.setInterval(() => {
      estadoSimulacion = !estadoSimulacion;
      torresGapFiller.forEach((torre) => {
        torre.userData.actualizarPorVariables?.(
          estadoSimulacion,
          !estadoSimulacion,
          false
        );
      });
    }, 5000);

    // ==========================================
    // ATORNILLADOR 1
    // ==========================================

    const Atornillador1 = Atornillador(2.4);

    Atornillador1.add(etiquetaAtornillador1.etiqueta);
    etiquetaAtornillador1.etiqueta.position.set(0, 4.3, 0);
    etiquetaAtornillador1.etiqueta.visible = false;

    const variablesEtiqueta = [
      'G_Variable2',
      'G_Variable3',
      'G_Variable4',
      'G_Variable6'
    ];

    let indiceLectura = 0;
    const cambiarLectura = () => {
      const variable = variablesEtiqueta[indiceLectura];
      actualizarLecturaAtornillador1(variable, valoresAtornillador1[variable]);
      indiceLectura = (indiceLectura + 1) % variablesEtiqueta.length;
    };
    cambiarLectura();
    const tiempoCambioEtiqueta = window.setInterval(cambiarLectura, 5000);

    // ==========================================
    // BUSCAR TORRETA DEL ATORNILLADOR
    // ==========================================

    Atornillador1.traverse((objeto) => {

      if (
        objeto.userData.esTorreLuz &&
        !torreAtornillador1
      ) {

        torreAtornillador1 = objeto;

      }

    });

    console.log(
      "Torre del Atornillador encontrada:",
      torreAtornillador1
    );

    // ==========================================
    // OTROS ATORNILLADORES
    // ==========================================

    const Atornillador2 = Atornillador(3);
    const Atornillador3 = Atornillador(3);

    //etiquetaAtornillador2 = CrearEtiqueta(
    //  'Atornillador 02',
    //  'normal'
    //);
    Atornillador3.add(etiquetaAtornillador3.etiqueta);

    //etiquetaAtornillador2.etiqueta.position.set(0, -1, 0);
    etiquetaAtornillador3.etiqueta.position.set(0, 4.3, 0);
    etiquetaAtornillador3.etiqueta.visible=false;
    actualizarLecturaAtornillador1(
      variablesEtiqueta[0],
      valoresAtornillador1[variablesEtiqueta[0]]
    );
    actualizarAtornillador1();

    // ==========================================
    // ASSEMBLY
    // ==========================================

    const Assembly1 = Assembly(2.4);
    const Assembly2 = Assembly(3.5);

    const BrazoR = BrazoRobot(1.2, '#ffffff');
    BrazoR.position.set(3, 0, -1.2);

    const Assembly3 = Assembly(3);

    // ==========================================
    // BRAZOS ROBÓTICOS
    // ==========================================

    const RobotBrazo = BrazoRobot(3, '#f74e00' );
    RobotBrazo.position.set(-4, 0, 10);

    const RobotBrazo2 = BrazoRobot(3, '#f74e00');
    RobotBrazo2.position.set(-2, 0, 18);

    // ==========================================
    // POSICIONES DE MÁQUINAS
    // ==========================================

    GapFiller1.position.set(-8, 0, 0.5);

    GapFiller2.position.set(-8, 0, -2.5);
    GapFiller2.rotation.y = Math.PI;

    GapFiller3.position.set(-5.5, 0, -1);

    Atornillador1.position.set(0.4, 0, -1);

    Atornillador2.position.set(8, 0, 1.5);
    Atornillador2.rotation.y = -Math.PI / 2;

    Atornillador3.position.set(8, 0, 10.8);
    Atornillador3.rotation.y = -Math.PI / 2;

    Assembly1.position.set(-2.5, 0, -1);
    Assembly2.position.set(4, 0, -1);

    Assembly3.position.set(8, 0, 6.5);
    Assembly3.rotation.y = -Math.PI / 2;

    // ==========================================
    // AFT
    // ==========================================

    const AFT2 = AFT();
    AFT2.position.set(-7.5, 0, 11.9);
    AFT2.rotation.y = Math.PI / 2;

    const AFT3 = AFT();
    AFT3.position.set(-0.5, 0, 9.5);
    AFT3.rotation.y = -Math.PI / 2;

    const AFT5 = AFT();
    AFT5.position.set(-6, 0, 18.9);
    AFT5.rotation.y = Math.PI / 2;

    const AFT7 = AFT();
    AFT7.position.set(1, 0, 16.5);
    AFT7.rotation.y = -Math.PI / 2;

    const AFT01 = AFT();
    AFT01.position.set(-30.5, 0, -3);

    const AFT03 = AFT();
    AFT03.position.set(-28, 0, 5.8);
    AFT03.rotation.y = Math.PI;

    //Agregamos el boton de emergencia
    const emergencia=Boton();
    emergencia.position.set(-25.2, 2.5, 6.4);
    emergencia.rotation.y=Math.PI/2

    // ==========================================
    // BRAZO 3
    // ==========================================

    const Brazo3 = BrazoRobot(3, '#f74e00');
    Brazo3.position.set(-29, 0, 0);

    // ==========================================
    // ROUTER
    // ==========================================

    const Router1 = Router(5);
    Router1.position.set(-30, 0, 9.3);
    Router1.rotation.y = Math.PI / 2;

    // ==========================================
    // BANDAS
    // ==========================================

    const banda1 = Banda(5, 1);
    banda1.position.set(-9.5, -1, -1);

    const bandaGapAt=Banda(4, 1);
    bandaGapAt.position.set(3.4, -1, -1);

    const bandaGap2=Banda(4,1);
    bandaGap2.position.set(-2.8, -1,-1)

    const banda2 = Banda(6, -1);
    banda2.position.set(8, -1, 11.8);
    banda2.rotation.y = Math.PI / 2;

    const banda3 = Banda(6, -1);
    banda3.position.set(4.5, -1, 14.3);

    const banda4 = Banda(7, -1);
    banda4.position.set(-1.2, -1, 14.3);

    const bandacentro = Banda(4, -1);
    bandacentro.position.set(-2.1, -1, 14.3);

    const bandacentro2 = Banda(4, -1);
    bandacentro2.position.set(-6.5, -1, 14.3);

    const banda5 = Banda(2, 1);
    banda5.position.set(6.5, -1, -0.9);

    const banda6 = Banda(2, -1);
    banda6.position.set(8, -1, -0.32);
    banda6.rotation.y = Math.PI / 2;

    const bandarobot = Banda(6, 1);
    bandarobot.position.set(-26.1, -1, 2);
    bandarobot.rotation.y = Math.PI / 2;

    const bandaDerecha = Banda(4.5, 1);
    bandaDerecha.position.set(-24.2, -1, -1);

    const bandaF1 = Banda(2, -1);
    bandaF1.position.set(8, -1, 4);
    bandaF1.rotation.y = Math.PI / 2;

    const bandaF2 = Banda(2, -1);
    bandaF2.position.set(8, -1, 9);
    bandaF2.rotation.y = Math.PI / 2;

    // ==========================================
    // LABEL CHECK
    // ==========================================

    const labelCheck = LabelCheck(3.5);
    labelCheck.position.set(-10.3, 0, 14);
    labelCheck.rotation.y = Math.PI;

    const labelCheck1 = LabelCheck(3.5);
    labelCheck1.position.set(-13.9, 0, 14);
    labelCheck1.rotation.y = Math.PI;

    const labelCheck2 = LabelCheck(3.5);
    labelCheck2.position.set(-17.5, 0, 14);
    labelCheck2.rotation.y = Math.PI;

    // JAULAS

    const jaula1 = Jaula(10, 6.5, 6);
    jaula1.position.set(-28.5, -1, 1.5);
    jaula1.rotation.y = Math.PI / 2;

    const jaula2 = Jaula(5, 5, 6);
    jaula2.position.set(-4, -1, 10.7);

    const jaula3 = Jaula(5, 5, 6);
    jaula3.position.set(-2.6, -1, 17.7);

    // ENSAMBLE MANUAL

    const ensamble2 = EnsambleManual2();
    ensamble2.position.set(-17, 0, -1.2);

    const ensamble = EnsambleManual();
    ensamble.position.set(-23.5, 0, 2.7);
    ensamble.rotation.y=Math.PI/2

    const bandaensamble=Banda(5.5, 1);
    bandaensamble.position.set(-25, -1, 2.3);
    bandaensamble.rotation.y=Math.PI/2

    // RETRABAJO

    const retrabajo1 = Retrabajo();
    retrabajo1.position.set(8, 0, 18.5);

    // YJLINK

    const yjlink = YJLink();
    yjlink.position.set(-30, 0, 16);
    yjlink.rotation.y = Math.PI / 2;

    //Maquina banda
    const maquinabanda1= MaquinaBanda();
    maquinabanda1.position.set(4,0,14.2)
    maquinabanda1.rotation.y= -Math.PI*3;


    //Agregamos elevador
    const elevador=Elevador(1.5, 1.5, 2) //ancho, fondo, alto
    elevador.position.set(-26, 0, 6.1)
    //Agregamos maquina de salida
    const salida1=MaquinaSalida();
    salida1.position.set(-20.2, -0.3, 14);
    salida1.rotation.y=Math.PI/2;

    // AGREGAR MÁQUINAS A ESCENA

    escena.add(salida1, elevador,  GapFiller1, GapFiller2, GapFiller3,Assembly1, Atornillador1, Assembly2,Atornillador2, Assembly3, Atornillador3,RobotBrazo, RobotBrazo2,AFT2, AFT3, AFT5, AFT7, AFT01, AFT03,Brazo3, Router1,
      banda1, banda2, banda3, banda4, banda5, banda6,labelCheck, labelCheck1, labelCheck2,jaula1, jaula2, jaula3,BrazoR, ensamble2, retrabajo1, yjlink,bandarobot, bandaDerecha, bandaF1, bandaF2, ensamble, maquinabanda1, 
      bandaGapAt, bandaGap2, bandaensamble, bandacentro, bandacentro2, emergencia
    );

    // MÁQUINAS CON MOVIMIENTO

    const maquinas3D: THREE.Group[] = [
      elevador, GapFiller1, GapFiller2, GapFiller3,
      Atornillador1, Atornillador2, Atornillador3,
      Assembly1, Assembly2, Assembly3,
      RobotBrazo, RobotBrazo2, Brazo3, Router1,
      banda1, banda2, banda3, banda4, banda5, banda6,
      labelCheck, labelCheck1, labelCheck2,
      jaula1, jaula2, jaula3, BrazoR,
      retrabajo1, yjlink, bandarobot,
      bandaDerecha, bandaF1, bandaF2, maquinabanda1, salida1, bandaGapAt, bandaGap2, bandaensamble, bandacentro, bandacentro2, AFT01, AFT03, AFT2, AFT3, AFT5,  AFT7
    ];

    // ==========================================
    // MÁQUINAS SELECCIONABLES
    // ==========================================

    const seleccionables: THREE.Group[] = [
      GapFiller1, GapFiller2, GapFiller3,
      Atornillador1, Atornillador2, Atornillador3,
      Assembly1, Assembly2, Assembly3,
      RobotBrazo, RobotBrazo2, Brazo3, BrazoR,
      AFT3, AFT5, AFT7, AFT01, AFT03,
      Router1, labelCheck, labelCheck1, labelCheck2,
      ensamble2, retrabajo1, ensamble, maquinabanda1, salida1
    ];

    const nombres: string[] = [
      'Gap Filler 1', 'Gap Filler 2', 'Gap Filler 3',
      'Atornillador 1', 'Atornillador 2', 'Atornillador 3',
      'Assembly 1', 'Assembly 2', 'Assembly 3',
      'Brazo robótico 1', 'Brazo robótico 2',
      'Brazo robótico 3', 'Brazo robótico 4',
      'AFT 1', 'AFT 2', 'AFT 3', 'AFT 4', 'AFT 5',
      'AFT 6', 'Router', 'Label Check 1',
      'Label Check 2', 'Label Check 3',
      'Ensamble manual 1', 'Ensamble manual 2',
      'Retrabajo', 'Maquina banda', 'Salida'
    ];

    seleccionables.forEach((maquina, i) => {

      maquina.userData.nombre = nombres[i];

    });

    // ==========================================
    // SELECCIÓN DE MÁQUINAS
    // ==========================================

    const rayo = new THREE.Raycaster();

    const puntero = new THREE.Vector2();

    const buscarMaquina = (evento: MouseEvent) => {

      const zona = renderer.domElement.getBoundingClientRect();

      puntero.x = (
        (evento.clientX - zona.left) / zona.width
      ) * 2 - 1;

      puntero.y = -(
        (evento.clientY - zona.top) / zona.height
      ) * 2 + 1;

      rayo.setFromCamera(puntero, camara);

      const clic = rayo.intersectObjects(
        seleccionables,
        true
      );

      if (clic.length === 0) return null;

      let objeto: THREE.Object3D | null =
        clic[0].object;

      while (objeto && !objeto.userData.nombre) {

        objeto = objeto.parent;

      }

      return objeto;

    };

    // ==========================================
    // ENFOQUE DE CÁMARA
    // ==========================================

    let enfoque: {
      posicion: THREE.Vector3;
      objetivo: THREE.Vector3
    } | null = null;

    let vistaGeneral: {
      posicion: THREE.Vector3;
      objetivo: THREE.Vector3
    } | null = null;

    let inicioClic: {
      x: number;
      y: number
    } | null = null;

    const enfocar = (maquina: THREE.Object3D) => {

      const limites = new THREE.Box3().setFromObject(maquina);

      const centro = limites.getCenter(
        new THREE.Vector3()
      );

      const radio = limites.getBoundingSphere(
        new THREE.Sphere()
      ).radius;

      const fovVertical = THREE.MathUtils.degToRad(
        camara.fov
      );

      const fovHorizontal = 2 * Math.atan(
        Math.tan(fovVertical / 2) * camara.aspect
      );

      const distancia = (
        radio / Math.sin(
          Math.min(fovVertical, fovHorizontal) / 2
        )
      ) * 1.05;

      const frente = new THREE.Vector3(0, 0, 1)
        .applyQuaternion(
          maquina.getWorldQuaternion(
            new THREE.Quaternion()
          )
        );

      frente.y = 0;
      frente.normalize();

      const elevacion = THREE.MathUtils.degToRad(10);

      const direccion = frente
        .multiplyScalar(Math.cos(elevacion))
        .add(
          new THREE.Vector3(
            0,
            Math.sin(elevacion),
            0
          )
        );

      enfoque = {
        posicion: centro.clone().add(
          direccion.multiplyScalar(distancia)
        ),
        objetivo: centro
      };

    };

    const alPresionar = (evento: PointerEvent) => {

      inicioClic = {
        x: evento.clientX,
        y: evento.clientY
      };

      enfoque = null;

    };

    const alSoltar = (evento: PointerEvent) => {

      if (!inicioClic) return;

      const movio = Math.hypot(
        evento.clientX - inicioClic.x,
        evento.clientY - inicioClic.y
      ) > 5;

      inicioClic = null;

      if (movio) return;

      const maquina = buscarMaquina(evento);

      if (maquina) {

        if (!vistaGeneral) {
          vistaGeneral = {
            posicion: camara.position.clone(),
            objetivo: controlador.target.clone()
          };
        }

        setMaquinaSeleccionada(String(maquina.userData.nombre));

        // Ocultar todas las etiquetas
        etiquetaAtornillador1.etiqueta.visible = false;
        etiquetaAtornillador3.etiqueta.visible = false;

        // Mostrar la etiqueta de la máquina seleccionada
        if (maquina.userData.nombre === 'Atornillador 1') {
          etiquetaAtornillador1.etiqueta.visible = false;
          if (!tieneEstadoAtornillador) {
            setEstadoAtornillador1('Esperando datos');
          }
        }

        if (maquina.userData.nombre === 'Atornillador 3') {
          etiquetaAtornillador3.etiqueta.visible = false;
        }

        enfocar(maquina);

      } else {

        // Ocultar todas las etiquetas al deseleccionar
        etiquetaAtornillador1.etiqueta.visible = false;
        etiquetaAtornillador3.etiqueta.visible = false;

        // Quitar la selección
        setMaquinaSeleccionada(null);

        if (vistaGeneral) {
          enfoque = vistaGeneral;
          vistaGeneral = null;
        }

      }

    };

    renderer.domElement.addEventListener(
      'pointerdown',
      alPresionar
    );

    renderer.domElement.addEventListener(
      'pointerup',
      alSoltar
    );

    // ==========================================
    // ANIMACIÓN
    // ==========================================

    const inicio = performance.now();
    const reloj= new THREE.Clock();
    let animationId: number;

    const animate = () => {

      animationId = requestAnimationFrame(animate);

      elevador.userData.animar(reloj.getElapsedTime());
      retrabajo1.userData.animar(reloj.getElapsedTime());
      salida1.userData.animar(reloj.getElapsedTime());

      
      const tiempo = (
        performance.now() - inicio
      ) / 1000;

      // Actualizar movimiento de máquinas.
      maquinas3D.forEach((maquina) => {

        maquina.userData.actualizar?.(tiempo);

      });

      // Movimiento de cámara.
      if (enfoque) {

        camara.position.lerp(
          enfoque.posicion,
          0.08
        );

        controlador.target.lerp(
          enfoque.objetivo,
          0.08
        );

        if (
          camara.position.distanceTo(
            enfoque.posicion
          ) < 0.02
        ) {

          enfoque = null;

        }

      }

      controlador.update();

      renderer.render(escena, camara);

      labelRenderizador.render(
        escena,
        camara
      );

    };

    animate();

    // ==========================================
    // LIMPIEZA
    // ==========================================

    return () => {

      socket.close();

      if (tiempoCambioGapFiller !== undefined) {
        window.clearInterval(tiempoCambioGapFiller);
      }
      if (tiempoCambioEtiqueta !== undefined) {
        window.clearInterval(tiempoCambioEtiqueta);
      }

      cancelAnimationFrame(animationId);

      observador.disconnect();

      controlador.dispose();

      renderer.domElement.removeEventListener(
        'pointerdown',
        alPresionar
      );

      renderer.domElement.removeEventListener(
        'pointerup',
        alSoltar
      );

      escena.traverse((objeto) => {

        if (objeto instanceof THREE.Mesh) {

          objeto.geometry.dispose();

          const materiales = Array.isArray(
            objeto.material
          )
            ? objeto.material
            : [objeto.material];

          materiales.forEach((material) => {

            material.map?.dispose();

            material.dispose();

          });

        }

      });

      vaciarCache();

      renderer.dispose();

      if (contenedor.contains(renderer.domElement)) {

        contenedor.removeChild(
          renderer.domElement
        );

      }

      if (
        contenedor.contains(
          labelRenderizador.domElement
        )
      ) {

        contenedor.removeChild(
          labelRenderizador.domElement
        );

      }

    };

  }, []);

  return (
    <div className="visor-maquina-layout">

      {/* Visor 3D */}
      <div
        ref={contenedorRef}
        className="visor-maquina-3D"
      />

      {/* Nombre de la máquina seleccionada */}
      {maquinaSeleccionada &&(
        <PanelMaquinas
          maquina={maquinaSeleccionada}
          datos={maquinaSeleccionada === 'Atornillador 1'
            ? Object.entries(datosAtornillador1).map(([variable, valor]) => ({
                nombre: variablesAtornillador[variable] ?? variable,
                valor
              }))
            : []}
          datosGrafica={maquinaSeleccionada === 'Atornillador 1' ? datosGrafica : []}
          nombreVariableGrafica="Torque"
          estado={maquinaSeleccionada === 'Atornillador 1'
            ? estadoAtornillador1
            : 'Esperando datos'}
        />
      )}
    </div>
    
  );

}

export default VisorMaquina3D;