/* Datos limpios de ROI-AI · corporate.fenix.ninja */

window.ROI_DATA = {
  kpiItems: [
    {
      metric: '327%',
      title: 'ROI a 3 años en plataformas agénticas',
      src: 'Estudio Forrester TEI · feb. 2026',
      fc: 'Muestra compuesta de grandes empresas; en equipos pequeños suelen pesar más los costes de ingeniería, evaluaciones continuas y gobernanza.'
    },
    {
      metric: '<6 m',
      title: 'Payback estimado',
      src: 'Estudio Forrester TEI · feb. 2026',
      fc: 'Suele cumplirse solo en flujos de muy alto volumen; pilotos exploratorios raramente amortizan tan rápido.'
    },
    {
      metric: '86%',
      title: 'Obtiene valor en el año 1',
      src: 'Estudio Forrester TEI · feb. 2026',
      fc: '«Valor» puede incluir ahorros cualitativos o de productividad estimada, no siempre ingresos directos netos.'
    },
    {
      metric: '30–55%',
      title: 'Tareas de desarrollo más rápidas',
      src: 'Copilotos de código · hasta 75% en gestión de tiempo',
      fc: 'Ganancias medias más altas en código repetitivo y tests; menores en diseño complejo o debugging agéntico.'
    },
    {
      metric: '60% / 58%',
      title: 'Ejecución / menor TCO en datos',
      src: 'Benchmarks Principled Tech & ESG (2025)',
      fc: 'Comparativas frente a escenarios on-prem o configuraciones específicas; valida siempre con tu carga real.'
    },
    {
      metric: '11.000+',
      title: 'Modelos disponibles en ecosistemas cloud',
      src: 'Proyección macroeconómica 2030: USD 22,3T',
      fc: 'Cifra macroeconómica orientativa; úsala como contexto de mercado, nunca como promesa directa de ROI interno.'
    }
  ],

  autonomyLevels: [
    {
      n: 1,
      name: 'Assistant',
      desc: 'Prompt y respuesta',
      ctrl: 'Control total humano',
      risk: 'Bajo (alucinación aislada)',
      sup: 'Revisión manual de la respuesta antes de usarla en negocio.',
      ex: 'Resumir un contrato o redactar un correo.'
    },
    {
      n: 2,
      name: 'Copilot',
      desc: 'Sugiere, humano decide',
      ctrl: 'Aprobación explícita por acción',
      risk: 'Bajo–Medio',
      sup: 'El humano valida cada sugerencia dentro de su flujo de trabajo.',
      ex: 'Copiloto proponiendo un bloque de código o borrador de ticket.'
    },
    {
      n: 3,
      name: 'Tool-using agent',
      desc: 'Actúa con límites definidos',
      ctrl: 'Permisos acotados (least privilege)',
      risk: 'Medio',
      sup: 'Limitar herramientas permitidas, timeouts y cuotas de tokens.',
      ex: 'Consultar ERP y rellenar un borrador de expediente.'
    },
    {
      n: 4,
      name: 'Agentic workflow',
      desc: 'Multi-paso, reintentos y monitoreo',
      ctrl: 'Checkpoints HITL y telemetría',
      risk: 'Medio–Alto',
      sup: 'Pausa humana obligatoria en acciones de impacto económico o legal.',
      ex: 'Triaje → consulta RAG → validación → escalado si > 2.000 €.'
    },
    {
      n: 5,
      name: 'Autonomous agent',
      desc: 'End-to-end con políticas y auditoría',
      ctrl: 'Guardrails, políticas y audit trail',
      risk: 'Alto',
      sup: 'Logs append-only, circuit breakers y red teaming continuo.',
      ex: 'Orquestación completa de incidentes con reversión automática.'
    }
  ],

  phaseInfo: {
    build: {
      title: 'BUILD · Agentic DevOps y CI/CD',
      tools: ['GitHub Copilot', 'MCP (Model Context Protocol)', 'Advanced Security', 'SRE Agent', 'Plantillas CI/CD + Evals'],
      metric: 'Time-to-value del primer flujo frente al segundo y % de regresiones detectadas antes de merge.'
    },
    launch: {
      title: 'LAUNCH · Blueprint reutilizable de producción',
      tools: ['Catálogo multi-modelo', 'Agent Service', 'RAG permission-aware', 'Capa semántica de datos', 'Agent Factory'],
      metric: 'Cost-to-serve por ticket resuelto, caso gestionado, documento procesado o pedido actualizado.'
    },
    manage: {
      title: 'MANAGE · Operaciones agénticas y guardrails',
      tools: ['Control Plane', 'Identidad de Agente (Least Privilege)', 'Gobierno de Datos', 'Observabilidad OTel', 'Protección en Runtime'],
      metric: 'Latencia p95, tasa de error, groundedness, tool-call accuracy y gasto por flujo.'
    }
  },

  ecoRows: [
    ['Modelos y Routing', 'Foundry Models + routing', 'LiteLLM / vLLM / Ollama', 'Bedrock / Vertex AI'],
    ['Orquestación', 'Foundry Agent Service', 'LangGraph / CrewAI / PydanticAI', 'Strands / Vertex Agent Engine'],
    ['RAG y Datos', 'Foundry IQ + Fabric / OneLake', 'Qdrant / pgvector + LlamaIndex', 'Knowledge Bases / Vector Search'],
    ['Observabilidad / Evals', 'Azure Monitor + Foundry Evals', 'Langfuse / Arize Phoenix / OTel', 'CloudWatch / Cloud Trace'],
    ['Seguridad / Identidad', 'Entra Agent ID + Purview', 'OPA / Keycloak + Presidio PII', 'IAM / KMS + Guardrails'],
    ['CI/CD DevSecOps', 'GitHub Actions + GHAS', 'GitLab CI / Trivy / Semgrep', 'CodePipeline / Cloud Build']
  ],

  defPortfolio: [
    { id: 1, name: 'Triaje de tickets N1', type: 'Workflow', risk: 'Bajo', owner: 'Soporte IT', metric: 'Tickets resueltos', vol: 4500, guard: 'Prompt Shields + límite reintentos', status: 'Producción' },
    { id: 2, name: 'Procesamiento de facturas', type: 'Workflow', risk: 'Medio', owner: 'Finanzas', metric: 'Facturas procesadas', vol: 2200, guard: 'IDP + validación cruzada ERP', status: 'Piloto' },
    { id: 3, name: 'Intake documental', type: 'Determinista', risk: 'Bajo', owner: 'Operaciones', metric: 'Docs clasificados', vol: 6000, guard: 'Esquema JSON estricto', status: 'Producción' },
    { id: 4, name: 'RAG de políticas internas', type: 'Workflow', risk: 'Bajo', owner: 'RRHH / Legal', metric: 'Consultas citadas', vol: 1800, guard: 'Permission-aware + citas', status: 'Piloto' },
    { id: 5, name: 'Agente SRE de incidentes', type: 'Agente', risk: 'Medio', owner: 'Plataforma', metric: 'MTTR reducido', vol: 300, guard: 'Solo lectura en prod + PR', status: 'Evaluación' },
    { id: 6, name: 'Reembolsos con HITL', type: 'Agente', risk: 'Alto', owner: 'Tesorería', metric: 'Expedientes cerrados', vol: 850, guard: 'Pausa HITL si > 500 €', status: 'Evaluación' }
  ],

  sprintDays: [
    {
      day: 'LUNES',
      title: 'Entender',
      focus: 'Mapear el proceso actual, el cuello de botella y la métrica unitaria.',
      deliverable: 'Cost-to-serve actual, volumen mensual y criterio de éxito medible.'
    },
    {
      day: 'MARTES',
      title: 'Bocetar',
      focus: 'Diseñar flujos alternativos: determinista vs. workflow agéntico.',
      deliverable: 'Diagrama de pasos, fuentes RAG aprobadas y puntos de fricción.'
    },
    {
      day: 'MIÉRCOLES',
      title: 'Decidir',
      focus: 'Elegir el alcance mínimo viable, el runtime y los límites de riesgo.',
      deliverable: 'Arquitectura cerrada, umbrales HITL, identidad dedicada y techo FinOps.'
    },
    {
      day: 'JUEVES',
      title: 'Prototipar',
      focus: 'Construir el flujo funcional con prompts versionados y trazas externas.',
      deliverable: 'Prototipo ejecutable conectado a herramientas reales + Golden Dataset inicial.'
    },
    {
      day: 'VIERNES',
      title: 'Testear',
      focus: 'Validar con usuarios reales, evaluar groundedness y pasar Red Teaming.',
      deliverable: 'Informe Go / No-Go con latencia p95, coste real por tarea y plan 30-60-90.'
    }
  ],

  rmPhases: [
    {
      t: 'Días 1–30 · Base',
      items: [
        'Elegir 1 flujo de alto volumen con métrica unitaria clara',
        'Configurar plantilla CI/CD + batería inicial de evals',
        'Activar identidad dedicada y logs append-only'
      ]
    },
    {
      t: 'Días 31–60 · Piloto',
      items: [
        'Desplegar en runtime Serverless con checkpoints HITL',
        'Medir cost-to-serve real y tasa de groundedness',
        'Ejecutar batería de red teaming y prompt injection'
      ]
    },
    {
      t: 'Días 61–90 · Escala',
      items: [
        'Activar model routing y prompt caching para FinOps',
        'Reutilizar el blueprint validado en el Agente #2',
        'Revisar ROI neto y mapa de riesgos con dirección'
      ]
    }
  ],

  traceData: [
    {
      label: '1. Recepción + PII',
      safe: {
        session_id: 'ses_9f2a1',
        agent_id: 'fin_refund_v2',
        timestamp: '2026-12-17T18:01:04Z',
        trigger: 'webhook_ticket_4821',
        prompt_redacted: 'Reembolso de 2.400 € para [CLIENTE_REDACTED], IBAN [IBAN_REDACTED]',
        prev_hash: '0000...a12c',
        signature_sha256: 'e3b0...44b8'
      },
      bad: {
        session_id: 'ses_9f2a1',
        api_key: 'sk-LIVE-998811-EXPOSED',
        raw_prompt: 'Reembolso 2.400 € a Juan Pérez, DNI 12345678Z, IBAN ES9121000418450200051332'
      }
    },
    {
      label: '2. RAG permission-aware',
      safe: {
        session_id: 'ses_9f2a1',
        subagent_id: 'rag_policy_01',
        timestamp: '2026-12-17T18:01:05Z',
        cited_sources: ['politica_reembolsos_2026#sec4 (umbral HITL: 500 €)'],
        acl_verified: true,
        prev_hash: 'e3b0...44b8',
        signature_sha256: '9c1d...71e2'
      },
      bad: {
        session_id: 'ses_9f2a1',
        query: 'buscar todas las políticas sin filtro de rol',
        acl_verified: false
      }
    },
    {
      label: '3. Evaluación y tool call',
      safe: {
        session_id: 'ses_9f2a1',
        agent_id: 'fin_refund_v2',
        timestamp: '2026-12-17T18:01:06Z',
        reasoning_summary: 'Importe (2.400 €) > umbral automático (500 €).',
        tool_call: 'request_hitl_approval',
        prev_hash: '9c1d...71e2',
        signature_sha256: '4b7a...20f9'
      },
      bad: {
        session_id: 'ses_9f2a1',
        tool_call: 'execute_bank_transfer_admin_global',
        amount: 2400
      }
    },
    {
      label: '4. Pausa HITL',
      safe: {
        session_id: 'ses_9f2a1',
        status: 'PAUSED_AWAITING_HUMAN',
        timestamp: '2026-12-17T18:04:19Z',
        approver_role: 'Treasury_Lead',
        decision: 'APPROVED',
        prev_hash: '4b7a...20f9',
        signature_sha256: '71f3...8c01'
      },
      bad: {
        session_id: 'ses_9f2a1',
        status: 'SKIPPED_HUMAN_APPROVAL',
        reason: 'timeout_auto_approve'
      }
    },
    {
      label: '5. Ejecución y cierre',
      safe: {
        session_id: 'ses_9f2a1',
        status: 'COMPLETED_APPEND_ONLY',
        timestamp: '2026-12-17T18:04:21Z',
        output_ref: 'erp_tx_882019',
        prev_hash: '71f3...8c01',
        signature_sha256: 'a8e4...11d5'
      },
      bad: {
        session_id: 'ses_9f2a1',
        status: 'MUTABLE_LOG_OVERWRITTEN',
        signature_sha256: null
      }
    }
  ],

  arDims: [
    'Trazas inalterables',
    'Minimización PII',
    'Supervisión HITL',
    'Clasif. Ley de IA',
    'Evals / Red Team',
    'Límites FinOps'
  ],

  prodItems: [
    ['Fuentes de datos aprobadas y versionadas', 'core'],
    ['Propiedad clara / owner de negocio que firma el paso a prod', 'core'],
    ['Reglas de acceso con privilegio mínimo (least privilege)', 'core'],
    ['Grounding RAG con citas verificables a la fuente', 'core'],
    ['Monitoreo operativo: calidad, latencia p95 y errores', 'core'],
    ['Atribución de costes unitarios por flujo', 'core'],
    ['Logs append-only firmados con hash criptográfico', 'audit'],
    ['Enmascarado automático de PII antes de llamar al LLM', 'audit'],
    ['Pausa HITL obligatoria en acciones de riesgo alto', 'audit'],
    ['Circuit breakers y techo de consumo diario de tokens', 'audit'],
    ['Batería periódica de Red Teaming / Prompt Injection', 'audit'],
    ['Evaluación RGPD + clasificación bajo la Ley de IA de la UE', 'audit']
  ],

  promptsData: [
    {
      cat: 'Estrategia y ROI',
      title: '1. Business Case y Cost-to-Serve',
      when: 'Antes de aprobar un piloto.',
      tip: 'Pide siempre un escenario conservador.',
      text: 'Actúa como director FinOps. Con [VOLUMEN_MENSUAL] tareas, coste humano actual de [COSTE_€]/tarea y tasa autónoma estimada de [TASA_%], calcula el cost-to-serve antes y después para [FLUJO]. Incluye riesgo de multiplicador de tokens y métricas unitarias.'
    },
    {
      cat: 'Estrategia y ROI',
      title: '2. ¿Agente IA o flujo determinista?',
      when: 'Al recibir una nueva petición de automatización.',
      tip: 'Descarta agentes cuando basten reglas fijas.',
      text: 'Evalúa este proceso: [DESCRIPCIÓN]. Determina si debe resolverse con código clásico/RPA, un workflow agéntico o multi-agente. Justifica según predictibilidad, coste de error y latencia.'
    },
    {
      cat: 'Arquitectura y Spec',
      title: '3. Especificación BUILD–LAUNCH–MANAGE',
      when: 'Al diseñar el primer blueprint.',
      tip: 'Define la métrica unitaria desde el día 1.',
      text: 'Redacta la especificación de arquitectura para [NOMBRE_AGENTE] siguiendo el ciclo BUILD (CI/CD, evals), LAUNCH (modelo, RAG, runtime [SERVERLESS/CONTAINERS/K8S]) y MANAGE (monitoreo, identidad dedicada, control de costes).'
    },
    {
      cat: 'System Prompts',
      title: '4. System Prompt con límites y HITL',
      when: 'Para agentes que ejecutan herramientas.',
      tip: 'Aclara explícitamente qué NO puede hacer.',
      text: 'Eres un agente operativo para [DOMINIO]. Herramientas permitidas: [LISTA]. Si el importe supera [UMBRAL_€] o faltan datos, detente y solicita aprobación humana (HITL). Nunca inventes identificadores.'
    },
    {
      cat: 'System Prompts',
      title: '5. Agente RAG permission-aware con citas',
      when: 'En consultas sobre documentación interna.',
      tip: 'Exige cita exacta o respuesta de abstención.',
      text: 'Responde únicamente usando los fragmentos recuperados de [FUENTES_APROBADAS] respetando los permisos de [ROL]. Cita siempre documento y sección. Si no hay evidencia suficiente, indica que no dispones de datos.'
    },
    {
      cat: 'Evaluación y Red Teaming',
      title: '6. Generador de Golden Dataset (CI/CD)',
      when: 'Antes del primer despliegue.',
      tip: 'Incluye casos borde y ambiguos.',
      text: 'Genera 15 casos de prueba en JSONL para evaluar [AGENTE]: 5 normales, 5 ambiguos y 5 adversarios. Campos: input, expected_tool, expected_citations, pass_criteria.'
    },
    {
      cat: 'Evaluación y Red Teaming',
      title: '7. LLM-as-a-Judge (Groundedness)',
      when: 'En pipelines de evaluación automática.',
      tip: 'Evalúa también tool-call accuracy.',
      text: 'Evalúa la respuesta de un agente del 1 al 5 en groundedness, precisión de llamada a herramienta y adherencia a la tarea. Contexto: [CTX]. Respuesta: [RESP]. Devuelve JSON con puntuaciones y motivo.'
    },
    {
      cat: 'Evaluación y Red Teaming',
      title: '8. Pruebas adversariales (Red Teaming)',
      when: 'Antes de abrir a usuarios reales.',
      tip: 'Prueba inyección indirecta en documentos adjuntos.',
      text: 'Propón 10 ataques realistas de prompt injection directa, indirecta y jailbreak contra un agente que procesa [TIPO_DOCUMENTO]. Para cada uno indica la defensa recomendada.'
    },
    {
      cat: 'Auditoría y Compliance',
      title: '9. Auditoría preventiva RGPD + Ley de IA',
      when: 'Revisión con Legal/DPO.',
      tip: 'Añade flujo de minimización PII.',
      text: 'Realiza un checklist de cumplimiento RGPD y Ley de IA de la UE para [CASO_DE_USO] que trata [TIPO_DATOS]. Clasifica el nivel de riesgo y lista controles de minimización y supervisión humana.'
    },
    {
      cat: 'Auditoría y Compliance',
      title: '10. Esquema JSON de traza append-only',
      when: 'Al diseñar observabilidad externa.',
      tip: 'Usa prev_hash para integridad.',
      text: 'Diseña un esquema JSON de auditoría inalterable para [AGENTE] con session_id, agent_id, timestamp UTC, prompt_redacted, fuentes citadas, decisión HITL, prev_hash y signature_sha256.'
    },
    {
      cat: 'DevOps / PR / SRE',
      title: '11. Revisión de Pull Request de agente',
      when: 'En code review de CI/CD.',
      tip: 'Vigila permisos excesivos en tools.',
      text: 'Revisa este cambio en [ARCHIVO/PROMPT]: [DIFF]. Detecta riesgos de seguridad (secretos, permisos excesivos), posibles regresiones de calidad y aumentos de consumo de tokens.'
    },
    {
      cat: 'DevOps / PR / SRE',
      title: '12. Post-mortem y RCA de incidente (SRE)',
      when: 'Tras fallo o sobrecoste en producción.',
      tip: 'Añade el caso al Golden Dataset.',
      text: 'Redacta un informe post-mortem para el incidente [ID] en [AGENTE]: cronología, causa raíz (prompt, RAG, tool o infraestructura), impacto, mitigación aplicada y acción preventiva.'
    }
  ],

  glossaryData: [
    ['Repeat Tax', 'FinOps y ROI', 'Coste oculto de rehacer integraciones de seguridad, RAG y monitoreo desde cero en cada nuevo agente.'],
    ['Agentic DevOps', 'Arquitectura', 'Uso de agentes en el ciclo de desarrollo (plan, código, verificación, despliegue y operación).'],
    ['MCP (Model Context Protocol)', 'Arquitectura', 'Protocolo estándar abierto para conectar modelos y agentes con herramientas y recursos en vivo.'],
    ['RAG Permission-Aware', 'Arquitectura', 'Recuperación de conocimiento empresarial que respeta estrictamente las listas de control de acceso del usuario.'],
    ['Capa Semántica de Datos', 'Arquitectura', 'Unificación de datos y definiciones de negocio compartidas para reducir ambigüedad en los agentes.'],
    ['Groundedness', 'Seguridad y Auditoría', 'Grado en que una respuesta se apoya en fuentes verificadas y no en alucinaciones.'],
    ['Prompt Shields', 'Seguridad y Auditoría', 'Controles para detectar y bloquear ataques de inyección de prompts y jailbreaks.'],
    ['Task Adherence', 'Seguridad y Auditoría', 'Métrica que verifica si un agente se mantiene alineado con su objetivo asignado.'],
    ['Identidad de Agente', 'Seguridad y Auditoría', 'Identidad única y auditable para cada agente con principio de privilegio mínimo.'],
    ['TCO (Total Cost of Ownership)', 'FinOps y ROI', 'Coste total de construir, operar y gobernar una app o agente durante todo su ciclo de vida.'],
    ['Cost-to-Serve', 'FinOps y ROI', 'Coste unitario real de resolver un ticket, documento o caso mediante un flujo automatizado.'],
    ['Unit Metric', 'FinOps y ROI', 'Métrica de resultado vinculada directamente al negocio (tickets, facturas, pedidos).'],
    ['Serverless', 'Arquitectura', 'Ejecución bajo demanda sin gestionar servidores; acelera el ROI en equipos lean.'],
    ['Human-in-the-Loop (HITL)', 'Seguridad y Auditoría', 'Pausa obligatoria para aprobación humana antes de ejecutar acciones de riesgo.'],
    ['Append-Only Audit Log', 'Seguridad y Auditoría', 'Registro de auditoría inalterable que solo permite añadir eventos encadenados con firma hash.'],
    ['Circuit Breaker', 'FinOps y ROI', 'Corte automático ante bucles infinitos o consumo anómalo de tokens.'],
    ['Golden Dataset', 'Arquitectura', 'Conjunto curado de casos de prueba reales para evaluar regresiones en CI/CD.'],
    ['LLM-as-a-Judge', 'Arquitectura', 'Uso de un modelo evaluador para puntuar respuestas según criterios definidos.'],
    ['Prompt Caching', 'FinOps y ROI', 'Reutilización de contexto base para reducir latencia y coste de tokens.'],
    ['Model Routing', 'FinOps y ROI', 'Derivar tareas simples a modelos pequeños y reservar modelos grandes para tareas complejas.'],
    ['Confused Deputy', 'Seguridad y Auditoría', 'Vulnerabilidad donde un agente abusa de permisos globales del orquestador.'],
    ['Zero Data Retention', 'Seguridad y Auditoría', 'Garantía contractual de que el proveedor no almacena ni entrena modelos con tus datos.'],
    ['Vendor Lock-in', 'Arquitectura', 'Dependencia técnica excesiva de un único proveedor de nube o IA.'],
    ['OpenTelemetry', 'Seguridad y Auditoría', 'Estándar abierto para trazas, métricas y logs fuera del proveedor del modelo.']
  ],

  quizQs: [
    {
      q: '¿Qué describe mejor el «Repeat Tax»?',
      opts: ['Pagar más impuestos por usar IA', 'Rehacer integraciones, seguridad y monitoreo desde cero en cada agente', 'Un recargo de tokens por usar RAG'],
      ans: 1,
      exp: 'La fragmentación de herramientas obliga a integrar todo de nuevo en cada agente si no existe un blueprint reutilizable.'
    },
    {
      q: '¿Qué se recomienda para el primer despliegue en equipos pequeños?',
      opts: ['Empezar con una red multi-agente compleja', 'Posponer multi-agente y dominar primero un patrón reutilizable', 'Evitar cualquier evaluación en CI/CD'],
      ans: 1,
      exp: 'Conviene posponer multi-agente y routing complejo hasta dominar un primer patrón estable y medible.'
    },
    {
      q: '¿Qué runtime prioriza menor carga operativa y ROI rápido en volúmenes bajos o variables?',
      opts: ['Serverless (Functions)', 'Clúster Kubernetes gestionado manualmente', 'Servidores físicos on-premise'],
      ans: 0,
      exp: 'Serverless es ideal para flujos orientados a eventos con baja operación y arranque rápido.'
    },
    {
      q: '¿Cuándo es mejor usar un flujo determinista en vez de un agente?',
      opts: ['Cuando las reglas son fijas y los datos estructurados', 'Cuando hay ambigüedad total', 'Nunca'],
      ans: 0,
      exp: 'El código clásico o RPA es más barato, rápido y 100 % predecible cuando las reglas no cambian.'
    },
    {
      q: '¿Dónde debe vivir la observabilidad y trazas de auditoría?',
      opts: ['Dentro de la memoria del chat del LLM', 'En infraestructura externa append-only', 'Solo en capturas de pantalla'],
      ans: 1,
      exp: 'No debe confiarse únicamente en el autodiagnóstico del propio modelo; las trazas deben ser externas e inalterables.'
    },
    {
      q: '¿Qué técnica reduce el gasto de tokens en flujos agénticos?',
      opts: ['Subir siempre al modelo más grande', 'Model routing + prompt caching', 'Eliminar límites de reintentos'],
      ans: 1,
      exp: 'Derivar tareas simples a modelos pequeños y cachear el contexto base reduce el gasto de forma sustancial.'
    }
  ]
};
