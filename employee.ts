abstract class Employee {
    constructor(public name: string) {}
    abstract getBaseSalary(): number;
    showProfile(){
        console.log(`Name: ${this.name}`);
    }
}

class Programmer extends Employee {
    constructor(name: string, public exp: number) {
        super(name);
    }

    getBaseSalary(): number {
        return 25000;
    }
}

class Manager extends Employee {
    constructor(name: string, public exp: number) {
        super(name);
    }

    getBaseSalary(): number {
        return 50000;
    }
}

const employee: Employee[] = [new Programmer("Alice",5), new Manager("Bob", 10), new Programmer("Charlie", 3)];
employee.forEach(emp => {
    emp.showProfile();
    console.log(`ตำแหน่ง: ${emp.constructor.name}, เงินเดือนพื้นฐาน: ${emp.getBaseSalary()}`);
    const plus: number = emp.getBaseSalary() *0.1 * emp.exp;
    console.log(`เงินเดือนรวม: ${emp.getBaseSalary() + plus}`);
});