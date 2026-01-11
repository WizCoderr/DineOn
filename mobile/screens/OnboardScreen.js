import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Onboarding from "react-native-onboarding-swiper";
import LottieView from 'lottie-react-native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { useNavigation } from "@react-navigation/native";

export default function OnboardScreen() {
    const doneButton = ({...props})=>{
        return(
            <TouchableOpacity activeOpacity={0.7} style={{paddingHorizontal: 50, paddingVertical: 20, backgroundColor: 'black', borderRadius: 50}} {...props}>
            <Text className="text-white">Sign Up</Text>
        </TouchableOpacity>
        )
    }
    const navigation = useNavigation();
    const handleDone = ()=>{
        navigation.navigate('SignUp');
    }
  return (
    <View className="flex-1 bg-white">
      <Onboarding 
      bottomBarHighlight={false}
      onDone={handleDone}
      onSkip={handleDone}
      DoneButtonComponent={doneButton}
       containerStyles={{paddingHorizontal: 15}}
        pages={[
          {
            backgroundColor: "#FAF6EB",
            image: (
              <LottieView autoPlay loop style={{width: hp(40), height: hp(40)}} source={require('../assets/Animation - 1708004723903.json')}></LottieView>
            ),
            title: <Text style={{fontSize: hp(4), fontWeight: '700'}} className="font-semibold py-2">Food At Your Door Step</Text>,
            subtitle: "We deliver the best food of your choice at time when you need!",
          },
          {
            backgroundColor: "#ECE3DC",
            image: (
                <LottieView autoPlay loop style={{width: hp(40), height: hp(40)}} source={require('../assets/Animation - 1708153766902.json')}></LottieView>
            ),
            title: <Text style={{fontSize: hp(4), fontWeight: '700'}} className="py-2">Easy ordering</Text>,
            subtitle: "Hungry? Let's make it easy. Browse menus, customize orders, and experience seamless ordering in just a few taps",
          },
          {
            backgroundColor: "#F2D3C1",
            image: (
                <LottieView autoPlay loop style={{width: hp(40), height: hp(40)}} source={require('../assets/Animation - 1708154844742.json')}></LottieView>
            ),
            title: <Text style={{fontSize: hp(4), fontWeight: '700'}} className="py-2">Welcome</Text>,
            subtitle: "Welcome to Dine On, where delicious meals are just a tap away!",
          },
        ]}
      />
    </View>
  );
}
