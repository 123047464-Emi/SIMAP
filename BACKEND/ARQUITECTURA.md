# Arquitectura objetivo de SIMAP

Este documento organiza el backend existente y señala componentes reservados para desarrollo futuro. No implementa procesos.

## Flujo previsto

1. `ingestion_kafka/`: entrada de eventos de IoT in a Box mediante Kafka.
2. `transformation/` (existente): limpieza y transformación de los datos con Pandas; la interfaz entre procesos serán DataFrames, no archivos CSV.
3. `almacenamiento/`: persistencia paralela de los registros recibidos, con capacidad de 50,000 y retención FIFO.
4. `services/` y `api/` (existentes): carga/invocación del modelo, predicciones y entrega de resultados al frontend existente en `../FRONTEND`.
5. `train/` y `evaluation/` (existentes): entrenamiento inicial con dataset histórico y evaluación antes de publicar una versión del modelo en `models/`.
6. `reentrenamiento/`: aviso programado cada tres meses, aprobación manual, preparación de los últimos 50,000 registros, entrenamiento y evaluación de candidato. El modelo activo debe seguir atendiendo predicciones y solo sustituirse si el candidato satisface criterios acordados.

## Mapa del repositorio

- `api/`: API HTTP existente.
- `configuracion/`, `seguridad/`, `schemas/`: ajustes, seguridad y esquemas de solicitudes existentes.
- `obtencion/`: adquisición existente (actualmente incluye integración con InfluxDB).
- `ingestion_kafka/`: futuro adaptador de entrada Kafka.
- `transformation/`: scripts existentes de preparación y análisis histórico; futura preparación compartida de registros en DataFrames.
- `almacenamiento/`: futuro almacenamiento persistente limitado y FIFO.
- `services/`: preprocesamiento, predictor y cargador de modelo existentes.
- `train/`, `evaluation/`, `models/`: scripts existentes de entrenamiento/evaluación y artefactos de modelos conservados.
- `reentrenamiento/`: futuro ciclo trimestral con autorización y cambio controlado de versión.
- `DatosSucios/` y archivos `.csv` de raíz: datos históricos/de desarrollo conservados por su posible uso en preparación y entrenamiento.
- `../FRONTEND/`: frontend React y TypeScript fuera de este directorio; no se modificó.

## Decisiones pendientes

- Tecnología y ubicación del almacenamiento persistente, transacciones y criterio de orden para FIFO.
- Esquema/contrato de eventos Kafka, tópicos, particiones, garantías de entrega y manejo de duplicados.
- Esquema común de DataFrame, columnas, etiquetas y estrategia para alinear tiempo real con entrenamiento.
- Métricas y umbrales que habilitan la promoción de un modelo candidato, formato/versionado y reversión.
- Mecanismo del aviso trimestral y canal/proceso de autorización manual.
- Contrato de resultados y canal de actualización que consumirá el frontend para estados, anomalías, gráficas y alertas.
- Relación entre modelos actuales basados en YDF y el objetivo Random Forest; selección de artefacto/productor oficial.

## Alcance de esta preparación

Solo se documenta la arquitectura prevista. No se implementa lógica ni se reubican archivos existentes. Los archivos de caché Python (`__pycache__/` y `.pyc`) son residuos regenerables ignorados por Git y se eliminan; los datasets, scripts, modelos, configuraciones y frontend se conservan.
