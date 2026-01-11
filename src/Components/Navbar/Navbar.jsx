import { Link, NavLink } from "react-router";


export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top py-4 z-1">
        <div className="container">
          <NavLink className="navbar-brand text-white text-uppercase fw-bolder fs-2" to="/home">Start Framework </NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2  ">
              <li className="nav-item me-4">
                <NavLink className="nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2" aria-current="page" to="/about">About</NavLink>
              </li>
              <li className="nav-item me-4">
                <NavLink className="nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2" aria-current="page" to="/portfolio">Portfolio</NavLink>
              </li>
              <li className="nav-item me-4">
                <NavLink className="nav-link text-white text-uppercase fw-bold mt-3 mt-md-0 px-2" aria-current="page" to="/contact">Contact</NavLink>
              </li>
              
              </ul>
          </div>
        </div>
      </nav>

    </>
  )
}
