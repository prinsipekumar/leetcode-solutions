class ProductOfNumbers {
    constructor() {
        this.prefix = [1];
    }

    add(num) {
        if (num === 0) {
            this.prefix = [1];
        } else {
            this.prefix.push(this.prefix[this.prefix.length - 1] * num);
        }
    }

    getProduct(k) {
        const n = this.prefix.length;

        if (k >= n) {
            return 0;
        }

        return this.prefix[n - 1] / this.prefix[n - 1 - k];
    }
}

const productOfNumbers = new ProductOfNumbers();

productOfNumbers.add(3);
productOfNumbers.add(0);
productOfNumbers.add(2);
productOfNumbers.add(5);
productOfNumbers.add(4);

console.log(productOfNumbers.getProduct(2)); // 20
console.log(productOfNumbers.getProduct(3)); // 40
console.log(productOfNumbers.getProduct(4)); // 0

productOfNumbers.add(8);

console.log(productOfNumbers.getProduct(2)); // 32
