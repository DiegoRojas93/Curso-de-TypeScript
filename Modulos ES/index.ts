import Person, { type PersonI } from "./Modulos/Person.js";

const person: Person = new Person(),
  personData: PersonI = person.getInfo();

console.log(personData);