'use client'
import { Button } from "@/components/ui/button";
import useCartStore from "@/stores/cartStore";
import { HeartIcon, ShoppingCart, UserIcon } from "lucide-react";
import Link from "next/link";

const UserFavCart = () => {
  const {cart} = useCartStore()
  const totalQty = cart.reduce((total, item) => total + item.quantity, 0)
  // console.log(cart)
    return ( 
        <div className="flex">
          <Button className={'hidden lg:block'} variant="ghost" size="lg">
            <Link href="/dashboard/admin">
              <UserIcon size={40} />
            </Link>
          </Button>
          <Button className={'hidden lg:block'}  variant="ghost" size="lg">
            <Link href="/favorites">
              <HeartIcon size={40} />
            </Link>
          </Button>
          <Button className={'relative'}  variant="ghost" size="lg">
            <Link href="/cart">
              <ShoppingCart size={40} />
            </Link>
            <span className={`${totalQty <=0 ? 'hidden' : 'block'} absolute bottom-6 left-8 w-3 h-3 rounded-full bg-primary text-xs p-2.5 flex items-center justify-center`}>{totalQty}</span>
          </Button>
        </div>
     );
}
 
export default UserFavCart;