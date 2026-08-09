import { ToastContainer } from "react-toastify"
import NavBar from "./NavBar"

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
                {children}
            </div>
        </div>
    )
}

export default Wrapper