import { OrbitControls } from "three/examples/jsm/Addons.js";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import './VisorMaquina3D.css';
import GapFiller from "../Maquinas/GapFiller";
import Atornillador from "../Maquinas/Atornillador";
import Assembly from "../Maquinas/Assembly";
//import Retrabajo from "../Maquinas/Retrabajo";
//import RobotGigante from "../Maquinas/Robot";
import AFT from "../Maquinas/AFT";
import BrazoRobot from "../Maquinas/Piezas/BrazoRobot";
import Router from "../Maquinas/Router";
import Banda from "../Maquinas/Piezas/conveyor";
import LabelCheck from "../Maquinas/Labelcheck";
import Jaula from "../Maquinas/Jaula";
import EnsambleManual from "../Maquinas/EnsambleManual";
import EnsambleManual2 from "../Maquinas/EnsambleManual2";
import Retrabajo from "../Maquinas/Retrabajo";


function VisorMaquina3D() {
  const contenedorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contenedorRef.current) return;

    // Escena
    const escena = new THREE.Scene();
    escena.background = new THREE.Color("#ffffff");

    // Cámara
    const camara = new THREE.PerspectiveCamera(45, 600 / 400, 0.1, 1000);

    camara.position.set(10, 8, 12);
    camara.lookAt(0, 0, 0);

    // Renderizador
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
    });

    renderer.setSize(1450, 600);

    // Evita acumular lienzos si el efecto vuelve a ejecutarse.
    contenedorRef.current.replaceChildren(renderer.domElement);

  //Controlador de la camara
  const controlador = new OrbitControls(camara,  renderer.domElement);
  controlador.enableDamping=true;
  controlador.dampingFactor=0.05;

  controlador.target.set(0,0,0);
  // Piso
  const gpiso = new THREE.PlaneGeometry(50, 50);
  const materialpiso = new THREE.MeshStandardMaterial({color: '#6b7480'});

  const piso = new THREE.Mesh(gpiso, materialpiso);
  piso.rotation.x = -Math.PI / 2;
  piso.position.y = -1;
  escena.add(piso);

    // Iluminación
  const ambientLight = new THREE.AmbientLight(0xffffff, 1);
  escena.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
  directionalLight.position.set(5, 4, 7);
  escena.add(directionalLight);

    // Creamos la Gap Filler
  const GapFiller1 = GapFiller();
    //Creamos la GapFiller 2
  const GapFiller2 = GapFiller();
    //Creamos a GapFiller 3
  const GapFiller3=GapFiller();

    //------------------------------------------------------------------------------

    //Creamos atornilladores
  const Atornillador1=Atornillador(2.4);
  const Atornillador2=Atornillador(3);
  const Atornillador3=Atornillador(3);

    //------------------------------------------------------------------------------
    //Crear maquinas assembly
  const Assembly1=Assembly(2.4);
  const Assembly2=Assembly(3.5);
  const BrazoR= BrazoRobot(1.2);
  BrazoR.position.set(3, 0, -1.2);
  const Assembly3=Assembly(3);

    //-----------------------------------------------------------------------------
  const RobotBrazo=BrazoRobot(3);
  RobotBrazo.position.set(-4, 0, 10);

  const RobotBrazo2=BrazoRobot(3);
  RobotBrazo2.position.set(-2, 0, 18);
    //------------------------------------------------------------------------------
    //Posicion de maquinas, una detras de otra
  GapFiller1.position.set(-8, 0, 0.5);
  GapFiller2.position.set(-8, 0, -2.5); //Cambia la maquina hacia atras de la 1
  GapFiller2.rotation.y = Math.PI;

  GapFiller3.position.set(-5.5, 0, -1);
    //------------------------------------------------------------------------------

  Atornillador1.position.set(0.4, 0, -1);
  Atornillador2.position.set(8, 0, 1.5); //Gira la maquina a la izquierda
  Atornillador2.rotation.y=-Math.PI/2;
    
  Atornillador3.position.set(8, 0, 10.8); //Gira el atornillador
  Atornillador3.rotation.y=-Math.PI/2;

    //------------------------------------------------------------------------------
  Assembly1.position.set(-2.5, 0, -1);
  Assembly2.position.set(4,0,-1);
  Assembly3.position.set(8,  0,  6.5);
  Assembly3.rotation.y=-Math.PI/2;
    //Separamos en el eje x, la base mide 5 de ancho
    //maquina1.position.x=-3;
    //-----------------------------------------------------------------------------
  const AFT1=AFT();
  AFT1.position.set(-7, 0, 9.5);
  AFT1.rotation.y=Math.PI/2;

  const AFT2=AFT();
  AFT2.position.set(-7, 0, 11.9);
  AFT2.rotation.y=Math.PI/2;

  const AFT3=AFT();
  AFT3.position.set(-1, 0, 9.5);
  AFT3.rotation.y=-Math.PI/2;

  const AFT4=AFT();
  AFT4.position.set(-1, 0, 11.9);
  AFT4.rotation.y=-Math.PI/2;

    //----------------------------------------------------------
  const AFT5=AFT();
  AFT5.position.set(-5.5, 0, 16.5);
  AFT5.rotation.y=Math.PI/2;

  const AFT6=AFT();
  AFT6.position.set(-5.5, 0, 18.9);
  AFT6.rotation.y=Math.PI/2;

  const AFT7=AFT();
  AFT7.position.set(0.5, 0, 16.5);
  AFT7.rotation.y=-Math.PI/2;

  const AFT8=AFT();
  AFT8.position.set(0.5, 0, 18.9);
  AFT8.rotation.y=-Math.PI/2;

        //-----------------------------------------------------------------------------
  const AFT01=AFT();
  AFT01.position.set(-20.6, 0, -3);

  const AFT02=AFT();
  AFT02.position.set(-23, 0, -3);

  const AFT03=AFT();
  AFT03.position.set(-20.6, 0, 4);
  AFT03.rotation.y=Math.PI;

  const AFT04=AFT();
  AFT04.position.set(-23, 0, 4);
  AFT04.rotation.y=Math.PI;

    //----------------------------------------------------------
  const Brazo3=BrazoRobot(3);
  Brazo3.position.set(-21, 0, 0);

    //--------------------------------------------------------------
  const Router1=Router(5);
  Router1.position.set(-23,  0, 7.5);
  Router1.rotation.y=Math.PI/2;

    //-----------------------------------------------------
  const banda1 = Banda(4,1);
  banda1.position.set(-9,-1,-1);
  const banda2 = Banda(6, -1);
  banda2.position.set(8,-1, 11.8);
  banda2.rotation.y=Math.PI/2
  const banda3 = Banda(6, -1);
  banda3.position.set(4.5,-1, 14.3);
  const banda4 = Banda(6, -1);
  banda4.position.set(-1.2,-1, 14.3);
  const banda5 = Banda(2, 1);
  banda5.position.set(6.5,-1, -0.9);
  const banda6 = Banda(2, -1);
  banda6.position.set(8,-1, -0.32);
  banda6.rotation.y=Math.PI/2;
  const banda7 = Banda(6, 1);
  banda7.position.set(-18.9,-1, 0.5);
  banda7.rotation.y=Math.PI/2;

  //----------------------------|------------------------
  const labelCheck = LabelCheck(4);
  labelCheck.position.set(-9.3, 0, 14);
  labelCheck.rotation.y=Math.PI;

  const labelCheck1 = LabelCheck(4);
  labelCheck1.position.set(-11.6, 0, 14);
  labelCheck1.rotation.y=Math.PI;

  const labelCheck2 = LabelCheck(4);
  labelCheck2.position.set(-13.6, 0, 14);
  labelCheck2.rotation.y=Math.PI;
  const banda8 = Banda(4, 1);
  banda8.position.set(-23,-1, 12);
  banda8.rotation.y=Math.PI/2;

  //----------------------------------
  const jaula1=Jaula(7, 6,  6);
  jaula1.position.set(-21.2, -1, 0.5)
  jaula1.rotation.y=Math.PI/2;

  const jaula2=Jaula(5, 5,  6);
  jaula2.position.set(-4, -1, 10.7)

  const jaula3=Jaula(5, 5,  6);
  jaula3.position.set(-2.6, -1, 17.7)

  //----------------------------------
  const ensambleManual1=EnsambleManual(4.3);
  ensambleManual1.position.set(-17.3,0, 1.7)
  ensambleManual1.rotation.y=Math.PI/2;

  const ensamble2=EnsambleManual2(5.2);
  ensamble2.position.set(-13.7, 0, -1.2)

  //------------------------------------
  const retrabajo1=Retrabajo();
  retrabajo1.position.set(8, 0, 18);


    escena.add(GapFiller1,GapFiller2, GapFiller3, Assembly1, Atornillador1, Assembly2, 
      Atornillador2, Assembly3, Atornillador3, RobotBrazo, RobotBrazo2, AFT1, AFT2,AFT3, AFT4, AFT5, AFT6, AFT7, AFT8,  AFT01, AFT02,AFT03, AFT04, Brazo3, Router1, 
      banda1, banda2, banda3, banda4, banda5, banda6, banda7, banda8, labelCheck, labelCheck1, labelCheck2, jaula1, jaula2, jaula3, BrazoR, ensambleManual1, ensamble2, retrabajo1);

     // Reunimos las máquinas que tienen movimiento
    const maquinas3D: THREE.Group[] = [GapFiller1, GapFiller2, GapFiller3, Atornillador1, Atornillador2, Atornillador3,
      Assembly1, Assembly2, Assembly3, RobotBrazo, RobotBrazo2,  Brazo3, Router1, banda1, banda2, banda3, banda4, banda5, banda6, banda7, banda8, labelCheck, labelCheck1, labelCheck2, jaula1,  jaula2, jaula3, BrazoR, ensambleManual1];

    // Guardamos el momento en que inicia la animación
    const inicio = performance.now();

    // Animación
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Calculamos los segundos transcurridos desde que inició
      const tiempo = (performance.now() - inicio) / 1000;

      // Actualizamos el movimiento de cada máquina
      // Si una máquina no tiene actualizar(), se salta sin error
      maquinas3D.forEach((maquina) => maquina.userData.actualizar?.(tiempo));

      controlador.update();

      renderer.render(escena, camara);
    };
    
    animate();

    // Limpieza
    return () => {
      cancelAnimationFrame(animationId);
      controlador.disconnect();
      renderer.dispose();

      if (
        contenedorRef.current &&
        contenedorRef.current.contains(renderer.domElement)
      ) {
        contenedorRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={contenedorRef}
      className="visor-maquina-3D"
    />
  );
}

export default VisorMaquina3D;
