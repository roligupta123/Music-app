import { TiHome } from 'react-icons/ti'
import { IoSearch } from 'react-icons/io5'
import { RiPlayList2Line } from 'react-icons/ri'
import { IoMdHeart } from 'react-icons/io'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-full h-[80px] bg-black fixed md:top-0 bottom-0 text-white flex justify-around md:justify-center 
    items-center gap-[50px] p-[20px] z-30 rounded-t-[30px]'>
        <Link to={'/'}>
            <TiHome className='w-[30px] h-[30px]'/>
        </Link>
        <Link to={'/search'}>
            <IoSearch className='w-[30px] h-[30px]'/>
        </Link>
        <Link to={'/playlist'}>
            <RiPlayList2Line className='w-[30px] h-[30px]'/>
        </Link>
        <Link to={'/like'}>
            <IoMdHeart className='w-[30px] h-[30px]'/>
        </Link>
        

    </div>
  )
}

export default Navbar