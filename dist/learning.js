"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//premetive
let shopName = "SuperMart";
let totalProduct = 150;
let isOpen = true;
let rating = null; // Explicitly set to null
let discount = undefined; // Explicitly set to undefined
// console.log(
//   `Total products: ${totalProduct}, Is the shop open? ${isOpen}, Rating: ${rating}, Discount: ${discount}`,
// );
//non-premetive
let products = ["Milk", "Bread", "Eggs"];
let prices = [40, 20, 10];
const productDetails = {
    name: "Milk",
    price: 40,
    quantity: 10,
};
//void function
function voidBhai() {
    console.log("This function does not return anything.");
}
// Function with return type
function calculateTotalPrice(price, quantity) {
    return price * quantity;
}
// console.log(calculateTotalPrice(40, 10));
// voidBhai();
// Function with rest parameters
function totalCart(...price) {
    return price.reduce((total, current) => total + current, 0);
}
// console.log(productDetails);
// console.log(`Total cart price: ${totalCart(40, 20, 10)}`);
// Object with nested properties
const buyer = {
    nameBuyer: "John Doe",
    age: 30,
    isMember: true,
    purchaseHistory: ["Milk", "Bread"],
};
// Destructuring the buyer object
const { nameBuyer, age, isMember, purchaseHistory } = buyer;
// Using the type alias to create a product object
const item = {
    productName: "Bread",
    price: 20,
    address: {
        city: "New York",
        state: "NY",
    },
};
function processPayment(method) {
    console.log(`Processing payment using ${method}`);
}
const detailedProduct = {
    productName: "Eggs",
    price: 10,
    description: "Fresh eggs from local farm",
    stock: 50,
};
// console.log(detailedProduct);
//Ternary, Nullish Coalescing, Optional Chaining
const stock = 0;
// Ternary operator to check stock status
const Status = stock > 0 ? "In Stock" : "Out of Stock";
//Optional chanining
const sellerName = item?.address?.city || "Unknown Seller";
// Nullish coalescing operator to provide a default value
const discountPrice = item.price ?? 0;
//Nullable, Never, Unknown
let userInput;
function processUserInput(input) {
    // (userInput as string).toUpperCase(); // Type assertion to treat unknown as string
    if (typeof input === "string") {
        input.toUpperCase();
    }
}
function throwError(message) {
    throw new Error(message); // This function never returns a value
}
let apiData = "Rahim";
let userName = apiData.length; // Type assertion to treat unknown as string
const product1 = {
    productName: "Bananna",
    price: 40,
};
//Generic function
function identity(value) {
    return value;
}
const paracetamol = identity("Napa");
console.log(`Generic function output: ${paracetamol} type = (${typeof paracetamol})`);
const res = {
    success: true,
    data: ["Milk", "Bread", "Eggs"],
};
function getName(param) {
    return param?.name;
}
//keyof operator
function getProperty(obj, key) {
    return obj[key]; //obj[name] = value --> key er kan dhore value ke neya
}
//enum 
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Pending"] = 0] = "Pending";
    OrderStatus[OrderStatus["Shipped"] = 1] = "Shipped";
    OrderStatus[OrderStatus["Delivered"] = 2] = "Delivered";
})(OrderStatus || (OrderStatus = {}));
let orderStat = OrderStatus.Shipped;
const Statuss = {
    PENDING: "PENDING",
    SHIPPED: "SHIPPED",
}; //as const diye amra ei object ke readonly kore dichi, mane ei object er value change kora jabe na
const typebosiye = "PENDING"; //typebosiye er value hobe "PENDING" or "SHIPPED"
console.log(`Order status: ${orderStat}, Status check: ${typebosiye}`);
//# sourceMappingURL=learning.js.map