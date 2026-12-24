import { productsType } from "@/types";
import ShopPageLeft from "./shopPageLeft";
import ShopPageRight from "./shopPageRight";

const ShopPageBody = ({products}: {products: productsType}) => {
    return ( 
        <div className="grid grid-cols-1 md:grid-cols-[20%_80%] gap-5 my-10">
            <ShopPageLeft/>
            <ShopPageRight products = {products}/>
        </div>
     );
}
 
export default ShopPageBody;