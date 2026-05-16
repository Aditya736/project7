/* You are creating a website for your college . Create a class User with 2 properties , name & email. It also has a methos called viewData() that allows user to view website data.*/

let DATA = "secret information";

class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  viewData() {
    console.log(this.name + " is viewing data:");
    console.log("DATA =", DATA);
  }
}

class Admin extends User {
  constructor(name, email) {
    super(name, email);
  }

  editData() {
    DATA = "some new value";
  }
}

let student1 = new User("Shraddha", "abc@email.com");
let student2 = new User("Aditya", "def@email.com");

let admin1 = new Admin("Admin", "admin@email.com");

student1.viewData();
admin1.editData();
student1.viewData();
