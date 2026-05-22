import { FaPlus } from "react-icons/fa";
import useFriend from "./hooks/useFriends";
import FriendItem from "../ui/friendItem";









const Home = () => {

    
    const {friend} = useFriend();
    // console.log(friend);

    return (

        <div className="bg-[#F8FAFC]">




        <div className="container mx-auto pt-[80px] ">
<div className="flex justify-center container mx-auto items-center">
           
           <div className="space-y-5">
            <h1 className="font-bold text-5xl  flex justify-center items-center ">Friends to keep close in your life</h1>
            <p className=" ml-7 text-[#64748B] ">Your personal shelf of meaningful connections. Browse, tend, and nurture the
 relationships that matter most.</p>

<div className="flex justify-center">
         <button className="  bg-[#244D3F] text-white py-1 px-2 rounded-xs flex justify-center items-center gap-1"> <FaPlus /> Add a Friend</button>

</div>



</div>

           </div>


           <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4  gap-4 mt-20" >

            <div className="mx-auto shadow bg-[#FFFFFF] p-10 space-y-2">
                <h1 className="flex justify-center text-3xl font-bold">10</h1>
                <p className="text-xl">Total Friends</p>
            </div>

            
            <div className="mx-auto shadow bg-[#FFFFFF] p-10 space-y-2">
                <h1 className="flex justify-center text-3xl font-bold">03</h1>
                <p className="text-xl">On Track</p>
            </div>


            
            <div className="mx-auto shadow bg-[#FFFFFF] p-10 space-y-2">
                <h1 className="flex justify-center text-3xl font-bold">06</h1>
                <p className="">Need Attention</p>
            </div>



            
            <div className="mx-auto shadow bg-[#FFFFFF] p-10 space-y-2">
                <h1 className="flex justify-center text-3xl font-bold" >12</h1>
                <p>Interaction This <br /> Month </p>
            </div>




           </div>





        </div>


        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 container mx-auto mt-20 md:grid-cols-3">

            {
                friend.map(data=> <FriendItem key={data.id} data={data}/>)
            }




        </div>

        
        </div>

        
    );
};

export default Home;