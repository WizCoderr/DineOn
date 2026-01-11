import React, { useEffect } from 'react'
import { View, Text } from 'react-native'
import LottieView from 'lottie-react-native';
import { useNavigation } from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function LoadingScreen({navigation,route}) {
  const dish = route.params;
    console.log(dish);
    navigation = useNavigation();
    useEffect(()=>{
        setTimeout(()=>{
            navigation.navigate('Payment',dish)
        },3500)
    },[])
  return (
    <View className="flex-1 items-center justify-center">
        <LottieView style={{width:wp(80), height:wp(80)}} source={require('../assets/x5y3qJ0D0w.json')} autoPlay loop />
    </View>
  )
}
