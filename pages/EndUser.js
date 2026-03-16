import React, { Component } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    Button,
    TouchableOpacity,
    TouchableHighlight,
    Image,
    ImageBackground,
    Alert,
    Icon,
    StatusBar,
    ScrollView,
    tintColor,
    BackHandler,
    FlatList, ActivityIndicator
} from 'react-native';
// import {
//     Menu,
//     MenuProvider,
//     MenuOptions,
//     MenuOption,
//     MenuTrigger,
//   } from 'react-native-popup-menu';
import { Popover, PopoverContainer } from 'react-native-simple-popover';
import Modal from 'react-native-modal';
import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack';
import AsyncStorage from '@react-native-community/async-storage';
import { NavigationEvents } from "react-navigation";
import Spinner from 'react-native-loading-spinner-overlay';
import Constants from '../Constants';
export default class EndUser extends Component {


    static navigationOptions = ({ navigation }) => {
        return {
            title: 'End User Management',
            headerStyle: {
                backgroundColor: '#0ea457',
            },
            headerTintColor: '#FFFFFF',
            headerTitleAlign: 'center',

            headerTitleStyle: {
                fontSize: 20,

            },

            headerRight: (
                <View style={{ flexDirection: 'row' }}>
                    <View style={{ position: 'absolute', right: 10, alignSelf: 'flex-end', bottom: 15 }}>
                        <Image source={require('../imgs/inbox_icon.png')} style={{ marginRight: 10 }} />
                    </View>
                    <View style={{ position: 'absolute', right: 10, bottom: 20, alignSelf: 'flex-end', borderRadius: 15, backgroundColor: 'red', width: 18, height: 18 }}>
                        <Text style={{ color: '#FFFFFF', fontSize: 12, textAlign: 'center', fontWeight: 'bold' }}>6</Text>
                    </View>
                </View>
            )
        }
    }

    constructor(props) {
        super(props);
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.state = {
            isVisible: false, //state of modal default false
            isPopoverVisible: false,
            popoverPlacement: 'left',
            isModalVisible: false,
            isLoading: false,
            spinner: true,
            imgPath: '',
            query_item: '',
            enduser_i: '',
            id: '',
            DiscardReason: ''

        }

    }





    componentWillMount() {
        BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
    }

    handleBackButtonClick() {
        console.log("hello_props", this.props);
        this.props.navigation.goBack(null);
        // BackHandler.exitApp();
        return true;
    }









    render() {

        return (

            <View style={{ flex: 1 }}>

                <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />

                <PopoverContainer >
                    <View style={{ flex: 1 }}>
                        <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />
                        <View style={{ flex: 1, flexDirection: 'column', alignItems: 'center' }}>
                            <View style={{ flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
                                <Image source={{ uri:Constants.APIURL+'assets/uploads/users/72a65ac0c962328c5589de14a72b8b4e.jpg' }}
                                    style={{
                                        width: 40, height: 40, borderRadius: 150 / 2, marginTop: 10, marginLeft: 15
                                    }} />
                                <View style={{ flex: 1, flexDirection: 'column', height: '100%' }}>
                                    <Text style={{ color: 'white', fontSize: 15, color: '#3C3C3C', marginLeft: 10, marginRight: 5, marginTop: 10, paddingLeft: 5 }}> Monu Kumar </Text>
                                    

                                    <View style={{ flexDirection: 'row', flexWrap: 'wrap'}}>
                                        <Text style={{ color: 'white', fontSize: 14, color: '#ACABAB', marginLeft: 10, marginTop: 2, paddingLeft: 5 }}> monuk@triazinesoft.com</Text>
                                        <Image source={require('../imgs/dott.png')} style={{ borderRadius: 150 / 2}} />

                                        <TouchableOpacity onPress={() => { this.setState({ isPopoverVisible: !this.state.isPopoverVisible }) }}>
                                            <Image source={require('../imgs/dott.png')} style={{ borderRadius: 150 / 2 }} />
                                        </TouchableOpacity>
                                        <Text>
                                        </Text>
                                    </View>



                                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingBottom: 15 }}>
                                        <Text style={{ color: 'white', fontSize: 14, color: '#ACABAB', marginLeft: 10, marginTop: 2, paddingLeft: 5 }}> Status:</Text>
                                        <Text style={{ color: 'white', fontSize: 14, color: 'red', marginLeft: 5, marginTop: 2 }}>Rejected</Text>

                                        <Text>
                                        </Text>
                                    </View>
                                </View>

                            </View>

                        </View>

                    </View>
                </PopoverContainer>




            </View>


        )

    }
}

const stylesIndi = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 70
    },
    activityIndicator: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 80
    }
})

const stylesSpinner = StyleSheet.create({
    spinnerTextStyle: {
        color: '#F5F5F5'
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5FCFF'
    },
    welcome: {
        fontSize: 20,
        textAlign: 'center',
        margin: 10
    },
    instructions: {
        textAlign: 'center',
        color: '#333333',
        marginBottom: 5
    }
});
const styless = StyleSheet.create(
    {
        MainContainer:
        {

            alignItems: 'center',
            margin: 5,
            paddingTop: (Platform.OS === 'ios') ? 20 : 0
        }

    });

const styles = StyleSheet.create({
    container: {

        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    inputContainer: {
        borderBottomColor: '#F5FCFF',
        borderRadius: 3,
        borderBottomWidth: 1,
        width: '100%',
        height: 45,
        marginBottom: 20,
        flexDirection: 'row',
        alignItems: 'flex-start'
    },
    inputs: {
        height: 45,
        borderBottomColor: '#FFFFFF',
        textAlign: 'left'
    },
    input: {
        margin: 2,
        height: 100,
        borderColor: '#EEEEEE',
        borderWidth: 1,
        marginBottom: 30,
        marginTop: 20,
        marginLeft: 20,
        textAlignVertical: 'top',
        width: '90%'
    },
    inputIcon: {
        width: 30,
        height: 30,
        marginLeft: 15,
        justifyContent: 'flex-start'
    },
    buttonContainer: {
        height: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        borderRadius: 3,
    },
    signupButton: {
        backgroundColor: "#00AD39",
        justifyContent: 'center',
    },
    loginButton: {
        backgroundColor: "#00AD39",
        justifyContent: 'center',
    },
    signUpText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',

    },
    circle: {
        width: 36,
        height: 36,
        borderRadius: 18,   //half radius will make it cirlce,
        backgroundColor: 'red'
    },
    headline: {
        textAlign: 'center', // <-- the magic
        fontWeight: 'bold',
        fontSize: 18,
        marginTop: 0,
        width: 200,
        backgroundColor: 'yellow',
    }
});