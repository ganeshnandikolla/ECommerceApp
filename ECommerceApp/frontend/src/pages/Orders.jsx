import React, {useEffect, useState} from "react";
import API from "../api/axios";


function Orders(){

    const [orders,setOrders] = useState([]);


    useEffect(()=>{

        getOrders();

    },[]);



    const getOrders = async()=>{

        try{

            const res = await API.get("/orders");

            setOrders(res.data);


        }catch(err){

            console.log(err);

        }

    }



    return (

        <div>

            <h1>My Orders</h1>


            {
                orders.map(order=>(

                    <div key={order._id}>

                        <h3>
                            Order ID: {order._id}
                        </h3>


                        <p>
                            Status: {order.status}
                        </p>


                        <p>
                            Total: ₹{order.totalAmount}
                        </p>


                        {
                            order.products.map(item=>(

                                <div key={item._id}>

                                    <p>
                                    Product:
                                    {item.productId.name}
                                    </p>


                                    <p>
                                    Quantity:
                                    {item.quantity}
                                    </p>


                                </div>

                            ))
                        }


                        <hr/>

                    </div>


                ))
            }


        </div>

    )

}


export default Orders;