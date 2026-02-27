import {Route, Routes} from "react-router-dom";
import AddFood from "./container/AddFood/AddFood.tsx";
import Home from "./container/Home/Home.tsx";
import EditFood from "./container/EditFood/EditFood.tsx";
import Header from "./components/Header/Header"; // Проверь путь

const App = () => {
    return (
        <>
            <Header />
            <main style={{ padding: '20px' }}>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/add-note" element={<AddFood/>}/>
                    <Route path="/:id/edit-note" element={<EditFood/>}/>
                    <Route path="*" element={<h1>Page not found</h1>}/>
                </Routes>
            </main>
        </>
    )
};

export default App
