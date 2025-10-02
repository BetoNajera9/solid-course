type Size = '' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

class Product {
  constructor(
    public name: string = '',
    public price: number = 0,
    public size: Size = ''
  ) { }

  isProductReady(): boolean {
    // No DRY
    // if (this.name.length <= 0)
    //   throw new Error('Unknown Product')
    // if (this.price <= 0)
    //   throw new Error('Unknown Price')
    // if (this.size.length <= 0)
    //   throw new Error('Unknown Size')

    for (const key in this) {
      switch (typeof this[key]) {
        case 'string':
          if ((<string><unknown>this[key]).length <= 0)
            throw new Error(`${key} is empty`)
          break;
        case 'number':
          if (this[key] <= 0)
            throw new Error(`${key} is zero or negative`)
          break;
        case 'boolean':
          if (this[key] === undefined)
            throw new Error(`${key} is unknown`)
          break;
        default:
          throw new Error(`${typeof this[key]} isn't supported`)
          break;
      }
    }

    return true
  }

  toString() {
    if (!this.isProductReady()) return

    return `${this.name} $${this.price} (${this.size})`
  }
}

(() => {
  const bluePants = new Product(
    'Blue Large Pants',
    0,
    'L'
  );

  console.log(bluePants.toString());
})();