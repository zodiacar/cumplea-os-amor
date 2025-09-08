// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "En la fresca y perfumada mañanita de tu santo", time: 11.5 },
  { text: "Recibe, mi bien amada, la dulzura de mi canto", time: 15 },
  { text: "Encontrarás en tu reja un fresco ramo de flores", time: 18 },
  { text: "Que mi corazón te deja", time: 24 },
  { text: "Chinita de mis amores", time: 24.2 },
  { text: "Estas son las mañanitas", time: 35 },
  { text: "Que cantaba el rey David", time: 39 },
  { text: "A las muchachas bonitas", time: 44 },
  { text: "Se las cantamos aquí", time: 48 },
  { text: "Si el sereno de la esquina", time: 53 },
  { text: "Me quisiera hacer favor", time: 58 },
  { text: "De apagar su linternita", time: 62.5 },
  { text: "Mientras que pasa mi amor", time: 66.5 },
  { text: "Despierta, mi bien, despierta", time: 68 },
  { text: "Mira que ya amaneció", time: 75 },
  { text: "Ya los pajarillos cantan", time: 82 },
  { text: "La luna ya se metió", time: 87 },
  { text: "Ahora sí, señor sereno", time: 106 },
  { text: "Le agradezco su favor", time: 111 },
  { text: "Encienda su linternita", time: 112 },
  { text: "Que ya ha pasado mi amor", time: 119 },
  { text: "Amapolita dorada de los llanos de Tepic", time: 125 },
  { text: "Si no estás enamorada", time: 133 },
  { text: "Enamórate de mí", time: 138 },
  { text: "Despierta, mi bien, despierta", time: 143 },
  { text: "Mira que ya amaneció", time: 145 },
  { text: "Ya los pajarillos cantan", time: 153 },
  { text: "La luna ya se metiooó", time: 158 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 5
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 2900); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);