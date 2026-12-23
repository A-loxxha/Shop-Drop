import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gy-4 align-items-start">

          <div className="col-md-5">
            <Link href="#" className="footer-brand">Shop Drop</Link>
            <p className="footer-text mt-3 mb-0">
              Browse our collection of hig quality merch and find your style
            </p>
          </div>

          <div className="col-6 col-md-3 offset-md-1">
            <h6 className="footer-heading">Explore</h6>
            <ul className="list-unstyled mb-0">
              <li><Link to="/">Home</Link></li>
              <li><Link to="#">About</Link></li>
              <li><Link to="/browse">Browse</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h6 className="footer-heading">Connect</h6>
            <ul className="list-unstyled mb-0">
              <li><Link href="#">YouTube</Link></li>
              <li><Link href="#">Instagram</Link></li>
              <li><Link href="#">Facebook</Link></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom d-flex flex-column flex-sm-row justify-content-between gap-2">
          <span>&copy; {year} Shop Drop. All rights reserved.</span>
          <span>
            <Link href="#">Privacy</Link>
            <Link href="#" className="ms-3">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}