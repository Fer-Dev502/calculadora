const pantalla = document.getElementById('pantalla');
const botones = document.querySelectorAll('button[data-valor]');
const btnIgual = document.getElementById('btnIgual');
const btnBorrar = document.getElementById('btnBorrar');

let expresion = '';

function actualizarPantalla() {
  pantalla.textContent = expresion === '' ? '0' : expresion;
}

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    const valor = boton.getAttribute('data-valor');

    // Evita operadores duplicados seguidos
    const esOperador = ['+', '-', '*', '/'].includes(valor);
    const ultimo = expresion.slice(-1);
    const ultimoEsOperador = ['+', '-', '*', '/'].includes(ultimo);

    if (esOperador && (expresion === '' || ultimoEsOperador)) return;

    expresion += valor;
    actualizarPantalla();
  });
});

btnBorrar.addEventListener('click', () => {
  expresion = '';
  actualizarPantalla();
});

btnIgual.addEventListener('click', () => {
  if (expresion === '') return;
  try {
    const resultado = Function('"use strict"; return (' + expresion + ')')();
    expresion = String(resultado);
  } catch (error) {
    expresion = 'Error';
  }
  actualizarPantalla();
});

document.addEventListener('keydown', (e) => {
  if (/[0-9]/.test(e.key)) {
    expresion += e.key;
    actualizarPantalla();
  } else if (['+', '-', '*', '/'].includes(e.key)) {
    const ultimo = expresion.slice(-1);
    if (expresion !== '' && !['+', '-', '*', '/'].includes(ultimo)) {
      expresion += e.key;
      actualizarPantalla();
    }
  } else if (e.key === 'Enter' || e.key === '=') {
    btnIgual.click();
  } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
    btnBorrar.click();
  }
});

actualizarPantalla();
