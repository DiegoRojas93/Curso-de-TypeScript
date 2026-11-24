const conducirBatimovil = (auto) => {
    auto.encender = true;
    auto.velocidadMaxima = 100;
    auto.acelerar();
};
const batimovil = {
    encender: false,
    velocidadMaxima: 0,
    acelerar() {
        console.log("...... gogogo!!!");
    }
};
const guason = {
    reir: true,
    comer: true,
    llorar: false
};
const reir = (guason) => {
    if (guason.reir) {
        console.log("JAJAJAJA");
    }
};
const ciudadGotica = (ciudadanos) => {
    return ciudadanos.length;
};
var Genra;
(function (Genra) {
    Genra[Genra["MALE"] = 0] = "MALE";
    Genra[Genra["FAMALE"] = 1] = "FAMALE";
})(Genra || (Genra = {}));
var MaritalStatus;
(function (MaritalStatus) {
    MaritalStatus[MaritalStatus["SINGLE"] = 0] = "SINGLE";
    MaritalStatus[MaritalStatus["MARRIED"] = 1] = "MARRIED";
    MaritalStatus[MaritalStatus["DIVORCE"] = 2] = "DIVORCE";
    MaritalStatus[MaritalStatus["WIDOWED"] = 3] = "WIDOWED";
    MaritalStatus[MaritalStatus["SEPARATED"] = 4] = "SEPARATED";
    MaritalStatus[MaritalStatus["ENGAGED"] = 5] = "ENGAGED";
})(MaritalStatus || (MaritalStatus = {}));
class Persona {
    name;
    age;
    genra;
    maritalStatus;
    constructor(name, age, genra, maritalStatus) {
        this.name = name;
        this.age = age;
        this.genra = genra;
        this.maritalStatus = maritalStatus;
    }
    printBio() {
        const { name, age, genra, maritalStatus } = this;
        console.log(`Hello: I am ${name} with ${age} years old, my genra is ${genra} and my marital status is ${maritalStatus}`);
    }
}
const p = new Persona("Diego", 32, Genra.MALE, MaritalStatus.SINGLE);
p.printBio();
export {};
