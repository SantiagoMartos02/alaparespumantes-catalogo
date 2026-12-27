/* ==========================================================
   Arma el catálogo a partir de js/productos.js.
   Normalmente no hace falta tocar este archivo.
   ========================================================== */
(function () {
  "use strict";

  function el(tag, clase, texto) {
    var n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto !== undefined) n.textContent = texto;
    return n;
  }

  /* Botón de compra. "Próximamente disponible" aparece mientras el producto no tenga link.
     Siempre ocupa el mismo alto (Ver info + Comprar),
     así todas las tarjetas quedan alineadas, tengan link o no. */
  function botonComprar(p) {
    var a = el("a", "btn btn--full", "Comprar " + p.nombre);
    a.setAttribute("aria-label", "Comprar " + p.nombreCompleto);
    if (p.link) {
      a.className += " btn--sal";
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.className += " is-off";
      a.href = "#";
      a.setAttribute("aria-disabled", "true");
      a.tabIndex = -1;
    }
    return a;
  }

  function compra(p) {
    var caja = el("div", "card__compra");
    var info = el("button", "btn btn--linea btn--full", "Ver info");
    info.type = "button";
    info.setAttribute("aria-label", "Ver info de " + p.nombreCompleto);
    info.addEventListener("click", function () { abrirInfo(p, info); });
    caja.appendChild(info);
    caja.appendChild(botonComprar(p));
    if (!p.link) caja.appendChild(el("span", "nota", "Próximamente disponible"));
    return caja;
  }

  /* ---------- Ventana "Ver info" ---------- */
  var modal = el("dialog", "modal");
  modal.setAttribute("aria-labelledby", "modalTitulo");
  modal.innerHTML =
    '<button type="button" class="modal__cerrar" aria-label="Cerrar">&times;</button>' +
    '<div class="modal__foto"><img alt=""></div>' +
    '<div class="modal__texto">' +
      '<p class="modal__linea"></p>' +
      '<h3 class="modal__titulo" id="modalTitulo"></h3>' +
      '<p class="modal__metodo"></p>' +
      '<dl class="ficha modal__ficha"></dl>' +
      '<p class="modal__desc"></p>' +
      '<div class="modal__extra"></div>' +
      '<div class="modal__acciones"></div>' +
    '</div>';
  document.body.appendChild(modal);
  var volverA = null;

  function cerrarInfo() {
    if (modal.open) modal.close();
  }

  modal.querySelector(".modal__cerrar").addEventListener("click", cerrarInfo);
  /* Cerrar tocando afuera de la ventana */
  modal.addEventListener("click", function (e) { if (e.target === modal) cerrarInfo(); });
  modal.addEventListener("close", function () { if (volverA) volverA.focus(); });

  function abrirInfo(p, boton) {
    volverA = boton;
    var img = modal.querySelector(".modal__foto img");
    img.src = p.imagen;
    img.alt = "Botella de " + p.nombreCompleto;
    modal.querySelector(".modal__linea").textContent = "Línea " + p.linea;
    modal.querySelector(".modal__titulo").textContent = p.nombreCompleto;
    modal.querySelector(".modal__metodo").textContent = p.metodo;

    var ficha = modal.querySelector(".modal__ficha");
    ficha.innerHTML = "";
    ficha.appendChild(dato("Varietales", p.varietales));
    ficha.appendChild(dato("Crianza", p.crianza));
    if (p.temperatura) ficha.appendChild(dato("Servir a", p.temperatura));

    modal.querySelector(".modal__desc").textContent = p.descripcion;

    var extra = modal.querySelector(".modal__extra");
    extra.innerHTML = "";
    [["Notas de cata", p.notas], ["Maridaje", p.maridaje]].forEach(function (par) {
      if (!par[1]) return;
      var b = el("div", "modal__bloque");
      b.appendChild(el("h4", "", par[0]));
      b.appendChild(el("p", "", par[1]));
      extra.appendChild(b);
    });

    var acc = modal.querySelector(".modal__acciones");
    acc.innerHTML = "";
    acc.appendChild(botonComprar(p));
    if (!p.link) acc.appendChild(el("span", "nota", "Próximamente disponible"));

    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
    modal.querySelector(".modal__cerrar").focus();
  }

  function dato(etiqueta, valor) {
    var f = el("div", "ficha__fila");
    f.appendChild(el("dt", "", etiqueta));
    f.appendChild(el("dd", "", valor));
    return f;
  }

  function tarjeta(p) {
    var art = el("article", "card");

    var foto = el("div", "card__foto");
    var img = new Image();
    img.src = p.imagen;
    img.alt = "Botella de " + p.nombreCompleto;
    img.loading = "lazy";
    img.decoding = "async";
    foto.appendChild(img);

    var ficha = el("dl", "ficha");
    ficha.appendChild(dato("Varietales", p.varietales));
    ficha.appendChild(dato("Crianza", p.crianza));

    art.appendChild(foto);
    art.appendChild(el("p", "card__metodo", p.metodo));
    art.appendChild(el("h4", "card__titulo", p.nombre));
    art.appendChild(ficha);
    art.appendChild(el("p", "card__desc", p.descripcion));
    art.appendChild(compra(p));
    return art;
  }

  var cont = document.getElementById("lineas");
  LINEAS.forEach(function (l) {
    var sec = el("section", "linea");
    sec.setAttribute("aria-label", "Línea " + l.titulo);

    var cab = el("header", "linea__cab");
    cab.appendChild(el("h3", "linea__titulo", l.titulo));
    cab.appendChild(el("p", "lema", l.lema));
    cab.appendChild(el("p", "linea__texto", l.texto));
    sec.appendChild(cab);

    var grid = el("div", "cards");
    l.productos.forEach(function (p) { p.linea = l.titulo; grid.appendChild(tarjeta(p)); });
    sec.appendChild(grid);

    cont.appendChild(sec);
  });

  /* Botón "Comprar" de la portada */
  var hero = document.getElementById("heroComprar");
  if (hero && CONFIG.tienda) {
    var a = hero.querySelector("a");
    a.href = CONFIG.tienda;
    a.target = "_blank";
    a.rel = "noopener";
    a.classList.remove("is-off");
    a.removeAttribute("aria-disabled");
    a.removeAttribute("tabindex");
    hero.querySelector(".nota").textContent = "Se abre la tienda en otra pestaña";
  }

  /* Burbujas de toda la página: tamaño, posición y velocidad al azar */
  var CANTIDAD_BURBUJAS = window.innerWidth < 640 ? 12 : 22;
  var capa = document.getElementById("burbujas");
  var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (capa && !quieto) {
    for (var i = 0; i < CANTIDAD_BURBUJAS; i++) {
      var b = el("span", "burbuja");
      var t = 4 + Math.random() * 18;            /* diámetro en px */
      b.style.width = t + "px";
      b.style.height = t + "px";
      b.style.left = (Math.random() * 100) + "%";
      b.style.animationDuration = (9 + Math.random() * 10) + "s";
      b.style.animationDelay = (-Math.random() * 18) + "s";
      b.style.setProperty("--vaiven", (Math.random() * 30 - 15) + "px");
      b.style.setProperty("--op", (0.4 + Math.random() * 0.3).toFixed(2));
      capa.appendChild(b);
    }
  }

  /* Menú: cada sección queda justo debajo del menú al tocar un link,
     y el link de la sección que se está viendo queda marcado */
  var menu = document.querySelector(".top");
  function ajustarMenu() {
    if (menu) document.documentElement.style.scrollPaddingTop = menu.offsetHeight + "px";
  }
  ajustarMenu();
  window.addEventListener("resize", ajustarMenu);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarMenu);

  var links = document.querySelectorAll('.menu a[href^="#"]');
  var secciones = [];
  links.forEach(function (a) {
    var s = document.querySelector(a.getAttribute("href"));
    if (s) secciones.push({ link: a, seccion: s });
  });
  function marcarActivo() {
    var limite = (menu ? menu.offsetHeight : 0) + 8, actual = secciones[0];
    secciones.forEach(function (x) {
      if (x.seccion.getBoundingClientRect().top <= limite) actual = x;
    });
    secciones.forEach(function (x) {
      if (x === actual) x.link.setAttribute("aria-current", "true");
      else x.link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", marcarActivo, { passive: true });
  marcarActivo();

  var y = document.getElementById("anio");
  if (y) y.textContent = new Date().getFullYear();
})();
