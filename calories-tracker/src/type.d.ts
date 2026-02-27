interface IFood {
    id: string;
    foodType: string;
    description: string;
    kcal: number;
    date: string;
}

interface IFoodMutation {
    foodType: string;
    description: string;
    kcal: number;
    date: string;
}

interface IFoodAPI {
    [key: string]: IFoodMutation;
}