import { View, Text, Image, TouchableOpacity } from 'react-native';
import Dots from '../components/Dots';

export default function PageTwo({ navigation }) {
    return (
    <View className="flex-1 bg-white items-center justify-center p-6">
        <Image source={require('../assets/Onboarding_03.png')} className="w-72 h-72" resizeMode="contain" />
        <Text className="text-2xl font-bold text-gray-800 mt-10 text-center">Order from choosen chef</Text>
        <Text className="text-gray-500 text-center mt-4 px-4">Get all your loved foods in one place</Text> 
        <Dots activeIndex={1} />
        <TouchableOpacity 
        className="bg-orange-500 w-full py-4 rounded-xl items-center"
        onPress={() => navigation.navigate('PageThree')}>
        <Text className="text-white font-bold text-lg">NEXT</Text>
        </TouchableOpacity> 
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text className="text-gray-400 mt-5">Skip</Text>
        </TouchableOpacity>
    </View>
    );
}