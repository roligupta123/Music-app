
import { createSlice } from "@reduxjs/toolkit";
import Playlist from "../pages/Playlist";

const playlistSlice = createSlice({
    name:"Playlist",
    initialState:[],
    reducers:{
        AddSong:(state,action)=>{
            // state.push(action.payload)
            let exist = state.find((song)=>song.songIndex==action.payload.songIndex)
            if(exist){
                return
            }
            else{
                state.push(action.payload)
            }
        },
        removeSong:(state,action)=>{
            return state.filter((song)=>(song.songIndex!==action.payload))
        }
    }
})

export const {AddSong,removeSong} = playlistSlice.actions
export default playlistSlice.reducer