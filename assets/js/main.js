document.addEventListener('DOMContentLoaded', function () {
  // Fecha o menu mobile ao clicar em um link
  var navCollapse = document.getElementById('nav');
  if (navCollapse) {
    navCollapse.querySelectorAll('.nav-link, .btn').forEach(function (link) {
      link.addEventListener('click', function () {
        if (navCollapse.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  // Envio do formulário de contato via Formspree (sem backend próprio)
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  var submitBtn = document.getElementById('formSubmitBtn');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando...';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            showStatus('success', 'Mensagem enviada! Em breve entraremos em contato.');
            form.reset();
          } else {
            showStatus('danger', 'Não foi possível enviar agora. Tente novamente ou use o e-mail contato@institutoaugustoabou.org.br.');
          }
        })
        .catch(function () {
          showStatus('danger', 'Não foi possível enviar agora. Tente novamente ou use o e-mail contato@institutoaugustoabou.org.br.');
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        });
    });
  }

  function showStatus(type, message) {
    if (!status) return;
    status.className = 'alert alert-' + type + ' show mt-3';
    status.textContent = message;
  }
});
