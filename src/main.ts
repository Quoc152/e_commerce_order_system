import * as readlineSync from "readline-sync";

// ==========================
// 1️⃣ Factory Pattern - Product
// ==========================
abstract class Product {
  constructor(public name: string, public price: number) {}
  abstract getCategory(): string;
}

class Electronics extends Product {
  getCategory(): string {
    return "Electronics";
  }
}

class Clothes extends Product {
  getCategory(): string {
    return "Clothes";
  }
}

class Book extends Product {
  getCategory(): string {
    return "Book";
  }
}

class ProductFactory {
  static createProduct(type: string, name: string, price: number): Product {
    switch (type) {
      case "Electronics":
        return new Electronics(name, price);
      case "Clothes":
        return new Clothes(name, price);
      case "Book":
        return new Book(name, price);
      default:
        throw new Error("Invalid product type!");
    }
  }
}

// ==========================
// 2️⃣ Strategy Pattern - Payment
// ==========================
interface PaymentStrategy {
  pay(amount: number): void;
}

class CreditCardPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid $${amount} using Credit Card successfully!`);
  }
}

class PayPalPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid $${amount} using PayPal successfully!`);
  }
}

class BankTransferPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid $${amount} using Bank Transfer successfully!`);
  }
}

// ==========================
// 3️⃣ Facade Pattern - Order
// ==========================
class OrderSystem {
  placeOrder(product: Product, payment: PaymentStrategy): void {
    console.log(`\nProcessing order for: ${product.name} [${product.getCategory()}]`);
    payment.pay(product.price);
    console.log("✅ Order completed successfully!\n");
  }
}


const sampleProducts: Product[] = [
  ProductFactory.createProduct("Electronics", "Laptop Dell XPS", 1200),
  ProductFactory.createProduct("Electronics", "iPhone 15", 999),
  ProductFactory.createProduct("Clothes", "Uniqlo T-Shirt", 25),
  ProductFactory.createProduct("Clothes", "Levi's Jeans", 60),
  ProductFactory.createProduct("Book", "Clean Code", 45),
  ProductFactory.createProduct("Book", "Design Patterns", 55),
];


function main() {
  console.log("===== 🛒 E-Commerce Order System =====");

  const orderSystem = new OrderSystem();

  while (true) {
    console.log("\nAvailable products:");
    sampleProducts.forEach((p, index) => {
      console.log(`${index + 1}. ${p.name} - $${p.price} [${p.getCategory()}]`);
    });
    console.log("0. Exit");

    const choice = readlineSync.questionInt("Choose a product (enter number): ");
    if (choice === 0) {
      console.log("👋 Thank you for shopping!");
      break;
    }

    const selectedProduct = sampleProducts[choice - 1];
    if (!selectedProduct) {
      console.log("❌ Invalid selection, please try again!");
      continue;
    }

    console.log("\nSelect payment method:");
    console.log("1. Credit Card");
    console.log("2. PayPal");
    console.log("3. Bank Transfer");
    const payChoice = readlineSync.questionInt("> ");

    let payment: PaymentStrategy;
    switch (payChoice) {
      case 1:
        payment = new CreditCardPayment();
        break;
      case 2:
        payment = new PayPalPayment();
        break;
      case 3:
        payment = new BankTransferPayment();
        break;
      default:
        console.log("❌ Invalid payment method!");
        continue;
    }

    orderSystem.placeOrder(selectedProduct, payment);
  }
}

main();
