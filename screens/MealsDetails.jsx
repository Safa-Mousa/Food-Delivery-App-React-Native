import { View, Text, Image, ScrollView } from 'react-native'
import React from 'react'

export default function MealsDetails({route}) {
    const meal = route.params?.meal
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]
        if (ingredient && ingredient.trim() !== "") {
            ingredients.push(ingredient)
        }
    }
    return (
    <ScrollView className="flex-1 bg-gray-100">
        <Image source={{ uri: meal.strMealThumb }} className="w-full h-72"/>
        <View className="bg-white mx-4 -mt-12 rounded-3xl p-6 shadow-lg">
        <Text className="text-2xl font-bold mb-4"> {meal.strMeal}</Text>
        <View className="flex-row justify-between mb-3">
            <Text className="text-gray-500">Category</Text>
            <Text className="font-semibold">{meal.strCategory}</Text>
        </View>
        <View className="flex-row justify-between mb-3">
            <Text className="text-gray-500">Area</Text>
            <Text className="font-semibold">{meal.strArea}</Text>
        </View>

        <View className="flex-row justify-between">
            <Text className="text-gray-500">Price</Text>
            <Text className="text-orange-600 font-bold text-lg">  {meal.idMeal} $</Text>
        </View>
        </View>
        <View className="bg-white mx-4 mt-4 rounded-3xl p-6 shadow-lg">
        <Text className="text-xl font-bold mb-4">Ingredients</Text>
        {ingredients.map((item, index) => (
            <Text key={index} className="text-gray-700 mb-2">  - {item} </Text>
        ))}
        </View>
    </ScrollView>
    )
}