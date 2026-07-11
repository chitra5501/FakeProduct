import React, { useEffect, useState } from "react";
function Products(){
    const [products,setProducts]=useState([])
    const [loading,setLoading]=useState(true);
    
    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then((res)=>res.json())
        .then((data)=>{
            setProducts(data);
            setLoading(false);
        })
        .catch((err)=>{
            console.error(err);
        });
    },[]);
    if (loading) return <p style={{textAlign:"center"}}>Loding Products</p>
    
    return(
        <div>
            <div style={styles.div}>
            {products.map((product)=>{
                return (
                    <div key={product.id} style={{border: "1px solid #ddd", padding: "10px", margin: "10px"}}>
                        <img src={product.image} alt={product.title} />
                        <h4>{product.title.slice(0,40)}...</h4>
                        <p>${product.price}</p>
                    </div>
                );
            })}
        </div>
        </div>
        
    )
}
const styles={
    div:{
        height:"500px",
        width:"600px",
        border:"3px",
        borderRadius:"5px"
    }
}
export default Products