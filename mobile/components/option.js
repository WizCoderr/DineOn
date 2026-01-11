import React from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '../theme';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";

const icons = [
    {
      image: require("../assets/icon1.png"),
      text5: "Vegan",
    },
    {
      image: require("../assets/icon2.png"),
      text5: "Coffee",
    },
    {
      image: require("../assets/icon3.png"),
      text5: "Donuts",
    },
    {
      image: require("../assets/icon4.png"),
      text5: "Ice-Cream",
    },
    {
      image: require("../assets/icon5.png"),
      text5: "Breads",
    },
    {
      image: require("../assets/icon6.png"),
      text5: "Drinks",
    },
  ];

export default function Option() {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {icons.map((icon,index)=>(
            <View key={index} style={{paddingHorizontal:10}}>
                <TouchableOpacity>
                <View style={{backgroundColor:"white", paddingHorizontal:5, paddingVertical:2, flexDirection:"row", alignItems:"center", borderRadius:5, justifyContent:"space-between", gap:5}}>
                    <Image style={{width:wp(8), height:wp(8)}} source={icon.image}/>
                    <Text style={{color:colors.text, fontSize:wp(4)}}>{icon.text5}</Text>
                </View>
                </TouchableOpacity>
            </View>
        ))}
    </ScrollView>
  )
}
