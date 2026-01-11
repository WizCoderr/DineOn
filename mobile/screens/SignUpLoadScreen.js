import React, { useContext, useEffect } from 'react'
import { View, Text } from 'react-native'
import LottieView from 'lottie-react-native';
import { useNavigation } from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { AuthContext } from '../context/AuthContext';

export default function SignUpLoadScreen() {
  const {getRestrorents} = useContext(AuthContext);
    const navigation = useNavigation();
    useEffect(()=>{
        getRestrorents();
        setTimeout(()=>{
          navigation.navigate('Home')
        },4000)
    },[])
  return (
    <View className="flex-1 items-center justify-center">
        <LottieView style={{width:wp(30), height:wp(30)}} source={require('../assets/Animation - 1713879699903.json')} autoPlay loop />
    </View>
  )
}
