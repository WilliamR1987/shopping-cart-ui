import ProductCard from './ProductCard';
//import { useContext } from 'react'  This is not wrong but no longer needed because of the custom hook in ProductContext @ line 41 
import { useProducts } from '../context/ProductContext' //imports the useProducts hook which simplified the code for exporting ProductContext

const ProductList = () => {
    const {products, loading, error} = useProducts()// useProducts replaced useContext(ProductContext) see notes above

    return (  
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
            {loading && <p>Loading...</p>}
            {error && <div className='error'> {error}</div>}
            {products.map((product) => (
                <ProductCard key={product.id}product={product}/>
            ))}
        </div>
    )
}
 
export default ProductList;

