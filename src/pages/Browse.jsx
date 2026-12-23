import { Link } from "react-router-dom";
import Fashion from "../assets/Fashioner.jpg"
// import { useEffect, useState } from "react";

// const [products, setProducts] = useState([])

// useEffect(()=>{
//     fetch("http://localhost:4000/products")
//     .then((response)=> response.json)
//     .then((data)=> setProducts(data))
// },[])

const products = [
    {id:"", title:"Blue Dress", description:"Unique, slick and debonare"},
    {id:"", title:"White Shirt", description:"Make a statement in white"},
    {id:"", title:"Pink Skirt", description:"A modest look for a great body"},
    {id:"", title:"Coool Inner", description:"soft and slick innerware"},
    {id:"", title:"Flex Jumper", description:"Carry a unique style"}]

export default function Browse(){
    return(
        <section className="item-card">
            <h1 className="heading">Browse our Latest products</h1>
            <div className="card-wrapper">
                {products.map((product)=>(        
                        <div className="card" key={product.id}>
                            <img src={Fashion} className="card-img-top" alt="Image"/>
                            <div className="card-body">
                                <h5 className="card-title">{product.title}</h5>
                                <p className="card-text">{product.description}</p>
                                <Link to="#" className="btn btn-secondary">Go somewhere</Link>
                            </div>
                        </div>
                ))}
            </div>

        </section>
    )
}