import axios from 'axios';
import React, { useState, createContext } from 'react';
import { BASEURL } from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState({});
    const [restrorents, setRestorents] = useState({});
    const [loading, setLoading] = useState(false);
    const [otp, setOtp] = useState();
    const [searchDish, setSearchDish] = useState();

    const Payment = (ammount)=>{
        axios.post(`${BASEURL}/payments/intent`,{
            cost:ammount
        }).then((res)=>{
            console.log(`Payment Added to account ${res.data}`);
        }).catch((e)=> console.log(e))
    }
    const search = (querry) => {
        axios.post(`${BASEURL}/searchDish/seach`, {
            dish: querry
        }).then((res) => {
            console.log(res.data.data);
            setSearchDish(res.data.data)
        }).catch((e) => { console.log(e); })
    }
    const getRestrorents = () => {
        setLoading(true);
        axios.get(`${BASEURL}/restaurants/see`)
            .then((res) => {
                console.log(res.data.data);
                setRestorents(res.data.data)
                setLoading(false);

            }).catch((e) => { console.log(e); })
    }
    const sendOtp = (usermail) => {
        axios.post(`${BASEURL}/send/send-otp`, {
            mail: usermail,
        })
            .then((res) => {
                setOtp(res.data.data);
                console.log(res.data.data);
            })
            .catch((err) => {
                console.log(err);
            });
    };

    const register = async (name, email, password) => {
        try {
            await axios
                .post(`${BASEURL}/users/login`, {
                    name: name,
                    email: email,
                    password: password,
                })
                .then((res) => {
                    setUserInfo(res.data);
                    console.log(` Data from AuthProvider ${JSON.stringify(res.data)}`);
                    AsyncStorage.setItem('userInfo', JSON.stringify(res.data));
                })
                .catch((err) => {
                    console.log(err);
                });
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <AuthContext.Provider
            value={{ register, sendOtp, search,Payment, userInfo, getRestrorents, otp, loading, restrorents, searchDish }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
