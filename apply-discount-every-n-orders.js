class Cashier {
    constructor(n, discount, products, prices) {
        this.n = n;
        this.discount = discount;
        this.customerCount = 0;
        this.priceMap = new Map();

        for (let i = 0; i < products.length; i++) {
            this.priceMap.set(products[i], prices[i]);
        }
    }

    getBill(product, amount) {
        let total = 0;

        for (let i = 0; i < product.length; i++) {
            total += this.priceMap.get(product[i]) * amount[i];
        }

        this.customerCount++;

        if (this.customerCount % this.n === 0) {
            total *= (100 - this.discount) / 100;
        }

        return total;
    }
}

const cashier = new Cashier(
    3,
    50,
    [1, 2, 3, 4, 5, 6, 7],
    [100, 200, 300, 400, 300, 200, 100]
);

console.log(cashier.getBill([1, 2], [1, 2]));  //500
console.log(cashier.getBill([3, 7], [10, 10]));  //4000
console.log(cashier.getBill([1, 2, 3, 4, 5, 6, 7], [1, 1, 1, 1, 1, 1, 1]));  //800
