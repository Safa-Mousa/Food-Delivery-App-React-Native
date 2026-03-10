import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function AddToCart() {
    const [cartMeals,setCartMeals] = useState([])
    async function getCartMeals(){
    const data = await AsyncStorage.getItem("cartMeals")
    if(data){
        setCartMeals(JSON.parse(data))
        }
    }
    useEffect(()=>{
        getCartMeals()
    },[])
    async function removeMeal(id){
    const filteredMeals = cartMeals.filter(
        item => item.idMeal !== id
    )
    setCartMeals(filteredMeals)
    await AsyncStorage.setItem("cartMeals", JSON.stringify(filteredMeals)
    )
    }
    async function increaseQuantity(id){
    const updatedMeals = cartMeals.map(item=>{
        if(item.idMeal === id){
            return {...item , quantity:item.quantity + 1}
        }
        return item
    })

    setCartMeals(updatedMeals)
    await AsyncStorage.setItem("cartMeals",JSON.stringify(updatedMeals))
    }
    async function decreaseQuantity(id){
    const updatedMeals = cartMeals.map(item=>{
        if(item.idMeal === id && item.quantity > 1){
            return {...item , quantity:item.quantity - 1}
        }
        return item
    })
    setCartMeals(updatedMeals)
    await AsyncStorage.setItem("cartMeals", JSON.stringify(updatedMeals))
    }
    return (

    <View className="flex-1 p-4 bg-white">
        <FlatList
            data={cartMeals}
            keyExtractor={(item)=>item.idMeal}
            renderItem={({item})=>(
            <View className="flex-row items-center mb-4 bg-gray-100 p-3 rounded-xl justify-between">
            <Image source={{uri:item.strMealThumb}} className="w-16 h-16 rounded-lg"/>
            <View className="flex-1 ml-3">
                <Text className="font-bold">{item.strMeal}</Text>
                <Text className="text-orange-600">{item.idMeal} $</Text>
                <View className="flex-row items-center mt-2">
                <TouchableOpacity onPress={()=>decreaseQuantity(item.idMeal)} className="bg-gray-200  p-1 rounded-full" >
                    <Entypo name="minus" size={24} color="black" />
                </TouchableOpacity>
                <Text className="mx-3 font-bold">{item.quantity}</Text>
                <TouchableOpacity onPress={()=>increaseQuantity(item.idMeal)} className="bg-gray-200 p-1 rounded-full">
                    <Entypo name="plus" size={24} color="black" />
                </TouchableOpacity>
                </View>
            </View>
            <TouchableOpacity onPress={()=>removeMeal(item.idMeal)}>
                <MaterialIcons name="cancel" size={24} color="black" />
            </TouchableOpacity>
            </View>

        )}
    /> 

    </View>
    )
}