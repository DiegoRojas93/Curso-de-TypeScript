import { getPokemon } from "./API";

getPokemon(4)
  .then(( pokemon )=> console.log( pokemon ))
  .catch(( error )=> console.log( error ))
  .finally(() => console.log(`La conexión de la API ha finalizado.`))