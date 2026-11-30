// Praça Conecta: tela de senha do painel dev (saiu do <script> embutido do dev-login.html em 30/11/2026, MW-32).
    // Senha passada no link (?token= ou ?pass=), como o painel já aceitava:
    // usada só para o login e tirada da barra de endereço/histórico.
    const params = new URLSearchParams(window.location.search);
    const urlPassword = params.get('token') || params.get('pass');
    if (urlPassword) {
      params.delete('token');
      params.delete('pass');
      const rest = params.toString();
      history.replaceState(null, '', window.location.pathname + (rest ? `?${rest}` : '') + window.location.hash);
    }

    const form = document.getElementById('form-auth');
    const input = document.getElementById('input-dev-pass');
    const errEl = document.getElementById('auth-error-msg');
    const btn = document.getElementById('btn-submit-auth');

    function showError(msg) {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }

    async function login(pass) {
      errEl.classList.add('hidden');
      btn.disabled = true;
      try {
        const res = await fetch('/api/auth/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: pass })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success && data.token) {
          // O servidor já gravou o cookie que libera a página. O painel usa o
          // token desta aba para os comandos (cabeçalho Authorization).
          sessionStorage.removeItem('dev_auth_token');
          sessionStorage.setItem('dev_session', data.token);
          window.location.reload();
          return;
        }
        showError(data.error || 'Senha incorreta.');
      } catch (err) {
        showError('Servidor inacessível ou reiniciando. Tente novamente.');
      } finally {
        btn.disabled = false;
      }
      input.value = '';
      input.focus();
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = input.value.trim();
      if (!pass) { showError('Digite a senha.'); return; }
      login(pass);
    });

    document.getElementById('btn-toggle-pass-visibility').addEventListener('click', () => {
      input.type = input.type === 'password' ? 'text' : 'password';
    });

    if (urlPassword) login(urlPassword);
