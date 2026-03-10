import { Text,View,StatusBar,StyleSheet,TextInput,ScrollView,Image,TouchableOpacity,} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useContext, useEffect } from "react";
import { theme } from "context/ThemeContext";
export default function HomeScreen({navigation}) {
    const{isDark,setIsDark}=  useContext(theme)
    useEffect(()=>{
        navigation.preload('Meals')
    },[])
    return (
    <ScrollView
        style={{ paddingHorizontal: 18, backgroundColor:isDark? "white":"black" }}
        showsVerticalScrollIndicator={false}>
        <StatusBar backgroundColor="#d88e1e" barStyle={"dark-content"} />
        <View style={{  flexDirection: "row",justifyContent: "space-between",alignItems: "center",marginTop: 30, }}>
        <View style={[styles.iconsStyle, { backgroundColor: "#e3dfdf"  }]}>
            <Ionicons name="menu" color="#000000" size={24} />
        </View>
        <View>
            <Text style={styles.textOne}>DELIVER TO</Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <Text style={{ fontWeight: "bold",color:isDark? "black" :"white" }}>HALAL Lab Office</Text>
                <Ionicons name="caret-down" color="#000" size={20} />
            </View>
        </View>
        <TouchableOpacity onPress={()=>setIsDark(!isDark)} style={[styles.iconsStyle, { backgroundColor: isDark ? "#d9d9d6" : "#2c3e50" }]}>
                    <Ionicons 
                        name={isDark ? "sunny" : "moon"} 
                        color={isDark ? "black" : "white"} 
                        size={22} 
                    />
                </TouchableOpacity>
        <View style={[styles.iconsStyle, { backgroundColor: "black" }]}>
            <Ionicons name="bag-handle-outline" color="#fff" size={24} />
        </View>
        </View>
        <View style={{ paddingVertical: 20, flexDirection: "row" }}>
            <Text style={{ color:isDark? "black" :"white" }}>Hey HALAL,</Text>
            <Text style={{ fontWeight: "bold",color:isDark? "black" :"white" }}>Good Afternoon!</Text>
        </View>
        <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="gray" />
        <TextInput  placeholder="Search dishes, restaurants" style={styles.searchInput}/>
        </View>
        <View>
        <View
            style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 12,
            }}
        >
            <Text style={styles.categoryText}> All Categories</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={styles.categoryText}>See All </Text>
                <Ionicons name="chevron-forward" color="#848181" size={24} />
            </View>
        </View>
        <ScrollView horizontal>
            <View style={styles.category}>
            <Text style={{ fontWeight: "bold" }}>🔥 All</Text>
            </View>
            <View style={styles.category}>
            <Text>🌭 Hot Dog</Text>
            </View>
            <View style={styles.category}>
            <Text>🍔 Burger</Text>
            </View>
            <View style={styles.category}>
            <Text>🍕 Pizza</Text>
            </View>
            <View style={styles.category}>
            <Text>🧀 cheese</Text>
            </View>
        </ScrollView>
        </View>
        <View
        style={{flexDirection: "row",justifyContent: "space-between",alignItems: "center",marginTop: 12,}}>
        <Text style={styles.categoryText}> Open Restaurant</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity onPress={()=>{navigation.navigate('Meals')}}>
                <Text style={styles.categoryText}>See All </Text>
            </TouchableOpacity>
            <Ionicons name="chevron-forward" color="#848181" size={24} />
        </View>
        </View>
        <View>
        <Image   source={{ uri: "https://t4.ftcdn.net/jpg/05/13/64/69/360_F_513646998_waqkONTda7Nato7jR9Aw1gdHkG83Qsqp.jpg",}}style={styles.image}/>
        <Text style={[styles.textCat,{color:isDark? "black" :"white" }]}>Rose Garden Restaurant</Text>
        <Text style={[styles.textCat, { color:isDark? "#716e6e":"#d68b1b"  }]}>Burger-Chicken-Riche-Wings</Text>
        <View style={{flexDirection: "row",alignItems: "center",marginTop: 10,gap: 15,}}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="star-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>4.7</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="car-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>Free</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="time-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>20 Min</Text>
            </View>
        </View>
        </View>
        <View style={{ marginTop: 25 }}>
        <Image source={{  uri: "https://t3.ftcdn.net/jpg/00/52/30/24/240_F_52302491_UKE2P7dSdkK9WhCPfk7T4xD6Yu3Gc7dx.jpg",}} style={styles.image}/>
        <Text style={[styles.textCat,{color:isDark? "black" :"white" }]}>Stereo Restaurant</Text>
        <Text style={[styles.textCat, { color:isDark? "#716e6e":"#d68b1b" }]}> Burger-Chicken-Riche-Wing</Text>
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10, gap: 15,  }} >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="star-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>4.7</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="car-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>Free</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="time-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>20 Min</Text>
            </View>
        </View>
        </View>
        <View style={{ marginTop: 25 }}>
        <Image   source={{uri: "https://t4.ftcdn.net/jpg/05/13/64/69/360_F_513646998_waqkONTda7Nato7jR9Aw1gdHkG83Qsqp.jpg", }} style={styles.image}/>
        <Text style={[styles.textCat,{color:isDark? "black" :"white" }]}>Paradise Restaurant</Text>
        <Text style={[styles.textCat, { color:isDark? "#716e6e":"#d68b1b"  }]}>Burger-Chicken-Riche-Wings </Text>
        <View style={{  flexDirection: "row",  alignItems: "center",  marginTop: 10,  gap: 15,}}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="star-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>4.7</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="car-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>Free</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Ionicons name="time-outline" color="#fa9d22" size={26} />
            <Text style={{ fontWeight: "bold" }}>20 Min</Text>
            </View>
        </View>
        </View>
    </ScrollView>
    );
}
const styles = StyleSheet.create({
    iconsStyle: {
    width: 45,
    height: 45,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    },

    textOne: {
    color: "#d47808",
    fontSize: 18,
    fontWeight: "bold",
    },
    serachInput: {
    backgroundColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    },
    searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f3f3",
    paddingHorizontal: 10,
    borderRadius: 10,
    height: 45,
    },
    categoryText: {
    fontSize: 18,
    marginVertical: 15,
    },
    category: {
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 20,
    marginRight: 10,
    },
    image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    },
    textCat: {
    marginTop: 3,
    },
});
