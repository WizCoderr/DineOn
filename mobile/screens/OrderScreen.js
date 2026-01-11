import React, { useContext, useState } from "react";
import { Text, View, TouchableOpacity, Image, ScrollView } from "react-native";
import * as Icon from "react-native-feather";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { FontAwesome } from '@expo/vector-icons';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
import { colors } from "../theme";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../context/AuthContext";

export default function OrderScreen({ navgation, route }) {
  const navigation = useNavigation();
  const total = 60;
  const [count, setCount] = useState(1);
  const handleIncrement = () => {
    setCount(count + 1);
  };
  const handleDecrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };
  const dish = route.params;
  return (
    <SafeAreaView>
      <StatusBar />
      <View className="flex-row justify-center"><Text style={{fontSize:hp(5), color:colors.text, fontWeight:"bold"}}>Your Order</Text></View>
      <View className="px-3 py-2">
        <View className="flex-row justify-between items-center">
            <Image style={{width:wp(25), height:wp(25)}} source={dish.image}/>
            <View className=" p-2 flex-row items-center space-x-3">
            <TouchableOpacity onPress={()=>handleDecrement()}>
            <View style={{borderRadius:5, backgroundColor:"#ECE3DC"}} className="p-1 items-center justify-center">
            <Icon.Minus width={25} height={25} stroke="black"/>
            </View>
            </TouchableOpacity>
            <Text className=" text-black text-xl">{count}</Text>
            <TouchableOpacity onPress={()=>handleIncrement()}>
            <View style={{borderRadius:5, backgroundColor:"black"}} className="p-1 items-center justify-center">
            <Icon.Plus width={25} height={25} stroke="white"/>
            </View>
            </TouchableOpacity>
            </View>
        </View>
        <View className="py-2 bg-cyan-0 space-y-3">
        <Text style={{fontSize:wp(6)}}>{dish.title}</Text>
        <Text style={{fontSize:wp(4)}}>{dish.description}</Text>
        <Text style={{fontSize:wp(6), fontWeight:"bold"}}><FontAwesome name="rupee" size={20} color="black"/>{dish.price}</Text>
        </View>
      </View>
      {/* order list */}
      <ScrollView contentContainerStyle={{alignItems:"center", gap:hp(4)}}>
      <View className="py-2 px-3 items-center">
        <View style={{backgroundColor:"#ECE3DC", borderRadius:20}} className="py-5 px-3 space-y-5">
          <View style={{gap:wp(40)}} className="py-1 px-1 bg-red-0  flex-row items-center justify-between">
            <Text style={{fontSize:wp(5)}}>Sub Total:</Text>
            <Text style={{fontSize:wp(5)}}><FontAwesome name="rupee" size={18} color="black"/>{count * dish.price}</Text>
          </View>
          <View style={{gap:wp(40)}} className="py-1 px-1 bg-red-0  flex-row items-center justify-between">
            <Text style={{fontSize:wp(5)}}>Connivence Fee:</Text>
            <Text style={{fontSize:wp(5)}}><FontAwesome name="rupee" size={18} color="black"/>50</Text>
          </View>
          <View style={{gap:wp(40)}} className="py-1 px-1 bg-red-0 flex-row items-center justify-between">
            <Text style={{fontSize:wp(5)}}>Delivery Fee:</Text>
            <Text style={{fontSize:wp(5)}}><FontAwesome name="rupee" size={18} color="black"/>10</Text>
          </View>
          <View style={{gap:wp(40)}} className="px-1  flex-row justify-between">
            <Text style={{fontSize:wp(6), fontWeight:"bold"}}>Total:</Text>
            <Text style={{fontSize:wp(6), fontWeight:"bold"}}><FontAwesome name="rupee" size={20} color="black"/>{count * dish.price + total}</Text>
          </View>
        </View>
      </View>
      <TouchableOpacity activeOpacity={0.5} onPress={()=> navigation.navigate('Loading',count * dish.price + total)}>
      <View style={{borderRadius:50}} className="bg-black py-4 px-20">
        <Text style={{fontSize:wp(5)}} className="text-white">Place Order</Text>
      </View>
      </TouchableOpacity>
      </ScrollView>

    </SafeAreaView>
  )
}
