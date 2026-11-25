var Person;
(function (Person) {
    function getPerson() {
        return {
            name: "Diego",
            age: 32,
            address: {
                country: "Bogotá",
                zip: 1234
            }
        };
    }
    Person.getPerson = getPerson;
})(Person || (Person = {}));
const p1 = Person.getPerson();
console.log(p1);
export {};
