  // ===== Scritta dinamica =====
  const dynamicText = document.querySelector('.dynamic');
  const words = ['Siti Web', 'App', 'Giochi', 'Interfacce Responsive'];
  let index = 0;
  setInterval(() => {
    index = (index + 1) % words.length;
    dynamicText.textContent = words[index];
  }, 2000);

  // ===== Preloader =====
  window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';  // avvia dissolvenza
    setTimeout(() => {
      preloader.style.display = 'none'; // rimuove completamente dopo la dissolvenza
    }, 800);
  });