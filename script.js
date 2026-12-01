/* JavaScript puro: menu responsivo, tema persistente e envio simulado. */
'use strict';

document.documentElement.classList.add('js-enabled');
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#menu-principal');
menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('is-open', !expanded);
  menuButton.textContent = expanded ? 'Menu' : 'Fechar';
});
navigation.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    menuButton.click();
    menuButton.focus();
  }
});

const themeButton = document.querySelector('.theme-button');
themeButton.hidden = false;
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  themeButton.textContent = theme === 'dark' ? 'Tema claro' : 'Tema escuro';
}
// O site continua funcionando se o navegador bloquear o armazenamento local.
let savedTheme;
try { savedTheme = localStorage.getItem('leonardo-theme'); } catch (_) { /* Usa tema padrão. */ }
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
themeButton.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('leonardo-theme', theme); } catch (_) { /* Mantém tema nesta página. */ }
});

const form = document.querySelector('#contact-form');
if (form) {
  const status = document.querySelector('#form-status');
  const fields = ['nome', 'email', 'mensagem'];
  function setError(id, message) {
    document.getElementById(id).setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(id + '-error').textContent = message;
  }
  fields.forEach(id => document.getElementById(id).addEventListener('input', () => {
    setError(id, '');
    status.textContent = '';
  }));
  form.addEventListener('submit', event => {
    // Impede navegação e qualquer envio real de dados, inclusive dados de teste.
    event.preventDefault();
    status.textContent = '';
    const values = Object.fromEntries(fields.map(id => [id, document.getElementById(id).value.trim()]));
    const errors = {
      nome: values.nome ? '' : 'Informe seu nome.',
      email: !values.email ? 'Informe seu e-mail.' : (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || !form.elements.email.validity.valid) ? 'Informe um e-mail válido, como nome@dominio.com.' : '',
      mensagem: values.mensagem ? '' : 'Escreva uma mensagem.'
    };
    fields.forEach(id => setError(id, errors[id]));
    const firstInvalid = fields.find(id => errors[id]);
    if (firstInvalid) {
      document.getElementById(firstInvalid).focus();
      return;
    }
    // Após a validação, limpa o formulário e informa explicitamente a simulação.
    form.reset();
    fields.forEach(id => setError(id, ''));
    status.textContent = 'Mensagem enviada com sucesso na simulação! Nenhum dado foi transmitido ou armazenado.';
  });
}
