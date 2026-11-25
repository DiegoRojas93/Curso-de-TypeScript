export var Person;
(function (Person) {
    function getPerson() {
        return { name: "Diego", age: 32 };
    }
    Person.getPerson = getPerson;
})(Person || (Person = {}));
