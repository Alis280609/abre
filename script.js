

/* CONFETI */
function lanzarConfeti() {
    confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 }
    });
}

function entrar() {
    window.location.href = "carta.html";
}

/* VARIABLE QUE ESTABA FALTANDO 🚨 */
let musicaIniciada = false;

/* EFECTO MAQUINA DE ESCRIBIR */
let typewriterTimeout;

function escribirTexto(texto) {
    const contenedor = document.getElementById("textoCarta");
    contenedor.innerHTML = ""; 

    if (typewriterTimeout) clearTimeout(typewriterTimeout);

    let i = 0;

    function escribir() {
        if (i < texto.length) {
            contenedor.innerHTML += texto.charAt(i);
            i++;
            typewriterTimeout = setTimeout(escribir, 25);
        }
    }

    escribir();
}

/* TEXTOS DE LA CARTA */
function mostrarTexto(parte) {
    const caja = document.getElementById("textoCarta");

    // 🎵 Reproducir música SOLO cuando se toca Parte 1
    if (parte === 1 && !musicaIniciada) {
        const audio = document.getElementById("bgMusic");

        if (audio) {  // 🔥 evita error cuando este script se usa en otra página
            audio.muted = false;
            audio.volume = 1.0;

            audio.play().catch(err => {
                console.log("Autoplay bloqueado:", err);
            });
        }

        musicaIniciada = true; 
    }

    const textos = {
        1: "¡Feliz cumpleaños, Lynn! Viste, yo no metí la pata tanto como vos, a mi si me dio super tiempo a preparar mi felicitación, aunque aún me faltaba decorar JAJAJA. Pero se logró, media vida peleando con la página, espero que te guste, ¿que otro amigo tuyo te va a hacer una super página en Internet? Ninguno verdad, valorame JAJAJA. Fue echa con mucho cariño (casi me agarro con chatgpt por que no me encontraba el error en la página) y esfuerzo (JA, todo un año recibiendo desarrollo web sirvió para algo).",
        2: "Felicidades, Lynn, sos un amigo increíble, no sabes la cantidad de buenos momentos que e pasado con vos, de verdad lo valoro y aprecio mucho. Que estés ahí para cada vez que uno te necesita sin importar que vos estés mal. Siempre pones a las demás personas antes que a ti, demostrando que de verdad te importan. Sos una increíble persona y nunca cambies. Sin importar lo que te digan, sin importar lo que piensen, sos impresionante y completamente capaz, no necesitas cambiar nada.",
        3: "Agradezco haber entrado a ese grupo culerisimo donde nos conocimos, aunque nos hayamos llevado miles malos recuerdos JAJA, al menos nos llevamos otros buenos y varias anécdotas de ese grupo todo cagado. Hasta conocimos a yoyo, aunque le agarren sus arranques raros, es un buen amigo, la pasamos bien. Y también conocimos a otras personas que en su momento fueron buenas y nos regalaron buenos momentos, agradezco cada cosa.",
        4: "De verdad, agradezco mucho tu amistad, que siempre estas para mi en los buenos y malos momentos, con tus ocurrencias, tus apoyos, para decirme lo que necesito o solo para escucharme si es necesario. Agradezco que hayas confiando en mi para compartirme una parte de tu mundo, de tus problemas y lo que te hace sentir mal. Que hayas utilizado tu tiempo para ver las películas que me gustan, mostrarme lo que a ti te gusta y hasta ayudarme a estudiar. Por todas esas veces que me consolaste cuando yo me sentía mal y nadie más se daba cuenta. Gracias. Te quiero muchísimo lynn, espero que nuestra amistad no se vaya a la nada así como los arranques de yoyo. Por más años siendo amigos y que cumplas muchos años más."
    };

    // Animación
    caja.classList.remove("fade-in");
    void caja.offsetWidth;
    caja.classList.add("fade-in");

    lanzarConfeti();
    escribirTexto(textos[parte]);
}
