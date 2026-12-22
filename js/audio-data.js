/* Guiones de voz Fenix (eleven_v4 + Audio Tags) — tono amigable, ágil y sin humo */

window.ROI_AUDIO_DATA = {
  tabs: {
    resumen: {
      id: 'tab-resumen',
      title: 'De pilotos aislados a ROI real',
      src: 'audio/tab-resumen.mp3?v=2',
      script:
        '[curious] ¿Por qué tantas empresas queman meses en pilotos de inteligencia artificial que no devuelven ni un café? [playful] Casi nunca es culpa del modelo... es el dichoso impuesto de repetición. Cada vez que montas un agente desde cero, vuelves a pagar integración, seguridad y vigilancia. [confident] En cuanto pasas al ciclo de construir, lanzar y gestionar con una plantilla reutilizable, el tiempo del segundo agente cae en picado. [softly] Activa arriba la lectura crítica para separar marketing de realidad.'
    },
    arquitectura: {
      id: 'tab-arquitectura',
      title: 'Arquitectura, runtime y anti vendor lock-in',
      src: 'audio/tab-arquitectura.mp3?v=2',
      script:
        '[warmly] Elegir mal la arquitectura de un agente es la forma más rápida de comerte tu margen antes de empezar. [confident] Aquí decides con cabeza fría: primero si de verdad necesitas un agente o te sobra un flujo clásico muchísimo más barato; y segundo qué entorno encaja con tu volumen. [playful] Porque casarte con un solo proveedor es muy romántico... hasta que te suben los precios. [softly] Apóyate en estándares abiertos para quedarte con las llaves de tu casa.'
    },
    roi: {
      id: 'tab-roi',
      title: 'FinOps, tokens ocultos y Sprint de 5 días',
      src: 'audio/tab-roi.mp3?v=2',
      script:
        '[dramatic] Ojo al dato: un agente con varios pasos y reintentos puede multiplicar por diez o por veinte tu factura frente a un chat normal. [confident] En este simulador a tres años ves el coste real por tarea antes de soltar un euro y compruebas cuánto ahorras enrutando modelos y guardando instrucciones en caché. [playful] No lances diez agentes a la vez: valida uno en cinco días y compara el tiempo del primero con el segundo. [softly] Ahí se ve si tu inversión funciona de verdad.'
    },
    auditoria: {
      id: 'tab-auditoria',
      title: 'Auditoría inalterable y cumplimiento europeo',
      src: 'audio/tab-auditoria.mp3?v=2',
      script:
        '[serious] En Europa, un agente brillante que no se puede auditar se queda mirando producción desde la ventana. [dramatic] Imagina un reembolso de dos mil cuatrocientos euros guardando datos bancarios en texto plano... o soltando dinero sin pedir permiso humano. [confident] Aquí inspeccionas un registro inalterable firmado, ajustas tus pausas humanas y mides tu madurez en seis pilares. [softly] Y para el detalle legal, tienes nuestra suite en europa punto fénix punto ninja.'
    },
    prompts: {
      id: 'tab-prompts',
      title: 'Prompts de producción listos para operar',
      src: 'audio/tab-prompts.mp3?v=2',
      script:
        '[warmly] Una buena instrucción de producción no es poesía... es un contrato técnico con límites claros. [confident] Aquí te llevas doce plantillas listas para copiar: desde cuadrar el caso de negocio y fijar pausas humanas, hasta generar pruebas de ataque o revisar cambios antes de subirlos. [playful] Sustituye lo que está en naranja por tus números reales y deja siempre escrito qué tiene prohibido hacer el agente. [softly] Te ahorras semanas de ensayo y error.'
    },
    conceptos: {
      id: 'tab-conceptos',
      title: 'Vocabulario común entre negocio e ingeniería',
      src: 'audio/tab-conceptos.mp3?v=2',
      script:
        '[curious] ¿Cuántas reuniones eternas se atascan porque negocio e ingeniería usan la misma palabra para dos cosas distintas? [playful] Demasiadas. [confident] Aquí lo traducimos con analogías fáciles: el modelo es el motor, las herramientas son el navegador, la traza es la caja negra y el fusible eléctrico evita sustos en la factura. [softly] Recorre los veinticuatro términos y ponte a prueba con las seis preguntas del final.'
    }
  },

  sprint: [
    {
      id: 'sprint-lunes',
      day: 'LUNES',
      title: 'Entender',
      src: 'audio/sprint-lunes.mp3?v=2',
      script:
        '[warmly] El lunes guardamos el teclado... toca entender el negocio. [confident] Mide cuánto cuesta hoy cada tarea, dónde se atasca la gente y qué cifra dirá en serio si esto mereció la pena.'
    },
    {
      id: 'sprint-martes',
      day: 'MARTES',
      title: 'Bocetar',
      src: 'audio/sprint-martes.mp3?v=2',
      script:
        '[playful] El martes se dibuja en papel, que borrar un garabato es gratis. [confident] Separa las reglas fijas que debe hacer código clásico de los pasos donde sí brilla un modelo con fuentes aprobadas.'
    },
    {
      id: 'sprint-miercoles',
      day: 'MIÉRCOLES',
      title: 'Decidir',
      src: 'audio/sprint-miercoles.mp3?v=2',
      script:
        '[confident] El miércoles toca tijera fina: recortar alcance y cerrar decisiones. [serious] Fijamos permisos mínimos, techo diario de gasto y en qué importe exacto entra la pausa humana.'
    },
    {
      id: 'sprint-jueves',
      day: 'JUEVES',
      title: 'Prototipar',
      src: 'audio/sprint-jueves.mp3?v=2',
      script:
        '[warmly] ¡El jueves ya tocamos hierro! Construimos el prototipo conectado a herramientas reales, con instrucciones versionadas y registros externos. [softly] Rápido, sí, pero sin saltarnos la seguridad.'
    },
    {
      id: 'sprint-viernes',
      day: 'VIERNES',
      title: 'Testear',
      src: 'audio/sprint-viernes.mp3?v=2',
      script:
        '[dramatic] El viernes llega la prueba de fuego con usuarios reales y algún intento travieso de romperlo. [confident] Con latencia y coste real en la mano, decidimos si subimos o afinamos.'
    }
  ],

  autonomy: {
    1: {
      id: 'autonomy-1',
      title: 'Nivel 1 · Assistant',
      src: 'audio/autonomy-1.mp3?v=2',
      script:
        '[warmly] Nivel uno: charla y redacta borradores, pero no toca ningún botón. [playful] Cero riesgo de mandar un correo raro a tu jefe. Ideal para arrancar tranquilo.'
    },
    2: {
      id: 'autonomy-2',
      title: 'Nivel 2 · Copilot',
      src: 'audio/autonomy-2.mp3?v=2',
      script:
        '[confident] Nivel dos: te sugiere respuestas o código justo donde ya trabajas. [softly] Vas mucho más rápido, pero el último clic sigue siendo tuyo.'
    },
    3: {
      id: 'autonomy-3',
      title: 'Nivel 3 · Tool-using agent',
      src: 'audio/autonomy-3.mp3?v=2',
      script:
        '[curious] Nivel tres: ya consulta datos reales y prepara borradores con herramientas acotadas. [confident] Regla de oro: permisos mínimos, límites de tiempo y cuotas de gasto desde el minuto uno.'
    },
    4: {
      id: 'autonomy-4',
      title: 'Nivel 4 · Agentic workflow',
      src: 'audio/autonomy-4.mp3?v=2',
      script:
        '[warmly] Aquí está el punto dulce del retorno hoy: flujos de varios pasos con reintentos y pausa humana en acciones delicadas. [playful] Si la cifra se pasa, el agente levanta la mano y espera.'
    },
    5: {
      id: 'autonomy-5',
      title: 'Nivel 5 · Autonomous agent',
      src: 'audio/autonomy-5.mp3?v=2',
      script:
        '[dramatic] Nivel cinco: piloto automático de principio a fin. Muy chulo... y muy serio. [confident] Jamás lo actives sin registros inalterables, fusibles de gasto y pruebas de ataque continuas.'
    }
  },

  phases: {
    build: {
      id: 'phase-build',
      title: 'Fase 1 · BUILD',
      src: 'audio/phase-build.mp3?v=2',
      script:
        '[warmly] En construcción preparas el molde para no repetir trabajo mañana. [confident] Versionas instrucciones, conectas herramientas abiertas y montas pruebas automáticas antes de acercarte a producción.'
    },
    launch: {
      id: 'phase-launch',
      title: 'Fase 2 · LAUNCH',
      src: 'audio/phase-launch.mp3?v=2',
      script:
        '[playful] Lanzar no es encender el modelo y cruzar los dedos. [confident] Es desplegar una plantilla repetible respetando permisos y midiendo desde el día uno cuánto cuesta cada tarea resuelta.'
    },
    manage: {
      id: 'phase-manage',
      title: 'Fase 3 · MANAGE',
      src: 'audio/phase-manage.mp3?v=2',
      script:
        '[serious] Sin cuidado diario, un agente se degrada en silencio o te prepara una sorpresa en la factura. [confident] Aquí vigilas tiempos, precisión, permisos y gasto en un solo panel.'
    }
  },

  strategies: {
    'no-agent': {
      id: 'strat-no-agent',
      title: 'Cuándo NO usar un agente',
      src: 'audio/strat-no-agent.mp3?v=2',
      script:
        '[playful] A veces la decisión más brillante de inteligencia artificial... es no usar inteligencia artificial. [confident] Si las reglas son fijas, un script clásico es cien veces más barato y nunca inventa.'
    },
    'build-buy': {
      id: 'strat-build-buy',
      title: 'Build vs. Buy vs. Partner',
      src: 'audio/strat-build-buy.mp3?v=2',
      script:
        '[warmly] Compra lo aburrido que no te diferencia, construye solo lo que protege tu ventaja y apóyate en un buen socio para lanzar tu primera plantilla sin comerte todos los baches.'
    },
    multiagent: {
      id: 'strat-multiagent',
      title: 'Posponer multi-agente',
      src: 'audio/strat-multiagent.mp3?v=2',
      script:
        '[playful] Poner cinco agentes a charlar entre ellos antes de dominar uno solo es la receta del caos caro. [confident] Estabiliza primero un flujo medible y luego ya subes de nivel.'
    },
    northstar: {
      id: 'strat-northstar',
      title: 'Métrica North Star: #1 vs #2',
      src: 'audio/strat-northstar.mp3?v=2',
      script:
        '[curious] ¿Quieres saber en diez segundos si tu arquitectura genera retorno? [confident] Compara cuánto tardaste en lanzar el agente uno frente al agente dos con la misma plantilla. Si cae en picado, ¡bingo!'
    }
  },

  traces: [
    {
      id: 'trace-1',
      title: 'Paso 1 · Recepción y enmascarado PII',
      src: 'audio/trace-1.mp3?v=2',
      script:
        '[confident] Antes de que el texto se acerque al modelo, tapamos nombre, documento y cuenta bancaria. [softly] Cumples privacidad desde el primer milisegundo y sellas el evento con firma.'
    },
    {
      id: 'trace-2',
      title: 'Paso 2 · RAG con verificación de permisos',
      src: 'audio/trace-2.mp3?v=2',
      script:
        '[warmly] El asistente busca la política de reembolsos respetando tus permisos y cita el párrafo exacto donde aparece el límite de quinientos euros. [confident] Cero improvisaciones.'
    },
    {
      id: 'trace-3',
      title: 'Paso 3 · Evaluación de umbral y tool call',
      src: 'audio/trace-3.mp3?v=2',
      script:
        '[dramatic] ¡Alto ahí! Dos mil cuatrocientos euros superan el tope automático. [confident] En vez de soltar dinero, el agente pide aprobación humana como buen chico.'
    },
    {
      id: 'trace-4',
      title: 'Paso 4 · Pausa HITL y firma humana',
      src: 'audio/trace-4.mp3?v=2',
      script:
        '[warmly] El flujo espera tranquilamente al responsable de Tesorería. [confident] Al aprobar, queda guardado quién firmó, a qué hora y encadenado al paso anterior.'
    },
    {
      id: 'trace-5',
      title: 'Paso 5 · Ejecución y cierre inalterable',
      src: 'audio/trace-5.mp3?v=2',
      script:
        '[confident] Solo con la firma humana se ejecuta el pago y se sella el historial en solo lectura. [playful] Si mañana llama un auditor, duermes como un lirón.'
    }
  ],

  blockers: {
    1: {
      id: 'blocker-1',
      title: 'Bloqueo 01 · Repeat Tax',
      src: 'audio/blocker-1.mp3?v=2',
      script:
        '[playful] El impuesto de repetición es pagar cinco veces la misma rueda porque cada equipo reinventa el suyo. [confident] Una plantilla común lo corta de raíz.'
    },
    2: {
      id: 'blocker-2',
      title: 'Bloqueo 02 · Personalización fiable',
      src: 'audio/blocker-2.mp3?v=2',
      script:
        '[dramatic] En la demo con tres ejemplos todo brilla... en producción llegan mensajes torcidos y ambiguos. [confident] Sin frenos ni pruebas automáticas, acabas corrigiendo a mano.'
    },
    3: {
      id: 'blocker-3',
      title: 'Bloqueo 03 · Escalado y operación',
      src: 'audio/blocker-3.mp3?v=2',
      script:
        '[curious] ¿Te funciona con cincuenta consultas al día? [dramatic] Espérate a recibir cinco mil. [confident] Los equipos pequeños necesitan automatización, no manuales artesanales.'
    },
    4: {
      id: 'blocker-4',
      title: 'Bloqueo 04 · Seguridad tardía',
      src: 'audio/blocker-4.mp3?v=2',
      script:
        '[playful] Si dejas seguridad y legal para la última semana, ya te adelanto cómo acaba: lanzamiento congelado. [softly] Mejor diseñarlo desde el primer día.'
    }
  },

  archRec: {
    det: {
      id: 'arch-det',
      title: 'Veredicto · Flujo determinista',
      src: 'audio/arch-det.mp3?v=2',
      script:
        '[warmly] Buenas noticias: aquí no necesitas un agente. [confident] Un flujo clásico es cien por ciento predecible, cuesta cuatro duros y jamás alucina.'
    },
    wf: {
      id: 'arch-wf',
      title: 'Veredicto · Workflow agéntico',
      src: 'audio/arch-wf.mp3?v=2',
      script:
        '[confident] ¡Diste en el punto dulce! Un flujo agéntico mezcla pasos fijos con llamadas acotadas al modelo y pausas humanas donde hay riesgo.'
    },
    multi: {
      id: 'arch-multi',
      title: 'Veredicto · Multi-agente',
      src: 'audio/arch-multi.mp3?v=2',
      script:
        '[dramatic] Varios dominios sí justifican varios agentes, pero solo cuando ya dominas uno solo. [confident] Pon trazas, presupuestos y fusibles estrictos.'
    }
  },

  roiPresets: {
    cons: {
      id: 'roi-cons',
      title: 'Escenario · Conservador (PYME)',
      src: 'audio/roi-cons.mp3?v=2',
      script:
        '[warmly] Con dos mil tareas al mes y treinta por ciento automatizado, cada euro cuenta. [confident] Enrutar modelos baratos y usar pago por uso acelera el retorno.'
    },
    bal: {
      id: 'roi-bal',
      title: 'Escenario · Equilibrado',
      src: 'audio/roi-bal.mp3?v=2',
      script:
        '[confident] Con cinco mil tareas al mes y cuarenta y cinco por ciento resuelto solo, el coste por tarea baja con claridad y el retorno a tres años sonríe.'
    },
    ent: {
      id: 'roi-ent',
      title: 'Escenario · Escala Enterprise',
      src: 'audio/roi-ent.mp3?v=3',
      script:
        '[dramatic] Con veinticinco mil tareas al mes, el ahorro se dispara... pero un bucle tonto también quema miles. [confident] Aquí la caché y el enrutado te salvan el presupuesto.'
    }
  },

  radarDims: [
    {
      id: 'radar-0',
      title: 'Prioridad · Trazas inalterables',
      src: 'audio/radar-0.mp3?v=2',
      script:
        '[confident] Tu prioridad son los registros inalterables. [softly] Sácalos del proveedor del modelo y guárdalos firmados en modo solo escritura para cualquier auditoría.'
    },
    {
      id: 'radar-1',
      title: 'Prioridad · Minimización PII',
      src: 'audio/radar-1.mp3?v=2',
      script:
        '[dramatic] Ojo con los datos personales. [confident] Tapa documentos, cuentas bancarias y correos antes de que nada salga hacia el modelo.'
    },
    {
      id: 'radar-2',
      title: 'Prioridad · Supervisión HITL',
      src: 'audio/radar-2.mp3?v=2',
      script:
        '[warmly] Toca reforzar el freno humano. [confident] Pon umbrales claros para que el agente pause y pida permiso en un clic antes de hacer nada irreversible.'
    },
    {
      id: 'radar-3',
      title: 'Prioridad · Clasificación Ley de IA',
      src: 'audio/radar-3.mp3?v=2',
      script:
        '[confident] Clasificar tu sistema bajo el reglamento europeo te evita sustos caros. [warmly] Pásate por europa punto fénix punto ninja y lo tienes listo en minutos.'
    },
    {
      id: 'radar-4',
      title: 'Prioridad · Evals y Red Teaming',
      src: 'audio/radar-4.mp3?v=2',
      script:
        '[playful] Cambiar instrucciones sin pruebas automáticas es saltar sin paracaídas. [confident] Monta una batería fija de casos reales y ataques que corra en cada cambio.'
    },
    {
      id: 'radar-5',
      title: 'Prioridad · Límites FinOps',
      src: 'audio/radar-5.mp3?v=2',
      script:
        '[dramatic] Un agente sin tope de gasto es una tarjeta sin límite para un bucle infinito. [confident] Pon techos diarios, fusibles y alertas por flujo hoy mismo.'
    }
  ],

  promptCats: {
    'Estrategia y ROI': {
      id: 'pcat-0',
      title: 'Categoría · Estrategia y ROI',
      src: 'audio/pcat-0.mp3?v=2',
      script:
        '[warmly] Úsalos antes de soltar presupuesto. [confident] Obligan a aterrizar volumen real, coste humano y a descartar agentes cuando un script resuelve mejor.'
    },
    'Arquitectura y Spec': {
      id: 'pcat-1',
      title: 'Categoría · Arquitectura y Spec',
      src: 'audio/pcat-1.mp3?v=2',
      script:
        '[confident] Convierte una idea borrosa en una especificación clara de construcción, lanzamiento y gestión con su métrica real desde el día uno.'
    },
    'System Prompts': {
      id: 'pcat-2',
      title: 'Categoría · System Prompts',
      src: 'audio/pcat-2.mp3?v=2',
      script:
        '[playful] Decirle al agente qué puede hacer es fácil; dejar claro qué tiene prohibido es lo que te salva el pellejo. [confident] Incluye siempre pausas humanas y citas.'
    },
    'Evaluación y Red Teaming': {
      id: 'pcat-3',
      title: 'Categoría · Evaluación y Red Teaming',
      src: 'audio/pcat-3.mp3?v=2',
      script:
        '[confident] Crea aquí tu batería de casos reales, tu juez automático y tus ataques de inyección para pillar fallos antes que tus clientes.'
    },
    'Auditoría y Compliance': {
      id: 'pcat-4',
      title: 'Categoría · Auditoría y Compliance',
      src: 'audio/pcat-4.mp3?v=2',
      script:
        '[warmly] Plantillas que hablan el idioma de Legal y privacidad: lista preventiva del reglamento europeo y esquema de registro inalterable.'
    },
    'DevOps / PR / SRE': {
      id: 'pcat-5',
      title: 'Categoría · DevOps, PR y SRE',
      src: 'audio/pcat-5.mp3?v=2',
      script:
        '[confident] Para el día a día: detecta permisos de más en cambios de código y convierte cada susto en producción en una prueba permanente.'
    }
  },

  glossary: [
    { id: 'gloss-01', title: 'Repeat Tax', src: 'audio/gloss-01.mp3?v=2', script: '[playful] El impuesto de repetición es pagar la misma obra en cada agente nuevo. [confident] Se cura con una plantilla reutilizable.' },
    { id: 'gloss-02', title: 'Agentic DevOps', src: 'audio/gloss-02.mp3?v=2', script: '[confident] Llevar asistentes a todo tu ciclo de código: plan, revisiones, pruebas de regresión y operación diaria.' },
    { id: 'gloss-03', title: 'MCP (Model Context Protocol)', src: 'audio/gloss-03.mp3?v=2', script: '[warmly] El enchufe universal abierto para conectar modelos con herramientas y datos reales sin atarte a nadie.' },
    { id: 'gloss-04', title: 'RAG Permission-Aware', src: 'audio/gloss-04.mp3?v=2', script: '[confident] Buscar conocimiento respetando permisos antes de mostrar nada, para que nadie lea nóminas ajenas.' },
    { id: 'gloss-05', title: 'Capa Semántica de Datos', src: 'audio/gloss-05.mp3?v=2', script: '[confident] Una sola definición oficial para cada métrica de negocio, así todos los asistentes dan el mismo número.' },
    { id: 'gloss-06', title: 'Groundedness', src: 'audio/gloss-06.mp3?v=2', script: '[confident] Cuánto de lo que afirma el agente sale de fuentes verificadas de verdad y cuánto se ha inventado.' },
    { id: 'gloss-07', title: 'Prompt Shields', src: 'audio/gloss-07.mp3?v=2', script: '[dramatic] Escudos de entrada que frenan instrucciones maliciosas escondidas antes de que lleguen al modelo.' },
    { id: 'gloss-08', title: 'Task Adherence', src: 'audio/gloss-08.mp3?v=2', script: '[warmly] Que el agente no se vaya por las ramas ni se salga de sus límites aunque le pregunten locuras.' },
    { id: 'gloss-09', title: 'Identidad de Agente', src: 'audio/gloss-09.mp3?v=2', script: '[confident] Cada agente con su propio carné y permisos mínimos, nunca compartiendo la llave maestra.' },
    { id: 'gloss-10', title: 'TCO (Total Cost of Ownership)', src: 'audio/gloss-10.mp3?v=2', script: '[confident] La suma real completa: desarrollo, consumo, servidores, pruebas y mantenimiento durante toda la vida del flujo.' },
    { id: 'gloss-11', title: 'Cost-to-Serve', src: 'audio/gloss-11.mp3?v=2', script: '[warmly] Lo que cuesta de verdad resolver una tarea combinando lo automático y lo que escala a personas.' },
    { id: 'gloss-12', title: 'Unit Metric', src: 'audio/gloss-12.mp3?v=2', script: '[confident] Medir resultados de negocio reales, como facturas cerradas o tickets resueltos, no solo charlas.' },
    { id: 'gloss-13', title: 'Serverless', src: 'audio/gloss-13.mp3?v=2', script: '[playful] Pagas solo cuando se mueve algo, sin mantener servidores encendidos mirando el techo.' },
    { id: 'gloss-14', title: 'Human-in-the-Loop (HITL)', src: 'audio/gloss-14.mp3?v=2', script: '[warmly] Pausa automática en acciones delicadas para que una persona real diga sí o no.' },
    { id: 'gloss-15', title: 'Append-Only Audit Log', src: 'audio/gloss-15.mp3?v=2', script: '[confident] Un diario firmado que solo deja añadir páginas, nunca arrancar ni borrar lo pasado.' },
    { id: 'gloss-16', title: 'Circuit Breaker', src: 'audio/gloss-16.mp3?v=2', script: '[dramatic] El fusible eléctrico que corta bucles infinitos antes de que te frían la factura.' },
    { id: 'gloss-17', title: 'Golden Dataset', src: 'audio/gloss-17.mp3?v=2', script: '[confident] Tu colección de casos reales, raros y tramposos para validar cada cambio sin probar a ojo.' },
    { id: 'gloss-18', title: 'LLM-as-a-Judge', src: 'audio/gloss-18.mp3?v=2', script: '[warmly] Un modelo árbitro que puntúa cientos de respuestas diarias siguiendo reglas claras de calidad.' },
    { id: 'gloss-19', title: 'Prompt Caching', src: 'audio/gloss-19.mp3?v=2', script: '[playful] Recordar tus instrucciones fijas en memoria para no pagarlas repetidas mil veces al día.' },
    { id: 'gloss-20', title: 'Model Routing', src: 'audio/gloss-20.mp3?v=2', script: '[confident] Mandar tareas fáciles a modelos rápidos y baratos, guardando el peso pesado solo para lo difícil.' },
    { id: 'gloss-21', title: 'Confused Deputy', src: 'audio/gloss-21.mp3?v=2', script: '[dramatic] Cuando alguien sin permiso engaña al agente para usar sus credenciales globales.' },
    { id: 'gloss-22', title: 'Zero Data Retention', src: 'audio/gloss-22.mp3?v=2', script: '[confident] Garantía por contrato de que el proveedor no guarda tus textos ni entrena modelos con ellos.' },
    { id: 'gloss-23', title: 'Vendor Lock-in', src: 'audio/gloss-23.mp3?v=2', script: '[playful] Quedarte atrapado con un proveedor que cuesta un ojo de la cara porque todo depende de sus piezas cerradas.' },
    { id: 'gloss-24', title: 'OpenTelemetry', src: 'audio/gloss-24.mp3?v=2', script: '[confident] El estándar abierto para llevarte tus trazas, tiempos y costes a la herramienta que tú elijas.' }
  ]
};
