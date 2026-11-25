var App;
(function (App) {
    // 2. Sub-namespace para lógica o servicios
    let Services;
    (function (Services) {
        // Podemos acceder directamente al hermano 'Models' porque ambos están dentro de 'App'
        function getPerson() {
            return {
                name: "Diego",
                age: 32,
                address: {
                    country: "Colombia",
                    zip: 110111
                }
            };
        }
        Services.getPerson = getPerson;
        function formatPerson(person) {
            return `${person.name} (${person.age} años) - ${person.address.country}`;
        }
        Services.formatPerson = formatPerson;
    })(Services = App.Services || (App.Services = {}));
})(App || (App = {}));
// --- Uso desde fuera ---
const p1 = App.Services.getPerson();
console.log(App.Services.formatPerson(p1));
// "Diego (32 años) - Colombia"
export {};
