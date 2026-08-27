import './style.css';
const btnRead = document.getElementById('btnRead');
const inviteText = document.getElementById('inviteText');
const inviteImg = document.getElementById('inviteImg');
const actionButtons = document.getElementById('actionButtons');

btnRead.addEventListener('click', () => {
  inviteText.textContent = 'Пані, піде зі мною на побачення?';

  inviteImg.src = '/pls.jpg';

  btnRead.style.display = 'none';

  actionButtons.style.display = 'flex';
});

const btnNo = document.querySelector('.button__no');

function makeButtonRun() {
  if (!btnNo.classList.contains('runaway')) {
    btnNo.classList.add('runaway');
  }

  const maxX = window.innerWidth - btnNo.offsetWidth - 20;
  const maxY = window.innerHeight - btnNo.offsetHeight - 20;

  const randomX = Math.max(20, Math.floor(Math.random() * maxX));
  const randomY = Math.max(20, Math.floor(Math.random() * maxY));

  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;
}

btnNo.addEventListener('mouseenter', makeButtonRun);

btnNo.addEventListener('click', (e) => {
  e.preventDefault();
  makeButtonRun();
});

const btnYes = document.querySelector('.button__yes');

btnYes.addEventListener('click', () => {
  inviteText.textContent =
    'Ура! Вас запрошено на побачення. Субота, 17.00, метро Звіринецька. Вимога: мати слейовий аутфіт!';

  inviteImg.src = '/mu.jpg';

  actionButtons.style.display = 'none';
});
