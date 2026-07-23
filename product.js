// Task 03: Product class
// Task 04: exported so main.js can import it as a module
export class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  withTax() {
    return this.price * 1.16;
  }
}