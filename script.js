 const form = document.getElementById('formContato');
  const msgRetorno = document.getElementById('mensagemRetorno');

  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');

    [nome, email, mensagem].forEach(campo => campo.classList.remove('erro'));
    msgRetorno.textContent = '';

    if (nome.value.trim() === '' || email.value.trim() === '' || mensagem.value.trim() === '') {
      msgRetorno.textContent = '⚠️ Preencha todos os campos.';
      msgRetorno.style.color = '#ff4444';
      [nome, email, mensagem].forEach(campo => {
        if (campo.value.trim() === '') campo.classList.add('erro');
      });
      return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email.value)) {
      msgRetorno.textContent = '⚠️ E-mail inválido.';
      msgRetorno.style.color = '#ff4444';
      email.classList.add('erro');
      return;
    }

    msgRetorno.textContent = '✅ Mensagem enviada com sucesso!';
    msgRetorno.style.color = '#00ff99';

    setTimeout(() => {
      form.reset();
      msgRetorno.textContent = '';
    }, 2500);