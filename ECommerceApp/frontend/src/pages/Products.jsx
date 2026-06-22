import React, {useEffect, useState} from "react";
import API from "../api/axios";


function Products(){

    const [products,setProducts] = useState([]);


    useEffect(()=>{

        getProducts();

    },[]);



    const getProducts = async()=>{

        try{

            const res = await API.get("/products");

            setProducts(res.data);


        }catch(err){

            console.log(err);

        }

    }



    return(

        <div>

            <h1>Products</h1>


            {
                products.map(product=>(

                    <div key={product._id}>


                        <h2>
                            {product.name}
                        </h2>


                        <p>
                            {product.description}
                        </p>


                        <p>
                            Price: ₹{product.price}
                        </p>


                        <button onClick={()=>addToCart(product)}>
                            Add To Cart
                        </button>


                        <hr/>


                    </div>

                ))
            }


        </div>

    )

}
const addToCart = (product)=>{

    let cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];


    cart.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity:1
    });


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    alert("Added to cart");

}

export default Products;