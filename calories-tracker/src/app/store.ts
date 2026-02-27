import {configureStore} from "@reduxjs/toolkit";
import {foodNoteReducer} from "../features/foodNoteSlice.ts";

export const store = configureStore({
    reducer: {
        foodNotes: foodNoteReducer
    }
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;