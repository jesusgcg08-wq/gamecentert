// Decoracion de Navidad: nieve cayendo + gorro de Navidad en el logo de arriba.
// Todo vive en este archivo (estilos incluidos). Se apaga SOLO despues de la
// fecha FIN, sin tener que hacer otro deploy. Para quitarlo antes, basta con
// borrar las lineas <script src="/js/navidad.js"> de las paginas.
(function () {
  var FIN = new Date("2027-01-07T00:00:00-04:00"); // dia despues de Reyes, hora de Venezuela
  if (Date.now() >= FIN.getTime()) return;

  var reducirMovimiento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Estilos ----------
  var css =
    ".gc-xmas-logo{position:relative;display:inline-flex;flex-shrink:0;line-height:0}" +
    ".gc-xmas-hat{position:absolute;width:78%;left:-14%;top:-24%;transform:rotate(-22deg);pointer-events:none;z-index:2;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}" +
    "#gcNieve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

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
    empezarNieve();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
