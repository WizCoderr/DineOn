// In App.js in a new project

import React,{useState,useEffect} from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import HomeScreen from '../screens/HomeScreen'
import OnboardScreen from '../screens/OnboardScreen';
import SignUpScreen from '../screens/SignUpScreen';
import DetailScreen from '../screens/DetailScreen';
import OrderScreen from '../screens/OrderScreen';
import LoadingScreen from '../screens/LoadingScreen';
import PaymentScreen from '../screens/PaymentScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SignUpLoadScreen from '../screens/SignUpLoadScreen';
import PaymentDoneScreen from '../screens/PaymentDoneScreen';
import TrackScreen from '../screens/TrackScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WelcomeScreen2 from '../screens/WelcomeScreen2';

const Stack = createNativeStackNavigator();

function AppNavigation() {
  // const userItem = AsyncStorage.getItem('hide')
  // const [login, setLogin] = useState(false)
  // useEffect(()=>{
  //   checkLogin()
  // })
  // const checkLogin=()=>{
  //     if(userItem =='1') setLogin(true)
  //     else setLogin(false)
  // }
  
  // if(login){
  //   return (
  //     <NavigationContainer>
  //       <Stack.Navigator>
  //         <Stack.Screen name="Welcome" options={{animation:"slide_from_right", headerShown: false}} component={WelcomeScreen} />
  //         {/* <Stack.Screen name="Welcome2" options={{animation:"slide_from_right", headerShown: false}} component={WelcomeScreen2} /> */}
  //         <Stack.Screen name="Onboarding" options={{animation:"slide_from_right", headerShown: false}} component={OnboardScreen} />
  //         <Stack.Screen name="SignUp" options={{animation:"slide_from_right", headerShown: false}} component={SignUpScreen} />
  //         <Stack.Screen name="SLoading" options={{animation:"slide_from_right", headerShown: false}} component={SignUpLoadScreen} />
  //         <Stack.Screen name="Home" options={{animation:"slide_from_right", headerShown: false}} component={HomeScreen} />
  //         <Stack.Screen name="Detail" options={{animation:"slide_from_right", headerShown: false}} component={DetailScreen} />
  //         <Stack.Screen name="Order" options={{animation:"slide_from_bottom", headerShown: false}} component={OrderScreen} />
  //         <Stack.Screen name="Loading" options={{animation:"slide_from_right", headerShown: false}} component={LoadingScreen} />
  //         <Stack.Screen name="Payment" options={{animation:"slide_from_right", headerShown: false}} component={PaymentScreen} />
  //         <Stack.Screen name="PaymentDone" options={{animation:"slide_from_right", headerShown: false}} component={PaymentDoneScreen} />
  //         <Stack.Screen name="Track" options={{animation:"slide_from_right", headerShown: false}} component={TrackScreen} />
  //         <Stack.Screen name="Profile" options={{animation:"slide_from_left", headerShown: false}} component={ProfileScreen} />
  //       </Stack.Navigator>
  //     </NavigationContainer>
  //   );
  // }else{
  //   return (
  //     <NavigationContainer>
  //       <Stack.Navigator initialRouteName='Welcome2'>
  //         <Stack.Screen name="Welcome2" options={{animation:"slide_from_right", headerShown: false}} component={WelcomeScreen2} />
  //         {/* <Stack.Screen name="Onboarding" options={{animation:"slide_from_right", headerShown: false}} component={OnboardScreen} /> */}
  //         {/* <Stack.Screen name="SignUp" options={{animation:"slide_from_right", headerShown: false}} component={SignUpScreen} /> */}
  //         <Stack.Screen name="SLoading" options={{animation:"slide_from_right", headerShown: false}} component={SignUpLoadScreen} />
  //         <Stack.Screen name="Home" options={{animation:"slide_from_right", headerShown: false}} component={HomeScreen} />
  //         <Stack.Screen name="Detail" options={{animation:"slide_from_right", headerShown: false}} component={DetailScreen} />
  //         <Stack.Screen name="Order" options={{animation:"slide_from_bottom", headerShown: false}} component={OrderScreen} />
  //         <Stack.Screen name="Loading" options={{animation:"slide_from_right", headerShown: false}} component={LoadingScreen} />
  //         <Stack.Screen name="Payment" options={{animation:"slide_from_right", headerShown: false}} component={PaymentScreen} />
  //         <Stack.Screen name="PaymentDone" options={{animation:"slide_from_right", headerShown: false}} component={PaymentDoneScreen} />
  //         <Stack.Screen name="Track" options={{animation:"slide_from_right", headerShown: false}} component={TrackScreen} />
  //         <Stack.Screen name="Profile" options={{animation:"slide_from_left", headerShown: false}} component={ProfileScreen} />
  //       </Stack.Navigator>
  //     </NavigationContainer>
  //   );
  // }


  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Welcome" options={{animation:"slide_from_right", headerShown: false}} component={WelcomeScreen} />
        <Stack.Screen name="Onboarding" options={{animation:"slide_from_right", headerShown: false}} component={OnboardScreen} />
        <Stack.Screen name="SignUp" options={{animation:"slide_from_right", headerShown: false}} component={SignUpScreen} />
        <Stack.Screen name="SLoading" options={{animation:"slide_from_right", headerShown: false}} component={SignUpLoadScreen} />
        <Stack.Screen name="Home" options={{animation:"slide_from_right", headerShown: false}} component={HomeScreen} />
        <Stack.Screen name="Detail" options={{animation:"slide_from_right", headerShown: false}} component={DetailScreen} />
        <Stack.Screen name="Order" options={{animation:"slide_from_bottom", headerShown: false}} component={OrderScreen} />
        <Stack.Screen name="Loading" options={{animation:"slide_from_right", headerShown: false}} component={LoadingScreen} />
        <Stack.Screen name="Payment" options={{animation:"slide_from_right", headerShown: false}} component={PaymentScreen} />
        <Stack.Screen name="PaymentDone" options={{animation:"slide_from_right", headerShown: false}} component={PaymentDoneScreen} />
        <Stack.Screen name="Track" options={{animation:"slide_from_right", headerShown: false}} component={TrackScreen} />
        <Stack.Screen name="Profile" options={{animation:"slide_from_left", headerShown: false}} component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigation;