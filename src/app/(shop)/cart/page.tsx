'use client'
import CartOrderSummary from "@/components/cartPage/cartOrderSummary";
import CartPageHeader from "@/components/cartPage/cartPageHeader";
import CartProductList from "@/components/cartPage/cartProductList";
import useCartStore from "@/stores/cartStore";
// import { cartItems } from "@/lib/products";

const CartPage = () => {

    const {cart} = useCartStore()
    const cartQty = cart.reduce((total, item) => total + item.quantity, 0)


    return ( 
        <div className="wrapper my-8 h-screen">
            <CartPageHeader cartQty={cartQty}/>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-10">
                <CartProductList cartItems={cart}/>
                <CartOrderSummary cartItems= {cart}/>
            </div>
        </div>
     );
}
 
export default CartPage;
