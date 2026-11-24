(() => {
    class Person {
        static instance;
        constructor(name) { }
        static setName() {
            if (!Person.instance)
                Person.instance = new Person("Jesus");
            return Person.instance;
        }
        static introduce_mySelf() {
            console.log(`Hola, soy ${this.name}`);
        }
    }
    const person1 = Person.setName();
    const person2 = Person.setName();
    console.log(person1 === person2);
    console.log(person1.introduce_mySelf());
})();
export {};
