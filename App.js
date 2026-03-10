import './global.css';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer} from '@react-navigation/native';
import PageOne from './screens/PageOne';
import PageThree from './screens/PageThree';
import PageTwo from './screens/PageTwo';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import Meals from 'screens/Meals';
import MealsDetails from 'screens/MealsDetails';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AntDesign from '@expo/vector-icons/AntDesign';
import EditProfile from 'screens/EditProfile';
import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext.jsx';
import AddToCart from 'screens/AddToCart';
const Stack=createNativeStackNavigator();
const Bottom=createBottomTabNavigator();
function BottomTabs(){
  return(
    <Bottom.Navigator screenOptions={{
      tabBarLabelStyle:{fontSize:24,fontWeight:"bold"},
      tabBarShowLabel:false,
      tabBarActiveTintColor:"orange",
      tabBarInactiveTintColor:"black",
      tabBarStyle:{
        height:40,
      }
    }}>
      <Bottom.Screen name='HomeScreen' component={HomeScreen} options={{headerShown:false,  tabBarIcon:({color,size})=><AntDesign name="home" size={size} color={color} /> }}/>
      <Bottom.Screen name='Meals' component={Meals} options={{ headerShown:false,tabBarIcon:({color,size})=><AntDesign name="menu" size={size} color={color} /> }}/>
      <Bottom.Screen name='Edit Profile' component={EditProfile} options={{tabBarIcon:({color,size})=><AntDesign name="user" size={size} color={color} /> }}/>


    </Bottom.Navigator>
  )
};
export default function App() {
  const[isDark,setIsDark]=useState(false)
  return(
    <ThemeProvider value={{isDark,setIsDark}}>
      <SafeAreaView style={{ flex: 1 }}>
      <NavigationContainer>
      
      <Stack.Navigator screenOptions={{
        headerTintColor:"orange",
        animation:'slide_from_right',
        tabBarLabelStyle:{
          fontWeight:"bold"
        }
      }}>
        <Stack.Screen options={{headerShown:false}} name='PageOne' component={PageOne}/>
        <Stack.Screen options={{headerShown:false}}name='PageTwo' component={PageTwo}/>
        <Stack.Screen options={{headerShown:false}} name='PageThree' component={PageThree}/>
        <Stack.Screen options={{headerShown:false}} name="Main" component={BottomTabs}/>
        <Stack.Screen options={{headerShown:false}} name='Login'component={LoginScreen}/>
        <Stack.Screen options={{headerShown:false}} name="HomeScreen" component={HomeScreen}/>
        <Stack.Screen options={{headerShown:false}} name='Meals' component={Meals}/>
        <Stack.Screen  name='MealsDetails' component={MealsDetails}/>
        <Stack.Screen name='Add To Cart' component={AddToCart}/>
        

      </Stack.Navigator>
    </NavigationContainer>
    </SafeAreaView>
    </ThemeProvider>
  );
}
