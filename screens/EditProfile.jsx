import { View, Text, TouchableOpacity,Image,TextInput,ScrollView } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import React, { useContext, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { theme } from 'context/ThemeContext';

export default function EditProfile() {
    const{isDark,setIsDark}=  useContext(theme)
    const[img,setImg]=useState("")
    async function changeProfile(){
        const gallery= await ImagePicker.launchImageLibraryAsync()
        setImg(gallery.assets[0].uri)

    }
    return (
    <ScrollView className={`flex-1 p-5 ${isDark ? "bg-black" : "bg-white"}`}>
        <View className="flex-row justify-end mb-4">
            <TouchableOpacity  onPress={() => setIsDark(!isDark)} className="w-12 h-12 rounded-full justify-center items-center" style={{ backgroundColor: isDark ? "#d9d9d6" : "#2c3e50" }}>
                <Feather name={isDark ? "sun" : "moon"} size={22} color={isDark ? "black" : "white"}/>
            </TouchableOpacity>
        </View>
            <View className="items-center mt-5 mb-10">
                <View className="relative">
                    <Image source={{ uri: img }} className="w-32 h-32 rounded-full bg-gray-200" />
                    <TouchableOpacity onPress={changeProfile}className="absolute bottom-0 right-0 bg-orange-500 p-2 rounded-full border-2 border-orange-500"style={{ elevation: 2 }}>
                        <Feather name="edit-2" size={18} color="white" />
                    </TouchableOpacity>
                </View>
            </View>
            <View className="mb-6">
                <Text className="text-gray-600 font-bold mb-2 tracking-widest text-xs">FULL NAME</Text>
                <TextInput placeholder="Enter your name" className="bg-blue-50/50 p-4 rounded-xl text-gray-700 font-semibold" />
            </View>
            <View className="mb-6">
                <Text className="text-gray-600 font-bold mb-2 tracking-widest text-xs">EMAIL</Text>
                <TextInput keyboardType="email-address" placeholder="Enter your email" className="bg-blue-50/50 p-4 rounded-xl text-gray-700 font-semibold"/>
            </View>
        </ScrollView>
    )
}