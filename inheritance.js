//Inheritance

class Person {
    constructor(){
        console.log("enter parent constructor");
        this.species = "homo sapiean";
    }
    eat() {
        console.log("eat");
    }

    sleep() {
        console.log("sleep");
    }
}

class Employee extends Person {
    constructor(branch){
        console.log("enter child constructor");
        super();
        this.branch = branch;
        console.log("exit child constructor...");
    }
    work() {
        console.log("Work something, Build Something");
    }
}

let AmanObj = new Employee();

// super

