class Vehicle {
  constructor(dimensions, brand, model, manufactureDate) {
    this.dimensions = dimensions;
    this.brand = brand;
    this.model = model;
    this.manufactureDate = manufactureDate;
  }

  getAge() {
    const currentYear = new Date().getFullYear();
    const manufactureYear = this.manufactureDate.getFullYear();
    return currentYear - manufactureYear;
  }

  getFullInfo() {
    return `Brand: ${this.brand},
     Model: ${this.model},
      Dimensions ${this.dimensions} ,
       Age: ${this.getAge()} years`;
  }
}

const car = new Vehicle(2, "brand1", "model1", new Date(2020, 20, 2)); //задать вопрос

console.log(car.getFullInfo());

class PassengerTransport extends Vehicle {
  constructor(
    dimensions,
    brand,
    model,
    manufactureDate,
    passengerLimit,
    passengerCount,
  ) {
    super(dimensions, brand, model, manufactureDate);

    this.passengerLimit = passengerLimit;
    this.passengerCount = passengerCount;
  }

  addPassenger() {
    if (this.passengerCount < this.passengerLimit) {
      this.passengerCount++;
      return true;
    } else {
      return false;
    }
  }

  getFullInfo() {
    return `Brand: ${this.brand},
     Model: ${this.model},
      Age: ${this.getAge()} years,
       Passenger limit: ${this.passengerLimit}`;
  }
}

const car1 = new PassengerTransport(
  3,
  "Toyota",
  "Corolla",
  new Date(2022, 20, 2),
  5,
  1,
);

console.log(car1.getFullInfo());
console.log(car1.addPassenger());
console.log("Количество людей", car1.passengerCount);
console.log(car1.addPassenger());
console.log(car1.addPassenger());
console.log(car1.addPassenger());
console.log(car1.addPassenger());
console.log("Количество людей", car1.passengerCount);
