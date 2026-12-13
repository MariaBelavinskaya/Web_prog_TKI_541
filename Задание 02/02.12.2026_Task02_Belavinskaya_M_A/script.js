'use strict';

const toggleBtn  = document.getElementById('toggleBtn');   // кнопка
const inputBlock = document.getElementById('inputBlock');  // скрытый блок
const nameInput  = document.getElementById('nameInput');   // поле «Имя»
const emailInput = document.getElementById('emailInput');  // поле «Email»
const descName   = document.getElementById('descName');    // имя в «Описании»
const descEmail  = document.getElementById('descEmail');   // email в «Описании»

const TEXT_OPEN  = 'Скрыть поля ввода';
const TEXT_CLOSE = 'Указать имя и email';

function copyToDescription() {
    const name  = nameInput.value.trim();
    const email = emailInput.value.trim();

    descName.textContent = name !== '' ? name : '—';

    if (email === '') {
        descEmail.textContent = '—';
    } else if (emailInput.checkValidity()) {
        descEmail.textContent = email;
    } else {
        descEmail.textContent = email + ' (проверьте адрес)';
    }
}

function toggleInputBlock() {
    const isOpen = inputBlock.classList.toggle('open');

    inputBlock.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.textContent = isOpen ? TEXT_OPEN : TEXT_CLOSE;

    if (isOpen) {
        nameInput.focus();
    }
    copyToDescription();
}

toggleBtn.addEventListener('click', toggleInputBlock);
nameInput.addEventListener('input', copyToDescription);
emailInput.addEventListener('input', copyToDescription);
