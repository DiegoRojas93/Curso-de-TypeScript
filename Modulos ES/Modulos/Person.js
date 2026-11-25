export default class Person {
    name;
    age;
    constructor(name = "Diego", age = 32) {
        this.name = name;
        this.age = age;
    }
    getInfo() {
        return {
            name: this.name,
            age: this.age
        };
    }
}
