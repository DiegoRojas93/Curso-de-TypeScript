export interface PersonI {
  name: string,
  age: number
}

export interface PersonIClass extends PersonI {
  getInfo(): PersonI
}

export default class Person implements PersonIClass {
  constructor(
    public name: string = "Diego",
    public age: number = 32
  ){}

  public getInfo():PersonI {
    return {
      name: this.name,
      age: this.age
    }
  }
}