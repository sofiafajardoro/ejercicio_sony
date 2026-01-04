// Clase base Producto
class ProductoSony {
  constructor(nombre, modelo, precio, categoria) {
    this.nombre = nombre;
    this.modelo = modelo;
    this.precio = precio;
    this.categoria = categoria;
  }

  mostrarInfo() {
    console.log(
      `${this.categoria}: ${this.nombre} (${this.modelo}) - $${this.precio}`
    );
  }
}

// Clases específicas
class Televisor extends ProductoSony {
  constructor(nombre, modelo, precio, pulgadas) {
    super(nombre, modelo, precio, "Televisor");
    this.pulgadas = pulgadas;
  }
}

class Camara extends ProductoSony {
  constructor(nombre, modelo, precio, tipo) {
    super(nombre, modelo, precio, "Cámara");
    this.tipo = tipo;
  }
}

class Audio extends ProductoSony {
  constructor(nombre, modelo, precio, potencia) {
    super(nombre, modelo, precio, "Audio");
    this.potencia = potencia;
  }
}

class Consola extends ProductoSony {
  constructor(nombre, modelo, precio) {
    super(nombre, modelo, precio, "Consola");
  }
}

const tv = new Televisor("BRAVIA", "XR-55", 899990, 55);
const camara = new Camara("Alpha", "A6400", 1099990, "Mirrorless");
const parlante = new Audio("Sound Tower", "SRS-XP700", 699990, "245W");
const play = new Consola("PlayStation 5", "PS5", 649990);

tv.mostrarInfo();
camara.mostrarInfo();
parlante.mostrarInfo();
play.mostrarInfo();
