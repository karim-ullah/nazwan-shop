import Panjabi1 from "@/assets/panjabi-1.png";
import Panajbi2 from "@/assets/panjabi-2.png";
import Panajbi3 from "@/assets/panjabi-3.png";
import Panajbi4 from "@/assets/panjabi-4.png";
import { cartItemsType, productsType } from "@/types";
export const products: productsType = [
  {
    id: 1,
    images: [Panjabi1.src],
    title: "Signature Ivory Panjabi",
    shortDesccription: "Premium cotton • Ivory",
    description: "A premium cotton Panjabi with a comfortable fit and elegant ivory color.",
    price: 499,
    colors: ["black", "red", "blue", "green"],
    sizes: ["M", "L", "XL", "XXL"],
    ratings: 5.00,
    category: "Panjabi",
    status: "active",
    stock: 1,
  },
  {
    id: 2,
    images: [Panajbi2.src],
    title: "Sage Classic Jubba",
    shortDesccription: "Soft-touch cotton • Sage",
    description: "A classic Jubba made with soft-touch cotton for everyday comfort.",
    price: 3200,
    colors: ["black", "red", "blue", "green"],
    sizes: ["M", "L", "XL", "XXL"],
    ratings: 4.7,
    category: "Jubba",
    status: "active",
    stock: 1,
  },
  {
    id: 3,
    images: [Panajbi3.src],
    title: "Embroidered Ivory Tupi",
    shortDesccription: "Hand-finished • Ivory",
    description: "An elegant ivory Tupi featuring detailed hand-finished embroidery.",
    price: 450,
    colors: ["black", "red", "blue", "green"],
    sizes: ["M", "L", "XL", "XXL"],
    ratings: 4.9,
    category: "Tupi",
    status: "active",
    stock: 1,
  },
  {
    id: 4,
    images: [Panajbi4.src],
    title: "Classic Leather Watch",
    shortDesccription: "Genuine leather • Walnut",
    description: "A timeless leather watch with a classic walnut-colored design.",
    price: 2800,
    colors: ["black", "red", "blue", "green"],
    sizes: ["M", "L", "XL", "XXL"],
    // ratings: 4.8,
    category: "Watch",
    status: "active",
    stock: 0,
  },
];



export const cartItems: cartItemsType = products.slice(0, 2).map((product) => ({
  ...product,
  quantity: 1,
  selectedSize: "M",
  selectedColor: "Black",
}));
