import React, {useEffect,useState} from "react";
import API from "../api/axios";
import {useNavigate} from "react-router-dom";


function Cart(){

    const [cart,setCart] = useState([]);

    const navigate = useNavigate();


    useEffect(()=>{

        const data = JSON.parse(
            localStorage.getItem("cart")
        ) || [];


        setCart(data);

    },[]);



    const placeOrder = async()=>{

        try{


            const orderData = {

                products: cart.map(item=>({

                    productId:item.productId,
                    quantity:item.quantity

                })),


                totalAmount: cart.reduce(
                    (sum,item)=>
                    sum + item.price * item.quantity,
                    0
                )

            };


            await API.post(
                "/orders",
                orderData
            );


            alert("Order Placed Successfully");


            localStorage.removeItem("cart");


            navigate("/orders");


        }catch(err){

            console.log(err);

        }

    }




    return(

        <div>

            <h1>My Cart</h1>


            {
                cart.map(item=>(

                    <div key={item.productId}>

                        <h3>
                            {item.name}
                        </h3>


                        <p>
                            Price: ₹{item.price}
                        </p>


                        <p>
                            Quantity: {item.quantity}
                        </p>


                        <hr/>

                    </div>

                ))
            }


            <button onClick={placeOrder}>
                Place Order
            </button>


        </div>

    )

}


export default Cart;