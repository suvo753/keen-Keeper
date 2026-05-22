
import { NavLink } from "react-router";

const MyNavBar = ({path, Name,Icon}) => {
    return (
        <div>

            
                    <NavLink  className= {({isActive})=> `${isActive==true ? "flex justify-center items-center gap-1 bg-[#244D3F] text-white py-1 px-2 rounded-xs": "flex justify-center items-center gap-1  "}` }  to={path}> {Icon} {Name} </NavLink>
                   
            
        </div>
    );
};

export default MyNavBar;