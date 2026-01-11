import React, { useCallback } from "react";
import { Image, ScrollView, Text, BackHandler,TouchableOpacity, View } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme";
import Option from "../components/option";

export default function DetailScreen({ navigation, route }) {
    const item = route.params;
    navigation = useNavigation();
    useFocusEffect(
      useCallback(() => {
        const onBackPress = () => {
          navigation.navigate("Home");
          return true;
        };
        BackHandler.addEventListener("hardwareBackPress", onBackPress);
  
        return () => {
          BackHandler.removeEventListener("hardwareBackPress", onBackPress);
        };
      }, [])
    );
  return (
    <View style={{flex:1}}>
        <SafeAreaView style={{alignItems:"center",
          backgroundColor: item.background,
          height: "20%",
          borderBottomRightRadius: 800,
          borderBottomLeftRadius: 800,}}>
            <Image style={{width:hp(20), height:hp(20), marginTop:hp(5)}} source={item.image}/>
        </SafeAreaView>
        <View style={{marginTop:hp(10), alignItems:"center"}} className="px-10 py-1">
        <Text style={{fontSize:hp(3), color:colors.text}}>{item.text1}</Text>
        <Text style={{fontSize: hp(4), textAlign:"center", fontWeight:"bold", color:colors.text}}>{item.text2}</Text>
      </View>
      {/* options */}
      <View className="py-5">
        <Option/>
      </View>

      {/* dish list */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingHorizontal:wp(2), marginTop:10}}>
        {
          item.dishes.map((dish, index)=>(
            <View key={index} style={{flexDirection:"row", alignItems:"center", marginVertical:20, paddingVertical:5, justifyContent:"space-between"}}>
              <Image style={{height:wp(20), width:wp(20)}} source={dish.image} />
              <View style={{gap:5}}>
                <Text style={{fontWeight:"bold", fontSize:wp(4)}}>{dish.title}</Text>
                <Text style={{width:wp(50), fontSize:wp(4)}}>{dish.description}</Text>
              </View>
              <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate("Order", dish)} style={{borderRadius:5}} className="px-5 py-2 bg-black"><Text style={{color:"white"}}>Buy</Text></TouchableOpacity>
            </View>
          ))
        }

      </ScrollView>
    </View>
  )
}
