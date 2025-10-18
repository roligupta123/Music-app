import { useSelector } from "react-redux"
import Navbar from "../components/Navbar"
import Player from "../components/player"
import Card from '../components/Card'


const Like = () => {
  let songs = useSelector(state=>state.liked)
  return (
     <>
    <Navbar />
    <div className="w-[100%] h-[100vh] bg-black flex justify-start items-center pt-[20px] flex-col md:pt-[100px] gap-[30px]">
      <Player />
      {!songs.length<1?<>
          <h1 className="text-white text-[20px] ">Liked Songs</h1>
      <div className="w-full h-[65%] md:h-[100%] flex flex-col justify-start items-center gap-[20px] overflow-auto">
        {songs.map((song)=>(
          <Card name={song.name} image={song.image} singer={song.singer} songIndex={song.songIndex}/>
        ))}
      </div>
        </>:
        <div className="text-gray-700 text-[30px] font-semibold">No Songs Liked</div>}
      
    </div>
    </>
  )
}

export default Like