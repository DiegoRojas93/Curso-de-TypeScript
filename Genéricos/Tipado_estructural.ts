import type { Hero, Villian } from "./Interfaces/index.js";
import { returnDatumArrow } from "./Modulos/Generics.js";

const Deadpool = {
  name: "Wade Winston Wilson",
  nickName: "Deadpool",
  dangerLevel: 25
}

console.log( returnDatumArrow<Villian>( Deadpool ) );