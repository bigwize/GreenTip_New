import React, { Component } from 'react';
import { Platform, StyleSheet, View, Text, Image, TouchableOpacity, Alert, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import SplashScreen from 'react-native-splash-screen';

export default class Splash extends Component {
    static navigationOptions = {
        header: null,
    };

    constructor() {
        super();
        this.state = {
            isVisible: true,
        }
    }
    _retrieveData1 = async () => {
        try {
            const namemenu = await AsyncStorage.getItem('role_type');
            if (namemenu == '0') {
                this.props.navigation.push("Dashboard");
                console.log('hello', namemenu)
            } else if(namemenu == '2'){
                this.props.navigation.push("EndUserDashboard");
            } else if(namemenu == '1'){
                this.props.navigation.push("Expert_Dashboard");
            } else if(namemenu == '3'){
                this.props.navigation.push("MD_Dashboard");
            } else {
                this.props.navigation.push("Login");
                console.log('huy')
            }
            //alert(namemenu);
        } catch (e) {
            // alert('Failed to load name.')
        }
    };
    componentDidMount() {
        this._retrieveData1();
      //this.props.navigation.navigate("EndUserDashboard");
       setTimeout(function(){
            SplashScreen.hide();
     }, 1000);
    }

    render() {
        return (
            // <ScrollView>

            <View >

            </View>
        )
    }
}