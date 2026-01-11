import React from "react";
import { BackHandler, Image, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Icon from "react-native-feather";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

export default function TrackScreen() {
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

  return (
    <View className="flex-1">
      <MapView
        className="flex-1"
        mapType="standard"
        initialRegion={{
          latitude: 31.648264,
          longitude: 74.879479,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          title="Restaurant"
          coordinate={{
            latitude: 31.648264,
            longitude: 74.879479,
          }}
        />
      </MapView>
      <View className="rounded-t-3xl -mt-12 bg-white relative">
        <View className="flex-row justify-between px-5 pt-10">
          <View>
            <Text className="text-lg text-black font-semibold">
              Estimated Arrival
            </Text>
            <Text className="text-3xl font-extrabold text-black">
              20-30 Minutes
            </Text>
            <Text className="mt-2 font-semibold text-black">
              Your Order is own its way
            </Text>
          </View>
        </View>
        <View
          style={{ backgroundColor: "#F2D3C1" }}
          className="p-2 flex-row justify-between items-center rounded-full my-5 mx-2"
        >
          <View className="p-1 rounded-full">
            <Image
              style={{ backgroundColor: "#F2D3C1" }}
              className="h-16 w-16 rounded-full"
              source={require("../assets/profile.png")}
            />
          </View>
          <View className="flex-1 ml-3">
            <Text className="text-lg font-bold text-black">Sayam Sharma</Text>
            <Text className="text-lg font-semibold text-black">Your Rider</Text>
          </View>
          <View className="flex-row items-center space-x-3 mr-3">
            <TouchableOpacity
              style={{ backgroundColor: "#F2D3C1" }}
              className="bg-white p-2 rounded-full"
            >
              <Icon.Phone fill="#F68566" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
