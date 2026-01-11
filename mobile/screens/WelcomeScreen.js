import { StatusBar } from 'expo-status-bar'
import React, { useEffect } from 'react'
import { View, Text, Image } from 'react-native'
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Animated, { useSharedValue, withSpring } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';


export default function WelcomeScreen() {
    const navigation = useNavigation();
    const ring1padding = useSharedValue(0);
    const ring2padding = useSharedValue(0);

    useEffect(()=>{
        ring1padding.value = 0;
        ring2padding.value = 0;
        setTimeout(()=> ring1padding.value = withSpring(ring1padding.value+hp(5)), 100);
        setTimeout(()=> ring2padding.value = withSpring(ring2padding.value+hp(5.5)), 300);

        setTimeout(()=> navigation.navigate('Onboarding'), 1500);
    },[])
    return(
        <View style={{backgroundColor: '#FAF6EB'}} className="flex-1 justify-center items-center space-y-10">
        <StatusBar style='dark'/>
        <Animated.View style={{backgroundColor: '#ECE3DC', padding: ring2padding}} className="rounded-full">
            <Animated.View style={{backgroundColor: '#F2D3C1', padding: ring1padding}} className="rounded-full">
                <Image style={{width: hp(20), height: hp(20)}} source={require('../assets/welcome.png')}/>
            </Animated.View>
        </Animated.View>
        {/* title */}
        <View className="flex items-center space-y-2">
            <Text style={{fontSize: hp(7), color: '#0A0A0B'}} className="font-bold tracking-widest">Dine On</Text>
            <Text style={{fontSize: hp(2), color: '#0A0A0B'}} className="font-medium tracking-widest">Bring Dish on the table</Text>
        </View>
        <View className="">
            <Image style={{height: hp(15), width: hp(15)}} source={require('../assets/leaf.png')}/>
        </View>
    </View>
    )
}
