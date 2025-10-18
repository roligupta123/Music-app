import { configureStore } from "@reduxjs/toolkit";
import  playlistSlice  from './playListSlice.js'
import likedSlice from './likedSlice.js'

export const store = configureStore({
    reducer:{
        playlist:playlistSlice,
        liked:likedSlice
    }
})