document.addEventListener("DOMContentLoaded", function () {

  const pantallaInicial = document.getElementById("pantalla-inicial");
  const pantallaIglesia = document.getElementById("pantalla-iglesia");
  const btnAbrir = document.getElementById("btn-abrir");
  const btnSiguiente = document.getElementById("btn-siguiente");

  // Ocultamos botón siguiente al inicio
  btnSiguiente.style.display = "none";

  // 👉 Cuando presiona "Abrir"
  btnAbrir.addEventListener("click", function () {

    // Quitamos pantalla inicial
    pantallaInicial.classList.remove("activa");

    // Activamos animaciones (flores)
    document.body.classList.remove("not-loaded");

    // Mostramos botón siguiente después de 4 segundos
    setTimeout(() => {
      btnSiguiente.style.display = "block";
    }, 4000);

  });

  // 👉 Ir a pantalla iglesia
  btnSiguiente.addEventListener("click", function () {

    pantallaIglesia.classList.add("activa");

  });

});