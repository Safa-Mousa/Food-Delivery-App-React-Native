import { View, TouchableOpacity } from 'react-native';

const Dots = ({ activeIndex, navigation }) => {
  const screens = ['PageOne', 'PageTwo', 'PageThree'];
  return (
    <View className="flex-row justify-center items-center my-6">
      {screens.map((screenName, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => navigation.navigate(screenName)}
          className={`h-2 rounded-full mx-1 ${
            activeIndex === index ? 'bg-orange-500 w-5' : 'bg-gray-300 w-2'
          }`}
        />
      ))}
    </View>
  );
};


export default Dots;