import { Outlet } from "react-router";
import Navbar from "../Item/Navbar";


const RootLayout = () => {
    return (
        <div>
            <Navbar/>
            <Outlet></Outlet>
            <h1>Footer </h1>
            </div>
    );
};

export default RootLayout;