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
  ],

  blockers: {
    1: {
      id: 'blocker-1',
      title: 'Bloqueo 01 · Repeat Tax',
      src: 'audio/blocker-1.mp3',
      script:
        '[serious] El impuesto de repetición ocurre cuando cada departamento monta su propio agente desde cero. [confident] Sin una plantilla común, el quinto agente te cuesta lo mismo que el primero.'
    },
    2: {
      id: 'blocker-2',
      title: 'Bloqueo 02 · Personalización fiable',
      src: 'audio/blocker-2.mp3',
      script:
        '[confident] Un piloto funciona con tres ejemplos bonitos... pero en producción llegan entradas sucias y ambiguas. [serious] Sin guardrails y evaluaciones automáticas, el equipo acaba corrigiendo a mano.'
    },
    3: {
      id: 'blocker-3',
      title: 'Bloqueo 03 · Escalado y operación',
      src: 'audio/blocker-3.mp3',
      script:
        '[dramatic] Lo que funciona con cincuenta consultas al día se rompe con cinco mil. [confident] Los equipos pequeños necesitan runtimes gestionados y automatización, no runbooks artesanales.'
    },
    4: {
      id: 'blocker-4',
      title: 'Bloqueo 04 · Seguridad tardía',
      src: 'audio/blocker-4.mp3',
      script:
        '[serious] Si dejas la identidad, los permisos y el cumplimiento para el final del proyecto, Legal y Seguridad pararán el lanzamiento. [softly] Diseña la gobernanza desde el día uno.'
    }
  },

  archRec: {
    det: {
      id: 'arch-det',
      title: 'Veredicto · Flujo determinista',
      src: 'audio/arch-det.mp3',
      script:
        '[confident] Para reglas fijas y pasos predecibles, no metas un agente. [warmly] Un flujo determinista con código clásico o RPA es cien por ciento predecible, cuesta una fracción mínima y nunca alucina.'
    },
    wf: {
      id: 'arch-wf',
      title: 'Veredicto · Workflow agéntico',
      src: 'audio/arch-wf.mp3',
      script:
        '[confident] Tu escenario encaja en el punto dulce actual: un workflow agéntico. [warmly] Combinas pasos deterministas con llamadas acotadas al modelo y checkpoints humanos donde hay riesgo.'
    },
    multi: {
      id: 'arch-multi',
      title: 'Veredicto · Multi-agente',
      src: 'audio/arch-multi.mp3',
      script:
        '[serious] Coordinar varios dominios justifica multi-agente, pero solo después de dominar un primer patrón estable. [dramatic] Exige trazas distribuidas, presupuestos por agente y circuit breakers estrictos.'
    }
  },

  roiPresets: {
    cons: {
      id: 'roi-cons',
      title: 'Escenario · Conservador (PYME)',
      src: 'audio/roi-cons.mp3',
      script:
        '[warmly] En una pyme con dos mil tareas al mes y treinta por ciento de automatización, cada euro de plataforma cuenta. [confident] Activar model routing y serverless es clave para lograr un payback sano.'
    },
    bal: {
      id: 'roi-bal',
      title: 'Escenario · Equilibrado',
      src: 'audio/roi-bal.mp3',
      script:
        '[confident] Con cinco mil tareas mensuales y cuarenta y cinco por ciento de resolución autónoma, el cost-to-serve cae con claridad y el retorno a tres años compensa holgadamente la inversión y el mantenimiento.'
    },
    ent: {
      id: 'roi-ent',
      title: 'Escenario · Escala Enterprise',
      src: 'audio/roi-ent.mp3?v=2',
      script:
        '[dramatic] A veinticinco mil tareas al mes, el efecto escala dispara el retorno... pero un multiplicador agéntico sin control también dispara los tokens. [confident] Aquí prompt caching y routing ahorran miles de euros cada mes.'
    }
  },

  radarDims: [
    {
      id: 'radar-0',
      title: 'Prioridad · Trazas inalterables',
      src: 'audio/radar-0.mp3',
      script:
        '[serious] Tu brecha prioritaria son las trazas inalterables. [confident] Saca los logs del proveedor del modelo y guárdalos en un registro append-only firmado con hash para resistir cualquier auditoría.'
    },
    {
      id: 'radar-1',
      title: 'Prioridad · Minimización PII',
      src: 'audio/radar-1.mp3',
      script:
        '[dramatic] Tu punto más débil es la minimización de datos personales. [confident] Añade una capa determinista de enmascarado de DNI, IBAN y correos antes de enviar ningún prompt al modelo.'
    },
    {
      id: 'radar-2',
      title: 'Prioridad · Supervisión HITL',
      src: 'audio/radar-2.mp3',
      script:
        '[serious] Necesitas reforzar la supervisión humana. [confident] Define umbrales claros por importe o impacto para que el agente pause y pida aprobación en un clic antes de ejecutar acciones irreversibles.'
    },
    {
      id: 'radar-3',
      title: 'Prioridad · Clasificación Ley de IA',
      src: 'audio/radar-3.mp3',
      script:
        '[confident] Clasificar tu sistema bajo el Reglamento Europeo de IA es el primer paso para evitar sorpresas legales. [warmly] Abre nuestra suite en europa punto fénix punto ninja para evaluarlo en minutos.'
    },
    {
      id: 'radar-4',
      title: 'Prioridad · Evals y Red Teaming',
      src: 'audio/radar-4.mp3',
      script:
        '[serious] Sin evaluaciones automáticas estás volando a ciegas en cada cambio de prompt. [confident] Crea un Golden Dataset de casos reales y ataques de inyección que corra en cada pull request.'
    },
    {
      id: 'radar-5',
      title: 'Prioridad · Límites FinOps',
      src: 'audio/radar-5.mp3',
      script:
        '[dramatic] Operar agentes sin límites FinOps es dejar una tarjeta de crédito abierta a bucles infinitos. [confident] Pon techos diarios de tokens, circuit breakers y alertas de gasto por flujo.'
    }
  ],

  promptCats: {
    'Estrategia y ROI': {
      id: 'pcat-0',
      title: 'Categoría · Estrategia y ROI',
      src: 'audio/pcat-0.mp3',
      script:
        '[warmly] Usa estos prompts antes de aprobar presupuesto. [confident] Obligan a aterrizar volumen real, coste humano actual y a descartar agentes cuando un script clásico resuelve el problema mejor.'
    },
    'Arquitectura y Spec': {
      id: 'pcat-1',
      title: 'Categoría · Arquitectura y Spec',
      src: 'audio/pcat-1.mp3',
      script:
        '[confident] Esta plantilla convierte una idea difusa en una especificación completa de construcción, lanzamiento y gestión con métrica unitaria desde el primer día.'
    },
    'System Prompts': {
      id: 'pcat-2',
      title: 'Categoría · System Prompts',
      src: 'audio/pcat-2.mp3',
      script:
        '[serious] Un system prompt profesional dedica tanto espacio a lo que el agente tiene prohibido hacer como a su objetivo. [confident] Incluye siempre umbrales humanos y citas obligatorias.'
    },
    'Evaluación y Red Teaming': {
      id: 'pcat-3',
      title: 'Categoría · Evaluación y Red Teaming',
      src: 'audio/pcat-3.mp3',
      script:
        '[confident] Aquí generas tu Golden Dataset, tu juez automático de groundedness y tus ataques de prompt injection para validar calidad antes de abrir a usuarios reales.'
    },
    'Auditoría y Compliance': {
      id: 'pcat-4',
      title: 'Categoría · Auditoría y Compliance',
      src: 'audio/pcat-4.mp3',
      script:
        '[warmly] Estos prompts hablan el idioma de Legal y del DPO: checklist preventivo de RGPD y Ley de IA europea, más el esquema JSON de trazabilidad inalterable.'
    },
    'DevOps / PR / SRE': {
      id: 'pcat-5',
      title: 'Categoría · DevOps, PR y SRE',
      src: 'audio/pcat-5.mp3',
      script:
        '[confident] Úsalos en tu flujo diario de ingeniería para detectar permisos excesivos en pull requests y convertir cada incidente en producción en un nuevo test permanente.'
    }
  },

  glossary: [
    { id: 'gloss-01', title: 'Repeat Tax', src: 'audio/gloss-01.mp3', script: '[serious] El Repeat Tax es el coste oculto de rehacer seguridad, RAG y monitoreo desde cero en cada nuevo agente. [softly] Se vence con una plantilla reutilizable.' },
    { id: 'gloss-02', title: 'Agentic DevOps', src: 'audio/gloss-02.mp3', script: '[confident] Agentic DevOps lleva agentes a todo tu ciclo de código: planificación, pull requests, pruebas automáticas de regresión y operación SRE.' },
    { id: 'gloss-03', title: 'MCP (Model Context Protocol)', src: 'audio/gloss-03.mp3', script: '[confident] Eme ce pe es el estándar abierto para conectar modelos con herramientas y datos reales sin atarte a un único proveedor.' },
    { id: 'gloss-04', title: 'RAG Permission-Aware', src: 'audio/gloss-04.mp3', script: '[serious] Un RAG permission-aware filtra cada documento según los permisos exactos del usuario, evitando que el agente filtre nóminas o contratos restringidos.' },
    { id: 'gloss-05', title: 'Capa Semántica de Datos', src: 'audio/gloss-05.mp3', script: '[confident] La capa semántica fija una única definición oficial de tus métricas de negocio para que todos los agentes respondan con cifras consistentes.' },
    { id: 'gloss-06', title: 'Groundedness', src: 'audio/gloss-06.mp3', script: '[confident] Groundedness mide qué porcentaje de lo que afirma tu agente está respaldado literalmente por fuentes verificadas, sin inventar datos.' },
    { id: 'gloss-07', title: 'Prompt Shields', src: 'audio/gloss-07.mp3', script: '[serious] Los Prompt Shields inspeccionan entradas y documentos adjuntos para frenar ataques de inyección de instrucciones antes de que lleguen al modelo.' },
    { id: 'gloss-08', title: 'Task Adherence', src: 'audio/gloss-08.mp3', script: '[confident] Task Adherence vigila que tu agente no se salga de su objetivo ni de sus límites cuando recibe preguntas fuera de guion.' },
    { id: 'gloss-09', title: 'Identidad de Agente', src: 'audio/gloss-09.mp3', script: '[serious] Cada agente necesita su propia identidad auditable con privilegio mínimo, nunca credenciales compartidas de administrador.' },
    { id: 'gloss-10', title: 'TCO (Total Cost of Ownership)', src: 'audio/gloss-10.mp3', script: '[confident] El TCO suma el coste real completo: desarrollo, tokens, infraestructura, evaluaciones y mantenimiento durante toda la vida del agente.' },
    { id: 'gloss-11', title: 'Cost-to-Serve', src: 'audio/gloss-11.mp3', script: '[confident] El cost-to-serve mide cuánto cuesta resolver una unidad real de trabajo combinando la parte automatizada y los casos que escalan a humanos.' },
    { id: 'gloss-12', title: 'Unit Metric', src: 'audio/gloss-12.mp3', script: '[warmly] Una métrica unitaria ata el agente a resultados contables de negocio, como facturas conciliadas o tickets cerrados, no a visitas de chat.' },
    { id: 'gloss-13', title: 'Serverless', src: 'audio/gloss-13.mp3', script: '[confident] Serverless ejecuta tus agentes bajo demanda sin gestionar servidores, acelerando el payback en equipos pequeños y cargas variables.' },
    { id: 'gloss-14', title: 'Human-in-the-Loop (HITL)', src: 'audio/gloss-14.mp3', script: '[serious] Human-in-the-Loop detiene el flujo en acciones críticas para que una persona autorizada revise y apruebe antes de ejecutar.' },
    { id: 'gloss-15', title: 'Append-Only Audit Log', src: 'audio/gloss-15.mp3', script: '[confident] Un log append-only encadena cada evento con firma hash fuera del modelo para que nadie pueda alterar el historial ante una auditoría.' },
    { id: 'gloss-16', title: 'Circuit Breaker', src: 'audio/gloss-16.mp3', script: '[dramatic] El circuit breaker es el fusible que corta bucles infinitos o picos de tokens antes de que disparen la factura en minutos.' },
    { id: 'gloss-17', title: 'Golden Dataset', src: 'audio/gloss-17.mp3', script: '[confident] Un Golden Dataset es tu colección versionada de casos reales, ambiguos y adversarios para validar cambios en CI/CD sin probar a ojo.' },
    { id: 'gloss-18', title: 'LLM-as-a-Judge', src: 'audio/gloss-18.mp3', script: '[confident] LLM-as-a-Judge utiliza un modelo evaluador para puntuar cientos de respuestas diarias según rúbricas claras de calidad y precisión.' },
    { id: 'gloss-19', title: 'Prompt Caching', src: 'audio/gloss-19.mp3', script: '[warmly] Prompt Caching reutiliza en memoria tus instrucciones base para recortar hasta un setenta y cinco por ciento el coste de tokens repetidos.' },
    { id: 'gloss-20', title: 'Model Routing', src: 'audio/gloss-20.mp3', script: '[confident] Model Routing envía tareas sencillas a modelos rápidos y baratos, reservando los modelos grandes solo para el razonamiento complejo.' },
    { id: 'gloss-21', title: 'Confused Deputy', src: 'audio/gloss-21.mp3', script: '[dramatic] Confused Deputy ocurre cuando un usuario sin permisos engaña al agente para abusar de las credenciales globales del orquestador.' },
    { id: 'gloss-22', title: 'Zero Data Retention', src: 'audio/gloss-22.mp3', script: '[serious] Zero Data Retention garantiza por contrato que el proveedor no almacena tus prompts ni entrena modelos con datos de tu empresa.' },
    { id: 'gloss-23', title: 'Vendor Lock-in', src: 'audio/gloss-23.mp3', script: '[confident] Evitas el vendor lock-in usando estándares abiertos como eme ce pe, OpenTelemetry y datasets propios en JSONL.' },
    { id: 'gloss-24', title: 'OpenTelemetry', src: 'audio/gloss-24.mp3', script: '[confident] OpenTelemetry es el estándar abierto que te permite llevar todas las trazas, latencias y costes de tus agentes a tu propia plataforma.' }
  ]
};
