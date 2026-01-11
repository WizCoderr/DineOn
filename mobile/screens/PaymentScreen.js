import { CardField } from "@stripe/stripe-react-native";
import React,{useContext, useState} from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, BackHandler } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Icon from "react-native-feather";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { AuthContext } from "../context/AuthContext";

export default function PaymentScreen({route}) {
  const navigation = useNavigation();
  const {Payment} = useContext(AuthContext)
  const data = route.params;

  const pay=()=>{
    console.log(data*100);
    Payment(data*100)
    navigation.navigate("PaymentDone")
  }

  const [disabled, setDisabled] = useState(true)

  return (
    <SafeAreaView className="flex-1">
        <View className="space-y-5">
          <View className="py-2 px-3">
            <Text style={{fontSize:wp(10)}}>Payment</Text>
          </View>
        <View className="bg-green-0 items-center">
        <Image
          style={{ width: wp(60), height: wp(40) }}
          source={require("../assets/payment.png")}
        />
        </View>
        <View className="py-5 items-center px-3">
        <CardField
        placeholders={{number:"4242 4242 4242 4242"}}
          postalCodeEnabled={false}
          cardStyle={{
            borderRadius:10,
            cursorColor:"black",
          }}
          style={{
            height:50,
            width:wp(90),
          }}
          onCardChange={(cardDetails) => {
            cardDetails.complete ? setDisabled(false) : setDisabled(true);
          }}
        />
        </View>
        <View  className="py-2 bg-blue-0 items-end px-5">
        <TouchableOpacity
          disabled={disabled}
          onPress={() => {
            pay()
          }}
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingVertical: 15,
            paddingHorizontal: 35,
            backgroundColor: disabled ? "#ccc" : "#010101",
            borderRadius:50
          }}
        >
          <Text className="text-white">Pay</Text>
        </TouchableOpacity>
        </View>
        <View className="py-2 bg-red-0 border-t-2 border-gray-300">
          {/* option1 */}
          <TouchableOpacity onPress={()=>navigation.navigate('PaymentDone')}>
          <View className="flex-row px-5 justify-between items-center mt-5">
            <Text style={{fontSize:wp(5), fontWeight:"bold"}}>Cash on Delivery</Text>
            <Icon.ArrowRight width={30} height={30} stroke="#2a2a2a"/>
          </View>
          </TouchableOpacity>

        </View>
        </View>
    </SafeAreaView>
  );
}
