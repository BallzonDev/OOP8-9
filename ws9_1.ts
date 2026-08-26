/*

Workshop 9.1: Appliance Factory
Task:
Create an abstract class Appliance with a property brand and an abstract method turnOn().
Create subclasses WashingMachine and Refrigerator.
Provide unique logic for turnOn() in both.
Try to instantiate Appliance and observe the error.

*/

class Appliance {
    constructor(public brand: string) {}
    turnOn(): void {
        throw new Error("Method not implemented.");
    }
}

class WashingMachine extends Appliance {
    turnOn(): void {
        console.log(`${this.brand} Washing Machine is now running.`);
    }
}

class Refrigerator extends Appliance {
    turnOn(): void {
        console.log(`${this.brand} Refrigerator is now cooling.`);
    }
}

const washer = new WashingMachine("LG");
washer.turnOn();

const fridge = new Refrigerator("Samsung");
fridge.turnOn();