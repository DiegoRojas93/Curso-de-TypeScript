import type { Villian } from "./Interfaces/Hero universe.js";
import { returnDatumArrow } from "./Modulos/Generics.js";

const Deadpool = {
  name: "Wade Winston Wilson",
  nickName: "Deadpool",
  dangerLevel: 25
}

console.log( returnDatumArrow<Villian>( Deadpool ) );