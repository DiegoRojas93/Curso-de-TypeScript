// Crear interfaces

// Cree una interfaz para validar el auto (el valor enviado por parametro)

interface Auto {
  encender: boolean,
  velocidadMaxima: number,
  acelerar(): void
}

const conducirBatimovil = ( auto: Auto ):void => {
  auto.encender = true;
  auto.velocidadMaxima = 100;
  auto.acelerar();
}

const batimovil: Auto = {
  encender:false,
  velocidadMaxima:0,
  acelerar(){
    console.log("...... gogogo!!!");
  }
}

// Cree una interfaz con que permita utilizar el siguiente objeto
// utilizando propiedades opcionales

interface Villain {
  [ key: string ]: boolean
}

const guason: Villain = {
  reir: true,
  comer:true,
  llorar:false
}

const reir = ( guason: Villain ):void => {
  if( guason.reir ){
    console.log("JAJAJAJA");
  }
}


// Cree una interfaz para la siguiente funcion

interface amountCitizens {
  ( ciudadanos:string[] ): number
}

const ciudadGotica: amountCitizens = ( ciudadanos ) => {
  return ciudadanos.length;
}

// Cree una interfaz que obligue crear una clase
// con las siguientes propiedades y metodos

/*
  propiedades:
    - nombre
    - edad
    - sexo
    - estadoCivil
    - imprimirBio(): void // en consola una breve descripcion.
*/

const enum Genra {
  MALE,
  FAMALE
}

const enum MaritalStatus {
  SINGLE,
  MARRIED,
  DIVORCE,
  WIDOWED,
  SEPARATED,
  ENGAGED
}

interface Person {
  name:string,
  age: number,
  genra: Genra,
  maritalStatus: MaritalStatus,
  printBio():void
}

class Persona implements Person{
  constructor (
    public name:string,
    public age: number,
    public genra: Genra,
    public maritalStatus: MaritalStatus
  ) {}

  public printBio():void {
    const { name, age, genra, maritalStatus } = this;

    console.log(`Hello: I am ${ name } with ${ age } years old, my genra is ${ genra } and my marital status is ${ maritalStatus }`);
    
  }
}

const p = new Persona("Diego", 32, Genra.MALE, MaritalStatus.SINGLE)

p.printBio()