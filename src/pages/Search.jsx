import Navbar from "../components/Navbar"
import Player from "../components/player"
import { IoSearch } from "react-icons/io5"
import { songsData } from "../songs"
import  Card  from '../components/Card'
import { useEffect, useState } from "react"
const Search = () => {
  let [input , setInput] = useState("")
  let [newList,setNewList] = useState([])
  useEffect(()=>{
    let a =  songsData.filter((song)=>(song.name.toLowerCase().includes(input) || (song.singer.toLowerCase().
  includes(input)) || (song.singer.includes(input)) || (song.name.includes(input)) || 
  (song.singer.toUpperCase().includes(input)) || (song.name.toUpperCase().includes(input))))
    setNewList(a)
  },[input])
  return (
    <>
    <Navbar />
    <div className="w-[100%] h-[100vh] bg-black flex justify-start items-center pt-[20px] flex-col md:pt-[100px] gap-[30px]">
    <Player />
    <form action="" className="w-[90%] md:w-[60%] h-[60px] bg-gray-800 flex justify-center items-center
    gap-5 rounded-lg overflow-hidden p-[15px] md:p-0" onSubmit={(e)=>{
      e.preventDefault()
    }}>
      <IoSearch className="text-gray-200 text-[20px]"/>
      <input type="text" className="w-[90%] md:max-[70%] h-[60px] bg-gray-800 outline-none border-0 text-white
      p-[10px] text-[18px] "
      placeholder="Search Song...." onChange={(e)=>setInput(e.target.value)} value={input}/>
    </form>

    {input?<div className="w-[100%] h-[60%] md:h-[100%] flex flex-col justify-start p-[10px] items-center gap-5 overflow-auto">
      {newList.map((song)=>(
        <Card name={song.name} image={song.image} singer={song.singer} songIndex={song.id-1}/>
      ))}
    </div>:
    <div className="text-gray-600 text-[30px] font-semibold">Search Song</div>}

    
    </div>
    
    </>
  )
}

export default Search