/* Guiones de voz Fenix (eleven_v4 + Audio Tags) para ROI-AI · corporate.fenix.ninja */

window.ROI_AUDIO_DATA = {
  tabs: {
    resumen: {
      id: 'tab-resumen',
      title: 'De pilotos aislados a ROI real',
      src: 'audio/tab-resumen.mp3',
      script:
        '[curious] ¿Por qué tantas empresas gastan meses en pilotos de inteligencia artificial que nunca llegan a devolver un solo euro? [confident] La respuesta casi nunca es el modelo... es el impuesto de repetición. Cada vez que montas un agente desde cero, vuelves a pagar la integración, la seguridad y el monitoreo. [dramatic] Cuando cambias al ciclo construir, lanzar y gestionar con una plantilla reutilizable, el tiempo del segundo agente cae en picado. [softly] Usa el modo lectura crítica arriba para separar el marketing de la realidad y entender en qué nivel de autonomía te conviene empezar hoy.'
    },
    arquitectura: {
      id: 'tab-arquitectura',
      title: 'Arquitectura, runtime y anti vendor lock-in',
      src: 'audio/tab-arquitectura.mp3',
      script:
        '[warmly] Elegir mal la arquitectura de un agente es la forma más rápida de comerte tu margen antes de escalar. [confident] Aquí tienes el mapa completo para decidir con cabeza fría: primero si de verdad necesitas un agente o te basta un flujo determinista mucho más barato... y segundo qué runtime encaja con tu volumen, desde serverless hasta contenedores o Kubernetes. [serious] Si atas tu lógica a un solo proveedor, mañana no podrás cambiar de modelo cuando baje el precio o mejore la latencia. [softly] Apóyate en estándares abiertos como eme ce pe y OpenTelemetry para quedarte con el control.'
    },
    roi: {
      id: 'tab-roi',
      title: 'FinOps, tokens ocultos y Sprint de 5 días',
      src: 'audio/tab-roi.mp3',
      script:
        '[curious] ¿Sabías que un agente con varios pasos y reintentos puede multiplicar por diez o por veinte tu factura de tokens frente a un chat normal? [confident] En este simulador a treinta y seis meses puedes ver el coste real por tarea antes de comprometer presupuesto, y comprobar cuánto ahorras activando model routing y prompt caching. [serious] No empieces con diez agentes a la vez: valida uno solo en un sprint de cinco días y compara el tiempo del primero frente al segundo. [softly] Esa curva de aprendizaje es la prueba más honesta de que tu inversión en inteligencia artificial funciona.'
    },
    auditoria: {
      id: 'tab-auditoria',
      title: 'Auditoría inalterable y cumplimiento europeo',
      src: 'audio/tab-auditoria.mp3',
      script:
        '[serious] En Europa, un agente que funciona bien pero no se puede auditar se queda parado en la puerta de producción. [dramatic] Imagina un reembolso de dos mil cuatrocientos euros donde el log guarda el documento de identidad y la cuenta bancaria en texto plano... o donde el agente ejecuta sin pedir aprobación humana. [confident] Aquí puedes inspeccionar una traza inalterable firmada con hash, ajustar tu matriz de supervisión humana y medir tu madurez en seis pilares. [softly] Y si necesitas clasificar el riesgo legal al detalle, tienes acceso directo a nuestra suite en europa punto fénix punto ninja.'
    },
    prompts: {
      id: 'tab-prompts',
      title: 'Prompts de producción listos para operar',
      src: 'audio/tab-prompts.mp3',
      script:
        '[warmly] Un buen prompt de producción no es poesía... es una especificación técnica con límites claros. [confident] Aquí tienes doce plantillas probadas para cubrir todo el ciclo: desde calcular tu caso de negocio y redactar un system prompt con pausa humana, hasta generar un conjunto de pruebas adversarias o revisar un pull request antes de subirlo. [serious] Fíjate en las variables marcadas en naranja: sustituye cada una por tus umbrales reales y deja siempre escrito qué no puede hacer el agente. [softly] Copiar un buen patrón te ahorra semanas de ensayo y error en equipo.'
    },
    conceptos: {
      id: 'tab-conceptos',
      title: 'Vocabulario común entre negocio e ingeniería',
      src: 'audio/tab-conceptos.mp3',
      script:
        '[curious] ¿Cuántas reuniones de inteligencia artificial se atascan simplemente porque dirección e ingeniería usan las mismas palabras para cosas distintas? [confident] Aquí aterrizamos la arquitectura agéntica con analogías directas: el modelo es el motor, las herramientas son el ge pe ese, la traza es la caja negra y el circuit breaker es el fusible que evita sobresaltos en la factura. [warmly] Recorre los veinticuatro términos clave y pon a prueba tu criterio con las seis preguntas rápidas al final. [softly] Hablar el mismo idioma acelera cada decisión crítica del proyecto.'
    }
  },

  sprint: [
    {
      id: 'sprint-lunes',
      day: 'LUNES',
      title: 'Entender',
      src: 'audio/sprint-lunes.mp3',
      script:
        '[warmly] El lunes no se escribe ni una línea de código... se entiende el negocio. [confident] Mide cuánto cuesta hoy cada ticket o factura, dónde se atasca el equipo y qué métrica unitaria definirá si el proyecto ha merecido la pena.'
    },
    {
      id: 'sprint-martes',
      day: 'MARTES',
      title: 'Bocetar',
      src: 'audio/sprint-martes.mp3',
      script:
        '[confident] El martes dibujamos la solución en papel antes de tocar herramientas. [curious] ¿Qué pasos son reglas fijas que debe hacer código clásico y dónde aporta valor real un flujo agéntico con fuentes aprobadas?'
    },
    {
      id: 'sprint-miercoles',
      day: 'MIÉRCOLES',
      title: 'Decidir',
      src: 'audio/sprint-miercoles.mp3',
      script:
        '[serious] El miércoles toca recortar alcance y cerrar decisiones sin ambigüedad. [confident] Definimos el runtime, los permisos mínimos del agente, el techo diario de tokens y en qué importe exacto entra la pausa humana.'
    },
    {
      id: 'sprint-jueves',
      day: 'JUEVES',
      title: 'Prototipar',
      src: 'audio/sprint-jueves.mp3',
      script:
        '[confident] El jueves construimos el prototipo ejecutable conectado a herramientas reales, con prompts versionados, trazas externas y los primeros casos de prueba. [softly] Buscamos velocidad real, pero sin saltarnos la seguridad base.'
    },
    {
      id: 'sprint-viernes',
      day: 'VIERNES',
      title: 'Testear',
      src: 'audio/sprint-viernes.mp3',
      script:
        '[dramatic] El viernes ponemos el prototipo frente a usuarios reales y ataques de prueba. [confident] Con la latencia real y el coste por tarea sobre la mesa, decidimos con datos si pasamos a producción o ajustamos antes de escalar.'
    }
  ]
};
