import { View, Text, Image, TouchableOpacity } from 'react-native';
import Dots from '../components/Dots';

export default function PageThree({ navigation }) {
    return (
        <View className="flex-1 bg-white items-center justify-center p-6">
            <Image source={require('../assets/Onboarding_04.png')} className="w-72 h-72" resizeMode="contain" />
            <Text className="text-2xl font-bold text-gray-800 mt-10 text-center">free delievry options</Text>
            <Text className="text-gray-500 text-center mt-4 px-4">Get all your loved foods in one place</Text>  
            <Dots activeIndex={2} />
            <TouchableOpacity  className="bg-orange-500 w-full py-4 rounded-xl items-center" onPress={() => navigation.navigate('Login')}>
                <Text className="text-white font-bold text-lg">Get Started</Text>
            </TouchableOpacity>
    </View>
    );
}