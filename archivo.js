setInterval(() => {
      const mostrarFecha = document.querySelector("#fecha");
      const mostrarHora = document.querySelector("#hora");
      const dias = ["Domingo","Lunes","Martes","Miercoles","Jueves","Viernes","Sábado"];
      const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio','julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
      const fecha = new Date();
      const diaSemana = dias[fecha.getDay()];
      const diaMes = fecha.getDate();
      const mes = meses[fecha.getMonth()];
      const año = fecha.getFullYear();
      const horas = fecha.getHours();
      const minutos = String(fecha.getMinutes()).padStart(2, '0');
      const segundos = String(fecha.getSeconds()).padStart(2, '0');
      mostrarFecha.innerHTML = `
            <p>${diaSemana} ${diaMes} de ${mes} ${año}</p>
      `;
      mostrarHora.innerHTML = `
            <p id="parrafo_1">${horas} ${minutos} ${segundos}</p>
      `;
}, 1000);


const array = [0,0,0];
setInterval(() => {
      array[2] += 1
      if(array[2] === 60){
            array[1] += 1;
            array[2] = 0;
      }
      if(array[1] === 60){
            array[0] += 1;
            array[1] = 0;
      }
      const tiempo = document.querySelector("#tiempo");
      tiempo.innerHTML = `
            <p id="parrafo_2"><b>Tiempo-Jugado</b> ${String(array[0]).padStart(2,"0")}<b>:</b>${String(array[1]).padStart(2,"0")}<b>:</b>${String(array[2]).padStart(2,"0")}</p>
      `;

}, 1000);


let numPokemon = 1;
function inicial(numPokemon){
      const url = `https://pokeapi.co/api/v2/pokemon/${numPokemon}`;
      fetch(url)
            .then(res => res.json())
            .then(data => mostrar(data))
}
function mostrar(data){
      const imagen = `${data.sprites.other["official-artwork"].front_default}`;
      const nombre = `<p class="rojo">${data.name.toUpperCase()}</p>`;
      const altura = `Altura : ${(data.height * 0.1).toFixed(2)} m`;
      const peso = `Peso: ${(data.weight * 0.1).toFixed(2)} kg`;
      const typos = `Tipo(s) : ${data.types.map(t => t.type.name).join(', ')}`;
      const id = `<p>${data.id}</p>`

      const conImagen = document.querySelector("#interfaz_0_1_0");
      const conInfo = document.querySelector("#interfaz_0_1_1");

      conImagen.innerHTML = `
            <img src="${imagen}">
      `;
      conInfo.innerHTML = `
            <p>${nombre}</p>
            <p>${altura}</p>
            <p>${peso}</p>
            <p>${typos}</p>
            <p>${id}</p>
      `;
}


inicial(numPokemon);
let smash = 0;
let pass = 0;
function conteo(smash, pass){
      let mostra_smash = document.querySelector("#interfaz_0_1_2");
      let mostra_pass = document.querySelector("#interfaz_0_1_3");

      mostra_smash.innerHTML = `
            <p>😲   ${smash}</p>
      `;
      mostra_pass.innerHTML = `            
            <p>🥱   ${pass}</p>
      `;
}


const button_smash = document.querySelector("#button_smash");
const button_pass = document.querySelector("#button_pass");
button_smash.addEventListener("click", ()  => {
      smash += 1;
      conteo(smash, pass)
      numPokemon += 1;
      inicial(numPokemon);
});
button_pass.addEventListener("click", ()  => {
      pass += 1;
      conteo(smash, pass)
      numPokemon += 1;
      inicial(numPokemon);
});
