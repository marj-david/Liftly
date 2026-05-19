export class Membership {
    id: number;
    name: string;
    price: number;
    durationMonths: number;

    constructor(id: number, name: string, price: number, durationMonths: number) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.durationMonths = durationMonths;
    }
}

