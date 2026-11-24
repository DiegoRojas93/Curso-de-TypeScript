(() => {
  class Person {
    private static instance: Person;

    private constructor ( name: string ) {}

    public static setName(): Person {
      if (!Person.instance) Person.instance = new Person("Jesus");
      return Person.instance
    }

    public static introduce_mySelf(): void {
      console.log(`Hola, soy ${ this.name }`)
    }
  }

  const person1 = Person.setName()
  const person2 = Person.setName()

  console.log(person1 === person2)
  // console.log(person1.introduce_mySelf())
})()