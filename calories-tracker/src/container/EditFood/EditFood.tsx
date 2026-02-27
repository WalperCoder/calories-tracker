import FoodForm from "../../components/FoodForm/FoodForm.tsx";
import axiosApi from "../../axiosApi.ts";
import {useCallback, useEffect, useState} from "react";
import {useDispatch} from "react-redux";
import {useParams} from "react-router-dom";
import {getFoodByID} from "../../features/foodNoteSlice.ts";

const EditFood = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const {id} = useParams();
    const dispatch = useDispatch();

    const fetchFoodByID = useCallback(async (id: string) => {
        const response = await axiosApi.get<IFoodMutation | null>(`/foods/${id}.json`);
        if (response.data) {
            const foodNote = {
                ...response.data
            };
            dispatch(getFoodByID(foodNote));
        } else {
            dispatch(getFoodByID(null));
        }
    }, [dispatch])

    useEffect(() => {
        if (id) {
            void fetchFoodByID(id)
        }
        return () => {
            dispatch(getFoodByID(null))
        }
    }, [id, dispatch, fetchFoodByID])

    const editFoods = async (foodNote: IFoodMutation) => {
        if (id) {
            try {
                setLoading(true);
                const data = {
                    ...foodNote,
                    kcal: Number(foodNote.kcal),
                }
                await axiosApi.put(`/foods/${id}.json`, data);
            } finally {
                setLoading(false);
            }
        }
    }

    return (
        <>
            <FoodForm onSubmitFood={editFoods} isLoading={loading}/>
        </>
    );
};

export default EditFood;