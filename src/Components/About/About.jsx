import Footer from "../Footer/Footer"
import Navbar from "../Navbar/Navbar"

export default function About() {
  return (
    <>
      <Navbar />
      <div className="about d-flex justify-content-center align-items-center text-white">
        <div className="text-center">
          <div className="mt-5">
            <p className="text-uppercase fw-bolder fs-1">about component</p>
            <div className="text-center d-flex align-items-center justify-content-center">
              <div className="line me-2 bg-white"></div>
              <i className="fas fa-star "></i>
              <div className="line ms-2 bg-white"></div>
            </div>
          </div>
          <div className="container text-start">
            <div className="row px-5">
              <div className="col-6 ps-md-5">
                <p className="mt-4">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>

              </div>

              <div className="col-6 pe-md-5">
                <p className="mt-4">Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
      <Footer />
    </>
  )
}
