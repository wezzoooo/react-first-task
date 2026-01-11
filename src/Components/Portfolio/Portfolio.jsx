import { useState } from "react";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";



export default function Portfolio({ img1, img2, img3 }) {

  const [selectedImg, setSelectedImg] = useState(null);

  const images = [img1, img2, img3, img1, img2, img3];


  return (
    <>
      <Navbar />
      <div className="portfolio ">
        <div className="text-center">
          <div className=" mt-5 second-color">
            <p className="text-uppercase fw-bolder fs-1 pt-4 ">portfolio component</p>
            <div className="text-center d-flex align-items-center justify-content-center mb-5">
              <div className="line me-3 bg-second-color"></div>
              <i className="fas fa-star "></i>
              <div className="line ms-3 bg-second-color"></div>
            </div>
          </div>
        </div>
        <div className="container mb-5">
          <div className="row g-5">

            {images.map((img, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="img rounded-3 overflow-hidden position-relative" onClick={()=>setSelectedImg(img)}>
                  <img src={img} alt="img" className=" w-100 rounded-3" />
                  <div className="layer position-absolute start-0 top-0 h-100 d-flex justify-content-center align-items-center w-100">
                    <i className="text-white fas fa-plus fa-6x"></i>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
        <div className={`z-3 position-fixed start-0 w-100 top-0 h-100 bg-primary bg-opacity-25 d-flex justify-content-center align-items-center ${selectedImg ? "" : "d-none"}`} onClick={() => setSelectedImg(null)} >
          
          <div onClick={(e)=> e.stopPropagation()}  className="img-box ">
            <img src={selectedImg} className="w-100 rounded-3 " />
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

