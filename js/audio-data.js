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
  ],

  autonomy: {
    1: {
      id: 'autonomy-1',
      title: 'Nivel 1 · Assistant',
      src: 'audio/autonomy-1.mp3',
      script:
        '[warmly] En el nivel uno, el modelo solo conversa y redacta... pero no toca ningún sistema. [confident] Es ideal para empezar sin riesgo en resúmenes o borradores, siempre que una persona revise la respuesta antes de enviarla.'
    },
    2: {
      id: 'autonomy-2',
      title: 'Nivel 2 · Copilot',
      src: 'audio/autonomy-2.mp3',
      script:
        '[confident] El nivel dos integra sugerencias dentro de tu herramienta diaria, como código o respuestas a clientes. [softly] Aquí ganas velocidad rápida porque el humano mantiene la última palabra en cada clic.'
    },
    3: {
      id: 'autonomy-3',
      title: 'Nivel 3 · Tool-using agent',
      src: 'audio/autonomy-3.mp3',
      script:
        '[serious] En el nivel tres el agente ya consulta datos reales y rellena borradores con herramientas acotadas. [confident] La regla de oro es privilegio mínimo, límites de tiempo y cuotas de tokens desde el minuto uno.'
    },
    4: {
      id: 'autonomy-4',
      title: 'Nivel 4 · Agentic workflow',
      src: 'audio/autonomy-4.mp3',
      script:
        '[confident] Aquí vive el mayor retorno real hoy: flujos multi-paso con reintentos, telemetría y pausas humanas en acciones críticas. [dramatic] Si un reembolso supera tu umbral, el agente se detiene y espera aprobación.'
    },
    5: {
      id: 'autonomy-5',
      title: 'Nivel 5 · Autonomous agent',
      src: 'audio/autonomy-5.mp3',
      script:
        '[dramatic] El nivel cinco opera de principio a fin sin intervención directa... y por eso exige la barra más alta. [serious] Nunca despliegues autonomía total sin trazas inalterables, circuit breakers y pruebas continuas de red teaming.'
    }
  },

  phases: {
    build: {
      id: 'phase-build',
      title: 'Fase 1 · BUILD',
      src: 'audio/phase-build.mp3',
      script:
        '[confident] En la fase de construcción preparas el terreno para no repetir trabajo mañana. [warmly] Versionas prompts, conectas herramientas con eme ce pe y montas evaluaciones automáticas en cada pull request antes de tocar producción.'
    },
    launch: {
      id: 'phase-launch',
      title: 'Fase 2 · LAUNCH',
      src: 'audio/phase-launch.mp3',
      script:
        '[confident] Lanzar no es encender un modelo y cruzar los dedos... es desplegar un blueprint repetible con RAG respetuoso con permisos y el runtime adecuado. [softly] Desde el primer día mides el cost-to-serve real por cada tarea resuelta.'
    },
    manage: {
      id: 'phase-manage',
      title: 'Fase 3 · MANAGE',
      src: 'audio/phase-manage.mp3',
      script:
        '[serious] Sin operación diaria, un agente se degrada en silencio o dispara la factura. [confident] En la fase de gestión vigilas latencia, precisión de herramientas, identidad del agente y gasto por flujo en un panel centralizado.'
    }
  },

  strategies: {
    'no-agent': {
      id: 'strat-no-agent',
      title: 'Cuándo NO usar un agente',
      src: 'audio/strat-no-agent.mp3',
      script:
        '[serious] La mejor decisión de inteligencia artificial a veces es no usar inteligencia artificial. [confident] Si las reglas son fijas y el dato entra estructurado, un script clásico o RPA es cien veces más barato y totalmente predecible.'
    },
    'build-buy': {
      id: 'strat-build-buy',
      title: 'Build vs. Buy vs. Partner',
      src: 'audio/strat-build-buy.mp3',
      script:
        '[confident] Compra utilidades genéricas que no te diferencian, construye a medida solo lo que protege tu ventaja competitiva y apóyate en un partner para acelerar tu primer blueprint sin pagar la curva de errores.'
    },
    multiagent: {
      id: 'strat-multiagent',
      title: 'Posponer multi-agente',
      src: 'audio/strat-multiagent.mp3',
      script:
        '[dramatic] Montar cinco agentes hablando entre sí antes de dominar uno solo multiplica costes, latencia y fallos difíciles de depurar. [softly] Primero estabiliza un único flujo medible y luego escala la complejidad.'
    },
    northstar: {
      id: 'strat-northstar',
      title: 'Métrica North Star: #1 vs #2',
      src: 'audio/strat-northstar.mp3',
      script:
        '[warmly] ¿Quieres probar si tu arquitectura genera retorno real? [confident] Mide cuánto tardaste en lanzar el agente número uno y compáralo con el agente número dos usando la misma plantilla. Si el tiempo cae en picado, has vencido al impuesto de repetición.'
    }
  },

  traces: [
    {
      id: 'trace-1',
      title: 'Paso 1 · Recepción y enmascarado PII',
      src: 'audio/trace-1.mp3',
      script:
        '[serious] Antes de que el texto toque el modelo, nuestra capa de entrada redacta el nombre, el documento y el IBAN. [confident] Así cumples el RGPD desde el primer milisegundo y sellas el evento con firma criptográfica.'
    },
    {
      id: 'trace-2',
      title: 'Paso 2 · RAG con verificación de permisos',
      src: 'audio/trace-2.mp3',
      script:
        '[confident] El subagente recupera la política de reembolsos verificando las listas de acceso del usuario y dejando citada la sección exacta donde aparece el umbral de quinientos euros.'
    },
    {
      id: 'trace-3',
      title: 'Paso 3 · Evaluación de umbral y tool call',
      src: 'audio/trace-3.mp3',
      script:
        '[dramatic] El importe es de dos mil cuatrocientos euros, muy por encima del límite automático. [confident] En lugar de transferir dinero, el agente invoca la herramienta de solicitud de aprobación humana.'
    },
    {
      id: 'trace-4',
      title: 'Paso 4 · Pausa HITL y firma humana',
      src: 'audio/trace-4.mp3',
      script:
        '[warmly] El flujo queda en pausa esperando al responsable de Tesorería. [confident] Cuando aprueba, la traza registra el rol, la hora exacta y el hash encadenado al paso anterior.'
    },
    {
      id: 'trace-5',
      title: 'Paso 5 · Ejecución y cierre inalterable',
      src: 'audio/trace-5.mp3',
      script:
        '[confident] Solo tras la firma humana se ejecuta la transacción en el ERP y se cierra el registro en modo solo escritura. [softly] Si mañana llega una auditoría, tienes prueba completa e inviolable de principio a fin.'
    }
  ]
};
