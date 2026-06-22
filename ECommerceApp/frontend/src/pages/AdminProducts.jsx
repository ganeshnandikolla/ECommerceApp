import React,{useEffect,useState} from "react";
import API from "../api/axios";


function AdminProducts(){

const [products,setProducts] = useState([]);

const [form,setForm] = useState({
name:"",
description:"",
price:"",
stock:""
});


useEffect(()=>{
loadProducts();
},[]);


const loadProducts = async()=>{

const res = await API.get("/admin/products");

setProducts(res.data);

};



const addProduct = async()=>{

await API.post("/admin/products",form);

loadProducts();

};



const deleteProduct = async(id)=>{

await API.delete(`/admin/products/${id}`);

loadProducts();

};



return (

<div>

<h1>Admin Products</h1>


<input
placeholder="Name"
onChange={(e)=>setForm({
...form,
name:e.target.value
})}
/>


<input
placeholder="Description"
onChange={(e)=>setForm({
...form,
description:e.target.value
})}
/>


<input
placeholder="Price"
onChange={(e)=>setForm({
...form,
price:e.target.value
})}
/>


<input
placeholder="Stock"
onChange={(e)=>setForm({
...form,
stock:e.target.value
})}
/>


<button onClick={addProduct}>
Add Product
</button>


<hr/>


{
products.map(product=>(

<div key={product._id}>

<h3>{product.name}</h3>

<p>
Price: ₹{product.price}
</p>

<p>
Stock: {product.stock}
</p>


<button
onClick={()=>deleteProduct(product._id)}
>
Delete
</button>

<hr/>

</div>

))
}


</div>

)

}


export default AdminProducts;