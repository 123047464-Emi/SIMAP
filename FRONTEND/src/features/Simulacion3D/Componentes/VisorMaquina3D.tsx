import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import './VisorMaquina3D.css';
import GapFiller from "../Maquinas/GapFiller";
import Atornillador from "../Maquinas/Atornillador";
import Assembly from "../Maquinas/Assembly";
//import Retrabajo from "../Maquinas/Retrabajo";
import { vaciarCache } from "../Maquinas/Piezas/Materiales";
//import RobotGigante from "../Maquinas/Robot";
import AFT from "../Maquinas/AFT";
import BrazoRobot from "../Maquinas/Piezas/BrazoRobot";
import Router from "../Maquinas/Router";
import Banda from "../Maquinas/Piezas/conveyor";
import LabelCheck from "../Maquinas/Labelcheck";
import Jaula from "../Maquinas/Jaula";
//import EnsambleManual from "../Maquinas/EnsambleManual";
import EnsambleManual2 from "../Maquinas/EnsambleManual2";
import Retrabajo from "../Maquinas/Retrabajo";
import YJLink from "../Maquinas/YJLink";
import { CSS2DObject, CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js';
import CrearEtiqueta from "./CrearEtiqueta";

function VisorMaquina3D() {
  const contenedorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contenedorRef.current) return;

    // Guardamos el contenedor para usarlo también en la limpieza
    const contenedor = contenedorRef.current;

    const socket = new WebSocket(
      "ws://pogo-dosage-erasable.ngrok-free.dev/ws"
    );

    socket.onopen = () => {
      console.log("Conectado al WebSocket");
    };

    const diccionario={ 
      G_Variable2 : 'Resultado OK/NOK',
      G_Variable3 : 'Tiempo Atornillado',  
      G_Variable6: 'Torque Objetivo'
    }

    socket.onmessage = (evento) => {
      console.log(" Mensaje recibido:");
      console.log(evento.data);
    };

    socket.onerror = (error) => {
      console.error(" Error WebSocket", error);
    };

    socket.onclose = () => {
      console.log("🔌 Conexión cerrada");
    };

    // Medidas del visor, tomadas del contenedor para que la imagen no se deforme
    const ancho = contenedor.clientWidth || 1450;
    const alto = contenedor.clientHeight || 600;

    // Escena
    const escena = new THREE.Scene();
    escena.background = new THREE.Color("#ffffff");

    // Cámara
    const camara = new THREE.PerspectiveCamera(45, ancho / alto, 0.1, 1000);

    camara.position.set(10, 8, 12);
    camara.lookAt(0, 0, 0);

    // Renderizador
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
    });

    //Creamos el renderizador
    const labelRenderizador= new CSS2DRenderer(); //Encargado de dibujar html dentro de three.js
    //Agregamos el tamaño para que sea igual al de las maquinas
    labelRenderizador.setSize(ancho, alto);
    //Hacemos que se muestre justo arriba de las maquinas
    labelRenderizador.domElement.style.position = 'absolute';
    //Alineamos la etiqueta
    labelRenderizador.domElement.style.top= '0';
    //Evitamos que las etiquetas bloquen funciones como zoom, click, orbit, etc
    labelRenderizador.domElement.style.pointerEvents= 'none';


    // Limitamos la resolución a 2 para no gastar de más en pantallas muy densas
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(ancho, alto);

    // Evita acumular lienzos si el efecto vuelve a ejecutarse.
    contenedor.replaceChildren(renderer.domElement, labelRenderizador.domElement);

    // Ajustamos el visor cuando cambia el tamaño del contenedor
    const observador = new ResizeObserver(() => {
      const nuevoAncho = contenedor.clientWidth;
      const nuevoAlto = contenedor.clientHeight;

      if (nuevoAncho === 0 || nuevoAlto === 0) return;

      camara.aspect = nuevoAncho / nuevoAlto;
      camara.updateProjectionMatrix();
      renderer.setSize(nuevoAncho, nuevoAlto);
      labelRenderizador.setSize(nuevoAncho, nuevoAlto); //redimenciona el tamaño de la etiqueta
    });

    observador.observe(contenedor);

  //Controlador de la camara
  const controlador = new OrbitControls(camara,  renderer.domElement);
  controlador.enableDamping=true;
  controlador.dampingFactor=0.05;

  controlador.target.set(0,0,0);
  // Piso
  const gpiso = new THREE.PlaneGeometry(70, 50);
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
  //Agregamos su etiqueta
  const divetiqueta = CrearEtiqueta('Atornillador1', 'normal' );
  Atornillador1.add(divetiqueta.etiqueta);
  divetiqueta.etiqueta.position.set(0,-0.5,0)
  divetiqueta.actualizarEstado('alerta');
  divetiqueta.actualizarLectura('Temperatura', 60);
  
  //-----------------------------------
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

  const AFT2=AFT();
  AFT2.position.set(-7.5, 0, 11.9);
  AFT2.rotation.y=Math.PI/2;

  const AFT3=AFT();
  AFT3.position.set(-0.5, 0, 9.5);
  AFT3.rotation.y=-Math.PI/2;

    //----------------------------------------------------------
  const AFT5=AFT();
  AFT5.position.set(-6, 0, 18.9);
  AFT5.rotation.y=Math.PI/2;

  const AFT7=AFT();
  AFT7.position.set(1, 0, 16.5);
  AFT7.rotation.y=-Math.PI/2;

        //-----------------------------------------------------------------------------
  const AFT01=AFT();
  AFT01.position.set(-25.5, 0, -3);

  const AFT03=AFT();
  AFT03.position.set(-23, 0, 4);
  AFT03.rotation.y=Math.PI;


    //----------------------------------------------------------
  const Brazo3=BrazoRobot(3);
  Brazo3.position.set(-24, 0, 0);

    //--------------------------------------------------------------
  const Router1=Router(5);
  Router1.position.set(-25,  0, 7.5);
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

  const bandarobot= Banda(5,  1);
  bandarobot.position.set(-21.5, -1, 1);
  bandarobot.rotation.y=Math.PI/2;

  const bandaDerecha=Banda(2.5, 1);
  bandaDerecha.position.set(-20, -1, -1)

  //Eliminar estas bandas 
  const  bandaF1=Banda(2, -1);
  bandaF1.position.set(8, -1, 4);
  bandaF1.rotation.y=Math.PI/2;

  const  bandaF2=Banda(2, -1);
  bandaF2.position.set(8, -1, 9);
  bandaF2.rotation.y=Math.PI/2


  //----------------------------|------------------------
  const labelCheck = LabelCheck(3.5);
  labelCheck.position.set(-10.3, 0, 14);
  labelCheck.rotation.y=Math.PI;

  const labelCheck1 = LabelCheck(3.5);
  labelCheck1.position.set(-13.9, 0, 14);
  labelCheck1.rotation.y=Math.PI;

  const labelCheck2 = LabelCheck(3.5);
  labelCheck2.position.set(-17.5, 0, 14);
  labelCheck2.rotation.y=Math.PI;

  //----------------------------------
  const jaula1=Jaula(7, 6,  6);
  jaula1.position.set(-23.8, -1, 0.5)
  jaula1.rotation.y=Math.PI/2;

  const jaula2=Jaula(5, 5,  6);
  jaula2.position.set(-4, -1, 10.7)

  const jaula3=Jaula(5, 5,  6);
  jaula3.position.set(-2.6, -1, 17.7)

  //----------------------------------
  //const ensambleManual1=EnsambleManual(7);
 // ensambleManual1.position.set(-19.8,0, 2.5)
  //ensambleManual1.rotation.y=Math.PI/2;

  const ensamble2=EnsambleManual2(8);
  ensamble2.position.set(-15, 0, -1.2)

  //------------------------------------
  const retrabajo1=Retrabajo();
  retrabajo1.position.set(8, 0, 18);

  //----------------------------------------
  const yjlink = YJLink();
  yjlink.position.set(-25, 0, 14);
  yjlink.rotation.y=Math.PI/2;


    escena.add(GapFiller1,GapFiller2, GapFiller3, Assembly1, Atornillador1, Assembly2, 
      Atornillador2, Assembly3, Atornillador3, RobotBrazo, RobotBrazo2, AFT2, AFT3, AFT5, AFT7,  AFT01, AFT03, Brazo3, Router1, 
      banda1, banda2, banda3, banda4, banda5, banda6,  labelCheck, labelCheck1, labelCheck2, jaula1, jaula2, jaula3, BrazoR, ensamble2, retrabajo1, yjlink, bandarobot,
       bandaDerecha, bandaF1, bandaF2);

     // Reunimos las máquinas que tienen movimiento
    const maquinas3D: THREE.Group[] = [GapFiller1, GapFiller2, GapFiller3, Atornillador1, Atornillador2, Atornillador3,
      Assembly1, Assembly2, Assembly3, RobotBrazo, RobotBrazo2,  Brazo3, Router1, banda1, banda2, banda3, banda4, banda5, banda6,  labelCheck, labelCheck1, labelCheck2, jaula1,  jaula2, jaula3, BrazoR, retrabajo1, yjlink, bandarobot, 
      bandaDerecha, bandaF1, bandaF2];


    //Nombramos las maquinas que se pueden seleccionar
    const seleccionables: THREE.Group[] = [GapFiller1, GapFiller2, GapFiller3, Atornillador1, Atornillador2, Atornillador3,
      Assembly1, Assembly2, Assembly3, RobotBrazo, RobotBrazo2, Brazo3, BrazoR, AFT3, AFT5, AFT7, AFT01, AFT03,
      Router1, labelCheck, labelCheck1, labelCheck2,  ensamble2, retrabajo1]; 

    // Nombre de cada máquina, en el mismo orden que la lista de arriba
    const nombres: string[] = ['Gap Filler 1', 'Gap Filler 2', 'Gap Filler 3', 'Atornillador 1', 'Atornillador 2', 'Atornillador 3',
      'Assembly 1', 'Assembly 2', 'Assembly 3', 'Brazo robótico 1', 'Brazo robótico 2', 'Brazo robótico 3', 'Brazo robótico 4',
      'AFT 1', 'AFT 2', 'AFT 3', 'AFT 4', 'AFT 5', 'AFT 6', 'Router', 'Label Check 1', 'Label Check 2', 'Label Check 3',
      'Ensamble manual 1', 'Ensamble manual 2', 'Retrabajo'];

    // Guardamos el nombre dentro de cada máquina
    seleccionables.forEach((maquina, i) => {
      maquina.userData.nombre = nombres[i];
    });

    //Animacion que sale al tocar la maquina
    const rayo = new THREE.Raycaster();
    const puntero = new THREE.Vector2();

    const buscarMaquina=(evento: MouseEvent) =>{
      const zona = renderer.domElement.getBoundingClientRect(); //Obtiene la posicion y tamaño del objeto

      //Convertimos la posicion del cursor a coordenadas de -1 a 1
      puntero.x= ((evento.clientX -zona.left) / zona.width) * 2 - 1;
      puntero.y=-((evento.clientY - zona.top) / zona.height) * 2 + 1;
      rayo.setFromCamera(puntero, camara);

      //Revisamos con que pieza choca el puntero
      const clic = rayo.intersectObjects(seleccionables, true);

      if (clic.length === 0) return null;

      //Subimos desde la pieza tocada hasta llegar a la maquina completa
      let objeto: THREE.Object3D | null = clic[0].object;

      while (objeto && ! objeto.userData.nombre){
        objeto=objeto.parent;
      }

      return objeto;

    };

    // Posición a la que se mueve la cámara, y la vista que tenía antes de acercarse
    let enfoque: { posicion: THREE.Vector3; objetivo: THREE.Vector3 } | null = null;
    let vistaGeneral: { posicion: THREE.Vector3; objetivo: THREE.Vector3 } | null = null;
    let inicioClic: { x: number; y: number } | null = null;
    // Acerca la cámara al frente de una máquina
    const enfocar = (maquina: THREE.Object3D) => {
      const limites = new THREE.Box3().setFromObject(maquina);
      const centro = limites.getCenter(new THREE.Vector3());
      const radio = limites.getBoundingSphere(new THREE.Sphere()).radius;
      // Calculamos qué tan lejos poner la cámara para que la máquina quepa completa
      const fovVertical = THREE.MathUtils.degToRad(camara.fov);
      const fovHorizontal = 2 * Math.atan(Math.tan(fovVertical / 2) * camara.aspect);
      const distancia = (radio / Math.sin(Math.min(fovVertical, fovHorizontal) / 2)) * 1.05;
      // El frente de la máquina es su lado +z, tomando en cuenta hacia dónde está girada
      const frente = new THREE.Vector3(0, 0, 1).applyQuaternion(maquina.getWorldQuaternion(new THREE.Quaternion()));
      frente.y = 0;
      frente.normalize();
      // Cámara de frente, con una pequeña inclinación desde arriba
      const elevacion = THREE.MathUtils.degToRad(10);
      const direccion = frente.multiplyScalar(Math.cos(elevacion)).add(new THREE.Vector3(0, Math.sin(elevacion), 0));
      enfoque = { posicion: centro.clone().add(direccion.multiplyScalar(distancia)), objetivo: centro };
    };
    // Guardamos dónde se presionó el mouse, para distinguir un clic de un arrastre
    const alPresionar = (evento: PointerEvent) => {
      inicioClic = { x: evento.clientX, y: evento.clientY };
      // Si el usuario toma la cámara, dejamos de moverla automáticamente
      enfoque = null;
    };
    // Al soltar, si el mouse casi no se movió, fue un clic
    const alSoltar = (evento: PointerEvent) => {
      if (!inicioClic) return;
      const movio = Math.hypot(evento.clientX - inicioClic.x, evento.clientY - inicioClic.y) > 5;
      inicioClic = null;
      if (movio) return;
      const maquina = buscarMaquina(evento);
      if (maquina) {
        // Guardamos la vista general solo la primera vez, para poder regresar a ella
        if (!vistaGeneral) vistaGeneral = { posicion: camara.position.clone(), objetivo: controlador.target.clone() };
        enfocar(maquina);
      } else if (vistaGeneral) {
        // Clic en el vacío: regresamos a la vista general
        enfoque = vistaGeneral;
        vistaGeneral = null;
      }
    };
    renderer.domElement.addEventListener('pointerdown', alPresionar);
    renderer.domElement.addEventListener('pointerup', alSoltar);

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

            // Movemos la cámara poco a poco hacia la máquina (o de regreso a la vista general)
      if (enfoque) {
        camara.position.lerp(enfoque.posicion, 0.08);
        controlador.target.lerp(enfoque.objetivo, 0.08);
        if (camara.position.distanceTo(enfoque.posicion) < 0.02) enfoque = null;
      }

      controlador.update();

      renderer.render(escena, camara);
      labelRenderizador.render(escena, camara);
    };
    
    animate();

    // Limpieza
    return () => {
      socket.close()
      cancelAnimationFrame(animationId);
      observador.disconnect();
      controlador.dispose();

      renderer.domElement.removeEventListener('pointerdown', alPresionar);
      renderer.domElement.removeEventListener('pointerup', alSoltar);

      // Liberamos de la memoria las g
      // eometrías, materiales y texturas de la escena
      escena.traverse((objeto) => {
        if (objeto instanceof THREE.Mesh) {
          objeto.geometry.dispose();

          const materiales = Array.isArray(objeto.material)
            ? objeto.material
            : [objeto.material];

          materiales.forEach((material) => {
            material.map?.dispose();
            material.dispose();
          });
        }
      });

      // Liberamos lo que guarda Materiales.tsx para reutilizar
      vaciarCache();

      renderer.dispose();

      if (contenedor.contains(renderer.domElement)) {
        contenedor.removeChild(renderer.domElement);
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
