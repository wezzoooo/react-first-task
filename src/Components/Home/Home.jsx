import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";


export default function Home({ img }) {
    return (
        <>
            <Navbar/>
                <div className="home d-flex justify-content-center align-items-center text-white">
                    <div className="text-center">
                        <img src={img} alt="avataar image" />
                        <div className="mt-5">
                            <p className="text-uppercase fw-bolder fs-1">start Framework</p>
                            <div className="star d-flex align-items-center">
                                <i className="fas fa-star "></i>
                            </div>
                            <p className="mt-4">Graphic Artist - Web Designer - Illustrator</p>
                        </div>
                    </div>
                </div>
            <Footer/>
        </>
    )
}
