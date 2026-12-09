
import { CSS2DObject } from
  'three/addons/renderers/CSS2DRenderer.js';

type EstadoMaquina = 'normal' | 'alerta' | 'critico';

function CrearEtiqueta(
  equipmentId: string,
  estado: EstadoMaquina
) {

  const div = document.createElement('div');

  div.className = `etiqueta-maquina ${estado}`;

  div.innerHTML = `
    <div class="etiqueta-encabezado">
      <h3></h3>
      <span>${estado.toUpperCase()}</span>
    </div>

    <div class="etiqueta-lectura">
      <small>ESTADO</small>
      <p>Esperando datos...</p>
    </div>
  `;

  // Nombre fijo del equipo.
  const nombreElemento = div.querySelector(
    '.etiqueta-encabezado h3'
  ) as HTMLHeadingElement;

  nombreElemento.textContent = equipmentId;

  const estadoElemento = div.querySelector(
    '.etiqueta-encabezado span'
  ) as HTMLSpanElement;

  const lecturaTitulo = div.querySelector(
    '.etiqueta-lectura small'
  ) as HTMLElement;

  const lecturaElemento = div.querySelector(
    '.etiqueta-lectura p'
  ) as HTMLParagraphElement;

  // Actualizar el estado y el color del contorno.
  const actualizarEstado = (
    nuevoEstado: EstadoMaquina
  ) => {

    div.classList.remove(
      'normal',
      'alerta',
      'critico'
    );

    div.classList.add(nuevoEstado);

    estadoElemento.textContent =
      nuevoEstado.toUpperCase();
  };

  // Actualizar únicamente la lectura.
  const actualizarLectura = (
    variable: string,
    valor: string | number
  ) => {

    lecturaTitulo.textContent = variable;
    lecturaElemento.textContent = String(valor);

  };

  return {
    etiqueta: new CSS2DObject(div),
    elemento: div,
    actualizarEstado,
    actualizarLectura,
    lecturaElemento,
    estadoElemento
  };

}

export default CrearEtiqueta;
