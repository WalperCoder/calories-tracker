import {useCallback, useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import {useDispatch, useSelector} from "react-redux";
import {deleteFoodNotesLoading, getFoodsNotes} from "../../features/foodNoteSlice.ts";
import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    CircularProgress,
    Grid,
    IconButton, Stack,
    Typography
} from "@mui/material";
import type {RootState} from "../../app/store.ts";
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit';
import {NavLink} from "react-router-dom";

const Home = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const deleteLoading = useSelector((state: RootState) => state.foodNotes.deleteLoading);
    const dispatch = useDispatch();
    const foodNotes = useSelector((state: RootState) => state.foodNotes.notes);
    const totalKcal = useSelector((state: RootState) => state.foodNotes.totalKcal);

    const deleteFoodNote = async (id: string, index: number) => {
        try {
            dispatch(deleteFoodNotesLoading(index))
            await axiosApi.delete(`/foods/${id}.json`)
            await fetchMealNotes();
        } finally {
            dispatch(deleteFoodNotesLoading(null))
        }
    }

    const fetchMealNotes = useCallback(async() => {
        try {
            setLoading(true);
            const response = await axiosApi.get<IFoodAPI | null>('/foods.json');
            const foodsObject = response.data

            if (foodsObject) {
                const foodsArray = Object.keys(foodsObject).map((foodId) => {
                    return {
                        ...foodsObject[foodId],
                        id: foodId
                    }
                });
                dispatch(getFoodsNotes(foodsArray));
            } else {
                dispatch(getFoodsNotes([]))
            }
        } finally {
            setLoading(false);
        }
    }, [dispatch])

    useEffect(() => {
        void fetchMealNotes();
    }, [fetchMealNotes])
    return (
        <>
            <div>
                <Grid container spacing={2} mb={4} >
                    <Grid size={11}>
                        <Typography variant="h4">Total calories: {totalKcal}</Typography>
                    </Grid>
                    <Grid size={1}>
                        <Button component={NavLink} to="/add-note"  sx={{
                            borderRadius: '20px',
                            background: 'linear-gradient(90deg, #2196F3 0%, #FFFFFF 100%)',
                            boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
                            color: 'black',
                            padding: '10px 10px',
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                            '&:hover': {
                                background: 'linear-gradient(45deg, #1976D2 30%, #FFFFFF 90%)',
                                transform: 'translateY(-3px)',
                            },
                        }}>add note</Button>
                    </Grid>
                </Grid>
            </div>
            <div>
                {loading && <CircularProgress />}
                {!loading && foodNotes.length > 0 && <>

                    {foodNotes.map((food, index) => (
                        <Card sx={{ minWidth: 275 , my: 2}} key={food.id}>
                            <CardContent>
                                <Stack direction="row" spacing={3}>
                                    <Box sx={{ flex: 10, p: 2 }}>
                                        <Typography sx={{ color: 'text.secondary', my: 5}}>{food.foodType}</Typography>
                                        <Typography gutterBottom sx={{ color: 'black', fontSize: 20 }}>
                                            {food.description}
                                        </Typography>
                                    </Box>
                                    <Box sx={{
                                        flex: 1,
                                        p: 2,
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        textAlign: 'center'
                                    }}>
                                        <Typography sx={{
                                            fontWeight: 700,
                                            color: '#1A2027',
                                            letterSpacing: '-0.02em',
                                            lineHeight: 1.2,
                                            textShadow: '0px 1px 2px rgba(0,0,0,0.1)',
                                        }}>
                                            Kcal: {food.kcal}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ flex: 1, p: 2 }}>
                                        <CardActions sx={{
                                            flexDirection: 'column',
                                            gap: 1,
                                            alignItems: 'center'
                                        }}>
                                            <IconButton size="large" component={NavLink} to={`/${food.id}/edit.note`}>
                                                <EditIcon color="primary"/>
                                            </IconButton>
                                            <IconButton disabled={deleteLoading.status} aria-label="delete" size="large" onClick={() => deleteFoodNote(food.id, index)}>
                                                <DeleteIcon fontSize="inherit"/>
                                                {deleteLoading.status && deleteLoading.index === index && (
                                                    <CircularProgress/>
                                                )}
                                            </IconButton>
                                        </CardActions>
                                    </Box>
                                </Stack>
                            </CardContent>
                        </Card>
                    ))}
                </>}
            </div>
        </>


    );
};

export default Home;