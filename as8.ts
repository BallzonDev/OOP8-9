class Monster {
    name: string;
    health: number;

    constructor(name: string, health: number) {
        this.name = name;
        this.health = health;
    }

    damage(): void {
        console.log(`${this.name} attacks with basic damage!`);
    }
}

class FireMonster extends Monster {
    damage(): void {
        console.log(`${this.name} attacks with fire!`);
    }
}

class WaterMonster extends Monster {
    damage(): void {
        console.log(`${this.name} attacks with water!`);
    }
}

class GrassMonster extends Monster {
    damage(): void {
        console.log(`${this.name} attacks with grass!`);
    }
}

function battleArena(monsters: Monster[]): void {
    monsters.forEach(monster => {
        monster.damage();
    });
}

const monsters: Monster[] = [
    new FireMonster("Flamey", 100),
    new WaterMonster("Splashy", 120),
    new GrassMonster("Leafy", 80)
];

battleArena(monsters);