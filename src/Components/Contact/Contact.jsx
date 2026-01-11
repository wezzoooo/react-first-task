import { useState } from "react";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";


export default function Contact() {

const [formData, setformData] = useState({
  userName: "",
  userAge: "",
  userEmail: "",
  userPassword: ""
});

const handelChange = (e)=> {setformData({
  ...formData , [e.target.name] : e.target.value
}); };





  return (
    <>
      <Navbar />
      <div className="contact">
        <div className="text-center">


          <div className=" mt-5 second-color">
            <p className="text-uppercase fw-bolder fs-1 pt-4 ">conatct section</p>
            <div className="text-center d-flex align-items-center justify-content-center mb-5">
              <div className="line me-3 bg-second-color"></div>
              <i className="fas fa-star "></i>
              <div className="line ms-3 bg-second-color"></div>
            </div>
          </div>


        </div>

        <form className="w-50 p-3 mx-auto mt-5 my-form">
          <div className="mb-3">
            <label htmlFor="userName" className={`form-label position-relative  ${formData.userName ? "label-top" : ""} ps-2`} >User Name :</label>
            <input type="text" className="form-control border-0 border-bottom shadow-none position-relative " id="userName" name="userName" placeholder="User Name" value={formData.userName} onChange={handelChange} />

          </div>
          <div className="mb-3">
            <label htmlFor="userAge" className={`form-label position-relative  ${formData.userAge ? "label-top" : ""} ps-2`} >User Age :</label>
            <input type="text" className="form-control border-0 border-bottom shadow-none position-relative " id="userAge" name="userAge" placeholder="User Age" value={formData.userAge} onChange={handelChange}/>

          </div>
          <div className="mb-3">
            <label htmlFor="userEmail" className={`form-label position-relative  ${formData.userEmail ? "label-top" : ""} ps-2`} >User Email :</label>
            <input type="email" className="form-control border-0 border-bottom shadow-none position-relative " id="userEmail" name="userEmail" placeholder="User Email" value={formData.userEmail} onChange={handelChange}/>

          </div>
          <div className="mb-3">
            <label htmlFor="userPassword" className={`form-label position-relative  ${formData.userPassword ? "label-top" : ""} ps-2`} >User Password :</label>
            <input type="password" className="form-control border-0 border-bottom shadow-none position-relative " id="userPassword" name="userPassword" placeholder="User Password" value={formData.userPassword} onChange={handelChange}/>

          </div>

          <button type="button" className=" main-color border-0 p-2 rounded-3 text-white">Send Message</button>
        </form>


      </div>
      <Footer />
    </>
  )
}
