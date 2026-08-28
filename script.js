let totalRondas = 0;
let victorias = 0;
let derrotas = 0;
let empatesTotal = 0;

function elegir(valor) {
	document.getElementById("jugada").value = valor;
}

function jugar() {
	let jugadaEl = document.getElementById("jugada");
	let resultadoEl = document.getElementById("resultado");
	let historialEl = document.getElementById("historial");

	let jugador = jugadaEl.value ? jugadaEl.value.toLowerCase() : "";

	if (jugador !== "piedra" && jugador !== "papel" && jugador !== "tijera") {
		resultadoEl.className = "resultado invalido";
		resultadoEl.textContent = "Escribí Piedra, Papel o Tijera para jugar.";
		return;
	}

	let azar = Math.random();
	let maquina = azar < 0.33 ? "piedra" : azar < 0.66 ? "papel" : "tijera";

	let gano =
		(jugador === "piedra" && maquina === "tijera") ||
		(jugador === "papel" && maquina === "piedra") ||
		(jugador === "tijera" && maquina === "papel");

	let empate = jugador === maquina;

	totalRondas++;
	if (empate) {
		empatesTotal++;
	} else if (gano) {
		victorias++;
	} else {
		derrotas++;
	}

	let clase = empate ? "empate" : gano ? "gano" : "perdio";

	resultadoEl.className = "resultado " + clase;
	resultadoEl.textContent = empate
		? `Empate. Los dos eligieron ${maquina}.`
		: gano
			? `Ganaste. Vos elegiste ${jugador} y la máquina eligió ${maquina}.`
			: `Perdiste. Vos elegiste ${jugador} y la máquina eligió ${maquina}.`;

	historialEl.innerHTML += `<p class="${clase}">Ronda ${totalRondas}: vos ${jugador}, máquina ${maquina}.</p>`;

	document.getElementById("jugarBtn").style.display = "none";
	document.getElementById("continuar").style.display = "flex";
}

function jugarDeNuevo() {
	document.getElementById("jugada").value = "";
	document.getElementById("resultado").className = "resultado";
	document.getElementById("resultado").textContent = "Esperando tu jugada...";
	document.getElementById("continuar").style.display = "none";
	document.getElementById("jugarBtn").style.display = "inline-block";
}

function terminar() {
	document.getElementById("continuar").style.display = "none";
	document.getElementById("jugarBtn").style.display = "none";
	document.getElementById("resultado").className = "resultado fin";
	document.getElementById("resultado").textContent =
		`Jugaste ${totalRondas} ronda(s): ${victorias} ganada(s), ${derrotas} perdida(s), ${empatesTotal} empatada(s). ¡Gracias por jugar!`;
}
