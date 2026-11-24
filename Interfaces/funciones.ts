(()=>{
  interface Mutante {
    nickName: string;
    clasification: string;
    power: number;
    attack(nameAttack: string):void
  }

  interface Person {
    name: string
  }

  class Xmen implements Person, Mutante {
    constructor(
      public name: string,
      public nickName: string,
      public clasification: string,
      public power: number
    ){}

    public attack( nameAttack:string ) {
      console.log(nameAttack);
    }
  }
  
})()