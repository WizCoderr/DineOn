import React, { useEffect } from 'react'
import { Alert, Text, View } from 'react-native'
import LottieView from 'lottie-react-native';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
import { useNavigation } from '@react-navigation/native';

export default function PaymentDoneScreen() {
    const navigation = useNavigation();
    useEffect(()=>{
        setTimeout(()=>{
            navigation.navigate('Track')
        },3500)
    },[])

  return (
    <View className="flex-1 items-center justify-center">
        <LottieView speed={0.3} style={{width:wp(40), height:wp(40)}} source={require('../assets/animations/check-mark.json')} autoPlay loop />
    </View>
  )
}
