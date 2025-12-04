// const student = {
//     fullName : "Aman sharma",
//     marks : 94.4,
//     printMarks: function() {
//         console.log("marks =", this.marks)
//     }
// };

// const employee = {
//     calcTax() {
//         console.log("tax rate is 10%");
//     },
// };

// const aman = {
//     salary: 50000,
// };

// aman.__proto__ = employee;

class BMWCar {
    constructor(brand) {
        console.log("creating new object")
        this.brand = brand;
    }
    start() {
        console.log("start");
    }
    stop() {
        console.log("stop");
    }

    setBrand(brand) {
        this.brandName = brand;
    }
}


let fortuner = new BMWCar();
fortuner.setBrand("Fortuner");
