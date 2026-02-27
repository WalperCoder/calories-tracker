import React, {useEffect} from "react";
import {Box, Button, CircularProgress, InputAdornment, MenuItem, TextField, Typography} from "@mui/material";
import { useState} from "react";
import {useSelector} from "react-redux";
import type {RootState} from "../../app/store.ts";

interface Props {
    isLoading?: boolean;
    onSubmitFood: (foodNote: IFoodMutation) => void;
    defaultForm?: IFoodMutation;
}
const selectTypeFood = ['Breakfast', 'Snack', 'Lunch', 'Dinner'];

const FoodForm:React.FC<Props> = ({onSubmitFood, isLoading=false}) => {
    const note = useSelector((state: RootState) => state.foodNotes.note);
    const [form, setForm] = useState<IFoodMutation>(note ?  note :{
        foodType: selectTypeFood[0],
        description: "",
        kcal: 0,
        date: '',
    })


    const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: name === 'kcal' ? Number(value) : value
        }));
    };

    useEffect(() => {
        if (note) {
            setForm(note);
        }
    }, [note]);

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmitFood({...form})
    }
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
            <Typography variant="h2" sx={{mb: 3, fontWeight: 'bold'}} >
                Add meal note
            </Typography>

            <form onSubmit={onSubmit}>
                <TextField
                select
                fullWidth
                label="Food type"
                name="foodType"
                required
                sx={{mb: 2}}
                onChange={onInputChange}
                value={form.foodType}>
                    {selectTypeFood.map((option) => (
                        <MenuItem key={option} value={option}>
                            {option}
                        </MenuItem>
                    ))}
                </TextField>

                <TextField
                    required
                fullWidth
                multiline
                rows={3}
                value={form.description}
                label="Description"
                name="description"
                onChange={onInputChange}/>

                <TextField
                fullWidth
                type="number"
                label="Calories"
                name="kcal"
                sx={{my: 2}}
                onChange={onInputChange}
                value={form.kcal}
                InputProps={{
                    endAdornment: <InputAdornment position="end">kcal</InputAdornment>
                }}
                inputProps={{ min: 1, step: 1 }}
                />

                <Button type="submit" color="primary" variant="contained">
                    Add
                    {isLoading && <CircularProgress />}
                </Button>
            </form>
        </Box>
    );
};

export default FoodForm;