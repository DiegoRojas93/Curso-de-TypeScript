namespace Person {

  export interface PersonI {

    name: string,
    age: number,
    address: AddressI
  }

  export interface AddressI{

    country: string
    zip: number
  }

  export function getPerson():PersonI {

    return {

      name: "Diego",
      age: 32,
      address: {
        country: "Bogotá",
        zip: 1234
      }
    }
  }

}

const p1: Person.PersonI = Person.getPerson()

console.log( p1 );

export {};