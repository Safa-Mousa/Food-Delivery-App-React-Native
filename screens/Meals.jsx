import { View,TextInput,FlatList,ActivityIndicator,TouchableOpacity,Text } from "react-native";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import MealCard from "../components/MealCard";
import Ionicons from "@expo/vector-icons/Ionicons";

import { theme } from "context/ThemeContext";

export default function Meals({navigation}) {

    const [meals, setMeals] = useState([]);
    const [filteredMeals, setFilteredMeals] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");

    const {isDark,setIsDark} = useContext(theme);

    async function fetchMeals() {
        try {
            setLoading(true);
            const res = await axios.get("https://www.themealdb.com/api/json/v1/1/search.php?f=c");

            setMeals(res.data.meals);
            setFilteredMeals(res.data.meals);

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = (text) => {
        setSearch(text);

        const filtered = meals.filter((meal) =>
            meal.strMeal.toLowerCase().includes(text.toLowerCase())
        );

        setFilteredMeals(filtered);
    };

    useEffect(() => {
        fetchMeals();
    }, []);

    return (

        <View className={`flex-1 p-4 ${isDark ? "bg-black" : "bg-gray-100"}`}>
            <View className="flex-row items-center mb-4">
            <View className={`flex-1 ${isDark ? "bg-gray-300" : "bg-white"} rounded-2xl px-4 py-2 mr-3`}>
            <TextInput placeholder="Search meals" placeholderTextColor={isDark ? "#555353" : "#898686"} value={search} onChangeText={handleSearch} className={`${isDark ? "text-white" : "text-black"}`}/>
            </View>
            <TouchableOpacity onPress={()=>setIsDark(!isDark)} className="w-12 h-12 rounded-full justify-center items-center" style={{ backgroundColor: isDark ? "#d9d9d6" : "#2c3e50" }}>
                <Ionicons name={isDark ? "sunny" : "moon"} color={isDark ? "black" : "white"}size={22}/>
            </TouchableOpacity>
        </View>

            <FlatList
                data={filteredMeals}
                renderItem={({ item }) => <MealCard meal={item} navigation={navigation} />}
                numColumns={2}
                columnWrapperStyle={{justifyContent: "space-between" }}
            />
            {loading && (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="orange" />
                </View>
            )}

        </View>
    )
}