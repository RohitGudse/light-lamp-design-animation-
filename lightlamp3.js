const toggleLamp = document.getElementById('toggleLamp');

toggleLamp.addEventListener('change', () => {
  if(toggleLamp.checked){
    document.body.style.background = '#111'; // Lamp ON
  } else {
    document.body.style.background = '#222'; // Lamp OFF
  }
});
