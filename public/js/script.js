// Função para mostrar alertas
function showAlert(message, type) {
  const alertContainer = document.getElementById('alert-container');
  
  // Cria o elemento de alerta corretamente
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
  alertDiv.innerHTML = `
      ${message}
      <button type="button" class="btn-close"></button>
  `;
  
  alertContainer.appendChild(alertDiv);
  
  // Configura o botão de fechar CORRETAMENTE
  const closeBtn = alertDiv.querySelector('.btn-close');
  if (closeBtn) {  // Verifica se o botão existe
      closeBtn.addEventListener('click', () => {
          alertDiv.remove();
      });
  }
  
  // Remove automaticamente após 5 segundos
  setTimeout(() => {
      if (alertDiv.parentNode) {
          alertDiv.remove();
      }
  }, 5000);
}

// Validação de confirmação de senha
function validarSenhas() {
  const senha = document.getElementById('senha').value;
  const confirmarSenha = document.getElementById('confirmarSenha').value;
  const confirmarInput = document.getElementById('confirmarSenha');
  
  if (senha !== confirmarSenha) {
      confirmarInput.classList.add('is-invalid');
      return false;
  } else {
      confirmarInput.classList.remove('is-invalid');
      return true;
  }
}

// Registrar
if (document.getElementById('registerForm')) {
  document.getElementById('registerForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      
      if (!validarSenhas()) {
          showAlert('As senhas não coincidem!', 'danger');
          return;
      }

      const formData = new FormData(e.target);
      const response = await fetch('/auth/registrar', {
          method: 'POST',
          body: new URLSearchParams(formData)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        showAlert(result.message || 'Cadastro realizado com sucesso!', 'success');
        window.location.assign('/login');
        window.location.replace('/login');
    } else {
          showAlert(result.error || 'Erro ao cadastrar', 'danger');
      }
  });
}

if (document.getElementById('loginForm')) {
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const response = await fetch('/auth/login', {
          method: 'POST',
          body: new URLSearchParams(formData)
      });
      
      const result = await response.json();
      
      if (response.ok) {
          showAlert(result.message || 'Login bem-sucedido!', 'success');
          // Redirecionar após login bem-sucedido se necessário
          // window.location.href = '/dashboard';
      } else {
          showAlert(result.error || 'Credenciais inválidas', 'danger');
      }
  });
}