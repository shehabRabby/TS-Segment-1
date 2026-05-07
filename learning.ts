//premetive
let shopName: string = "SuperMart";
let totalProduct: number = 150;
let isOpen: boolean = true;
let rating: null = null; // Explicitly set to null
let discount: undefined = undefined; // Explicitly set to undefined
// console.log(
//   `Total products: ${totalProduct}, Is the shop open? ${isOpen}, Rating: ${rating}, Discount: ${discount}`,
// );

//non-premetive
let products: string[] = ["Milk", "Bread", "Eggs"];
let prices: number[] = [40, 20, 10];

const productDetails: {
  name: string;
  price: number;
  quantity: number; // Required property
  discount?: number; // Optional property
} = {
  name: "Milk",
  price: 40,
  quantity: 10,
};

//void function
function voidBhai(): void {
  console.log("This function does not return anything.");
}

// Function with return type
function calculateTotalPrice(price: number, quantity: number): number {
  return price * quantity;
}

// console.log(calculateTotalPrice(40, 10));
// voidBhai();

// Function with rest parameters
function totalCart(...price: number[]): number {
  return price.reduce((total, current) => total + current, 0);
}

// console.log(productDetails);
// console.log(`Total cart price: ${totalCart(40, 20, 10)}`);

// Object with nested properties
const buyer: {
  nameBuyer: string;
  age: number;
  isMember: boolean;
  purchaseHistory: string[];
} = {
  nameBuyer: "John Doe",
  age: 30,
  isMember: true,
  purchaseHistory: ["Milk", "Bread"],
};

// Destructuring the buyer object
const { nameBuyer, age, isMember, purchaseHistory } = buyer;
// console.log(`Buyer Name: ${nameBuyer}, Age: ${age}, Is Member: ${isMember}, Purchase History: ${purchaseHistory.join(", ")}`);

// Type alias for a product
type TProduct = {
  productName: string;
  price: number;
  address: {
    city: string;
    state: string;
  };
};

// Using the type alias to create a product object
const item: TProduct = {
  productName: "Bread",
  price: 20,
  address: {
    city: "New York",
    state: "NY",
  },
};
// console.log(`Product Name: ${item.productName}, Price: ${item.price}, City: ${item.address.city}, State: ${item.address.state}`);

//union type for payment methods
type TPaymentMethod = "Credit Card" | "Debit Card" | "PayPal" | "Cash";
function processPayment(method: TPaymentMethod): void {
  console.log(`Processing payment using ${method}`);
}
// processPayment("Debit Card");

// Intersection type for a product with additional details
type TProductDetails = {
  productName: string;
  price: number;
};
type TProductWithDetails = TProductDetails & {
  description: string;
  stock: number;
};
const detailedProduct: TProductWithDetails = {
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

let userInput: unknown;
function processUserInput(input: unknown): void {
  // (userInput as string).toUpperCase(); // Type assertion to treat unknown as string
  if (typeof input === "string") {
    input.toUpperCase();
  }
}

function throwError(message: string): never {
  throw new Error(message); // This function never returns a value
}

let apiData: unknown = "Rahim";
let userName = (apiData as string).length; // Type assertion to treat unknown as string
// console.log(`User name length: ${userName}`);

// Interface for a product
interface IProduct {
  productName: string;
  price: number;
}

const product1: IProduct = {
  productName: "Bananna",
  price: 40,
};

//Generic function
function identity<T>(value: T): T {
  return value;
}

const paracetamol = identity("Napa");
// console.log(
//   `Generic function output: ${paracetamol} type = (${typeof paracetamol})`,
// );

//Generics with interface
interface IApiResponse<T> {
  success: boolean;
  data: T;
}

const res: IApiResponse<string[]> = {
  success: true,
  data: ["Milk", "Bread", "Eggs"],
};




//Constraints --> boundray bedhe deya
interface IPersona {
  name: string;
  address: string;
}
function getName<T extends IPersona>(param: T): string {
  return param?.name;
}


//keyof operator
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]; //obj[name] = value --> key er kan dhore value ke neya
}



//enum 
enum OrderStatus {
  Pending,
  Shipped, 
  Delivered,
}
let orderStat = OrderStatus.Shipped; 

const Statuss = {
PENDING: "PENDING",
SHIPPED: "SHIPPED",
}as const; //as const diye amra ei object ke readonly kore dichi, mane ei object er value change kora jabe na

type StatusCheck = typeof Statuss[keyof typeof Statuss]; //StatusCheck type hobe "PENDING" | "SHIPPED"
const typebosiye: StatusCheck = "PENDING"; //typebosiye er value hobe "PENDING" or "SHIPPED"
// console.log(`Order status: ${orderStat}, Status check: ${typebosiye}`);



//conditional types
type IsString<T> = T extends string ? "yes" : "no";
type Test1 = IsString<string>; // Test1 type hobe "yes"
type Test2 = IsString<number>; // Test2 type hobe "no"
// console.log(`Is string: ${Test1}, Is string: ${Test2}`); 


//mapped types
 type TReadOnly<T> ={
  readonly [P in keyof T]: T[P];
 }
 type TProductReadOnly = TReadOnly<TProduct>;


 type PartialProduct = Partial<TProduct>; // Partial type makes all properties optional
 type RequiredProduct = Required<PartialProduct>; // Required type makes all properties required
 type PickProduct = Pick<TProduct, "productName" | "price">; // Pick type selects specific properties
 type OmitProduct = Omit<TProduct, "address">; // Omit type excludes specific properties

