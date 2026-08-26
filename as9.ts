/* 

Assignment 9: Payroll System
Scenario:
You are designing a payroll system to calculate pay for different types of workers in a company. Some workers are paid hourly, while others earn a fixed monthly salary. Additionally, salaried workers are subject to tax deductions.
Task Specifications
1. Interface Taxable
Define an interface named Taxable.
Method Signature: applyTax(amount: number): number (Deducts tax from the given amount and returns the net amount after tax).
2. Abstract Class Worker
Properties:
public name: string
Constructor: Accepts and initializes name.
Abstract Method:
abstract calculatePay(): number (Returns the calculated gross pay).
Concrete Method:
getDetails(): string (Returns a formatted string: "Name: [name]").

Assignment 9: Payroll System
3. Subclass HourlyWorker (Extends Worker)
Properties:
private hourlyRate: number
private hoursWorked: number
Constructor: Passes name and id to the parent constructor, then initializes hourlyRate and hoursWorked.
Implementation: calculatePay() calculates pay using hourlyRate * hoursWorked.
4. Subclass SalariedWorker (Extends Worker and Implements Taxable)
Properties:
private monthlySalary: number
Constructor: Passes name and id to the parent constructor, then initializes monthlySalary.
Implementation:
calculatePay() returns monthlySalary.
applyTax(amount: number) applies a flat 10% tax rate (returns amount * 0.90).


*/

class Worker {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }

    abstract calculatePay(): number;

    getDetails(): string {
        return `Name: ${this.name}`;
    }
}

class HourlyWorker extends Worker {
    private hourlyRate: number;
    private hoursWorked: number;

    constructor(name: string, hourlyRate: number, hoursWorked: number) {
        super(name);
        this.hourlyRate = hourlyRate;
        this.hoursWorked = hoursWorked;
    }

    calculatePay(): number {
        return this.hourlyRate * this.hoursWorked;
    }
}

class SalariedWorker extends Worker implements Taxable {
    private monthlySalary: number;

    constructor(name: string, monthlySalary: number) {
        super(name);
        this.monthlySalary = monthlySalary;
    }

    calculatePay(): number {
        return this.monthlySalary;
    }

    applyTax(amount: number): number {
        return amount * 0.90; // Deducts 10% tax
    }
}

// Example usage:
const workers: Worker[] = [
    new HourlyWorker("John Doe", 20, 40), // 20 per hour, 40 hours worked
    new SalariedWorker("Jane Smith", 3000) // Monthly salary of 3000
];

workers.forEach(worker => {
    console.log(worker.getDetails());
    const grossPay = worker.calculatePay();
    console.log(`Gross Pay: $${grossPay}`);
    
    if (worker instanceof SalariedWorker) {
        const netPay = worker.applyTax(grossPay);
        console.log(`Net Pay after Tax: $${netPay}`);
    }
});