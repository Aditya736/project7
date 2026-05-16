class Person {
  constructor() {
    this.species = "Homo sapiens";
  }

  eat() {
    console.log("eat");
  }
}

class Engineer extends Person {
  constructor(branch) {
    super(); // calls parent constructor
    this.branch = branch;
  }

  work() {
    console.log("solve problems, build something");
  }
}

let engobj = new Engineer("Chemical Engineering");

