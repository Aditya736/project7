class Toyotacar {

     constructor(brand,mileage){
     console.log("creating new object");
     this.brand = brand;
     this.mileage = mileage;
     }

  start() {
    console.log("start");
  }

  stop() {
    console.log("stop");
  }
}

let fortuner = new Toyotacar("fortuner");
let lexus = new Toyotacar("Lexus");




