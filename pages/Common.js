
import NetInfo from '@react-native-community/netinfo'
import React, { Component } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TextInput,
    Button,
    TouchableOpacity,
    TouchableHighlight,
    Image,
    ImageBackground,
    Alert,
    SafeAreaView
} from 'react-native';
import Constants from '../Constants';
export default class Common extends Component {
    constructor(props) {

        super(props);
        this.handleConnectivityChange = this.handleConnectivityChange.bind(this);
        // this.check_intra_add = this.check_intra_add.bind(this);
        //  this.check_intra_Re = this.check_intra_Re.bind(this);
       // connection_Status= " "

    }
    check_intra_add = () => {
        NetInfo.addEventListener(this.handleConnectivityChange);
    }

    check_intra_Re = () => {
        NetInfo.removeEventListener(this.handleConnectivityChange);
    }

    handleConnectivityChange = state => {
       // console.log("sss",state)
       // var netState = true;
        if (state.isConnected) {
         // Alert.alert('online');
       // netState = true;

            // this.setState({connection_Status: 'Online'});
        } else {
            Alert.alert('You are Offline');
           // netState = false;
            // this.setState({connection_Status: 'Offline'});
            
        }
       // return netState
    };

    render() {
        return null
    }
}