import React from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { items } from '../constants'
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
import { useNavigation } from '@react-navigation/native';

export default function Restaurant() {
    const navigation = useNavigation();
  return (
    <ScrollView style={{marginTop:10}} horizontal showsHorizontalScrollIndicator={false}>
        {items.map((item, index)=>(
            <View key={index} style={{padding:wp(2)}}>
                <TouchableOpacity activeOpacity={0.5} onPress={()=>navigation.navigate('Detail', item)}>
                <View style={{backgroundColor: item.background, width:wp(38), height:wp(50), borderRadius:10}}>
                  <View style={{padding:1, paddingTop:10, alignItems:"center"}}>
                    <Image style={{width:wp(30),height:wp(30)}} source={item.image}/>
                  </View>
                  <View style={{ marginTop:2, paddingHorizontal:2, alignItems:"center", gap:4}}>
                    <Text style={{fontSize:wp(3.5)}}>{item.text1}</Text>
                    <Text style={{textAlign:"center", fontWeight:"bold", fontSize:wp(4)}}>{item.text2}</Text>
                  </View>
                </View>
                </TouchableOpacity>
            </View>
        ))}
    </ScrollView>
  )
}
