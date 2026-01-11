import React, { useContext} from 'react'
import {BackHandler, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
  import * as Icon from "react-native-feather";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen() {
    const navigation = useNavigation();
    useFocusEffect(
        React.useCallback(() => {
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
    const {userInfo} = useContext(AuthContext);
  return (
    <View style={{flex:1}}>
        <SafeAreaView className="items-center" style={{height:hp(20), backgroundColor:"#ECE3DC"}}>
            <View style={{height:wp(25), width:wp(25), marginTop:hp(10), overflow:"hidden", borderColor:"white", borderWidth:2}} className="rounded-full bg-cyan-200">
                <Image style={{width:"100%", height:"100%"}} source={require("../assets/profile.png")}/>
            </View>
    </SafeAreaView>
    {/* name */}
    <View style={{marginTop:hp(10)}} className="items-center justify-center">
        <Text style={{fontSize:wp(8), fontWeight:"500"}}>{userInfo.data.user.name}</Text>
    </View>
    {/* gold */}
    <View className="items-center justify-center mt-2">
        <Image style={{width:wp(35), height:wp(5)}} source={require("../assets/gold.png")}/>
    </View>
    {/* main */}
    <ScrollView className="mt-5">
        <View className="py-2 flex-row items-center justify-between px-5">
            <Text style={{fontSize:wp(5)}}>Contact</Text>
            <Text style={{fontSize:wp(5)}}>xxxxx-xxxxx</Text>
        </View>

        <View className="py-2 flex-row items-center justify-between px-5">
            <Text style={{fontSize:wp(5)}}>Mail</Text>
            <Text style={{fontSize:wp(5)}}>{userInfo.data.user.email}</Text>
        </View>

        {/* options */}
        <View className="border-t-2 border-gray-300 mt-10 px-5">
            {/* dark mode */}
            <TouchableOpacity>
            <View className="py-5 border-b-2 border-gray-300 bg-cyan-00 flex-row items-center space-x-3">
                <Icon.Moon width={30} height={30} stroke="#000"/>
                <Text style={{fontSize:wp(5)}}>Dark Mode</Text>
            </View>
            </TouchableOpacity>
            {/* cards */}
            <TouchableOpacity>
            <View className="py-5 border-b-2 border-gray-300 bg-cyan-00 flex-row items-center space-x-3">
                <Icon.CreditCard width={30} height={30} stroke="#000"/>
                <Text style={{fontSize:wp(5)}}>Cards</Text>
            </View>
            </TouchableOpacity>
            {/* Settings */}
            <TouchableOpacity>
            <View className="py-5 border-b-2 border-gray-300 bg-cyan-00 flex-row items-center space-x-3">
                <Icon.Settings width={30} height={30} stroke="#000"/>
                <Text style={{fontSize:wp(5)}}>Settings</Text>
            </View>
            </TouchableOpacity>
            {/* about us */}
            <TouchableOpacity>
            <View className="py-5 border-b-2 border-gray-300 bg-cyan-00 flex-row items-center space-x-3">
                <Icon.Info width={30} height={30} stroke="#000"/>
                <Text style={{fontSize:wp(5)}}>Logout</Text>
            </View>
            </TouchableOpacity>
        </View>
        
    </ScrollView>
    </View>
  )
}
