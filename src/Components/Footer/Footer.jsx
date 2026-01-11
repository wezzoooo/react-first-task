

export default function Footer() {
  return (
    <>
      <div className="footer text-white">
        <div className="container  ">
          <div className="row">
            <div className="col-4 my-5">
              <div className="location text-center my-5">
                <h2>LOCATION</h2>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>
            <div className="col-4 my-5">
              <div className="around-tha-web text-center my-5">
                <h2>AROUND THE WEB</h2>
                <div className="icons">
                  <i className="fab fa-facebook icon mx-1"></i>
                  <i className="fab fa-twitter icon mx-1"></i>
                  <i className="fab fa-linkedin icon mx-1"></i>
                  <i className="fas fa-globe icon mx-1"></i>
                </div>
              </div>
            </div>
            <div className="col-4 my-5">
            <div className="about-freelancer text-center my-5">
              <h2>ABOUT FREELANCER</h2>
              <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
            </div>
          </div>
        </div>
        <div className="tail text-center p-2">
          <p className="pt-3">Copyright © Your Website 2021</p>
        </div>
      </div>

    </>
  )
}
