/* Lógica interactiva de ROI-AI · corporate.fenix.ninja */

(function () {
  const D = window.ROI_DATA;
  const ACCENT = '#F25C1F';
  const INK = '#F2F2F0';
  const MUTED = 'rgba(242, 242, 240, 0.55)';
  const GRID_LINE = 'rgba(242, 242, 240, 0.14)';

  // ---------- STORAGE SEGURO ----------
  const LS_PREFIX = 'fenix_roi_ai_v1_';
  const lsGet = (k, fb) => {
    try {
      const v = localStorage.getItem(LS_PREFIX + k);
      return v ? JSON.parse(v) : fb;
    } catch {
      return fb;
    }
  };
  const lsSet = (k, v) => {
    try {
      localStorage.setItem(LS_PREFIX + k, JSON.stringify(v));
    } catch {
      // ignore quota errors
    }
  };

  // ---------- COPY TO CLIPBOARD ----------
  function safeCopy(text, btn) {
    const done = () => {
      const prev = btn.textContent;
      btn.textContent = '¡Copiado!';
      btn.classList.add('btn-accent');
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove('btn-accent');
      }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }
  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);
    cb();
  }

  // ---------- TOOLTIP GLOBAL SVG ----------
  const tip = document.getElementById('svg-tooltip');
  function showTip(e, html) {
    tip.innerHTML = html;
    tip.classList.add('visible');
    moveTip(e);
  }
  function moveTip(e) {
    const cx = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const cy = e.clientY || (e.touches && e.touches[0].clientY) || 0;
    let x = cx + 14;
    let y = cy + 14;
    const r = tip.getBoundingClientRect();
    if (x + r.width > window.innerWidth - 10) x = cx - r.width - 14;
    if (y + r.height > window.innerHeight - 10) y = cy - r.height - 14;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }
  function hideTip() {
    tip.classList.remove('visible');
  }

  // ---------- PESTAÑAS ----------
  const navTabs = document.querySelectorAll('.nav-tab');
  const tabPanels = document.querySelectorAll('.tab-panel');
  navTabs.forEach((b) =>
    b.addEventListener('click', () => {
      navTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      b.classList.add('active');
      b.setAttribute('aria-selected', 'true');
      tabPanels.forEach((p) => p.classList.remove('active'));
      const panel = document.getElementById('tab-' + b.dataset.tab);
      if (panel) panel.classList.add('active');
      if (window.ROI_AUDIO) window.ROI_AUDIO.pauseAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    })
  );

  // ---------- PESTAÑA 1: KPIs + LECTURA CRÍTICA ----------
  let factMode = false;
  function renderKPIs() {
    document.getElementById('kpi-grid').innerHTML = D.kpiItems
      .map(
        (k) => `
        <div class="kpi-card ${factMode ? 'is-critical' : ''}">
          <div class="row-between">
            <span class="kpi-value">${k.metric}</span>
            <span class="chip ${factMode ? 'chip-accent' : ''}">${factMode ? 'Lectura crítica' : 'Benchmark'}</span>
          </div>
          <div class="kpi-title">${k.title}</div>
          <p class="kpi-note">${factMode ? k.fc : k.src}</p>
        </div>`
      )
      .join('');
  }
  const fcOff = document.getElementById('fc-off');
  const fcOn = document.getElementById('fc-on');
  fcOff.addEventListener('click', () => {
    factMode = false;
    fcOff.classList.add('active');
    fcOn.classList.remove('active');
    renderKPIs();
  });
  fcOn.addEventListener('click', () => {
    factMode = true;
    fcOn.classList.add('active');
    fcOff.classList.remove('active');
    renderKPIs();
  });
  renderKPIs();

  // Escalera 5 niveles de autonomía
  let selAuto = 3;
  function renderAutonomy() {
    document.getElementById('autonomy-steps').innerHTML = D.autonomyLevels
      .map(
        (l) => `
        <button data-auto="${l.n}" class="step-btn ${selAuto === l.n ? 'active' : ''}">
          <span class="step-num">${l.n}</span>
          <div>
            <div style="font-weight:700;font-size:0.84rem;">${l.name}</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">${l.desc}</div>
          </div>
        </button>`
      )
      .join('');
    document.querySelectorAll('[data-auto]').forEach((b) =>
      b.addEventListener('click', () => {
        selAuto = Number(b.dataset.auto);
        renderAutonomy();
      })
    );
    const a = D.autonomyLevels.find((x) => x.n === selAuto);
    document.getElementById('autonomy-detail').innerHTML = `
      <div class="stack">
        <div class="row-between">
          <h4 style="font-size:1rem;">Nivel ${a.n}: ${a.name}</h4>
          <span class="chip chip-accent">Autonomía ${a.n}/5</span>
        </div>
        <div class="grid grid-2">
          <div class="subcard">
            <div class="mono text-subtle" style="font-size:0.68rem;text-transform:uppercase;">Control requerido</div>
            <div style="font-weight:600;font-size:0.82rem;margin-top:0.35rem;">${a.ctrl}</div>
          </div>
          <div class="subcard">
            <div class="mono text-subtle" style="font-size:0.68rem;text-transform:uppercase;">Riesgo típico</div>
            <div class="text-accent" style="font-weight:700;font-size:0.82rem;margin-top:0.35rem;">${a.risk}</div>
          </div>
        </div>
        <div class="subcard-accent">
          <div class="mono text-accent" style="font-size:0.68rem;text-transform:uppercase;">Supervisión humana recomendada</div>
          <div style="font-size:0.82rem;margin-top:0.35rem;">${a.sup}</div>
        </div>
        <div class="subcard">
          <div class="mono text-subtle" style="font-size:0.68rem;text-transform:uppercase;">Ejemplo operativo</div>
          <div class="text-muted" style="font-size:0.82rem;margin-top:0.35rem;">${a.ex}</div>
        </div>
        <div id="autonomy-audio-slot"></div>
      </div>`;
    const autoAudio = window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.autonomy && window.ROI_AUDIO_DATA.autonomy[a.n];
    if (autoAudio && window.ROI_AUDIO) {
      window.ROI_AUDIO.mount(document.getElementById('autonomy-audio-slot'), autoAudio, { compact: true });
    }
  }
  renderAutonomy();

  // SVG Repeat Tax (estricta paleta #F25C1F vs #F2F2F0)
  (function renderRepeatTax() {
    const adhoc = [10, 20, 30, 41, 52, 64, 76, 89];
    const reuse = [14, 19, 23, 27, 30, 33, 36, 39];
    const w = 720, h = 210, padL = 45, padR = 20, padT = 20, padB = 34;
    const cw = w - padL - padR, ch = h - padT - padB;
    const sx = (i) => padL + (i / 7) * cw;
    const sy = (v) => padT + ch - (v / 100) * ch;
    const path = (arr) => arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${sx(i)},${sy(v)}`).join(' ');
    let dots = '';
    for (let i = 0; i < 8; i++) {
      const tipHtml = `<strong>Agente #${i + 1}</strong><br>Ad-hoc: <b>${adhoc[i]} u.</b><br>Reutilizable: <b>${reuse[i]} u.</b>`;
      dots += `<g class="rt-pt" style="cursor:pointer;" data-tip="${tipHtml.replace(/"/g, '&quot;')}">
        <circle cx="${sx(i)}" cy="${sy(adhoc[i])}" r="5" fill="${INK}" stroke="#0F0F0F" stroke-width="1.5" />
        <circle cx="${sx(i)}" cy="${sy(reuse[i])}" r="5.5" fill="${ACCENT}" stroke="#0F0F0F" stroke-width="1.5" />
        <text x="${sx(i)}" y="${h - 10}" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" fill="${MUTED}">#${i + 1}</text>
      </g>`;
    }
    document.getElementById('repeat-tax-svg').innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;min-width:480px;display:block;">
        <line x1="${padL}" y1="${sy(0)}" x2="${w - padR}" y2="${sy(0)}" stroke="${GRID_LINE}" />
        <line x1="${padL}" y1="${sy(50)}" x2="${w - padR}" y2="${sy(50)}" stroke="${GRID_LINE}" stroke-dasharray="3 3" />
        <line x1="${padL}" y1="${sy(100)}" x2="${w - padR}" y2="${sy(100)}" stroke="${GRID_LINE}" stroke-dasharray="3 3" />
        <path d="${path(adhoc)}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="6 4" opacity="0.72" />
        <path d="${path(reuse)}" fill="none" stroke="${ACCENT}" stroke-width="3" />
        ${dots}
      </svg>`;
    document.querySelectorAll('.rt-pt').forEach((el) => {
      el.addEventListener('mouseenter', (e) => showTip(e, el.dataset.tip));
      el.addEventListener('mousemove', moveTip);
      el.addEventListener('mouseleave', hideTip);
    });
  })();

  // ---------- PESTAÑA 2: ARQUITECTURA ----------
  function renderPhase(p) {
    document.querySelectorAll('.phase-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.phase === p);
    });
    const d = D.phaseInfo[p];
    document.getElementById('phase-detail').innerHTML = `
      <h4 style="margin-bottom:0.65rem;">${d.title}</h4>
      <div class="row-wrap" style="margin-bottom:0.8rem;">
        ${d.tools.map((t) => `<span class="chip chip-strong">${t}</span>`).join('')}
      </div>
      <div style="font-size:0.82rem;color:var(--text-muted);"><strong style="color:var(--text);">Métrica unitaria clave:</strong> ${d.metric}</div>
      <div id="phase-audio-slot"></div>`;
    const phaseAudio = window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.phases && window.ROI_AUDIO_DATA.phases[p];
    if (phaseAudio && window.ROI_AUDIO) {
      window.ROI_AUDIO.mount(document.getElementById('phase-audio-slot'), phaseAudio, { compact: true });
    }
  }
  document.querySelectorAll('.phase-btn').forEach((b) =>
    b.addEventListener('click', () => renderPhase(b.dataset.phase))
  );
  renderPhase('build');

  // Blueprint SVG (estricta paleta #0F0F0F / #F2F2F0 / #F25C1F)
  function renderBlueprint(extra) {
    document.getElementById('blueprint-svg').innerHTML = `
      <svg viewBox="0 0 760 225" style="width:100%;height:auto;min-width:540px;display:block;">
        <rect x="10" y="12" width="150" height="150" rx="10" fill="#141417" stroke="rgba(242,242,240,0.16)" />
        <text x="85" y="36" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700" fill="${INK}">DEV TOOLS</text>
        <text x="85" y="66" text-anchor="middle" font-size="10.5" fill="${MUTED}">GitHub + Copilot</text>
        <text x="85" y="92" text-anchor="middle" font-size="10.5" fill="${MUTED}">IDE &amp; MCP</text>
        <text x="85" y="118" text-anchor="middle" font-size="10.5" fill="${MUTED}">CI/CD + Evals</text>
        <text x="85" y="144" text-anchor="middle" font-size="10.5" fill="${MUTED}">Agent SDK</text>

        <rect x="180" y="12" width="380" height="44" rx="8" fill="rgba(242,92,31,0.14)" stroke="${ACCENT}" />
        <text x="370" y="38" text-anchor="middle" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700" fill="${ACCENT}">AI Factory · Modelos + Routing + RAG</text>

        <rect x="180" y="65" width="380" height="44" rx="8" fill="#18181C" stroke="rgba(242,242,240,0.24)" />
        <text x="370" y="91" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="600" fill="${INK}">Runtime · Serverless / Containers / Kubernetes</text>

        <rect x="180" y="118" width="380" height="44" rx="8" fill="#141417" stroke="rgba(242,242,240,0.14)" />
        <text x="370" y="144" text-anchor="middle" font-size="11.5" font-family="JetBrains Mono, monospace" font-weight="600" fill="${MUTED}">Data · Vector DB / Lakehouse / Capa Semántica</text>

        <rect x="580" y="12" width="170" height="150" rx="10" fill="#141417" stroke="rgba(242,242,240,0.16)" />
        <text x="665" y="36" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700" fill="${INK}">CLOUD / EDGE</text>
        <text x="665" y="74" text-anchor="middle" font-size="10.5" fill="${MUTED}">Cloud Multi-región</text>
        <text x="665" y="104" text-anchor="middle" font-size="10.5" fill="${MUTED}">Híbrido / VPC</text>
        <text x="665" y="134" text-anchor="middle" font-size="10.5" fill="${MUTED}">Inferencia Local / Edge</text>

        <rect x="10" y="175" width="740" height="38" rx="8" fill="${extra ? ACCENT : '#18181C'}" stroke="${extra ? ACCENT : 'rgba(242,92,31,0.45)'}" stroke-width="${extra ? '2' : '1'}" />
        <text x="380" y="199" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" font-weight="700" fill="${extra ? '#0F0F0F' : INK}">
          ${extra ? 'CAPA AUDITORÍA: Logs append-only · Redacción PII · Circuit Breakers · OpenTelemetry · Pausa HITL' : 'Resiliencia, seguridad y gobernanza (Identidad de Agente · Gobierno de Datos · Runtime Protection)'}
        </text>
      </svg>`;
  }
  document.getElementById('toggle-audit-layer').addEventListener('change', (e) => renderBlueprint(e.target.checked));
  renderBlueprint(false);

  // Asistente de arquitectura y runtime
  function updateRec() {
    const vol = document.getElementById('rec-vol').value;
    const comp = document.getElementById('rec-comp').value;
    const team = document.getElementById('rec-team').value;
    const flow = document.getElementById('rec-flow').value;

    let arch = 'Workflow agéntico';
    let archNote = 'Combina pasos deterministas con llamadas acotadas al LLM y checkpoints HITL.';
    if (flow === 'det') {
      arch = 'Flujo determinista (NO agente)';
      archNote = 'Usa código clásico o RPA: menor coste, latencia mínima y 100 % predecible.';
    } else if (flow === 'multi') {
      arch = 'Multi-agente (solo tras dominar #1)';
      archNote = 'Exige trazas distribuidas, presupuestos por agente y límites estrictos.';
    }

    let rt = 'Contenedores gestionados (ACA / Cloud Run)';
    let rtNote = 'Equilibrio óptimo entre control, escalado y carga operativa.';
    if (vol === 'bajo' && team === 'lean') {
      rt = 'Serverless (Functions)';
      rtNote = 'Mínima operación y ROI más rápido para equipos pequeños.';
    } else if (comp === 'extremo' || (vol === 'alto' && team === 'ent')) {
      rt = 'Kubernetes (AKS / GKE / EKS)';
      rtNote = 'Máximo control de red, aislamiento, customización y escala.';
    }

    document.getElementById('rec-output').innerHTML = `
      <div class="subcard-accent">
        <span class="chip chip-accent" style="margin-bottom:0.6rem;">Patrón recomendado</span>
        <div style="font-size:1.02rem;font-weight:700;color:var(--text);">${arch}</div>
        <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.45rem;">${archNote}</p>
      </div>
      <div class="subcard">
        <span class="chip chip-strong" style="margin-bottom:0.6rem;">Runtime recomendado</span>
        <div style="font-size:1.02rem;font-weight:700;color:var(--accent);">${rt}</div>
        <p style="font-size:0.8rem;color:var(--text-muted);margin-top:0.45rem;">${rtNote}</p>
      </div>`;
    const recAudio = window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.archRec && window.ROI_AUDIO_DATA.archRec[flow];
    const recSlot = document.getElementById('rec-audio-slot');
    if (recAudio && recSlot && window.ROI_AUDIO) {
      window.ROI_AUDIO.mount(recSlot, recAudio, { compact: true });
    }
  }
  ['rec-vol', 'rec-comp', 'rec-team', 'rec-flow'].forEach((id) =>
    document.getElementById(id).addEventListener('change', updateRec)
  );
  updateRec();

  // Tabla ecosistemas
  document.getElementById('eco-tbody').innerHTML = D.ecoRows
    .map(
      (r) => `
      <tr>
        <td class="cell-strong">${r[0]}</td>
        <td class="col-ms">${r[1]}</td>
        <td class="col-oss">${r[2]}</td>
        <td class="col-cloud">${r[3]}</td>
      </tr>`
    )
    .join('');

  document.querySelectorAll('.eco-btn').forEach((b) =>
    b.addEventListener('click', () => {
      document.querySelectorAll('.eco-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      const m = b.dataset.eco;
      document.querySelectorAll('.col-ms').forEach((c) => (c.style.display = m === 'all' || m === 'ms' ? '' : 'none'));
      document.querySelectorAll('.col-oss').forEach((c) => (c.style.display = m === 'all' || m === 'oss' ? '' : 'none'));
      document.querySelectorAll('.col-cloud').forEach((c) => (c.style.display = m === 'all' || m === 'cloud' ? '' : 'none'));
    })
  );

  // ---------- PESTAÑA 3: SIMULADOR ROI 36M ----------
  const fmtEur = (n) => Math.round(n).toLocaleString('es-ES') + ' €';
  const rIds = ['r-vol', 'r-hcost', 'r-auto', 'r-mult', 'r-init', 'r-plat', 'r-maint', 'r-opt'];
  function updateROI() {
    const vol = Number(document.getElementById('r-vol').value);
    const hc = Number(document.getElementById('r-hcost').value);
    const auto = Number(document.getElementById('r-auto').value) / 100;
    const mult = Number(document.getElementById('r-mult').value);
    const init = Number(document.getElementById('r-init').value) || 0;
    const plat = Number(document.getElementById('r-plat').value) || 0;
    const maint = Number(document.getElementById('r-maint').value) || 0;
    const opt = document.getElementById('r-opt').checked;

    document.getElementById('r-vol-v').textContent = vol.toLocaleString('es-ES');
    document.getElementById('r-hcost-v').textContent = hc.toFixed(1).replace('.', ',') + ' €';
    document.getElementById('r-auto-v').textContent = Math.round(auto * 100) + '%';
    document.getElementById('r-mult-v').textContent = mult + 'x';

    const tokRaw = vol * 0.02 * mult;
    const tokCost = opt ? tokRaw * 0.45 : tokRaw;
    const tokSaved = tokRaw - tokCost;
    const mVal = vol * auto * hc;
    const mCost = plat + maint + tokCost;
    const totalVal36 = mVal * 36;
    const totalCost36 = init + mCost * 36;
    const roi = totalCost36 > 0 ? ((totalVal36 - totalCost36) / totalCost36) * 100 : 0;
    const netM = mVal - mCost;
    const payback = netM > 0 ? init / netM : null;
    const ctsAfter = (vol * (1 - auto) * hc + mCost) / vol;

    document.getElementById('ro-roi').textContent = Math.round(roi) + '%';
    document.getElementById('ro-payback').textContent = payback !== null ? payback.toFixed(1).replace('.', ',') + ' m' : 'N/A';
    document.getElementById('ro-cts').textContent = `${hc.toFixed(2).replace('.', ',')} → ${ctsAfter.toFixed(2).replace('.', ',')} €`;
    document.getElementById('ro-tok').textContent = fmtEur(tokSaved);

    // SVG 12 trimestres (36 meses)
    const w = 600, h = 195, pl = 52, pr = 16, pt = 14, pb = 28;
    const maxY = Math.max(totalVal36, totalCost36, 1000);
    const sx = (q) => pl + (q / 12) * (w - pl - pr);
    const sy = (v) => pt + (h - pt - pb) - (v / maxY) * (h - pt - pb);
    let pv = '', pc = '', pts = '';
    for (let q = 0; q <= 12; q++) {
      const m = q * 3;
      const vv = mVal * m, cc = init + mCost * m;
      pv += `${q === 0 ? 'M' : 'L'}${sx(q)},${sy(vv)} `;
      pc += `${q === 0 ? 'M' : 'L'}${sx(q)},${sy(cc)} `;
      if (q % 2 === 0) {
        const tipH = `<strong>Trimestre ${q} (${m}m)</strong><br>Valor: <b>${fmtEur(vv)}</b><br>Coste: <b>${fmtEur(cc)}</b>`;
        pts += `<g class="rq" style="cursor:pointer;" data-tip="${tipH.replace(/"/g, '&quot;')}">
          <circle cx="${sx(q)}" cy="${sy(vv)}" r="4" fill="${ACCENT}" stroke="#0F0F0F" stroke-width="1.2"/>
          <circle cx="${sx(q)}" cy="${sy(cc)}" r="3.5" fill="${INK}" stroke="#0F0F0F" stroke-width="1.2"/>
          <text x="${sx(q)}" y="${h - 8}" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono, monospace" fill="${MUTED}">M${m}</text>
        </g>`;
      }
    }
    document.getElementById('roi-chart-svg').innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;min-width:420px;display:block;">
        <line x1="${pl}" y1="${sy(0)}" x2="${w - pr}" y2="${sy(0)}" stroke="${GRID_LINE}"/>
        <line x1="${pl}" y1="${sy(maxY / 2)}" x2="${w - pr}" y2="${sy(maxY / 2)}" stroke="${GRID_LINE}" stroke-dasharray="3 3"/>
        <path d="${pv}" fill="none" stroke="${ACCENT}" stroke-width="2.8"/>
        <path d="${pc}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-dasharray="5 4" opacity="0.72"/>
        ${pts}
      </svg>`;
    document.querySelectorAll('.rq').forEach((el) => {
      el.addEventListener('mouseenter', (e) => showTip(e, el.dataset.tip));
      el.addEventListener('mousemove', moveTip);
      el.addEventListener('mouseleave', hideTip);
    });
  }
  let activeRoiPreset = 'bal';
  function mountRoiPresetAudio() {
    const slot = document.getElementById('roi-preset-audio');
    const audio = window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.roiPresets && window.ROI_AUDIO_DATA.roiPresets[activeRoiPreset];
    if (slot && audio && window.ROI_AUDIO) {
      window.ROI_AUDIO.mount(slot, audio, { compact: true });
    }
  }
  rIds.forEach((id) => document.getElementById(id).addEventListener('input', updateROI));
  document.querySelectorAll('.roi-pre').forEach((b) =>
    b.addEventListener('click', () => {
      document.querySelectorAll('.roi-pre').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      activeRoiPreset = b.dataset.rpre;
      if (b.dataset.rpre === 'cons') {
        document.getElementById('r-vol').value = 2000;
        document.getElementById('r-auto').value = 30;
        document.getElementById('r-init').value = 30000;
      } else if (b.dataset.rpre === 'bal') {
        document.getElementById('r-vol').value = 5000;
        document.getElementById('r-auto').value = 45;
        document.getElementById('r-init').value = 35000;
      } else {
        document.getElementById('r-vol').value = 25000;
        document.getElementById('r-auto').value = 65;
        document.getElementById('r-init').value = 60000;
      }
      updateROI();
      mountRoiPresetAudio();
    })
  );
  updateROI();
  mountRoiPresetAudio();

  document.getElementById('roi-export-md')?.addEventListener('click', () => {
    const vol = document.getElementById('r-vol-v').textContent;
    const hc = document.getElementById('r-hcost-v').textContent;
    const auto = document.getElementById('r-auto-v').textContent;
    const mult = document.getElementById('r-mult-v').textContent;
    const roi = document.getElementById('ro-roi').textContent;
    const pb = document.getElementById('ro-payback').textContent;
    const cts = document.getElementById('ro-cts').textContent;
    const tok = document.getElementById('ro-tok').textContent;
    const md = [
      '# Resumen Ejecutivo · Retorno de IA en Equipos (36 meses)',
      '',
      `- **Volumen mensual:** ${vol} tareas`,
      `- **Coste humano actual:** ${hc}/tarea`,
      `- **Resolución autónoma estimada:** ${auto}`,
      `- **Multiplicador de tokens agéntico:** ${mult}`,
      '',
      '## Resultados Proyectados',
      `- **ROI a 3 años:** ${roi}`,
      `- **Payback estimado:** ${pb}`,
      `- **Cost-to-Serve:** ${cts}`,
      `- **Ahorro mensual en tokens (Routing + Caching):** ${tok}`,
      '',
      '---',
      '*Diagnóstico generado en [corporate.fenix.ninja](https://corporate.fenix.ninja/) · ¿Validamos este plan en 30 min? → https://fenix.ninja/#contact*'
    ].join('\n');
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resumen_ejecutivo_roi_ia.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // Cartera editable de casos de uso
  let portfolio = lsGet('portfolio', D.defPortfolio);
  function renderPortfolio() {
    document.getElementById('portfolio-tbody').innerHTML = portfolio
      .map(
        (r) => `
        <tr>
          <td class="cell-strong">${r.name}</td>
          <td>${r.type}</td>
          <td><span class="chip ${r.risk === 'Alto' ? 'chip-accent' : r.risk === 'Medio' ? 'chip-strong' : ''}">${r.risk}</span></td>
          <td>${r.owner}</td>
          <td>${r.metric}</td>
          <td class="mono" style="text-align:right;color:var(--text);">${Number(r.vol).toLocaleString('es-ES')}</td>
          <td>${r.guard}</td>
          <td>
            <select data-pid="${r.id}" class="p-st" style="padding:0.25rem 0.45rem;font-size:0.74rem;min-width:110px;">
              ${['Evaluación', 'Piloto', 'Producción', 'Descartado'].map((s) => `<option ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td style="text-align:right;">
            <button data-pdel="${r.id}" class="btn p-del" style="padding:0.2rem 0.5rem;" title="Eliminar fila">×</button>
          </td>
        </tr>`
      )
      .join('');
    document.querySelectorAll('.p-st').forEach((s) =>
      s.addEventListener('change', () => {
        const it = portfolio.find((x) => x.id === Number(s.dataset.pid));
        if (it) {
          it.status = s.value;
          lsSet('portfolio', portfolio);
        }
      })
    );
    document.querySelectorAll('.p-del').forEach((b) =>
      b.addEventListener('click', () => {
        portfolio = portfolio.filter((x) => x.id !== Number(b.dataset.pdel));
        lsSet('portfolio', portfolio);
        renderPortfolio();
      })
    );
  }
  document.getElementById('m-add-btn').addEventListener('click', () =>
    document.getElementById('m-form').classList.toggle('hidden')
  );
  document.getElementById('m-cancel').addEventListener('click', () =>
    document.getElementById('m-form').classList.add('hidden')
  );
  document.getElementById('m-form').addEventListener('submit', (e) => {
    e.preventDefault();
    portfolio.unshift({
      id: Date.now(),
      name: document.getElementById('mf-name').value,
      type: document.getElementById('mf-type').value,
      risk: document.getElementById('mf-risk').value,
      owner: document.getElementById('mf-owner').value,
      metric: document.getElementById('mf-metric').value,
      vol: Number(document.getElementById('mf-vol').value) || 0,
      guard: document.getElementById('mf-guard').value,
      status: 'Evaluación'
    });
    lsSet('portfolio', portfolio);
    e.target.reset();
    e.target.classList.add('hidden');
    renderPortfolio();
  });
  document.getElementById('m-csv-btn').addEventListener('click', () => {
    const cols = ['Caso de uso', 'Tipo', 'Riesgo', 'Responsable', 'Métrica', 'Tareas/mes', 'Guardrail', 'Estado'];
    const esc = (s) => '"' + String(s).replace(/"/g, '""') + '"';
    const csv = [cols.join(';')]
      .concat(portfolio.map((r) => [r.name, r.type, r.risk, r.owner, r.metric, r.vol, r.guard, r.status].map(esc).join(';')))
      .join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cartera_roi_ai.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
  renderPortfolio();

  // Sprint IA 5 días (Lunes → Viernes + micro-cápsula de voz en hover estricto)
  let sprintIdx = 3; // Jueves · Prototipar activo por defecto
  function renderSprint() {
    const wrap = document.getElementById('sprint-list');
    if (!wrap) return;
    wrap.innerHTML = D.sprintDays
      .map(
        (d, i) => `
        <div class="sprint-row ${sprintIdx === i ? 'active' : ''}" data-sprint="${i}" role="listitem" tabindex="0">
          <div class="sprint-day">${d.day}</div>
          <div class="sprint-main">
            <div class="sprint-title">${d.title}</div>
            <div class="sprint-detail">
              <div>${d.focus}</div>
              <span class="sprint-deliverable">Entregable: ${d.deliverable}</span>
              <div class="sprint-audio-slot" data-sprint-audio="${i}"></div>
            </div>
          </div>
        </div>`
      )
      .join('');

    const sprintAudios = (window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.sprint) || [];
    wrap.querySelectorAll('.sprint-row').forEach((row) => {
      const idx = Number(row.dataset.sprint);
      const slot = row.querySelector('.sprint-audio-slot');
      if (slot && sprintAudios[idx] && window.ROI_AUDIO) {
        window.ROI_AUDIO.mount(slot, sprintAudios[idx], {
          compact: true,
          hoverZoneEl: row,
        });
      }

      const activate = () => {
        if (sprintIdx !== idx) {
          sprintIdx = idx;
          wrap.querySelectorAll('.sprint-row').forEach((r, ri) => r.classList.toggle('active', ri === sprintIdx));
        }
      };
      row.addEventListener('mouseenter', activate);
      row.addEventListener('click', activate);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });
  }
  renderSprint();

  // Montar reproductores de voz Fenix en las 6 pestañas y en los 4 principios estratégicos
  if (window.ROI_AUDIO && window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.tabs) {
    document.querySelectorAll('.roi-audio-slot[data-audio-tab]').forEach((slot) => {
      const key = slot.dataset.audioTab;
      const item = window.ROI_AUDIO_DATA.tabs[key];
      if (item) window.ROI_AUDIO.mount(slot, item, { compact: false });
    });
  }
  if (window.ROI_AUDIO && window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.strategies) {
    document.querySelectorAll('.strat-card[data-strat-audio]').forEach((card) => {
      const key = card.dataset.stratAudio;
      const item = window.ROI_AUDIO_DATA.strategies[key];
      const slot = card.querySelector('.strat-audio-slot');
      if (item && slot) {
        window.ROI_AUDIO.mount(slot, item, { compact: true, hoverZoneEl: card });
      }
    });
  }
  if (window.ROI_AUDIO && window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.blockers) {
    document.querySelectorAll('.blocker-card[data-blocker-audio]').forEach((card) => {
      const key = Number(card.dataset.blockerAudio);
      const item = window.ROI_AUDIO_DATA.blockers[key];
      const slot = card.querySelector('.blocker-audio-slot');
      if (item && slot) {
        window.ROI_AUDIO.mount(slot, item, { compact: true, hoverZoneEl: card });
      }
    });
  }

  // Roadmap 30-60-90
  let rmState = lsGet('roadmap', {});
  function renderRoadmap() {
    let total = 0, done = 0;
    document.getElementById('roadmap-grid').innerHTML = D.rmPhases
      .map(
        (p, pi) => `
        <div class="subcard stack">
          <div class="mono text-accent" style="font-size:0.78rem;font-weight:700;">${p.t}</div>
          ${p.items
            .map((it, ii) => {
              total++;
              const key = `${pi}_${ii}`;
              const ch = !!rmState[key];
              if (ch) done++;
              return `<label style="display:flex;align-items:flex-start;gap:0.55rem;font-size:0.8rem;color:var(--text-muted);cursor:pointer;">
                <input type="checkbox" data-rm="${key}" ${ch ? 'checked' : ''} style="margin-top:2px;"/>
                <span style="${ch ? 'color:var(--text);text-decoration:line-through;opacity:0.75;' : ''}">${it}</span>
              </label>`;
            })
            .join('')}
        </div>`
      )
      .join('');
    document.getElementById('rm-bar').style.width = `${Math.round((done / total) * 100)}%`;
    document.getElementById('rm-text').textContent = `${done}/${total}`;
    document.querySelectorAll('[data-rm]').forEach((cb) =>
      cb.addEventListener('change', () => {
        rmState[cb.dataset.rm] = cb.checked;
        lsSet('roadmap', rmState);
        renderRoadmap();
      })
    );
  }
  renderRoadmap();

  // ---------- PESTAÑA 4: TRAZA JSON, HITL, RADAR, CHECKLIST ----------
  let trIdx = 0, trBad = false;
  function renderTrace() {
    document.getElementById('trace-steps').innerHTML = D.traceData
      .map(
        (s, i) => `
        <button data-tr="${i}" class="btn ${trIdx === i ? 'btn-accent' : ''}">${s.label}</button>`
      )
      .join('');
    document.querySelectorAll('[data-tr]').forEach((b) =>
      b.addEventListener('click', () => {
        trIdx = Number(b.dataset.tr);
        renderTrace();
      })
    );
    document.getElementById('trace-warning').classList.toggle('hidden', !trBad);
    document.getElementById('trace-json').textContent = JSON.stringify(
      trBad ? D.traceData[trIdx].bad : D.traceData[trIdx].safe,
      null,
      2
    );
    const traceAudio = window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.traces && window.ROI_AUDIO_DATA.traces[trIdx];
    const traceSlot = document.getElementById('trace-audio-slot');
    if (traceAudio && traceSlot && window.ROI_AUDIO) {
      window.ROI_AUDIO.mount(traceSlot, traceAudio, { compact: true });
    }
  }
  const trSafe = document.getElementById('tr-safe');
  const trBadBtn = document.getElementById('tr-bad');
  trSafe.addEventListener('click', () => {
    trBad = false;
    trSafe.classList.add('active');
    trBadBtn.classList.remove('active');
    renderTrace();
  });
  trBadBtn.addEventListener('click', () => {
    trBad = true;
    trBadBtn.classList.add('active');
    trSafe.classList.remove('active');
    renderTrace();
  });
  renderTrace();

  // HITL simulator
  function updateHITL() {
    const a = document.getElementById('hitl-action').value;
    const imp = document.getElementById('hitl-impact').value;
    let auto = 'Autonomía con monitoreo', app = 'Ninguna', ttl = '15 min', ret = '90 días';
    if (a === 'fin' || a === 'legal' || a === 'delete' || imp === 'high') {
      auto = 'Pausa obligatoria HITL';
      app = 'Responsable de área + doble firma si > 5.000 €';
      ttl = '5 min (token único)';
      ret = '5–7 años (append-only)';
    } else if (a === 'crm' || imp === 'med') {
      auto = 'Ejecución supervisada';
      app = 'Confirmación en 1 clic del operador';
      ttl = '10 min';
      ret = '1 año';
    }
    document.getElementById('hitl-result').innerHTML = `
      <div><strong style="color:var(--text);">Autonomía permitida:</strong> <span class="text-accent" style="font-weight:700;">${auto}</span></div>
      <div><strong style="color:var(--text);">Aprobación requerida:</strong> ${app}</div>
      <div><strong style="color:var(--text);">TTL de credencial:</strong> <span class="mono">${ttl}</span></div>
      <div><strong style="color:var(--text);">Retención de log:</strong> <span class="mono">${ret}</span></div>`;
  }
  document.getElementById('hitl-action').addEventListener('change', updateHITL);
  document.getElementById('hitl-impact').addEventListener('change', updateHITL);
  updateHITL();

  // Radar Auditoría 6 ejes
  let arVals = lsGet('audit_radar', [3, 3, 3, 2, 3, 4]);
  function renderRadar() {
    document.getElementById('ar-sliders').innerHTML = D.arDims
      .map(
        (d, i) => `
        <div>
          <div class="row-between" style="margin-bottom:0.3rem;font-size:0.8rem;">
            <span>${d}</span>
            <span class="mono text-accent" style="font-weight:700;">${arVals[i]}/5</span>
          </div>
          <input type="range" min="1" max="5" value="${arVals[i]}" data-ari="${i}" class="fenix-slider ar-sl" />
        </div>`
      )
      .join('');
    document.querySelectorAll('.ar-sl').forEach((s) =>
      s.addEventListener('input', () => {
        arVals[Number(s.dataset.ari)] = Number(s.value);
        lsSet('audit_radar', arVals);
        renderRadar();
      })
    );
    const tot = arVals.reduce((a, b) => a + b, 0);
    document.getElementById('ar-score').textContent = `${tot} / 30`;
    const minI = arVals.indexOf(Math.min(...arVals));
    document.getElementById('ar-reco').innerHTML =
      `<strong style="color:var(--text);">Prioridad inmediata:</strong> reforzar <em class="text-accent">${D.arDims[minI]}</em> (${arVals[minI]}/5).<div id="radar-audio-slot"></div>`;
    const radarAudio = window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.radarDims && window.ROI_AUDIO_DATA.radarDims[minI];
    if (radarAudio && window.ROI_AUDIO) {
      window.ROI_AUDIO.mount(document.getElementById('radar-audio-slot'), radarAudio, { compact: true });
    }

    const sz = 270, cx = sz / 2, cy = sz / 2, r = 85;
    const pt = (i, v) => {
      const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
      return [cx + Math.cos(ang) * (v / 5) * r, cy + Math.sin(ang) * (v / 5) * r];
    };
    const rings = [1, 2, 3, 4, 5]
      .map((lv) => `<polygon points="${D.arDims.map((_, i) => pt(i, lv).join(',')).join(' ')}" fill="none" stroke="${GRID_LINE}"/>`)
      .join('');
    const axes = D.arDims
      .map((d, i) => {
        const [x, y] = pt(i, 5);
        const [lx, ly] = pt(i, 6.2);
        return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${GRID_LINE}"/>
          <text x="${lx}" y="${ly + 3}" text-anchor="middle" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="600" fill="${MUTED}">${d.split(' ')[0]}</text>`;
      })
      .join('');
    const poly = arVals.map((v, i) => pt(i, v).join(',')).join(' ');
    document.getElementById('ar-svg').innerHTML =
      `<svg viewBox="0 0 ${sz} ${sz}" style="width:100%;height:auto;display:block;">${rings}${axes}<polygon points="${poly}" fill="${ACCENT}" fill-opacity="0.24" stroke="${ACCENT}" stroke-width="2"/></svg>`;
  }
  renderRadar();

  // Checklist 12 puntos
  let prodSt = lsGet('prod_cl', {});
  function renderProdCL() {
    document.getElementById('prod-checklist').innerHTML = D.prodItems
      .map(
        ([txt, t], i) => {
          const extraLink =
            i === 11
              ? ` <a href="https://europa.fenix.ninja/herramientas" target="_blank" rel="noopener noreferrer" class="inline-ext-link" onclick="event.stopPropagation()">Clasificar en europa.fenix.ninja ↗</a>`
              : '';
          return `
        <label class="${t === 'audit' ? 'subcard-accent' : 'subcard'}" style="display:flex;align-items:flex-start;gap:0.6rem;cursor:pointer;padding:0.75rem 0.9rem;font-size:0.8rem;">
          <input type="checkbox" data-pcl="${i}" ${prodSt[i] ? 'checked' : ''} style="margin-top:2px;"/>
          <span style="color:var(--text);">${txt}${extraLink}</span>
        </label>`;
        }
      )
      .join('');
    const done = D.prodItems.filter((_, i) => prodSt[i]).length;
    const pct = Math.round((done / D.prodItems.length) * 100);
    document.getElementById('prod-bar').style.width = pct + '%';
    document.getElementById('prod-pct').textContent = pct + '%';
    document.querySelectorAll('[data-pcl]').forEach((cb) =>
      cb.addEventListener('change', () => {
        prodSt[cb.dataset.pcl] = cb.checked;
        lsSet('prod_cl', prodSt);
        renderProdCL();
      })
    );
  }
  renderProdCL();

  // ---------- PESTAÑA 5: BIBLIOTECA DE 12 PROMPTS ----------
  let pCat = 'Todos';
  const pCats = [
    'Todos',
    'Estrategia y ROI',
    'Arquitectura y Spec',
    'System Prompts',
    'Evaluación y Red Teaming',
    'Auditoría y Compliance',
    'DevOps / PR / SRE'
  ];
  function highlightVars(s) {
    return s.replace(/(\[[A-ZÁÉÍÓÚ0-9_\/\s€%-]+\])/g, '<span class="prompt-var">$1</span>');
  }
  function renderPrompts() {
    document.getElementById('p-filters').innerHTML = pCats
      .map((c) => `<button data-pc="${c}" class="btn ${pCat === c ? 'btn-accent' : ''}">${c}</button>`)
      .join('');
    document.querySelectorAll('[data-pc]').forEach((b) =>
      b.addEventListener('click', () => {
        pCat = b.dataset.pc;
        renderPrompts();
      })
    );
    const pCatSlot = document.getElementById('p-cat-audio');
    if (pCatSlot && window.ROI_AUDIO && window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.promptCats) {
      const catAudio = window.ROI_AUDIO_DATA.promptCats[pCat];
      if (catAudio) {
        pCatSlot.classList.remove('hidden');
        window.ROI_AUDIO.mount(pCatSlot, catAudio, { compact: true });
      } else {
        pCatSlot.classList.add('hidden');
        pCatSlot.innerHTML = '';
      }
    }
    const q = document.getElementById('p-search').value.toLowerCase();
    const list = D.promptsData.filter(
      (p) => (pCat === 'Todos' || p.cat === pCat) && (!q || (p.title + p.text + p.cat).toLowerCase().includes(q))
    );
    document.getElementById('p-grid').innerHTML = list
      .map(
        (p, i) => `
        <div class="subcard stack" style="justify-content:space-between;">
          <div class="stack" style="gap:0.55rem;">
            <div class="row-between">
              <strong style="font-size:0.86rem;color:var(--text);">${p.title}</strong>
              <span class="chip chip-accent">${p.cat}</span>
            </div>
            <div style="font-size:0.75rem;color:var(--text-muted);">
              <strong style="color:var(--text);">Cuándo:</strong> ${p.when} · <strong style="color:var(--text);">Tip:</strong> ${p.tip}
            </div>
            <div class="mono" style="padding:0.75rem;border-radius:8px;background:#08080A;border:1px solid var(--border);font-size:0.75rem;color:var(--text-muted);line-height:1.55;">
              ${highlightVars(p.text)}
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button data-pcp="${i}" class="btn">Copiar prompt</button>
          </div>
        </div>`
      )
      .join('');
    document.querySelectorAll('[data-pcp]').forEach((btn) =>
      btn.addEventListener('click', () => safeCopy(list[Number(btn.dataset.pcp)].text, btn))
    );
  }
  document.getElementById('p-search').addEventListener('input', renderPrompts);
  renderPrompts();

  // ---------- PESTAÑA 6: GLOSARIO (24) Y QUIZ (6) ----------
  let gFilt = 'Todos';
  const gCats = ['Todos', 'Arquitectura', 'FinOps y ROI', 'Seguridad y Auditoría'];
  function renderGlossary() {
    document.getElementById('g-filters').innerHTML = gCats
      .map((f) => `<button data-gf="${f}" class="btn ${gFilt === f ? 'btn-accent' : ''}">${f}</button>`)
      .join('');
    document.querySelectorAll('[data-gf]').forEach((b) =>
      b.addEventListener('click', () => {
        gFilt = b.dataset.gf;
        renderGlossary();
      })
    );
    const q = document.getElementById('g-search').value.toLowerCase();
    const items = D.glossaryData
      .map((g, origIdx) => ({ ...g, origIdx }))
      .filter(
        (g) => (gFilt === 'Todos' || g.cat === gFilt) && (!q || (g.term + g.what + g.impact + g.example).toLowerCase().includes(q))
      );
    document.getElementById('g-list').innerHTML = items
      .map(
        (g) => `
        <div class="accordion-item" data-gidx="${g.origIdx}">
          <button class="accordion-trigger">
            <span class="row-wrap">${g.term} <span class="chip">${g.cat}</span></span>
            <span class="accordion-chevron">▼</span>
          </button>
          <div class="accordion-content">
            <div class="glossary-blocks">
              <div class="glossary-block">
                <div class="glossary-label">Qué es</div>
                <p class="glossary-text">${g.what}</p>
              </div>
              <div class="glossary-block glossary-block--impact">
                <div class="glossary-label">Impacto en ROI / Riesgo</div>
                <p class="glossary-text">${g.impact}</p>
              </div>
              <div class="glossary-block">
                <div class="glossary-label">Ejemplo real en empresa</div>
                <p class="glossary-text">${g.example}</p>
              </div>
            </div>
            <div class="glossary-audio-wrap" style="padding:0 1rem 1rem;"></div>
          </div>
        </div>`
      )
      .join('');
    document.querySelectorAll('#g-list .accordion-trigger').forEach((b) =>
      b.addEventListener('click', () => {
        const itemEl = b.parentElement;
        const willOpen = !itemEl.classList.contains('open');
        itemEl.classList.toggle('open');
        if (willOpen) {
          const idx = Number(itemEl.dataset.gidx);
          const slot = itemEl.querySelector('.glossary-audio-wrap');
          const audio = window.ROI_AUDIO_DATA && window.ROI_AUDIO_DATA.glossary && window.ROI_AUDIO_DATA.glossary[idx];
          if (slot && audio && !slot.dataset.mounted && window.ROI_AUDIO) {
            slot.dataset.mounted = '1';
            window.ROI_AUDIO.mount(slot, audio, { compact: true, hoverZoneEl: itemEl });
          }
        }
      })
    );
  }
  document.getElementById('g-search').addEventListener('input', renderGlossary);
  renderGlossary();

  // Mini-quiz
  let qAns = {};
  function renderQuiz() {
    let ok = 0;
    document.getElementById('quiz-wrap').innerHTML = D.quizQs
      .map((item, qi) => {
        const picked = qAns[qi];
        if (picked === item.ans) ok++;
        return `<div class="subcard stack">
          <div style="font-weight:700;font-size:0.86rem;">${qi + 1}. ${item.q}</div>
          <div class="grid grid-3">
            ${item.opts
              .map((o, oi) => {
                let cls = 'quiz-opt';
                if (picked !== undefined) {
                  if (oi === item.ans) cls += ' is-correct';
                  else if (oi === picked) cls += ' is-wrong';
                }
                return `<button data-qi="${qi}" data-oi="${oi}" class="${cls}">${o}</button>`;
              })
              .join('')}
          </div>
          ${picked !== undefined ? `<div style="font-size:0.78rem;color:var(--text-muted);"><strong style="color:var(--accent);">Explicación:</strong> ${item.exp}</div>` : ''}
        </div>`;
      })
      .join('');
    document.getElementById('quiz-score').textContent = `${ok} / ${D.quizQs.length}`;
    document.querySelectorAll('.quiz-opt').forEach((b) =>
      b.addEventListener('click', () => {
        qAns[Number(b.dataset.qi)] = Number(b.dataset.oi);
        renderQuiz();
      })
    );
  }
  document.getElementById('quiz-reset').addEventListener('click', () => {
    qAns = {};
    renderQuiz();
  });
  renderQuiz();
})();
