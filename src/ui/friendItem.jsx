


const FriendItem = ({data}) => {
    
    console.log(data);

    return (
        <div>



            <div className="flex justify-center items-center  shadow bg-[#FFFFFF] p-5 rounded-2xl " >
                <div>
                    <div className="space-y-1">

                    <img src={data.picture} alt="" className="w-18 rounded-4xl mx-auto"  />
                    <h1 className="flex justify-center items-center">{data.name}</h1>
                    <p className="flex justify-center items-center">{data.days_since_contact}d age </p>
                        </div>

                    <div className="flex justify-between ">
                        {
                            data.tags.map((res)=> 
                                
                                <h1 className="bg-[#CBFADB] rounded-xl font-semibold text-[#244D3F] m-4 p-1 flex justify-between ">{res}</h1>)
                            }
                    </div>
                           { data.status == "active" ?  <h2 className= "flex justify-center items-center bg-[#244D3F] text-white rounded-2xl">{data.status}</h2>: <h1 className= " text-white flex justify-center items-center bg-rose-400 rounded-2xl">{data.status}</h1>}
                  
                </div>
            </div>

           
        

   

  
            
        </div>
    );
};

export default FriendItem;