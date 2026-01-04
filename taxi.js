// Clase padre
class Taxi {
    constructor(tipoVehiculo, tipoConductor) {
        this.tipoVehiculo = tipoVehiculo;
        this.tipoConductor = tipoConductor;
    }

    mostrarInfo() {
        console.log(`Vehículo: ${this.tipoVehiculo}, Conductor: ${this.tipoConductor}`);
    }
}

// Taxi Tradicional
class TaxiTradicional extends Taxi {
    constructor() {
        super("Auto con techo amarillo", "Licencia A1");
    }
}

// Taxi Particular (clase intermedia)
class TaxiParticular extends Taxi {
    constructor(tipoVehiculo) {
        super(tipoVehiculo, "Licencia Clase B");
    }
}

// Taxi Express
class TaxiExpress extends TaxiParticular {
    constructor() {
        super("Auto típico");
    }
}

// Taxi Premium
class TaxiPremium extends TaxiParticular {
    constructor() {
        super("Auto de alta gama");
    }
}

// Taxi Cargo
class TaxiCargo extends Taxi {
    constructor() {
        super("Vehículo de carga", "Licencia profesional");
    }
}

const taxi1 = new TaxiTradicional();
const taxi2 = new TaxiExpress();
const taxi3 = new TaxiPremium();
const taxi4 = new TaxiCargo();

taxi1.mostrarInfo();
taxi2.mostrarInfo();
taxi3.mostrarInfo();
taxi4.mostrarInfo();
