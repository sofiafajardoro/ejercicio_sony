class Sumatoria {
    constructor(base) {
        this.base = base;
        this.contador = 1;
        this.acumulado = 0;

        this.mostrar(`Número base inicial: ${this.base}`);
    }

    sumar() {
        this.acumulado += this.contador;
        this.mostrar(
            `Sumando ${this.contador} → Total acumulado: ${this.acumulado}`
        );
        this.contador++;
    }

    mostrar(texto) {
        const div = document.getElementById("salidaSumatoria");
        const p = document.createElement("p");
        p.textContent = texto;
        div.appendChild(p);
    }
}

// Número aleatorio entre 1 y 10
const numeroBase = Math.floor(Math.random() * 10) + 1;
const sumatoria = new Sumatoria(numeroBase);

function ejecutarSumatoria() {
    sumatoria.sumar();
}
