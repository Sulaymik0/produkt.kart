class Drink {
  #temperature;

  constructor(name, size, price, temperature) {
    if (new.target === Drink) {
      throw new Error("Нельзя создать экземпляр класса Drink");
    }

    this.name = name;
    this.size = size;
    this.price = price;
    this.#temperature = temperature;
  }

  getInfo() {
    console.log(`${this.name}, размер: ${this.size}, цена: ${this.price} ₽`);
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(temperature) {
    this.#temperature = temperature;
  }

  #prepare() {
    console.log(`${this.name} готовится...`);
  }

  serve() {
    this.#prepare();
    // побочное действие: при подаче температура немного падает
    this.setTemperature(this.#temperature - 3);
    console.log(`${this.name} подан, температура: ${this.#temperature}°C`);
  }
}

class HotChocolate extends Drink {
  constructor(name, size, price, temperature, cocoaType, cream) {
    super(name, size, price, temperature);

    this.cocoaType = cocoaType;
    this.cream = cream;
  }

  getInfo() {
    console.log(
      `${this.name}, ${this.size}, ${this.price} ₽, ` +
        `какао: ${this.cocoaType}, сливки: ${this.cream ? "да" : "нет"}`
    );
  }
}

class Juice extends Drink {
  constructor(name, size, price, temperature, fruit) {
    super(name, size, price, temperature);

    this.fruit = fruit;
  }

  getInfo() {
    console.log(
      `${this.name}, ${this.size}, ${this.price} ₽, ` +
        `фрукт: ${this.fruit}`
    );
  }
}

class Milkshake extends Drink {
  constructor(name, size, price, temperature, flavor, topping) {
    super(name, size, price, temperature);

    this.flavor = flavor;
    this.topping = topping;
  }

  getInfo() {
    console.log(
      `${this.name}, ${this.size}, ${this.price} ₽, ` +
        `вкус: ${this.flavor}, топпинг: ${this.topping}`
    );
  }
}

class Cafe {
  constructor(name, location) {
    this.name = name;
    this.location = location;
  }

  getInfo() {
    console.log(`Кафе: ${this.name}, местоположение: ${this.location}`);
  }

  orderDrink(drink) {
    console.log(`Заказ принят: ${drink.name}`);
    drink.serve();
    console.log(`Заказ выполнен: ${drink.name}`);
  }
}

const chocolate = new HotChocolate(
  "Горячий шоколад",
  "300 мл",
  300,
  75,
  "бельгийское",
  true
);

const juice = new Juice(
  "Апельсиновый фреш",
  "400 мл",
  280,
  8,
  "апельсин"
);

const milkshake = new Milkshake(
  "Милкшейк",
  "450 мл",
  320,
  6,
  "ваниль",
  "карамель"
);

const cafe = new Cafe(
  "Coffee House",
  "Актобе"
);

cafe.getInfo();
chocolate.getInfo();
juice.getInfo();
milkshake.getInfo();

console.log(`Температура шоколада: ${chocolate.getTemperature()}°C`);

chocolate.setTemperature(70);

console.log(`Новая температура шоколада: ${chocolate.getTemperature()}°C`);

cafe.orderDrink(chocolate);
cafe.orderDrink(juice);
cafe.orderDrink(milkshake);