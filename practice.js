let websiteData = "Initial website information";

class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    viewData() {
        console.log(`Name: ${this.name}, Email: ${this.email}, Data: ${websiteData}`);
    }
}

class Admin extends User {
    constructor(name, email) {
        super(name, email); 
    }

    editData(newData) {
        websiteData = newData;
        console.log(`Admin ${this.name} updated the data to: ${websiteData}`);
    }
}


let student1 = new User("Aman", "abc@gmail.com");
let student2 = new User("Sujay", "pqr@gmail.com");


let admin1 = new Admin("Rohan", "admin@gmail.com");

student1.viewData(); 
student2.viewData(); 


admin1.editData("Updated website info"); 

student1.viewData();
student2.viewData(); 
