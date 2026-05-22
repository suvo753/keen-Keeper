import { useEffect, useState } from "react";

 const useFriend = () => {

    const [friend,setFriend] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=> {

        const fetchData  = async ()=> {

            const res = await fetch('/data.json');
            const data = await res.json();

            setTimeout(() => {

                setFriend(data)
                setLoading(false);


            }, 1000);



        
        
        }

        fetchData();


    },[])

    return {friend,loading}
};

export default useFriend;