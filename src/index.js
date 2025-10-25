import * as bootstrap from 'bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';

document.addEventListener("DOMContentLoaded", () => {
  const btnLogin = document.getElementById("btnLogin");
  const loginContainer = document.getElementById("login-container");
  const mainContent = document.getElementById("main-content");
  const nombreInput = document.getElementById("nombreCompleto");
  const fechaInput = document.getElementById("fechaNacimiento");
  const titulo = document.getElementById("tituloBienvenida");
  const tituloFoto = document.getElementById("tituloFoto");
  const textoFoto = document.getElementById("textoFoto");
  const musica = document.getElementById("musicaFondo");
  const poema = document.getElementById("poema");
  const btnPoema = document.getElementById("btnPoema");
  const diasJuntosEl = document.getElementById("diasJuntos");
  const diasCumple = document.getElementById("diasCumple");
  const diasSeparacion = document.getElementById("diasSeparacion");
  const sfxReveal = document.getElementById("sfxReveal");

  // 🌌 Fondo de estrellas
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  const resizeCanvas = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const stars = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2,
    s: Math.random() * 0.5 + 0.2,
  }));

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    stars.forEach(star => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, 2 * Math.PI);
      ctx.fill();
      star.y += star.s;
      if (star.y > canvas.height) star.y = 0;
    });
    requestAnimationFrame(drawStars);
  }
  drawStars();

  // 📸 Descripciones del carrusel
  const descripciones = [
    { titulo: "AVENTURAS SIN FIN", texto: "Hemos vivido muchas aventuras juntos y aún nos faltan muchas más." },
    { titulo: "MIRADA ENCANTADORA", texto: "Tu mirada es lo más lindo del mundo y super encantadora. Me encantaría ver tus ojos de cerca." },
    { titulo: "UN MANCO Y UNA PRO?", texto: "Gracias por carrearme aunque me mandes lejos." },
    { titulo: "UNIDOS PARA SIEMPRE?", texto: "Me da mucha felicidad poder compartir un pedacito de vida contigo y que todo mundo sepa lo unidos que estamos." },
    { titulo: "¿RECUERDAS ESTO?", texto: "Yo andaba súper maravillado con poder escribirnos y dibujar estas cosas a diario." },
  ];

  // Normaliza texto
  const normalizeString = (str) =>
    str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

  // Normaliza fecha dd/mm/aaaa
  const normalizeDate = (value) => {
    if (!value) return "";
    value = value.replace(/-/g, "/").trim();
    const parts = value.split("/");
    if (parts.length === 3) {
      let [a, b, c] = parts.map((p) => p.padStart(2, "0"));
      if (a.length === 4) [a, b, c] = [c, b, a];
      return `${a}/${b}/${c}`;
    }
    return "";
  };

  // Usuarios válidos
  const validUsers = [
    { nombre: "domenica estefania carrasco espin", fecha: "27/10/2007" },
    { nombre: "eder david honorato jimenez", fecha: "02/05/2005" },
  ];

  // 💖 Contadores personalizados
  const calcularDiasJuntos = () => {
    const inicio = new Date(2024, 1, 2);
    const hoy = new Date();
    return Math.floor((hoy - inicio) / (1000 * 60 * 60 * 24));
  };

  const calcularDiasCumple = () => {
    const hoy = new Date();
    let proximo = new Date(hoy.getFullYear(), 9, 27);
    if (hoy > proximo) proximo = new Date(hoy.getFullYear() + 1, 9, 27);
    return Math.ceil((proximo - hoy) / (1000 * 60 * 60 * 24));
  };

  const calcularDiasSeparacion = () => {
    const hoy = new Date();
    const fin = new Date(2300, 11, 12);
    return Math.ceil((fin - hoy) / (1000 * 60 * 60 * 24));
  };

  // 💌 Mostrar poema + botón sorpresa
  btnPoema?.addEventListener("click", () => {
    if (poema.style.display === "none") {
      poema.style.display = "block";
      poema.classList.add("fade-in");
      sfxReveal.play().catch(() => {});

      // Crear el botón sorpresa si no existe
      if (!document.getElementById("btnAmor")) {
        const btnAmor = document.createElement("button");
        btnAmor.id = "btnAmor";
        btnAmor.textContent = "💞 Haz clic aquí si me amas 💞";
        btnAmor.style.marginTop = "15px";
        btnAmor.style.backgroundColor = "#ff6b81";
        btnAmor.style.color = "#fff";
        btnAmor.style.border = "none";
        btnAmor.style.borderRadius = "10px";
        btnAmor.style.padding = "10px 15px";
        btnAmor.style.fontWeight = "bold";
        btnAmor.style.cursor = "pointer";
        btnAmor.style.boxShadow = "0 0 10px rgba(255,105,135,0.6)";
        poema.appendChild(btnAmor);

        // Respuesta amorosa al darle clic ❤️
        btnAmor.addEventListener("click", () => {
          const mensaje = document.createElement("p");
          mensaje.innerHTML = "💘 Yo también te amo, mi amor, gracias por existir 💖";
          mensaje.style.marginTop = "10px";
          mensaje.style.fontSize = "1.1rem";
          mensaje.style.color = "#ffb3c1";
          mensaje.style.textShadow = "0 0 15px #ff6b81";
          mensaje.style.opacity = "0";

          poema.appendChild(mensaje);
          let op = 0;
          const fade = setInterval(() => {
            op += 0.05;
            mensaje.style.opacity = op;
            if (op >= 1) clearInterval(fade);
          }, 60);
        });
      }

    } else poema.style.display = "none";
  });

  // 🔓 Login
  btnLogin.addEventListener("click", () => {
    const nombre = normalizeString(nombreInput.value);
    const fecha = normalizeDate(fechaInput.value);

    if (!nombre || !fecha) {
      Swal.fire({
        icon: "error",
        title: "Faltan datos",
        text: "termina de llenar todo we",
        confirmButtonColor: "#d33",
      });
      return;
    }

    const userValid = validUsers.some((u) => u.nombre === nombre && u.fecha === fecha);

    if (userValid) {
      Swal.fire({
        icon: "success",
        title: "Acceso concedido",
        text: `Pasale pa adentro, ${nombreInput.value}`,
        confirmButtonColor: "#00b4d8",
      }).then(() => {
        loginContainer.classList.add("fade-out");
        setTimeout(() => {
          loginContainer.style.display = "none";
          mainContent.style.display = "block";
          mainContent.classList.add("fade-in");

          // Si es Domenica 💖
          if (normalizeString(nombreInput.value) === "domenica estefania carrasco espin") {
            titulo.innerHTML = "💖 BIENVENIDA MI AMOR &hearts;";
            titulo.style.color = "#ff6b81";
            titulo.style.textShadow = "0 0 20px #ff758f";

            // Mostrar contadores
            diasJuntosEl.textContent = calcularDiasJuntos();
            diasCumple.textContent = ` Faltan ${calcularDiasCumple()} días para tu siguiente cumpleaños`;
            diasSeparacion.textContent = ` Faltan ${calcularDiasSeparacion()} días para separarnos`;

            musica.volume = 0.4;
            musica.play().catch(() => {});
          } else {
            titulo.textContent = "Bienvenido";
            titulo.style.color = "#00b4d8";
          }

          // 🎠 Configurar carrusel
          const carouselElement = document.querySelector("#miCarrusel");
          const carousel = new bootstrap.Carousel(carouselElement, {
            interval: 5000,
            ride: "carousel",
            pause: false,
            wrap: true,
          });

          carouselElement.addEventListener("slide.bs.carousel", (e) => {
            const index = e.to;
            tituloFoto.textContent = descripciones[index].titulo;
            textoFoto.textContent = descripciones[index].texto;
          });
        }, 500);
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Acceso denegado",
        text: "Quien chingaos eres tú?",
        confirmButtonColor: "#d33",
      });
    }
  });
});
