import { createContext, useEffect, useState } from "react";

import { products } from "../assets/assets";
import { toast } from "react-toastify";
import Product from "../pages/Product";
import { useNavigate } from "react-router-dom";

// 1️⃣ Create a context — this acts like a global storage box
//    You’ll share this with other components using useContext()
export const ShopContext = createContext();

// 2️⃣ Create a provider component — this wraps your app and provides data to all child components
const ShopContextProvider = (props) => {

  // These are the values we want to share with all components
  const currency = '$';
  const delivery_fee = 10;
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({})
  const navigate = useNavigate()

  const addToCart = async (itemId, size) => {

    if(!size){
      toast.error('Select product size');
      return;
    }

    let cartData = structuredClone(cartItems);

    if(cartData[itemId]){
      if(cartData[itemId][size]){
        cartData[itemId][size] +=1;
      }
      else {
        cartData[itemId][size] = 1;
      }
    }
    else{
      cartData[itemId]={}; // create product object
      cartData[itemId][size]=1;  // store size+qty
    }
     setCartItems(cartData);
     toast.success('Item added to cart');
    // cartItems/
    // ├── shirt001/
    // │     ├── M → 2
    // │     └── L → 1
    // └── shoe777/
    //       └── 8 → 1
   
  }
  // useEffect(()=>{
  //   console.log(cartItems);
  // }, [cartItems])

  const getCartCount = () => {
    let totalCount = 0;
    for(const items in cartItems){
      for(const item in cartItems[items]){
        try {
          if(cartItems[items][item]>0){
            totalCount+= cartItems[items][item];
            console.log("Product ID:", items);
            console.log("Size:", item);
             console.log("Qty:", quantity);
          }
        } catch (error) {
          
        }
      }
    }
    return totalCount;
  }

  const updateQuantity = async(itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;

    setCartItems(cartData)
  }

  const getCartAmount = ()=>{
      let totalAmount = 0;
      for(const items in cartItems){
        let itemInfo = products.find((product)=> product._id===items);
        for(const item in cartItems[items]){
          try {
            if(cartItems[items][item]>0){
              totalAmount += itemInfo.price * cartItems[items][item]
            }
          } catch (error) {
            
          }
        }
      }
      return totalAmount;
  }

  // 3️⃣ Combine all the data we want to share into one object
  const value = {
    products,       // product list (imported)
    currency,       // currency symbol
    delivery_fee,   // delivery fee
    search, setSearch, showSearch, setShowSearch,
    cartItems, addToCart,getCartCount,updateQuantity,
    getCartAmount,navigate,
  }

  // 4️⃣ Return the provider component
  //    - ShopContext.Provider makes `value` available to all child components
  //    - {props.children} means: render whatever is wrapped inside <ShopContextProvider>...</ShopContextProvider>
  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
}

export default ShopContextProvider;
