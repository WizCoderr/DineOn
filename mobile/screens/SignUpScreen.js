import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React, { useContext, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Image, Text, TextInput } from 'react-native';
import { View } from 'react-native';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import OTPTextView from 'react-native-otp-textinput';
import { ScrollView } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import bcrypt from 'bcryptjs'
import { ToastAndroid } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
export default function SignUpScreen() {
    const navigation = useNavigation();
    // useStates

    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [otps, setotps] = useState();
    const [otpVerify, setotpVerify] = useState(false);

    const { register, userInfo, sendOtp , otp } = useContext(AuthContext);

    // functions
    const getOtp = (usermail) => {
        console.log(usermail);
        sendOtp(usermail);
        setotpVerify(!otpVerify);
    };

    const generateName = (email) => {
        if(email == 'ssayam200`@gmil.com') return "WizCoderr"
        let name = email.split('@')[0];
        console.log(name);
        return name;
    };

    const login = (email, password) => {
        const hashedOtp = bcrypt.compareSync(otps,otp);
        console.log(`hashed otp: ${hashedOtp}`);
        if(hashedOtp) {
            register(generateName(email), email, password);
            AsyncStorage.setItem('hide','1');
            navigation.navigate('SLoading');
        }else{
            console.log("Error ");
        }
    };

    return (
        <ScrollView focusable={true}>
            <StatusBar />
            {/* top image */}
            <View>
                <Image
                    source={require('../assets/top.png')}
                    style={{ width: hp(60), height: hp(32) }}
                />
            </View>
            {/* heading */}
            <View className="flex-row items-center justify-center">
                <View className="bg-cyan-0">
                    <Text
                        style={{
                            fontSize: hp(5),
                            fontWeight: 500,
                            color: '#1F1F1F',
                        }}
                    >
                        Login In
                    </Text>
                </View>
            </View>
            {/* form */}
            <View className="mt-2 py-2 px-5 bg-cyan-0 space-y-3">
                <View className="py-3 bg-red-0">
                    <TextInput
                        style={{
                            borderColor: '#CACACA',
                            borderWidth: 1,
                            borderRadius: 5,
                            fontSize: wp(4),
                        }}
                        className="px-3 py-3"
                        value={email}
                        placeholder="Enter your E-mail"
                        placeholderTextColor="#000"
                        onChangeText={(mail) => setEmail(mail)}
                    />
                </View>
                <View className="py-3 bg-red-0">
                    <TextInput
                        value={password}
                        style={{
                            borderColor: '#CACACA',
                            borderWidth: 1,
                            borderRadius: 5,
                            fontSize: wp(4),
                        }}
                        className="px-3 py-3"
                        placeholder="Enter Password"
                        placeholderTextColor="#000"
                        secureTextEntry
                        onChangeText={(pass) => setPassword(pass)}
                    />
                </View>
                {/* button */}
                <View className="mt-3 bg-red-0 py-5 bg-red-0 flex-row justify-center items-center">
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => {
                            getOtp(email);
                        }}
                        className="py-2 px-8 bg-black rounded-lg"
                    >
                        <Text
                            style={{ fontSize: wp(4) }}
                            className="text-white"
                        >
                            Get Otp
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
            {/* opt Verify */}
            {otpVerify ? (
                <View className="mt-1 py-2 px-5 bg-cyan-0 space-y-3">
                    <View className="py-3 bg-red-0">
                        <OTPTextView
                            defaultValue={otps}
                            inputCellLength={1}
                            containerStyle={{
                                justifyContent: 'space-between',
                                paddingVertical: hp(1),
                            }}
                            handleTextChange={(otp) => setotps(otp)}
                            autoFocus={true}
                            inputContainerStyles={{
                                borderColor: '#CACACA',
                                borderWidth: 1,
                                borderRadius: 5,
                                fontSize: wp(4),
                            }}
                            inputCount={4}
                            keyboardType="numeric"
                            textInputStyle={{
                                fontSize: wp(4),
                                color: '#000',
                                borderColor: '#010101',
                                borderWidth: 1,
                                borderBottomRightRadius: 10,
                                borderTopLeftRadius: 10,
                            }}
                        />
                    </View>
                    <View className="py-2 bg-red-0 flex-row justify-center items-center">
                        <TouchableOpacity
                            activeOpacity={0.8}
                            onPress={() => {
                                login(email, password);
                            }}
                            className="py-2 px-8 bg-black rounded-lg"
                        >
                            <Text
                                style={{ fontSize: wp(5) }}
                                className="text-white"
                            >
                                Login
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ) : (
                <View />
            )}
        </ScrollView>
    );
}
