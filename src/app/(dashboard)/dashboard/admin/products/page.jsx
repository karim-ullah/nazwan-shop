import {getAllProducts} from '@/lib/actions/products/products'
const ProductsPage = async() => {
    const res = await getAllProducts()
    const products = res.data
    return ( 
        <div>
            {products.length}
        </div>
     );
}
 
export default ProductsPage;