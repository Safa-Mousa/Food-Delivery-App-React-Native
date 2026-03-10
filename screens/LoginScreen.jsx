import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import Checkbox from "expo-checkbox";

import {

    Text,
    View,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    StatusBar
} from "react-native";
// import { useEffect } from 'react';

export default function LoginScreen({navigation}) {
    // useEffect(()=>{
    //     navigation.preload("HomeScreen")
    // },[])

    return(
    <View>
        <StatusBar  backgroundColor="#d88e1e" barStyle={"light-content"}/>
        <View style={styles.container}>
        <Text style={styles.textHeader1}>Log In</Text>
        <Text style={styles.textHeader2}>Please sign in to your existing account</Text>

        </View>
        <View style={styles.secondContainer}  >
        <Text style={styles.title}>Email</Text>
        <TextInput style={styles.typeInput} placeholder="safamousa@gmail.com" placeholderTextColor={"gray"}/>
        <Text style={styles.title}>Password</Text>
        <View style={styles.inputBox }>
            <TextInput  placeholder="Enter your password" placeholderTextColor={"gray"} secureTextEntry={true}/>
            <MaterialCommunityIcons name="eye" color="#5b5858" size={24} />

        </View>
        <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:20 }}>
            <View style={{flexDirection:"row",alignItems:"center",gap:10}}>
            <Checkbox value={false} color={"#5b5858"}/>
            <Text style={{color:"#5b5858"}}>Remember me</Text>
        </View>
        <TouchableOpacity ><Text style={styles.btnTouchable}>Forgot Password?</Text></TouchableOpacity>
        </View>
        <TouchableOpacity onPress={()=>navigation.navigate('Main')} style={styles.btnStyle}>
            <Text style={styles.btnText}>LOG IN</Text>
        </TouchableOpacity>
        <View style={styles.viewStyle}>
            <Text>Dont have an account?</Text>
            <TouchableOpacity ><Text style={styles.btnTouchable}>Sign Up</Text></TouchableOpacity>
        </View>
        <View style={[styles.viewStyle,{marginHorizontal:55,marginBottom:20}]}>
            <View style={[styles.viewIcon,{backgroundColor:"#3b5998"}]}>
            <Ionicons name="logo-facebook" color="white" size={30} />
            </View>
            <View style={[styles.viewIcon,{backgroundColor:"#1da1f2"}]}>
            <Ionicons name="logo-twitter" color="white" size={30} />
            </View>
            <View style={[styles.viewIcon,{backgroundColor:"#000"}]}>
            <Ionicons name="logo-apple" color="white" size={30} />
            </View>
        </View>
        </View>
    </View>
    )}
const styles=StyleSheet.create({
    container:{
    textAlign:"center",
    alignItems:"center",
    justifyContent:"center",
    backgroundColor:"black",
    paddingVertical:40,
    height:270
    },
    viewStyle:{
    flexDirection:"row",  
    alignItems:"center",
    gap:10,
    marginHorizontal:25,
    marginTop:30,
    },
    textHeader1:{
    fontSize:30,
    fontWeight:"bold",
    marginBottom:10,
    color:"white"
    },
    textHeader2:{
    fontSize:15,
    color:"gray",
    marginBottom:20,
    },
    typeInput:{
    backgroundColor:"#f5f4f4",
    borderRadius:10,
    padding:10,
    marginBottom:20,
},
    inputBox:{
    flexDirection:"row",
alignItems:"center",
justifyContent:"space-between",
backgroundColor:"#f5f4f4",
paddingHorizontal:10,
borderRadius:12,
height:45
},
    secondContainer:{
    borderTopLeftRadius:40,
    borderTopRightRadius:40,
    backgroundColor:"white",
    padding:20,
    marginTop:-40
    },
    title:{
    fontSize:15,
    fontWeight:"bold",
    marginBottom:10,
    },
    btnTouchable:{
    color:"#ef9425"

    },
    btnStyle:{
    backgroundColor:"#ef9425",
    padding:15,
    borderRadius:10,
    alignItems:"center",
    marginTop:20
    },
    btnText:{
    color:"white",
    fontWeight:"bold",
    },
    viewIcon:{
    width:60,
    height:60,
    borderRadius:60,
    alignItems:"center",
    justifyContent:"center",
    }
})