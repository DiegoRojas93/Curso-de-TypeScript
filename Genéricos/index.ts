import { returnDatum, returnDatumArrow } from "./Modulos/Generics.js";

console.log( typeof returnDatum("Hola mundo!") );
// string

console.log( typeof returnDatumArrow(123) );
// number

console.log( typeof returnDatum(new Date()) );
// object