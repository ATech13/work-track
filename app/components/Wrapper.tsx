import { ToastContainer } from "react-toastify"
import NavBar from "./NavBar"
import Footer from "./Footer"

interface WrapperProps {
    children: React.ReactNode
}

const Wrapper = ({ children }: WrapperProps) => {
    return (
        <div>
            <NavBar />
            <div className="px-5 md:px-[10%] mt-8 mb-10">
                <ToastContainer
                    position="top-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    pauseOnHover
                    draggable
                />
                <div className="w-full mb-40">
                    {children}
                </div>
                <Footer />
            </div>
        </div>
    )
}

export default Wrapper