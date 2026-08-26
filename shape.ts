class Shape {
    draw(): void {
        console.log("Drawing a shape");
    }
    area(): void{}
}

class Circle extends Shape {
    constructor(public radius: number) {
        super();
    }
    draw(): void {
        console.log(`วาดรูปวงกลมรัศมี ${this.radius}`);
    }
    area(): void {
        const area = Math.PI * Math.pow(this.radius, 2);
        console.log(`วงกลมรัศมี ${this.radius} มีพื้นที่: ${area}`);
    }
}
class Triangle extends Shape {
    constructor(public base: number, public height: number) {
        super();
    }
    draw(): void {
        console.log(`วาดรูปสามเหลี่ยมฐาน ${this.base} สูง ${this.height}`);
    }
    area(): void {
        const area = 0.5 * this.base * this.height;
        console.log(`สามเหลี่ยมฐาน ${this.base} สูง ${this.height} มีพื้นที่: ${area}`);
    }
}
const shapes: Shape[] = [new Shape(), new Circle(7), new Triangle(10, 5)];
shapes.forEach(shape => {
    shape.draw();
    shape.area();
});