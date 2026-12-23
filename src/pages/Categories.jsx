import { Link } from "react-router-dom"
import Fashion from "../assets/Fashioner.jpg"

const categories = [
    {id:"", set:"Dresses", description:"Browse our sets of dresses"},
    {id:"", set:"Shirts", description:"Browse our sets of shirts"},
    {id:"", set:"Skirts", description:"Browse our sets of skirts"},
    {id:"", set:"Inners", description:"Browse our sets of inner-ware"},
    {id:"", set:"Jumpers", description:"Browse our sets of jumpers"}
]

export default function Categories(){
    return(
        <section className="item-card">
            <h1 className="heading">Categories</h1>
            <div className="card-wrapper">
                {categories.map((category)=>(
                    <div className="card" key={category.id}>
                        <img src={Fashion} alt="Image" />
                        <div className="card-body">
                            <h5 className="card-title">{category.set}</h5>
                            <p className="card-text">{category.description}</p>
                            <Link to="#" className="btn btn-secondary">Browse</Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}