document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('contactForm');
if (form) form.addEventListener('submit', function (event) {
  event.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();
  const texto = `Olá! Meu nome é ${nome}. Meu e-mail é ${email}. ${mensagem}`;
  window.open(`https://wa.me/556536848119?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});
