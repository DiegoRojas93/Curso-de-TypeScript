export namespace Person {
  export interface PersonI {
    name: string;
    age: number;
  }

  export function getPerson(): PersonI {
    return { name: "Diego", age: 32 };
  }
}