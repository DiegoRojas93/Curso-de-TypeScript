namespace App {
  // 1. Sub-namespace para modelos de datos (debe llevar 'export' para ser visible fuera de App)
  export namespace Models {

    export interface PersonI {
      name: string;
      age: number;
      address: {
        country: string;
        zip: number;
      };
    }
  }

  // 2. Sub-namespace para lógica o servicios
  export namespace Services {
    // Podemos acceder directamente al hermano 'Models' porque ambos están dentro de 'App'
    export function getPerson(): Models.PersonI {
      return {
        name: "Diego",
        age: 32,
        address: {
          country: "Colombia",
          zip: 110111
        }
      };
    }

    export function formatPerson(person: Models.PersonI): string {
      return `${person.name} (${person.age} años) - ${person.address.country}`;
    }
  }
}

// --- Uso desde fuera ---

const p1: App.Models.PersonI = App.Services.getPerson();

console.log(App.Services.formatPerson(p1));
// "Diego (32 años) - Colombia"

export {};