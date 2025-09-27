import {createContext, useContext, useState} from 'react'

const CartContext = createContext()

export function CartProvider({children}) {
   const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };


    return (
        <CartContext.Provider value = {{cart, addToCart}}> {/* These props are passed to {children} */}
            {children}; {/* The props from App.jsx populate children. See main.jsx */} 
        </CartContext.Provider>
    )
    
}

export function useCart() {
  return useContext(CartContext)
}

   //must handle the adding of a new product or increasing the quantity of an existing product..
//    const AddToCart = (product) => {
//     setCart( (prev) => { //previous state where the cart/object is either empty or has products.
//         //Use find to iterate over the array of product objects to find one matching the passed in product
//         const existing = prev.find((item) => item.id === product.id) //if product is not in prev, add it to cart, else (below) add 1 to quantity
    
//         if (existing) { //if true, a matching product was found. We map over the array of cart products and increase the quantity.
//             return prev.map((item) => 
//                 item.id === product.id ? {...item, qty: item.qty + 1} : item) //spread across existing products & return
//         }

//         //Else we have previous products, but no match.  
//         //Spread the previous product objects in the cart then add the new product object to the cart and set the quantity to 1.
//         return[...prev, {...product, qty: 1}]
//     })

//    }