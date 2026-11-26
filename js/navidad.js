// Decoracion de Navidad: nieve cayendo + gorro de Navidad en el logo de arriba.
// Todo vive en este archivo (estilos incluidos). Se apaga SOLO despues de la
// fecha FIN, sin tener que hacer otro deploy. Para quitarlo antes, basta con
// borrar las lineas <script src="/js/navidad.js"> de las paginas.
(function () {
  var FIN = new Date("2027-01-07T00:00:00-04:00"); // dia despues de Reyes, hora de Venezuela
  if (Date.now() >= FIN.getTime()) return;

  var reducirMovimiento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Todos los estilos de productos/ofertas cuelgan de esta clase, asi que
  // cuando el archivo deja de correr (despues de FIN) todo vuelve a lo normal.
  document.documentElement.classList.add("gc-navidad");

  // ---------- Guirnalda de luces (dibujos SVG) ----------
  // Un tramo de 160px con 4 bombillos que se repite a lo ancho.
  var COLORES = ["#ff4d5e", "#ffd166", "#2ee6a6", "#5cc8ff"];
  var bombillos = "";
  for (var b = 0; b < 4; b++) {
    var x = 20 + b * 40;
    bombillos +=
      '<rect x="' + (x - 2.5) + '" y="7.5" width="5" height="4" rx="1" fill="#5b6472"/>' +
      '<ellipse cx="' + x + '" cy="17" rx="4.2" ry="5.8" fill="' + COLORES[b] + '"/>' +
      '<ellipse cx="' + (x - 1.4) + '" cy="15" rx="1.2" ry="2" fill="#fff" opacity=".55"/>';
  }
  var svgGuirnalda =
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="28">' +
    '<path d="M0 3 Q20 14 40 3 T80 3 T120 3 T160 3" stroke="#2f3b35" stroke-width="1.6" fill="none"/>' +
    bombillos + "</svg>";
  // Halo de luz que va saltando de bombillo en bombillo.
  var svgHalo =
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="28">' +
    '<defs><radialGradient id="h"><stop offset="0" stop-color="#fff6d5" stop-opacity=".95"/>' +
    '<stop offset=".35" stop-color="#fff6d5" stop-opacity=".45"/><stop offset="1" stop-color="#fff6d5" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="20" cy="17" r="13" fill="url(#h)"/></svg>';
  function urlSvg(s) {
    return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
  }

  // ---------- Estilos ----------
  var N = ".gc-navidad ";
  var css =
    // Gorro en el logo y nieve
    ".gc-xmas-logo{position:relative;display:inline-flex;flex-shrink:0;line-height:0}" +
    ".gc-xmas-hat{position:absolute;width:78%;left:-14%;top:-24%;transform:rotate(-22deg);pointer-events:none;z-index:2;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}" +
    "#gcNieve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990}" +

    // Guirnalda colgando bajo la barra de arriba
    ".gc-guirnalda{position:absolute;left:0;right:0;bottom:-21px;height:28px;pointer-events:none;z-index:1;" +
    "background:" + urlSvg(svgGuirnalda) + " repeat-x 0 0/160px 28px;filter:drop-shadow(0 0 3px rgba(255,214,102,.35))}" +
    ".gc-guirnalda::after{content:'';position:absolute;inset:0;background:" + urlSvg(svgHalo) + " repeat-x 0 0/160px 28px;" +
    "mix-blend-mode:screen;animation:gcLuces 2.4s steps(4,end) infinite}" +
    "@keyframes gcLuces{from{background-position:0 0}to{background-position:160px 0}}" +

    // Tarjetas de productos: nieve acumulada arriba + brillo dorado
    // (montoncitos de nieve de distinto tamano para que se vea natural)
    N + ".game-card .gc-media::before{content:'';position:absolute;left:0;right:0;top:0;height:16px;z-index:1;pointer-events:none;" +
    "background:" + urlSvg(
      '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="16" viewBox="0 0 120 16">' +
      '<path d="M0 0H120V5C114 5 112 11 105 11C98 11 97 6 90 6C84 6 83 13 74 13C66 13 65 7 58 7C52 7 50 10 44 10C37 10 36 4 29 4C22 4 21 12 13 12C6 12 4 5 0 5Z" fill="#fff"/>' +
      '<path d="M0 5C4 5 6 12 13 12C21 12 22 4 29 4C36 4 37 10 44 10C50 10 52 7 58 7C65 7 66 13 74 13C83 13 84 6 90 6C97 6 98 11 105 11C112 11 114 5 120 5" stroke="#cfdcf0" stroke-width="1.2" fill="none"/></svg>'
    ) + " repeat-x 0 0/120px 16px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}" +
    N + ".game-card:hover{border-color:#ffd166;box-shadow:0 10px 30px -10px rgba(255,209,102,.45),0 0 0 1px rgba(255,209,102,.25)}" +
    N + ".game-card.is-event{border-color:#ff4d5e}" +

    // Etiquetas de descuento: rojo navideno, copo y destello que pasa
    N + ".badge-off," + N + ".deal-badge{background:linear-gradient(135deg,#ff4d5e,#c8102e);color:#fff;border:1px solid rgba(255,255,255,.25);" +
    "box-shadow:0 6px 16px -4px rgba(255,77,94,.6);overflow:hidden;z-index:2}" +
    N + ".badge-off::before," + N + ".deal-badge::before{content:'\\2744\\FE0E';margin-right:4px;font-size:.9em}" +
    N + ".badge-off::after," + N + ".deal-badge::after," + N + ".pkg-ribbon::after{content:'';position:absolute;inset:0;" +
    "background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%);transform:translateX(-130%);animation:gcBrillo 3.6s ease-in-out infinite}" +
    "@keyframes gcBrillo{0%,55%{transform:translateX(-130%)}85%,100%{transform:translateX(130%)}}" +

    // Ofertas de la semana: borde con colores navidenos en movimiento
    N + ".deal-card{border:1px solid transparent;background:linear-gradient(var(--bg-surface),var(--bg-surface)) padding-box," +
    "linear-gradient(110deg,#ff4d5e,#ffd166,#2ee6a6,#ffd166,#ff4d5e) border-box;background-size:100% 100%,300% 100%;" +
    "animation:gcBorde 7s linear infinite}" +
    N + ".deal-card:hover{border-color:transparent;box-shadow:0 12px 30px -12px rgba(255,77,94,.55)}" +
    "@keyframes gcBorde{from{background-position:0 0,0 0}to{background-position:0 0,300% 0}}" +
    N + ".deal-text::after{content:'Oferta navide\\F1 a';display:inline-block;margin-top:6px;font-size:.58rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;" +
    "color:#ffd166;border:1px solid rgba(255,209,102,.45);background:rgba(255,209,102,.08);padding:2px 8px;border-radius:999px;white-space:nowrap}" +
    N + ".home-title .deal-word{background:linear-gradient(120deg,#ff4d5e,#ffd166);-webkit-background-clip:text;background-clip:text;color:transparent}" +

    // Paquetes en oferta dentro de la pagina del producto
    N + ".pkg-ribbon{background:linear-gradient(135deg,#ff4d5e,#c8102e);color:#fff;overflow:hidden}" +
    N + ".pkg-ribbon::before{content:'\\2744\\FE0E';margin-right:4px}" +
    N + ".pkg.active{border-color:#ffd166}" +

    // Quien pidio menos animaciones: todo quieto
    "@media (prefers-reduced-motion:reduce){.gc-guirnalda::after," + N + ".badge-off::after," + N + ".deal-badge::after," +
    N + ".pkg-ribbon::after," + N + ".deal-card{animation:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function ponerGuirnaldas() {
    var barras = document.querySelectorAll(".navbar");
    for (var i = 0; i < barras.length; i++) {
      if (barras[i].querySelector(".gc-guirnalda")) continue;
      var g = document.createElement("div");
      g.className = "gc-guirnalda";
      g.setAttribute("aria-hidden", "true");
      barras[i].appendChild(g);
    }
  }

  // ---------- Gorro en el logo ----------
  var GORRO =
    '<svg class="gc-xmas-hat" viewBox="0 0 100 78" aria-hidden="true">' +
    '<path d="M14 60 C18 34 36 12 62 9 C78 7 90 16 93 34 C86 27 77 25 71 30 C76 40 79 50 80 60 Z" fill="#d7263d"/>' +
    '<path d="M62 9 C78 7 90 16 93 34 C86 27 77 25 71 30 C66 22 60 16 50 12 Z" fill="#a3172b" opacity=".55"/>' +
    '<rect x="6" y="56" width="82" height="17" rx="8.5" fill="#fff"/>' +
    '<rect x="6" y="56" width="82" height="6" rx="3" fill="#e8eef7"/>' +
    '<circle cx="92" cy="37" r="8.5" fill="#fff"/>' +
    "</svg>";

  function ponerGorros() {
    var logos = document.querySelectorAll("img.brand-icon");
    for (var i = 0; i < logos.length; i++) {
      var img = logos[i];
      if (img.parentNode.classList && img.parentNode.classList.contains("gc-xmas-logo")) continue;
      var envoltura = document.createElement("span");
      envoltura.className = "gc-xmas-logo";
      img.parentNode.insertBefore(envoltura, img);
      envoltura.appendChild(img);
      envoltura.insertAdjacentHTML("beforeend", GORRO);
    }
  }

  // ---------- Nieve ----------
  function empezarNieve() {
    if (reducirMovimiento) return; // quien pidio menos animaciones solo ve el gorro
    var canvas = document.createElement("canvas");
    canvas.id = "gcNieve";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var ancho = 0, alto = 0, copos = [];

    function cantidad() {
      // Menos copos en telefonos para no gastar bateria.
      return Math.round(Math.min(110, Math.max(35, (ancho * alto) / 14000)));
    }
    function nuevoCopo(arriba) {
      var r = Math.random() * 2.2 + 0.8;
      return {
        x: Math.random() * ancho,
        y: arriba ? -10 - Math.random() * alto * 0.3 : Math.random() * alto,
        r: r,
        vy: r * 0.35 + Math.random() * 0.4 + 0.25,
        fase: Math.random() * Math.PI * 2,
        osc: Math.random() * 0.6 + 0.2,
        a: Math.random() * 0.45 + 0.4,
      };
    }
    function medir() {
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = Math.round(ancho * dpr);
      canvas.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = cantidad();
      while (copos.length < n) copos.push(nuevoCopo(false));
      copos.length = n;
    }
    medir();
    window.addEventListener("resize", medir);

    var corriendo = true, ultimo = 0;
    function cuadro(t) {
      if (!corriendo) return;
      var dt = ultimo ? Math.min((t - ultimo) / 16.7, 3) : 1;
      ultimo = t;
      ctx.clearRect(0, 0, ancho, alto);
      for (var i = 0; i < copos.length; i++) {
        var c = copos[i];
        c.fase += 0.02 * dt;
        c.y += c.vy * dt;
        c.x += Math.sin(c.fase) * c.osc * dt;
        if (c.y > alto + 10 || c.x < -10 || c.x > ancho + 10) {
          copos[i] = nuevoCopo(true);
          continue;
        }
        ctx.globalAlpha = c.a;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);

    // Pausa cuando la pestana no se ve (ahorra bateria).
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        corriendo = false;
      } else if (!corriendo) {
        corriendo = true;
        ultimo = 0;
        requestAnimationFrame(cuadro);
      }
    });
  }

  function iniciar() {
    ponerGorros();
    ponerGuirnaldas();
    empezarNieve();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
