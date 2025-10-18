
import { createSlice } from "@reduxjs/toolkit";
import Playlist from "../pages/Playlist";

const likedSlice = createSlice({
    name:"Playlist",
    initialState:[],
    reducers:{
        AddLiked:(state,action)=>{
            // state.push(action.payload)
            let exist = state.find((song)=>song.songIndex==action.payload.songIndex)
            if(exist){
                return
            }
            else{
                state.push(action.payload)
            }
        },
        RemoveLiked:(state,action)=>{
            return state.filter((song)=>(song.songIndex!==action.payload))
        }
    }
})

export const {AddLiked,RemoveLiked} = likedSlice.actions
export default likedSlice.reducer