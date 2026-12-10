document.title = perfil.nombre + " · Cuaderno digital";
document.querySelectorAll("[data-nombre]").forEach(nodo => nodo.textContent = perfil.nombre);
document.querySelector("#bio").textContent = perfil.bio;
document.querySelector("#aprendido").textContent = perfil.aprendido;

for (const estado of document.querySelectorAll("[data-id]")) {
  const ruta = enlaces[estado.dataset.id]?.trim();
  if (!ruta) continue;
  const enlace = document.createElement("a");
  enlace.href = ruta;
  enlace.textContent = "Ver actividad ↗";
  enlace.setAttribute("aria-label", "Ver actividad " + estado.dataset.id + " · " + estado.parentElement.querySelector("h4").textContent);
  estado.replaceWith(enlace);
}

const filtros = document.querySelectorAll("nav button");
for (const boton of filtros) {
  boton.addEventListener("click", () => {
    for (const filtro of filtros) filtro.setAttribute("aria-pressed", String(filtro === boton));
    for (const grupo of document.querySelectorAll(".grupo")) {
      grupo.hidden = boton.textContent !== "Todas" && grupo.querySelector("h3").textContent !== boton.textContent;
    }
  });
}
