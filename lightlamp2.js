const lampToggle = document.getElementById('toggleLamp');

lampToggle.addEventListener('change', () => {
  if (lampToggle.checked) {
    document.body.style.background = '#111'; // Lamp ON background
  } else {
    document.body.style.background = '#222'; // Lamp OFF background
  }
});
