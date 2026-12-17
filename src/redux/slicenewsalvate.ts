import { createSlice } from "@reduxjs/toolkit";
import type { NewsItem } from "../types";

const sliceNewsSalvate = createSlice({
    name:'salvate',
    initialState: [] as NewsItem[],
    reducers:{
        addSalvato: (state, action)=>{
            const aleredyExist = state.some(s=> s.id == action.payload.id)
            if(aleredyExist){
                return
            }
                state.push(action.payload)
        },
        elimina: (state,action)=>{
            return state.filter(s=> s.id !== action.payload.id)
        }
    }
})
export const { addSalvato, elimina } = sliceNewsSalvate.actions
export default sliceNewsSalvate.reducer