import logo from '../assets/logo.png'
import { IoHomeOutline } from 'react-icons/io5';
import { IoMdTime } from 'react-icons/io';
import { ImStatsDots } from 'react-icons/im';
import MyNavBar from '../ui/MyNavBar';
const Navbar = () => {

    return (

        <div className='border-b border-solid border-b-[2px] border-[#e2e2e2]'>

        <div className='flex justify-between items-center container mx-auto p-2'>

            <div>
              
                <img src={logo} alt="" />
            </div>

            <div>

                <ul className='flex gap-4'>
                    <li>
                        <MyNavBar path={'/'} Name ={"Home"} Icon={<IoHomeOutline/>} />
                    </li>
                    <li>
                         <MyNavBar path={'/timeline'} Name ={"Timeline"} Icon={<IoMdTime /> } />
                    </li>

        
                    <li>

                         <MyNavBar path={'/stats'} Name ={"Stats"} Icon={<ImStatsDots /> } />
                    </li>
                </ul>

            </div>
          
        </div>
        </div>
    );
};

export default Navbar;