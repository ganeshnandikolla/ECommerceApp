import React from "react";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import AdminOrders from "./pages/AdminOrders";
import AdminProducts from "./pages/AdminProducts";
import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";

import Login from "./pages/Login";
import Orders from "./pages/Orders";


function App(){

return(

<BrowserRouter>

<Routes>


<Route 
path="/"
element={<Login/>}
/>


<Route
path="/orders"
element={<Orders/>}
/>

<Route
path="/products"
element={<Products/>}
/>
<Route
path="/cart"
element={<Cart/>}
/>

<Route
path="/admin/orders"
element={<AdminOrders/>}
/>
<Route 
path="/admin/products"
element={<AdminProducts/>}
/>

</Routes>


</BrowserRouter>

)

}


export default App;