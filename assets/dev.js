// Praça Conecta: painel dev (saiu do <script> embutido do dev.html em 30/11/2026, MW-32).
    // ESTADO LOCAL DE CONTROLE
    let currentCourtStatus = "em_uso";
    let eventSource = null;
    const urlParams = new URLSearchParams(window.location.search);
    // MW-32 (30/11/2026): a senha não é mais aceita pela URL (?token=/?pass=): ela ia ao servidor, à
    // Cloudflare e ao histórico antes de ser apagada da barra. Se vier, só é tirada da barra, sem uso.
    if (urlParams.has('token') || urlParams.has('pass')) {
      urlParams.delete('token');
      urlParams.delete('pass');
      const rest = urlParams.toString();
      history.replaceState(null, '', window.location.pathname + (rest ? `?${rest}` : '') + window.location.hash);
    }
    // O navegador guarda só um token de sessão temporário, nunca a senha.
    // (Versões antigas guardavam a senha em 'dev_auth_token': apaga.)
    sessionStorage.removeItem('dev_auth_token');
    let devToken = sessionStorage.getItem('dev_session') || '';

    function setDevSession(token) {
      devToken = token || '';
      if (devToken) sessionStorage.setItem('dev_session', devToken);
      else sessionStorage.removeItem('dev_session');
    }
    let currentActivities = [];
    let currentBookings = [];
    let activeScreens = [];

    // Ícones Vetoriais SVG Reutilizáveis
    const DEV_ICONS = {
      mobile: `<svg class="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
      dev: `<svg class="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
      totem: `<svg class="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
      zen: `<svg class="w-4 h-4 text-sakura-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="5" r="2"></circle><path d="M12 9v4m-5 4 5-2 5 2m-8-2-2-4 5-2 5 2-2 4"></path></svg>`,
      organico: `<svg class="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.5 10-10 10Z"></path></svg>`,
      esporte: `<svg class="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"></circle><path d="M12 3a14 14 0 0 0 0 18M3 12h18"></path></svg>`,
      arte: `<svg class="w-4 h-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 2 6.5 5 8 1 .5 1.5-.5 1.5-1.5v-1c0-1.5 1-2.5 2.5-2.5h2c4 0 7-3 7-7 0-4.5-3.5-6-8-6Z"></path></svg>`,
      geral: `<svg class="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="12" y1="17" x2="12" y2="22"></line><path d="M5 17h14v-2l-3-3V5h1V3H7v2h1v7l-3 3v2z"></path></svg>`
    };

    function getDevActivityIcon(iconKey) {
      if (!iconKey) return DEV_ICONS.geral;
      const k = iconKey.toLowerCase();
      if (k.includes('zen') || k.includes('yoga') || iconKey === '\u{1F9D8}') return DEV_ICONS.zen;
      if (k.includes('organico') || k.includes('feira') || iconKey === '\u{1F955}') return DEV_ICONS.organico;
      if (k.includes('esporte') || k.includes('basquete') || iconKey === '\u{1F3C0}') return DEV_ICONS.esporte;
      if (k.includes('arte') || k.includes('desenho') || iconKey === '\u{1F3A8}') return DEV_ICONS.arte;
      return DEV_ICONS.geral;
    }

    // Helper de Toast
    function showStudioToast(title, desc, isError = false) {
      const toast = document.getElementById('studio-toast');
      const toastTitle = document.getElementById('studio-toast-title');
      const toastDesc = document.getElementById('studio-toast-desc');
      const toastIcon = document.getElementById('studio-toast-icon');

      toastTitle.innerText = title;
      toastDesc.innerText = desc;

      if (isError) {
        toastIcon.className = "w-8 h-8 rounded-xl bg-rose-600/20 text-rose-400 flex items-center justify-center font-bold text-sm";
        toastIcon.innerHTML = `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
      } else {
        toastIcon.className = "w-8 h-8 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold text-sm";
        toastIcon.innerHTML = `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      }

      toast.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      setTimeout(() => {
        toast.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      }, 3500);
    }

    // Escapa texto vindo do servidor antes de montar HTML (evita XSS)
    const escapeHtml = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // Helper de Log no Console Visual
    function logEvent(tag, details, colorClass = "text-slate-300") {
      const logContainer = document.getElementById('event-logs');
      const timeStr = new Date().toLocaleTimeString();
      const div = document.createElement('div');
      div.className = "flex items-start gap-2 leading-relaxed";
      div.innerHTML = `
        <span class="text-slate-500 select-none">[${timeStr}]</span>
        <span class="px-1.5 py-0.2 rounded bg-studio-card border border-studio-border text-[10px] font-bold ${colorClass}">${escapeHtml(tag)}</span>
        <span class="text-slate-300 flex-1">${escapeHtml(details)}</span>
      `;
      logContainer.appendChild(div);
      logContainer.scrollTop = logContainer.scrollHeight;
    }

    document.getElementById('btn-clear-logs').addEventListener('click', () => {
      document.getElementById('event-logs').replaceChildren();
      logEvent("SISTEMA", "Logs limpos pelo operador.", "text-slate-400");
    });

    // ==========================================
    // AUTENTICAÇÃO COM O SERVIDOR
    // ==========================================
    // Com senha: faz login e recebe um token. Sem senha: confere o token atual.
    async function verifyAuth(pass) {
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (!pass && devToken) headers['Authorization'] = `Bearer ${devToken}`;
        const res = await fetch('/api/auth/verify', {
          method: 'POST',
          headers,
          body: JSON.stringify(pass ? { password: pass } : {})
        });
        const data = await res.json();
        return { ok: res.ok && data.success, token: data.token || null, error: data.error || null };
      } catch (err) {
        return { ok: false, error: "Servidor inacessível ou reiniciando. Tente novamente." };
      }
    }

    function checkAuthOnLoad() {
      const modal = document.getElementById('auth-modal');
      if (!devToken) {
        modal.classList.remove('hidden');
        return;
      }
      verifyAuth('').then(res => {
        if (res.ok) {
          if (res.token) setDevSession(res.token);
          modal.classList.add('hidden');
        } else {
          setDevSession('');
          modal.classList.remove('hidden');
        }
      });
    }

    // Enviar Ação para a API POST /api/control
    async function sendControlAction(actionData) {
      if (!devToken) {
        document.getElementById('auth-modal').classList.remove('hidden');
        showStudioToast("Bloqueado", "Autentique com a senha do painel dev.", true);
        return;
      }

      try {
        const res = await fetch('/api/control', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${devToken}`
          },
          body: JSON.stringify(actionData)
        });

        const json = await res.json();
        if (res.ok && json.success) {
          showStudioToast("Transmitido!", `Ação '${actionData.action}' aplicada globalmente.`);
          document.getElementById('last-sync-time').innerText = new Date().toLocaleTimeString();
          return json;
        } else if (res.status === 401) {
          setDevSession('');
          document.getElementById('auth-modal').classList.remove('hidden');
          showStudioToast("Sessão Expirada", "Digite a senha novamente.", true);
        } else {
          showStudioToast("Erro", json.error || "Falha ao enviar ação.", true);
        }
      } catch (err) {
        showStudioToast("Falha de Conexão", err.message, true);
      }
    }

    // ==========================================
    // RENDERIZADORES DE UI
    // ==========================================
    function renderScreensList(screens) {
      activeScreens = screens || [];
      const container = document.getElementById('dev-screens-list');
      const countBadge = document.getElementById('badge-screens-active');
      const headerCount = document.getElementById('active-screens-count');

      if (countBadge) countBadge.innerText = `${activeScreens.length} CONECTADA${activeScreens.length > 1 ? 'S' : ''}`;
      if (headerCount) headerCount.innerText = activeScreens.length;

      if (!container) return;
      container.replaceChildren();

      if (activeScreens.length === 0) {
        container.innerHTML = '<div class="p-3 rounded-xl bg-studio-card border border-studio-border text-xs font-mono text-slate-400">Nenhuma tela conectada no momento.</div>';
        return;
      }

      activeScreens.forEach(s => {
        const div = document.createElement('div');
        const iconSvg = s.type === 'mobile' ? DEV_ICONS.mobile : (s.type === 'dev' ? DEV_ICONS.dev : DEV_ICONS.totem);
        const typeBadge = s.type === 'mobile' ? 'Mobile' : (s.type === 'dev' ? 'Admin' : 'Totem Público');
        div.className = "p-3 rounded-xl bg-studio-card border border-studio-border flex items-center justify-between text-xs font-mono";
        div.innerHTML = `
          <div class="flex items-center gap-2.5">
            <span class="p-1 rounded-lg bg-studio-bg flex items-center justify-center">${iconSvg}</span>
            <div>
              <span class="font-bold text-white block">${escapeHtml(s.name || s.id)}</span>
              <span class="text-[10px] text-slate-400">${typeBadge}</span>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span class="text-[10px] text-emerald-400 font-bold">ONLINE</span>
          </div>
        `;
        container.appendChild(div);
      });
    }

    function renderBookingsList(bookings) {
      currentBookings = bookings || [];
      const listEl = document.getElementById('dev-bookings-list');
      const badge = document.getElementById('bookings-count');
      if (badge) badge.innerText = `${currentBookings.length} reserva${currentBookings.length !== 1 ? 's' : ''}`;
      if (!listEl) return;

      listEl.replaceChildren();
      if (currentBookings.length === 0) {
        listEl.innerHTML = '<div class="text-slate-500 p-2 text-[11px]">Nenhum horário reservado para hoje.</div>';
        return;
      }

      currentBookings.forEach(b => {
        const item = document.createElement('div');
        item.className = "flex items-center justify-between p-2 rounded-lg bg-studio-bg border border-studio-border text-[11px]";
        item.innerHTML = `
          <div>
            <span class="text-cyan-400 font-bold">${escapeHtml(b.slot)}</span>
            <span class="text-slate-300 ml-1.5">${escapeHtml(b.name)} (${escapeHtml(b.sport)})</span>
          </div>
          <button class="btn-cancel-slot text-rose-400 hover:text-rose-300 px-2 py-0.5 rounded bg-rose-500/10 hover:bg-rose-500/20 text-[10px]" data-id="${escapeHtml(b.id)}" data-slot="${escapeHtml(b.slot)}">
            Cancelar
          </button>
        `;
        listEl.appendChild(item);
      });

      listEl.querySelectorAll('.btn-cancel-slot').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          const slot = btn.getAttribute('data-slot');
          if (confirm(`Cancelar reserva das ${slot}?`)) {
            sendControlAction({ action: 'cancel_booking', id: id, slot: slot });
          }
        });
      });
    }

    function renderActivitiesList(acts) {
      currentActivities = acts || [];
      const container = document.getElementById('dev-activities-list');
      if (!container) return;
      container.replaceChildren();

      if (currentActivities.length === 0) {
        container.innerHTML = '<div class="text-slate-500 p-2 text-xs font-mono">Nenhuma atividade cadastrada.</div>';
        return;
      }

      currentActivities.forEach((act, idx) => {
        const div = document.createElement('div');
        const iconSvg = getDevActivityIcon(act.icon);
        div.className = "flex items-start justify-between p-2.5 rounded-xl bg-studio-card border border-studio-border text-xs";
        div.innerHTML = `
          <div class="flex items-start gap-2.5">
            <span class="p-1.5 rounded-lg bg-studio-bg flex items-center justify-center">${iconSvg}</span>
            <div>
              <span class="text-[10px] font-mono text-sakura-400 font-bold block">${escapeHtml(act.dayTime)}</span>
              <span class="font-bold text-white text-xs block">${escapeHtml(act.title)}</span>
              <span class="text-[11px] text-slate-400 block">${escapeHtml(act.desc)}</span>
            </div>
          </div>
          <button class="btn-del-act text-rose-400 hover:text-rose-300 p-1 rounded hover:bg-rose-500/20 text-xs" data-idx="${idx}" title="Excluir atividade">
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        `;
        container.appendChild(div);
      });

      container.querySelectorAll('.btn-del-act').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = parseInt(btn.getAttribute('data-idx'));
          currentActivities.splice(i, 1);
          renderActivitiesList(currentActivities);
          showStudioToast("Removido", "Clique em 'Transmitir Atividades' para aplicar.");
        });
      });
    }

    // ==========================================
    // STREAMING SSE
    // ==========================================
    function setupSSE() {
      if (eventSource) eventSource.close();
      const devScreenId = `Dev Studio #${Math.floor(100 + Math.random() * 900)}`;
      eventSource = new EventSource(`/api/events?screenId=${encodeURIComponent(devScreenId)}&screenType=dev&screenName=${encodeURIComponent(devScreenId)}`);

      eventSource.addEventListener('init', (e) => {
        const state = JSON.parse(e.data);
        logEvent("INIT", `Estado global recebido. Telas conectadas: ${state.activeScreens}`, "text-cyan-400");
        updateUIWithState(state);
      });

      eventSource.addEventListener('weather_change', (e) => {
        const data = JSON.parse(e.data);
        logEvent("WEATHER", `Clima atualizado para: ${data.weather.toUpperCase()}`, "text-amber-400");
        updateWeatherUI(data.weather);
      });

      eventSource.addEventListener('phase_change', (e) => {
        const data = JSON.parse(e.data);
        logEvent("PHASE", `Cerejeira alterada para: Fase ${data.sakuraPhase}`, "text-sakura-400");
        updatePhaseUI(data.sakuraPhase);
      });

      eventSource.addEventListener('wind_gust', (e) => {
        logEvent("GUST", `Rajada de vento disparada na praça!`, "text-emerald-400");
      });

      eventSource.addEventListener('court_change', (e) => {
        const data = JSON.parse(e.data);
        logEvent("COURT", `Quadra atualizada: ${data.court.status.toUpperCase()} (${data.court.activity})`, "text-cyan-400");
        updateCourtUI(data.court);
      });

      eventSource.addEventListener('court_booking_update', (e) => {
        const data = JSON.parse(e.data);
        logEvent("BOOKING", `Grade de reservas atualizada no backend.`, "text-emerald-400");
        if (data.bookings) renderBookingsList(data.bookings);
        if (data.court) updateCourtUI(data.court);
      });

      eventSource.addEventListener('activities_change', (e) => {
        const data = JSON.parse(e.data);
        logEvent("ACTIVITIES", `Atividades da semana atualizadas.`, "text-emerald-400");
        if (data.activities) renderActivitiesList(data.activities);
      });

      eventSource.addEventListener('bell_config', (e) => {
        const data = JSON.parse(e.data);
        logEvent("BELL_CFG", `Sino ${data.bell.enabled ? 'ATIVADO' : 'DESATIVADO'}`, "text-amber-400");
        updateBellConfigUI(data.bell);
      });

      eventSource.addEventListener('bell_ring', (e) => {
        const data = JSON.parse(e.data);
        logEvent("BELL_RING", `[SINO] SINO TOCADO NA PRAÇA! (Origem: ${data.source})`, "text-rose-400");
        document.getElementById('bell-last-time').innerText = `Tocado às ${new Date(data.lastRung).toLocaleTimeString()}`;
      });

      eventSource.addEventListener('toast_broadcast', (e) => {
        const data = JSON.parse(e.data);
        logEvent("BROADCAST", `"${data.title}" (${data.duration || 30}s): ${data.message}`, "text-cyan-400");
      });

      eventSource.addEventListener('screens_count', (e) => {
        const data = JSON.parse(e.data);
        renderScreensList(data.screens || []);
      });

      eventSource.onopen = () => {
        document.getElementById('sse-indicator').className = "w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse";
        logEvent("CONEXÃO", "Canal SSE conectado com sucesso.", "text-emerald-400");
      };

      eventSource.onerror = () => {
        document.getElementById('sse-indicator').className = "w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse";
      };
    }

    // Atualização de UI conforme o estado do servidor
    function updateUIWithState(state) {
      if (state.screens) renderScreensList(state.screens);
      if (state.weather) updateWeatherUI(state.weather);
      if (state.sakuraPhase) updatePhaseUI(state.sakuraPhase);
      if (state.court) updateCourtUI(state.court);
      if (state.courtBookings) renderBookingsList(state.courtBookings);
      if (state.weeklyActivities) renderActivitiesList(state.weeklyActivities);
      if (state.bell) updateBellConfigUI(state.bell);
    }

    function updateWeatherUI(weather) {
      const weatherLabels = {
        sun: "Sol (24°C)",
        rain: "Chuva ASCII (20°C)",
        wind: "Ventania (22°C)",
        night: "Noite Yozakura (18°C)"
      };
      document.getElementById('badge-current-weather').innerText = weatherLabels[weather] || weather;

      document.querySelectorAll('.btn-weather').forEach(b => {
        if (b.getAttribute('data-weather') === weather) {
          b.classList.add('border-sakura-500', 'bg-sakura-500/15', 'glow-border-sakura');
        } else {
          b.classList.remove('border-sakura-500', 'bg-sakura-500/15', 'glow-border-sakura');
        }
      });
    }

    function updatePhaseUI(phase) {
      const phaseLabels = {
        1: "Fase 1: Dormência",
        2: "Fase 2: Botões",
        3: "Fase 3: Mankai",
        4: "Fase 4: Folhas Verdes"
      };
      document.getElementById('badge-current-phase').innerText = phaseLabels[phase] || `Fase ${phase}`;

      document.querySelectorAll('.btn-phase').forEach(b => {
        if (parseInt(b.getAttribute('data-phase')) === phase) {
          b.classList.add('border-sakura-500', 'bg-sakura-500/15', 'glow-border-sakura');
        } else {
          b.classList.remove('border-sakura-500', 'bg-sakura-500/15', 'glow-border-sakura');
        }
      });
    }

    function updateCourtUI(court) {
      currentCourtStatus = court.status || "em_uso";
      const statusBadge = document.getElementById('badge-court-status');

      if (currentCourtStatus === "em_uso") {
        statusBadge.className = "text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold uppercase";
        statusBadge.innerText = "EM USO";
      } else if (currentCourtStatus === "livre") {
        statusBadge.className = "text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold uppercase";
        statusBadge.innerText = "LIVRE";
      } else {
        statusBadge.className = "text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold uppercase";
        statusBadge.innerText = "MANUTENÇÃO";
      }

      document.querySelectorAll('.btn-court-status').forEach(b => {
        const s = b.getAttribute('data-status');
        if (s === currentCourtStatus) {
          const colorClass = s === 'livre' ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300' :
                             s === 'manutencao' ? 'border-amber-500 bg-amber-500/20 text-amber-300' :
                             'border-rose-500 bg-rose-500/20 text-rose-300';
          b.className = `btn-court-status p-2 rounded-xl border ${colorClass} font-mono text-xs font-bold flex items-center justify-center gap-1.5`;
        } else {
          b.className = "btn-court-status p-2 rounded-xl border border-studio-border bg-studio-card text-slate-400 font-mono text-xs font-bold hover:text-white flex items-center justify-center gap-1.5";
        }
      });

      if (court.activity) document.getElementById('court-activity').value = court.activity;
      if (court.remainingMinutes !== undefined) document.getElementById('court-minutes').value = court.remainingMinutes;
      if (court.nextSlot) document.getElementById('court-next').value = court.nextSlot;
    }

    function updateBellConfigUI(bell) {
      const toggle = document.getElementById('toggle-bell-enabled');
      const badge = document.getElementById('badge-bell-status');

      toggle.checked = bell.enabled;
      if (bell.enabled) {
        badge.className = "text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold uppercase";
        badge.innerText = "ATIVO NA PRAÇA";
      } else {
        badge.className = "text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold uppercase";
        badge.innerText = "BLOQUEADO PELA ADMIN";
      }

      if (bell.lastRung) {
        document.getElementById('bell-last-time').innerText = `Tocado às ${new Date(bell.lastRung).toLocaleTimeString()}`;
      }
    }

    // LISTENERS DE INTERAÇÃO
    document.addEventListener('DOMContentLoaded', () => {
      checkAuthOnLoad();
      setupSSE();

      // Form Auth Submit
      document.getElementById('form-auth').addEventListener('submit', async (e) => {
        e.preventDefault();
        const pass = document.getElementById('input-dev-pass').value.trim();
        const errEl = document.getElementById('auth-error-msg');
        errEl.classList.add('hidden');

        const res = pass ? await verifyAuth(pass) : { ok: false, error: "Digite a senha." };
        if (res.ok && res.token) {
          setDevSession(res.token);
          document.getElementById('input-dev-pass').value = '';
          document.getElementById('auth-modal').classList.add('hidden');
          showStudioToast("Autenticado!", "Painel de controle liberado com sucesso.");
        } else {
          errEl.innerText = res.error || "Senha incorreta ou painel bloqueado (senha_dev.txt ausente no servidor).";
          errEl.classList.remove('hidden');
        }
      });

      // Toggle pass visibility
      document.getElementById('btn-toggle-pass-visibility').addEventListener('click', () => {
        const input = document.getElementById('input-dev-pass');
        input.type = input.type === 'password' ? 'text' : 'password';
      });

      // Lock panel button
      document.getElementById('btn-lock-panel').addEventListener('click', () => {
        // Revoga o token no servidor (se falhar, ele expira sozinho)
        if (devToken) {
          fetch('/api/auth/logout', { method: 'POST', headers: { 'Authorization': `Bearer ${devToken}` } }).catch(() => {});
        }
        setDevSession('');
        document.getElementById('input-dev-pass').value = '';
        document.getElementById('auth-modal').classList.remove('hidden');
        showStudioToast("Painel Bloqueado", "Autentique novamente para acessar.");
      });

      // Weather buttons
      document.querySelectorAll('.btn-weather').forEach(b => {
        b.addEventListener('click', () => {
          const w = b.getAttribute('data-weather');
          sendControlAction({ action: 'set_weather', value: w });
        });
      });

      // Phase buttons
      document.querySelectorAll('.btn-phase').forEach(b => {
        b.addEventListener('click', () => {
          const p = parseInt(b.getAttribute('data-phase'));
          sendControlAction({ action: 'set_phase', value: p });
        });
      });

      // Wind gust
      document.getElementById('btn-gust-wind').addEventListener('click', () => {
        sendControlAction({ action: 'gust_wind' });
      });

      // Bell switch toggle
      document.getElementById('toggle-bell-enabled').addEventListener('change', (e) => {
        sendControlAction({ action: 'set_bell_enabled', enabled: e.target.checked });
      });

      // Admin ring bell force
      document.getElementById('btn-ring-bell-admin').addEventListener('click', () => {
        sendControlAction({ action: 'ring_bell_admin' });
      });

      // Court status selectors
      document.querySelectorAll('.btn-court-status').forEach(b => {
        b.addEventListener('click', () => {
          currentCourtStatus = b.getAttribute('data-status');
          document.querySelectorAll('.btn-court-status').forEach(other => {
            if (other === b) {
              other.className = "btn-court-status p-2 rounded-xl border border-rose-500 bg-rose-500/20 text-rose-300 font-mono text-xs font-bold flex items-center justify-center gap-1.5";
            } else {
              other.className = "btn-court-status p-2 rounded-xl border border-studio-border bg-studio-card text-slate-400 font-mono text-xs font-bold hover:text-white flex items-center justify-center gap-1.5";
            }
          });
        });
      });

      // Court form submit
      document.getElementById('form-court').addEventListener('submit', (e) => {
        e.preventDefault();
        const courtData = {
          status: currentCourtStatus,
          activity: document.getElementById('court-activity').value,
          remainingMinutes: parseInt(document.getElementById('court-minutes').value) || 0,
          nextSlot: document.getElementById('court-next').value
        };
        sendControlAction({ action: 'set_court', court: courtData });
      });

      // Toast Broadcast form submit
      document.getElementById('form-toast').addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('toast-title').value.trim();
        const msg = document.getElementById('toast-msg').value.trim();
        const durVal = document.getElementById('toast-duration').value;
        const duration = durVal === 'fixo' ? 'fixo' : (parseInt(durVal) || 30);

        if (!msg) {
          showStudioToast("Campo Vazio", "Digite uma mensagem antes de transmitir.", true);
          return;
        }
        sendControlAction({ action: 'send_toast', title: title, message: msg, duration: duration });
        document.getElementById('toast-msg').value = '';
      });

      // Toast quick pills
      document.querySelectorAll('.btn-quick-toast').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById('toast-msg').value = btn.getAttribute('data-msg');
        });
      });

      // Add Activity to list
      document.getElementById('btn-add-activity').addEventListener('click', () => {
        const icon = document.getElementById('new-act-icon').value.trim() || 'geral';
        const day = document.getElementById('new-act-day').value.trim();
        const title = document.getElementById('new-act-title').value.trim();
        const desc = document.getElementById('new-act-desc').value.trim();

        if (!title || !day) {
          showStudioToast("Preencha os Campos", "Título e dia/horário são obrigatórios.", true);
          return;
        }

        currentActivities.push({
          id: 'act-' + Date.now(),
          icon: icon,
          dayTime: day,
          title: title,
          desc: desc || 'Atividade na praça'
        });

        renderActivitiesList(currentActivities);
        document.getElementById('new-act-title').value = '';
        document.getElementById('new-act-desc').value = '';
        showStudioToast("Adicionado à lista", "Clique em 'Transmitir Atividades' para salvar globalmente.");
      });

      // Save and Broadcast Activities
      document.getElementById('btn-save-activities').addEventListener('click', () => {
        sendControlAction({ action: 'set_activities', activities: currentActivities });
      });
    });
