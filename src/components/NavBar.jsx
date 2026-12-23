import { Link, NavLink } from "react-router-dom";

export default function NavBar(){
    return(
          <nav className="navbar navbar-expand-md">
            <div className="container">
            <Link className="navbar-brand" to="/" >Logo</Link>

            <button className="navbar-toggler" type="button"
                    data-bs-toggle="collapse" data-bs-target="#mainNav"
                    aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="mainNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/">Home</NavLink>
                    </li>
                </ul>
            </div>
            </div>
        </nav>
    )
}