import FoodForm from "../../components/FoodForm/FoodForm.tsx";
import axiosApi from "../../axiosApi.ts";
import {useNavigate} from "react-router-dom";
import {useState} from "react";

const AddFood = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(false);
    const addFoods = async (foodNote: IFoodMutation) => {
        try {
            setLoading(true);

            const data = {
                ...foodNote,
                date: new Date().toISOString(),
                kcal: Number(foodNote.kcal),
            };

            await axiosApi.post("/foods.json", data);

            navigate('/');
        } catch (e) {
            console.error("POST ERROR:", e);
            alert("Ошибка при сохранении");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <FoodForm onSubmitFood={addFoods} isLoading={loading} />
        </>
    );
};

export default AddFood;