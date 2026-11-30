// Carruseles manuales: cada tarjeta conserva sus propias imágenes.
document.querySelectorAll(".carrusel").forEach(carrusel => {
  const imagenes = [...carrusel.querySelectorAll("img")];
  let actual = 0;
  function mostrar(posicion) {
    actual = (posicion + imagenes.length) % imagenes.length;
    imagenes.forEach((img, i) => {
      img.classList.toggle("activa", i === actual);
      img.setAttribute("aria-hidden", String(i !== actual));
    });
    carrusel.querySelector(".contador").textContent = `${actual + 1} / ${imagenes.length}`;
  }
  carrusel.querySelector(".siguiente").addEventListener("click", () => mostrar(actual + 1));
  carrusel.querySelector(".anterior").addEventListener("click", () => mostrar(actual - 1));
  mostrar(0);
});
document.getElementById("anio").textContent = new Date().getFullYear();
