const boton = document.getElementById("botonEscuchar");
const audio = document.getElementById("audioMuestra");

boton.onclick = function () {

    if (audio.paused) {

        audio.play();

        boton.textContent = "❚❚ Pausar";

    } else {

        audio.pause();

        boton.textContent = "▶ Primera escucha";

    }

};

audio.onended = function () {

    boton.textContent = "▶ Primera escucha";

};