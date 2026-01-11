import React from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { videos } from '../constants'
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
  import * as Icon from "react-native-feather";

export default function Recipe() {
  return (
    <ScrollView style={{marginTop:10, overflow:"visible"}} horizontal showsHorizontalScrollIndicator={false}>
        {videos.map((video, index)=>(
            <View key={index} style={{padding:wp(2)}}>
                <View style={{width:wp(80), height:wp(50), padding:2}}>
                    <View style={{height:"100%", borderRadius:10, overflow:"hidden", position:"relative"}}>
                        <TouchableOpacity activeOpacity={0.4} style={{position:"absolute", zIndex:5, top:"40%", left:"45%"}}>
                        <Icon.PlayCircle width={50} height={50} fill="black" stroke="white" strokeWidth={1}/>
                        </TouchableOpacity>
                        <Image style={{width:"100%", height:"100%"}} source={video.image}/>
                    </View>
                </View>
            </View>
        ))}
    </ScrollView>
  )
}
