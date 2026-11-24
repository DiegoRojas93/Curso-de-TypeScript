(() => {
    class Xmen {
        name;
        nickName;
        clasification;
        power;
        constructor(name, nickName, clasification, power) {
            this.name = name;
            this.nickName = nickName;
            this.clasification = clasification;
            this.power = power;
        }
        attack(nameAttack) {
            console.log(nameAttack);
        }
    }
})();
export {};
