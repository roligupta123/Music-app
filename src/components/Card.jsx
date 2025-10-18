import { songsData } from "../songs"
import { MdPlaylistAdd } from "react-icons/md"
import { GoHeart } from "react-icons/go"
import { useContext } from "react"
import { dataContext } from "../context/UserContext"
import { useDispatch, useSelector } from "react-redux"
import { MdOutlinePlaylistRemove } from "react-icons/md"
import { AddSong, removeSong } from "../redux/playListSlice"
import { AddLiked,RemoveLiked } from "../redux/likedSlice"
import { GoHeartFill } from "react-icons/go"
 
const Card = ({name,singer,image,songIndex})=>{
    let {playSong,index,setIndex} = useContext(dataContext)
    let dispatch = useDispatch()

    let gana = useSelector(state=>state.playlist)
    const songExistInPlayList = gana.find((song)=>(song.songIndex==songIndex))

    let likedSong = useSelector(state=>state.liked)
    const songExistInLiked = likedSong.find((song)=>(song.songIndex==songIndex))


    return(
        <>
            <div className="w-[90%] h-[70px] flex  md:h-[120px] bg-gray-800 rounded-lg md:p-[10px] p-[5px]
            justify-center items-center hover:bg-gray-600 transition-all">
                <div className="flex justify-start items-center gap-[20px] w-[70%] h-[100%] cursor-pointer"
                onClick={()=>{
                    setIndex(songIndex)
                    playSong()
                }}>
                    <div>
                        <img src={image} alt="" className="w-[60px] max-h-[60px] md:max-h-[100px]
                        rounded-lg md:w-[100px]"/>
                    </div>
                    <div className="text-[15px] md:text-[20px]">
                        <div className="text-white text-[1.1em] font-semibold text-center">{name}</div>
                        <div className="text-gray-400 text-[0.7em] font-semibold text-center">{singer}</div>
                    </div>
                </div>

                <div className="flex justify-center items-center gap-[20px] w-[20%] h-[100%] text-[15px] md:text-[20px]">
                    {!songExistInPlayList && (<div onClick={()=>{
                        dispatch(AddSong({name:name,image:image,singer:singer,songIndex:songIndex}))
                    }}>
                        <MdPlaylistAdd className="text-white text-[1.5em] cursor-pointer"/>
                    </div>)}

                    {songExistInPlayList && (<div onClick={()=>{
                        dispatch(removeSong(songIndex))
                    }}>
                        <MdOutlinePlaylistRemove className="text-white text-[1.5em] cursor-pointer"/>
                    </div>)}


                    
                    {!songExistInLiked && (<div onClick={()=>{
                        dispatch(AddLiked({name:name,image:image,singer:singer,songIndex:songIndex}))
                    }}>
                        <GoHeart className="text-white text-[1.5em] cursor-pointer"/>
                    </div>)}

                    {songExistInLiked && (<div onClick={()=>{
                        dispatch(RemoveLiked(songIndex))
                    }}>
                        <GoHeartFill className="text-white text-[1.4em] cursor-pointer"/>
                    </div>)}
                    
                    <div>
                        
                    </div>
                </div>
            </div>
        </>
    )
}

export default Card