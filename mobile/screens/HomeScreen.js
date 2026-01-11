import React, { useContext,useEffect,useState } from "react";
import {
  BackHandler,
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { colors } from "../theme";
import * as Icon from "react-native-feather";
import Restaurant from "../components/restaurant";
import { StatusBar } from "expo-status-bar";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import Recipe from "../components/Recipe";
import { AuthContext } from "../context/AuthContext";

export default function HomeScreen() {
  useEffect(()=>{
    const backAction = () => {
      Alert.alert("Hold On ","Are you sure you want to go back?",[
        {
          text: "Cancel",
          onPress: () => null,
          style: "cancel"
        },
        {text: "Yes", onPress: () => BackHandler.exitApp()}
      ])
      return true;
    }
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    )
    return () => backHandler.remove();
  },[])
  const {search} = useContext(AuthContext)
  const [searchData, setSearchData] = useState("")
  const navigation = useNavigation();
  return (
    <SafeAreaView
      style={{
        paddingHorizontal: 10,
        flex: 1,
      }}
    >
      <StatusBar />
      <View className="flex-row py-2 items-start justify-between">
        <View className="space-y-0">
          <Text
            style={{ fontSize: hp(6), fontWeight: 300, color: colors.text }}
          >
            Let's cook
          </Text>
          <Text
            style={{ fontSize: hp(6), fontWeight: "bold", color: colors.text }}
          >
            something delicious
          </Text>
        </View>
        <View className="p-1">
          <TouchableOpacity onPress={()=>navigation.navigate('Profile')} activeOpacity={0.5}>
            <Image
              style={{ height: hp(6), width: hp(10), borderRadius: 50 }}
              source={require("../assets/profile.png")}
            />
          </TouchableOpacity>
        </View>
      </View>
      {/* search */}
      <View className="py-2 flex-row">
        <View
          style={{ width: "100%", borderRadius: 100 }}
          className="border flex-row py-3 items-center justify-center"
        >
          <Icon.Search
            height={30}
            width={30}
            onPress={()=>{
              search(searchData)
            }}
            stroke="#0A0A0B"
            strokeWidth={1}
          />
          <TextInput
          value={searchData}
          onChangeText={(text)=>setSearchData(text)}
            style={{ fontSize: wp(4), padding: 2 }}
            placeholder="Search for 'Food'"
            placeholderTextColor="#0A0A0B"
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {/* offers */}
        <View className="flex-row py-2 mt-5">
          <View
            style={{
              backgroundColor: "#ECE3DC",
              paddingVertical: 30,
              paddingHorizontal: 15,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              borderRadius: 30,
            }}
          >
            <View className="space-y-3">
              <Text
                style={{
                  fontSize: hp(3),
                  fontWeight: "bold",
                  color: colors.text,
                }}
              >
                Weekly Tasty offers
              </Text>
              <Text
                style={{ fontSize: hp(2), color: colors.text, width: wp(60) }}
              >
                Lorem ipsum dolor sit amet consectetur. Nisi nascetur massa quam
                quam vitae. Donec risus.
              </Text>
            </View>
            <View>
              <Image
                style={{ width: hp(12), height: hp(12) }}
                source={require("../assets/Frame.png")}
              />
            </View>
          </View>
        </View>
        {/* Main */}
        <View className="py-2 mt-5  flex-row items-center justify-between">
          <View>
            <Text
              style={{
                color: colors.text,
                fontSize: hp(4),
                fontWeight: "bold",
              }}
            >
              BreakFast
            </Text>
            <Text style={{ color: colors.text, fontSize: hp(2) }}>
              Food for you and your family
            </Text>
          </View>
          <TouchableOpacity
            className="py-2 px-3"
            style={{ backgroundColor: "#B4DCA7", borderRadius: 5 }}
          >
            <Text style={{ fontSize: 13 }}>View All</Text>
          </TouchableOpacity>
        </View>
        <Restaurant />
        {/* recipe */}
        <View className="py-2 mt-10  flex-row items-center justify-between">
          <View>
            <Text
              style={{
                color: colors.text,
                fontSize: hp(4),
                fontWeight: "bold",
              }}
            >
            Live Recipes
            </Text>
            <Text style={{ color: colors.text, fontSize: hp(2) }}>
            Recipes by our community
            </Text>
          </View>
          <TouchableOpacity
            className="py-2 px-3"
            style={{ backgroundColor: "#B4DCA7", borderRadius: 5 }}
          >
            <Text style={{ fontSize: 13 }}>View All</Text>
          </TouchableOpacity>
        </View>
        <Recipe/>
      </ScrollView>
    </SafeAreaView>
  );
}
