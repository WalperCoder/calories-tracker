import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

interface FoodNoteState {
    notes: IFood[];
    note: IFoodMutation | null;
    totalKcal: number;
    deleteLoading: {
        index: number | null;
        status: boolean;
    }
}

const initialState: FoodNoteState = {
    notes: [],
    note: null,
    totalKcal: 0,
    deleteLoading: {
        index: null,
        status: false,
    }
};

export const foodNoteSlice = createSlice({
    name: 'foodsNotes',
    initialState,
    reducers: {
        getFoodsNotes: (state, action: PayloadAction<IFood[]>) => {
            const foodNote = [...action.payload].sort((a, b) => {
                return new Date(b.date).getTime() - new Date(a.date).getTime()
            });
            state.totalKcal = foodNote.reduce((acc, food) => {
                acc += food.kcal;
                return acc;
            }, 0)


            state.notes = foodNote;
        },
        getFoodByID: (state, action: PayloadAction<IFoodMutation | null>) => {
            state.note = action.payload;
        },
        deleteFoodNotesLoading: (state, action: PayloadAction<number | null>) => {
            state.deleteLoading.index = action.payload;
            state.deleteLoading.status = action.payload !== null;
        },

    }
})


export const {getFoodsNotes, getFoodByID, deleteFoodNotesLoading} = foodNoteSlice.actions;
export const foodNoteReducer = foodNoteSlice.reducer;