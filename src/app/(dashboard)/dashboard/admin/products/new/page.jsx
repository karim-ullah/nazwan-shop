import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import {Button} from '../../../../../../components/ui/button'
import ProductForm from '../../../../../../components/dashboard/admin/product/ProductForm'

const NewProduct = () => {
  return (
    <div className="py-7">
      {/* Header */}
      <div>
        <Link href={'/dashboard/admin/products'}>
           <p className="flex items-center gap-1">
            <ArrowLeft size={16} /> Back to product
          </p>
        </Link>
        <div className="flex-between my-3">
            <div>
                <h4 className="h3-bold">Add product</h4>
                <p>Bring something new to your shop</p>
            </div>
            <div className="space-x-3">
                <Button variant={'outline'}>Discard</Button>
                <Button >Save prodcut</Button>
            </div>
        </div>
      </div>
      {/* Body */}
      <div>
        {/* General Information */}
        <ProductForm/>
        {/* Product Images */}
        <div></div>
        {/* price */}
        <div></div>
        {/* Inventory */}
      </div>
    </div>
  );
};

export default NewProduct;
