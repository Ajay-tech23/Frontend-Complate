import {configureStore, createSlice} from '@reduxjs/toolkit'



const counterSlice=createSlice({
  name:'counter',
  initialState:{counterval:0},
  reducers:{
    increment:(state,action)=>{
      state.counterval++;
    },
    decrement:(state,action)=>{
      state.counterval--;
    },
    add:(state,action)=>{
     state.counterval+=Number(action.payload.num);
    },
    sub:(state,action)=>{
     state.counterval-=Number(action.payload);
    }
  }
})



const counterStore=configureStore({reducer:{
  counter:counterSlice.reducer
}})

export const counterAction=counterSlice.actions;
export default counterStore