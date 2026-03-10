import { View, Text,Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Entypo from '@expo/vector-icons/Entypo';
import AsyncStorage from '@react-native-async-storage/async-storage';
export default function MealCard({meal,navigation}) {
    async function cartToStorage(){
        const existingMeals = await AsyncStorage.getItem("cartMeals")
        let mealsArray = existingMeals ? JSON.parse(existingMeals) : []
        const existingIndex = mealsArray.findIndex(
        item => item.idMeal === meal.idMeal
        )
    if(existingIndex !== -1){
        mealsArray[existingIndex].quantity += 1
    }else{
        mealsArray.push({...meal , quantity:1})
    }
    await AsyncStorage.setItem("cartMeals", JSON.stringify(mealsArray))
    navigation.navigate("Add To Cart")
    }
    
    return (
        <View className="bg-gray-100 p-3 rounded-2xl w-[48%] mb-4 ">
            <Image source={{ uri: meal.strMealThumb }}className="w-full h-28 rounded-lg"/>
            <Text className="font-bold mt-2"> {meal.strMeal} </Text>
            <Text className="text-gray-500 text-sm"> {meal.strCategory}</Text>
            <View className="flex-row justify-between items-center mt-2">
                    <Text className="text-orange-600 font-bold"> {meal.idMeal} $ </Text>
                    <TouchableOpacity onPress={()=>{navigation.navigate('MealsDetails',{meal:meal})}} className="bg-orange-600 w-8 h-8 items-center justify-center rounded-full">
                        <Entypo name="plus" size={24} color="white" />
                    </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={cartToStorage} className="bg-gray-300 mt-3 py-2 rounded-xl flex-row items-center justify-center">
                <Entypo name="shopping-cart" size={18} color="black" />
                <Text className="text-black-500 font-bold ml-2">Add to Cart</Text>
            </TouchableOpacity>
        </View>
    )
}