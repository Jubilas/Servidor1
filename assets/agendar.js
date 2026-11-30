// Praça Conecta: agendamento pelo celular (saiu do <script> embutido do agendar.html em 30/11/2026, MW-32).
    let currentBookings = [];
    let currentCourtState = {};
    let selectedSport = "Basquete";
    let eventSource = null;

    // Escapa texto vindo do servidor antes de montar HTML (evita XSS)
    const escapeHtml = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function showToast(text, isError = false) {
      const toast = document.getElementById('toast');
      const toastText = document.getElementById('toast-text');
      const toastIcon = document.getElementById('toast-icon');

      toastText.innerText = text;
      toastIcon.innerHTML = isError
        ? `<svg class="w-4 h-4 text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg class="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      
      toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#161C26] border ${isError ? 'border-rose-500 text-rose-300' : 'border-emerald-500 text-emerald-300'} shadow-2xl rounded-xl px-4 py-3 flex items-center gap-2 text-xs font-mono opacity-100 translate-y-0 transition-all duration-300`;

      setTimeout(() => {
        toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#161C26] border border-slate-700 shadow-2xl rounded-xl px-4 py-3 flex items-center gap-2 text-xs font-mono text-white opacity-0 pointer-events-none transition-all duration-300 translate-y-4';
      }, 4000);
    }

    function updateHeroStatus(court) {
      if (!court) return;
      currentCourtState = court;

      const card = document.getElementById('card-hero-status');
      const title = document.getElementById('status-title');
      const dot = document.getElementById('status-badge-dot');
      const timer = document.getElementById('status-timer-quick');
      const activity = document.getElementById('status-activity');
      const nextSlot = document.getElementById('status-next-slot');

      if (court.nextSlot) {
        nextSlot.innerText = court.nextSlot;
      }

      if (court.status === "em_uso") {
        title.innerHTML = `<span class="w-3 h-3 rounded-full bg-rose-500 inline-block animate-ping"></span><span>EM USO AGORA</span>`;
        title.className = "text-2xl font-black text-rose-400 flex items-center gap-2";
        dot.className = "w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping";
        timer.innerText = `${court.remainingMinutes || 22}m rest.`;
        timer.className = "text-xs font-mono font-bold text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-lg border border-rose-500/20";
        activity.innerHTML = `Partida de <strong>${escapeHtml(court.activity || 'Basquete 3x3')}</strong> em andamento.`;
        card.className = "rounded-2xl p-5 sm:p-6 border border-rose-500/40 bg-rose-950/20 shadow-xl transition-all";
      } else if (court.status === "livre") {
        title.innerHTML = `<span class="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span><span>LIVRE PARA JOGAR</span>`;
        title.className = "text-2xl font-black text-emerald-400 flex items-center gap-2";
        dot.className = "w-2.5 h-2.5 rounded-full bg-emerald-500";
        timer.innerText = "LIVRE";
        timer.className = "text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20";
        activity.innerText = "Nenhuma partida agendada agora. Entre e aproveite!";
        card.className = "rounded-2xl p-5 sm:p-6 border border-emerald-500/40 bg-emerald-950/20 shadow-xl transition-all";
      } else {
        title.innerHTML = `<span class="w-3 h-3 rounded-full bg-amber-500 inline-block"></span><span>MANUTENÇÃO TÉCNICA</span>`;
        title.className = "text-2xl font-black text-amber-400 flex items-center gap-2";
        dot.className = "w-2.5 h-2.5 rounded-full bg-amber-500";
        timer.innerText = "MANUTENÇÃO";
        timer.className = "text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20";
        activity.innerText = "Equipe da Prefeitura em manutenção preventiva no piso.";
        card.className = "rounded-2xl p-5 sm:p-6 border border-amber-500/40 bg-amber-950/20 shadow-xl transition-all";
      }

      const pBar = document.getElementById('status-progress-bar');
      if (pBar) {
        if (court.status === "em_uso") {
          const rem = court.remainingMinutes || 20;
          const pct = Math.max(15, Math.min(100, Math.round(((60 - rem) / 60) * 100)));
          pBar.style.width = pct + "%";
          pBar.className = "bg-gradient-to-r from-rose-500 to-sakura-600 h-full rounded-full transition-all duration-500";
        } else if (court.status === "livre") {
          pBar.style.width = "100%";
          pBar.className = "bg-emerald-500 h-full rounded-full transition-all duration-500";
        } else {
          pBar.style.width = "100%";
          pBar.className = "bg-amber-500 h-full rounded-full transition-all duration-500";
        }
      }
    }

    function renderSlots() {
      const container = document.getElementById('slots-container');
      container.replaceChildren();

      const currentHour = new Date().getHours();
      const pastItems = [];
      const activeItems = [];

      for (let h = 7; h <= 21; h++) {
        const timeSlot = `${String(h).padStart(2, '0')}:00`;
        const nextSlot = `${String(h + 1).padStart(2, '0')}:00`;
        const fullTimeLabel = `${timeSlot} às ${nextSlot}`;

        const booking = currentBookings.find(b => 
          b.slot === timeSlot || 
          b.timeLabel?.startsWith(timeSlot) || 
          b.timeSlot?.startsWith(timeSlot)
        );

        const slotEl = document.createElement('div');

        if (h < currentHour) {
          // Passado - discreto e elegante
          slotEl.className = "past-slot-item hidden p-3.5 rounded-xl bg-slate-900/30 border border-slate-800/50 flex items-center justify-between text-xs font-mono opacity-50";
          slotEl.innerHTML = `
            <div class="flex items-center gap-3">
              <span class="font-bold text-slate-400 text-sm">${timeSlot}</span>
              <span class="text-slate-400">${fullTimeLabel}</span>
            </div>
            <span class="text-[10px] text-slate-400 uppercase font-semibold">Horário Encerrado</span>
          `;
          pastItems.push(slotEl);
        } else if (h === currentHour && currentCourtState.status === "em_uso") {
          // Em uso agora
          slotEl.className = "p-4 rounded-xl bg-rose-950/35 border border-rose-500/40 shadow-md flex items-center justify-between text-xs font-mono transition-all";
          slotEl.innerHTML = `
            <div class="flex items-center gap-3.5">
              <span class="font-bold text-rose-400 text-base">${timeSlot}</span>
              <div>
                <span class="text-rose-100 font-bold block text-sm">${fullTimeLabel}</span>
                <span class="text-xs text-rose-300 font-semibold mt-0.5">${escapeHtml(currentCourtState.activity || 'Em jogo agora')}</span>
              </div>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 font-bold text-[10px] uppercase border border-rose-500/30 flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span> Em Uso
            </span>
          `;
          activeItems.push(slotEl);
        } else if (booking) {
          // Reservado
          slotEl.className = "p-4 rounded-xl bg-cyan-950/25 border border-cyan-500/30 flex items-center justify-between text-xs font-mono shadow-xs";
          slotEl.innerHTML = `
            <div class="flex items-center gap-3.5">
              <span class="font-bold text-cyan-400 text-base">${timeSlot}</span>
              <div>
                <span class="text-slate-100 font-bold block text-sm">${fullTimeLabel}</span>
                <span class="text-xs text-cyan-300 mt-0.5">Reserva: ${escapeHtml(booking.name)} (${escapeHtml(booking.sport)})</span>
              </div>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-[10px] uppercase border border-cyan-500/30">
              Reservado
            </span>
          `;
          activeItems.push(slotEl);
        } else {
          // Livre para reserva (Fresha / Sweatpals style)
          slotEl.className = "p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/35 hover:border-emerald-400 flex items-center justify-between text-xs font-mono cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] shadow-xs";
          slotEl.innerHTML = `
            <div class="flex items-center gap-3.5">
              <span class="font-bold text-emerald-400 text-base">${timeSlot}</span>
              <div>
                <span class="text-slate-100 font-bold block text-sm">${fullTimeLabel}</span>
                <span class="text-xs text-emerald-400/90 mt-0.5">Disponível para qualquer modalidade</span>
              </div>
            </div>
            <button class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-colors">
              <span>+ Reservar</span>
            </button>
          `;
          slotEl.addEventListener('click', () => {
            openBookingModal(timeSlot, fullTimeLabel);
          });
          activeItems.push(slotEl);
        }
      }

      // Adiciona itens ativos primeiro
      activeItems.forEach(el => container.appendChild(el));

      // Se todos os horários de hoje já passaram (ex: horário noturno após o encerramento), exibe aviso elegante
      if (activeItems.length === 0) {
        const closedCard = document.createElement('div');
        closedCard.className = 'p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-center space-y-1 my-1';
        closedCard.innerHTML = `
          <div class="text-xs font-bold text-slate-300">Grade de Hoje Concluída</div>
          <div class="text-[11px] text-slate-400 font-mono">Horário de funcionamento: 07:00 às 22:00. O agendamento reabrirá amanhã às 07:00.</div>
        `;
        container.appendChild(closedCard);
      }

      // Se houver horários passados, inclui um botão de alternância e os itens
      if (pastItems.length > 0) {
        const toggleEl = document.createElement('div');
        toggleEl.id = 'past-slots-toggle';
        toggleEl.className = 'p-3.5 rounded-xl border border-slate-800 bg-slate-900/50 flex items-center justify-between text-xs font-mono cursor-pointer text-slate-400 hover:text-white transition-colors select-none mt-2';
        toggleEl.innerHTML = `
          <span class="flex items-center gap-2">
            <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span>Horários anteriores já encerrados (${pastItems.length} horários)</span>
          </span>
          <span id="past-toggle-label" class="text-[10px] bg-slate-800 px-2 py-0.5 rounded border border-slate-700">Ver ▾</span>
        `;
        let isOpen = false;
        toggleEl.addEventListener('click', () => {
          isOpen = !isOpen;
          pastItems.forEach(el => el.classList.toggle('hidden', !isOpen));
          const label = document.getElementById('past-toggle-label');
          if (label) label.innerText = isOpen ? 'Ocultar ▴' : 'Ver ▾';
        });

        container.appendChild(toggleEl);
        pastItems.forEach(el => container.appendChild(el));
      }
    }

    function openBookingModal(slotTime, timeLabel) {
      document.getElementById('input-slot-time').value = slotTime;
      document.getElementById('modal-slot-label').innerText = timeLabel;
      const modal = document.getElementById('modal-reserve');
      const card = document.getElementById('modal-reserve-card');
      // MW-33 (30/11/2026): <dialog> modal: foco preso, Esc fecha e o foco volta ao horário escolhido
      if (!modal.open) modal.showModal();
      requestAnimationFrame(() => {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        card.classList.remove('translate-y-full', 'sm:scale-95');
        card.classList.add('translate-y-0', 'sm:scale-100');
      });
      document.getElementById('input-name').focus();
    }

    function closeModal() {
      const modal = document.getElementById('modal-reserve');
      const card = document.getElementById('modal-reserve-card');
      modal.classList.add('opacity-0', 'pointer-events-none');
      card.classList.remove('translate-y-0', 'sm:scale-100');
      card.classList.add('translate-y-full', 'sm:scale-95');
      // fecha o <dialog> depois da transição de saída (300 ms), se ninguém o abriu de novo
      setTimeout(() => { if (modal.open && modal.classList.contains('opacity-0')) modal.close(); }, 300);
    }

    async function loadSchedule() {
      try {
        const res = await fetch('/api/court/schedule');
        const data = await res.json();
        currentBookings = data.bookings || [];
        if (data.court) updateHeroStatus(data.court);
        renderSlots();
      } catch (err) {
        showToast("Falha ao atualizar horários.", true);
      }
    }

    // Server-Sent Events para Sincronização ao Vivo
    function setupSSE() {
      let screenId = localStorage.getItem('praca_mobile_id');
      if (!screenId) {
        screenId = 'Celular #' + Math.floor(1000 + Math.random() * 9000);
        localStorage.setItem('praca_mobile_id', screenId);
      }
      const sseUrl = `/api/events?screenId=${encodeURIComponent(screenId)}&screenType=mobile&screenName=${encodeURIComponent(screenId)}`;

      if (eventSource) eventSource.close();
      eventSource = new EventSource(sseUrl);

      eventSource.addEventListener('init', (e) => {
        const data = JSON.parse(e.data);
        if (data.court) updateHeroStatus(data.court);
        if (data.courtBookings) {
          currentBookings = data.courtBookings;
          renderSlots();
        }
      });

      eventSource.addEventListener('court_change', (e) => {
        const data = JSON.parse(e.data);
        if (data.court) {
          updateHeroStatus(data.court);
          renderSlots();
        }
      });

      eventSource.addEventListener('court_booking_update', (e) => {
        const data = JSON.parse(e.data);
        if (data.bookings) {
          currentBookings = data.bookings;
          renderSlots();
        }
        if (data.court) updateHeroStatus(data.court);
      });

      eventSource.onopen = () => {
        document.getElementById('live-indicator').className = "w-2 h-2 rounded-full bg-emerald-500 animate-pulse";
      };

      eventSource.onerror = () => {
        document.getElementById('live-indicator').className = "w-2 h-2 rounded-full bg-rose-500";
      };
    }

    document.addEventListener('DOMContentLoaded', () => {
      loadSchedule();
      setupSSE();

      // Check URL query param for pre-selected slot (ex: /agendar?slot=16:00)
      const urlParams = new URLSearchParams(window.location.search);
      const preSlot = urlParams.get('slot');
      if (preSlot) {
        const hour = parseInt(preSlot.split(':')[0]);
        if (!isNaN(hour)) {
          const nextHour = `${String(hour + 1).padStart(2, '0')}:00`;
          setTimeout(() => {
            openBookingModal(preSlot, `${preSlot} às ${nextHour}`);
          }, 400);
        }
      }

      document.getElementById('btn-refresh').addEventListener('click', loadSchedule);
      document.getElementById('btn-close-modal').addEventListener('click', closeModal);
      // Esc: sai com a mesma transição do botão Fechar
      document.getElementById('modal-reserve').addEventListener('cancel', (e) => {
        if (!e.cancelable) return;
        e.preventDefault();
        closeModal();
      });

      // Sport Selection Buttons
      document.querySelectorAll('.btn-sport').forEach(b => {
        b.addEventListener('click', () => {
          document.querySelectorAll('.btn-sport').forEach(other => {
            other.className = "btn-sport p-2.5 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 text-xs font-bold flex items-center gap-2 hover:border-slate-500";
            other.setAttribute('aria-pressed', 'false'); // MW-33
          });
          b.className = "btn-sport p-2.5 rounded-xl border border-sakura-500 bg-sakura-500/20 text-sakura-300 text-xs font-bold flex items-center gap-2";
          b.setAttribute('aria-pressed', 'true');
          selectedSport = b.getAttribute('data-sport');
        });
      });

      // Submit Form
      document.getElementById('form-booking').addEventListener('submit', async (e) => {
        e.preventDefault();
        const slot = document.getElementById('input-slot-time').value;
        const name = document.getElementById('input-name').value.trim();
        const btn = document.getElementById('btn-submit-booking');

        if (!name) {
          showToast("Digite o nome do responsável.", true);
          return;
        }

        btn.disabled = true;
        btn.innerHTML = `<svg class="w-4 h-4 animate-spin inline-block mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><polyline points="12 6 12 12 16 14"></polyline></svg><span>Confirmando...</span>`;

        try {
          const res = await fetch('/api/court/book', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ slot, name, sport: selectedSport })
          });

          const json = await res.json();
          if (res.ok && json.success) {
            closeModal();
            showToast(`Reserva confirmada para ${name}!`);
            document.getElementById('input-name').value = '';
            loadSchedule();
          } else {
            showToast(json.error || "Erro ao efetuar reserva.", true);
          }
        } catch (err) {
          showToast("Erro de conexão ao salvar reserva.", true);
        } finally {
          btn.disabled = false;
          btn.innerHTML = `<svg class="w-4 h-4 inline-block mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Confirmar e Sincronizar na Quadra</span>`;
        }
      });
    });
