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
    StatusBar,
    Modal,
    SafeAreaView,
    ActivityIndicator
} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import Toast from 'react-native-simple-toast';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview'
import { DrawerActions } from 'react-navigation-drawer';
import { BackHandler } from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import ProgressLoader from 'rn-progress-loader';
const RNFS = require('react-native-fs');
import Spinner from 'react-native-loading-spinner-overlay';
import Icon from 'react-native-vector-icons/FontAwesome';
import Constants from '../Constants';
import mainstyles from '../Component/mainstyles';
export default class AddExpert extends Component {


    static navigationOptions = ({ navigation }) => {
        const { params = {} } = navigation.state;
        return {
            title: 'Add Expert',
            headerStyle: {
                backgroundColor: '#0ea457',
            },
            headerTintColor: '#FFFFFF',
            headerTitleAlign: 'center',
            headerTitleStyle: {
                fontSize: 20,
            },
            //  headerRight: <Icon style={{ marginLeft:15,color:'#fff' }} name={'edit'} size={25} onPress={() => params.handleSave()} />

        };
    };


    constructor(props) {
        super(props);
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.state = {
            isLoading: false,
            First_name: '',
            Last_name: '',
            Email: '',
            Password: '',
            linkdin: '',
            facebook: '',
            Company_Name: '',
            Occupation: '',
            Education: '',
            Expertise: '',
            Description: '',
            visible: false,
            isVisible: false, //state of modal default false  ,
            image: '',
            real_Path_uri: '',
            real_Path_name: '',
            real_Path_type: '',
            Phone: '',

            company_location: '',
            state: '',
            district: '',
            pin: '',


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


    validate_field = () => {
        const { First_name, Last_name, Email, Password, linkdin, facebook, Company_Name, Occupation, Education, Expertise, Description, Phone } = this.state;

        const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        const name_ = /^[a-zA-Z]+$/;

        if (name_.test(First_name) === false) {
            alert("Please Enter First Name")
            return false
        }
        else if (name_.test(Last_name) === false) {
            alert("Please Enter Last Name")
            return false
        }

        else if (reg.test(Email) === false) {
            alert("Enter Valid Email Address")
            return false
        }
        else if (Password.length < 8) {
            alert("Password field must be at least 8 characters in length")
            return false
        }

        // else if (Phone.length < 10) {
        //     alert("Enter Valid Mobile Number")
        //     return false
        // }

        return true
    }



    Add_Expert = async () => {
        if (this.validate_field()) {
            this.setState({ isLoading: true });
            const userIdnewww = await AsyncStorage.getItem('id')
            const { First_name, Last_name, Email, Password, linkdin, facebook, Company_Name, Occupation, Education, Expertise, Description, image, real_Path_type, real_Path_name, Phone,company_location,state,district,pin } = this.state;
            const photo = {
                uri: image,
                type: real_Path_type,
                name: real_Path_name
            };

            const formData = new FormData();

            if (photo.type === '') {
                formData.append('userFile', '');
            } else {
                formData.append('userFile', photo);
            }
            formData.append("first_name", First_name);
            formData.append("last_name", Last_name);
            formData.append("email", Email);
            //  formData.append('contact_no', Phone);
            formData.append('company_name', Company_Name);
            formData.append('occupation', Occupation);
            formData.append('education_qualification', Education);
            formData.append('expertise_field', Expertise);
            formData.append('user_id', userIdnewww);
            formData.append('password', Password);
            formData.append('list_by', 'expert_user');
            formData.append('description', '');
            formData.append('linkdin', linkdin);
            formData.append('facebook', facebook);
            formData.append('company_location', company_location);
            formData.append('state', state);
            formData.append('district', district);
            formData.append('pin', pin);
            fetch(Constants.FullURL + '/users/admin_insert_user', {
                method: 'POST',
                headers: {
                    'authorisation': this.authorisationToken
                },
                body: formData,
            }).then((response) => response.json())

                .then((responseJson) => {
                    console.log(responseJson)
                    if (responseJson.status === true) {
                        //Alert.alert(responseJson.message);
                      //  Toast.show(responseJson.message, Toast.SHORT);
                        setTimeout(() => {
                            Toast.show(responseJson.message, Toast.SHORT);
                        }, 500);

                        { this.setState({ isVisible: false }) }

                        this.setState({
                            isLoading: false,
                        });

                        this.props.navigation.navigate('ExpertManagement');


                    } else if (responseJson.status === false) {
                        this.setState({
                            isLoading: false,
                        });
                        Alert.alert('Error', responseJson.message);

                    }
                })
                .catch(error => {
                    this.setState({ isLoading: false });
                    console.log(error);
                })
        }


    }


    Fle_Picker = async () => {

        try {
            const res = await DocumentPicker.pick({
                type: [DocumentPicker.types.images],
            });
            const split = res.uri.split('/');
            const name = split.pop();
            const inbox = split.pop();
            const realPath = `${RNFS.TemporaryDirectoryPath}${inbox}/${name}`;
            //let source = { uri: res.uri };

            this.setState({
                // file_name: res.name,
                image: res.uri,
                real_Path_name: res.name,
                real_Path_type: res.type,
            });
            console.log('uri', res.uri)
            console.log('type', res.type)
            console.log('name', res.name)
            console.log('size', res.size)
        } catch (err) {
            if (DocumentPicker.isCancel(err)) {
                // User cancelled the picker, exit any dialogs or menus and move on
            } else {
                throw err;
            }
        }
    }



    render() {


        return (
            <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}
                keyboardShouldPersistTaps='always'
            >

                <View style={{ flex: 1, flexDirection: 'column', backgroundColor: '#FFFFFF' }}>

                    <ProgressLoader
                        visible={this.state.isLoading}
                        isModal={true} isHUD={true}
                        hudColor={"#00A637"}
                        style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}
                        color={"#FFFFFF"} />

                    <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />

                    <View style={{ flex: 1, flexDirection: 'column', backgroundColor: '#FFFFFF', marginBottom: '20%' }}>

                        {/* <Icon.Button
    name="edit"
    backgroundColor="#3b5998"
    onPress={this.edit}
  >
    Edit
</Icon.Button> */}
                        <TouchableHighlight underlayColor="#ffffff00" onPress={() => {
                            this.Fle_Picker();
                        }}
                            style={{ flexDirection: 'row', padding: 10, alignItems: 'center', justifyContent: 'center' }} >


                            <View style={{ flexDirection: 'row' }}>


                                {this.state.image === '' ? <Image source={require('../imgs/no_image.jpg')}
                                    style={{
                                        width: 80, height: 80, borderRadius: 150 / 2, marginLeft: 5
                                    }} /> : <Image source={{ uri: this.state.image != null ? this.state.image : "" }}
                                        style={{
                                            width: 80, height: 80, borderRadius: 150 / 2, marginLeft: 5
                                        }} />}

                                <Image source={require('../imgs/edit_icon.png')}
                                    style={{
                                        // marginBottom: 20
                                        //backgroundColor: '#ccc',
                                        position: 'absolute',
                                        right: 0,
                                        bottom: 0
                                    }} />

                                {/* <Image source={require('../imgs/edit_icon.png')}
                                style={{
                                                require('../imgs/userIcon.png')

                                     width: 20,height: 20, marginLeft: 10, position: 'absolute', bottom: 8, right: '42%'
                                }} /> */}

                            </View>
                        </TouchableHighlight>

                        <View style={mainstyles.addExpertContainer}>
                            <View>
                                <Text style={mainstyles.contatus_label}>First Name*</Text>
                                <TextInput
                                    style={mainstyles.contatus_input}
                                    placeholder={'First Name'}
                                    padding={8}
                                    placeholderTextColor='#000'
                                    onChangeText={First_name => this.setState({ First_name })}



                                >

                                </TextInput>

                            </View>


                            <View>
                                <Text style={mainstyles.contatus_label}>Last Name*</Text>
                                <TextInput style={mainstyles.contatus_input}
                                    placeholder={'Last Name'}
                                    padding={8}
                                    placeholderTextColor='#000'
                                    onChangeText={Last_name => this.setState({ Last_name })}

                                >
                                </TextInput>

                            </View>



                            <View>
                                <Text style={mainstyles.contatus_label}>Email Address *</Text>
                                <TextInput style={mainstyles.contatus_input}
                                    placeholder={'Email Address'}
                                    placeholderTextColor='#000'
                                    padding={8}
                                    keyboardType={'email-address'}
                                    onChangeText={Email => this.setState({ Email })}


                                ></TextInput>

                            </View>



                            <View>
                                <Text style={mainstyles.contatus_label}>Password *</Text>
                                <TextInput style={mainstyles.contatus_input}
                                    placeholder={'Password'}
                                    padding={8}
                                    placeholderTextColor='#000'
                                    onChangeText={Password => this.setState({ Password })}
                                    secureTextEntry={true}

                                >

                                </TextInput>

                            </View>


                            {/* <View style={{ margin: 5, marginTop: 8 }}>
                            <TextInput style={{ height: 45, color: 'black', width: "90%", borderColor: '#C8C8C8', borderWidth: 1, marginLeft: 15, marginRight: 15, marginTop: 3, paddingLeft: 10 }}
                                placeholder={'Phone *'}
                                placeholderTextColor='#000'
                                keyboardType='numeric'
                                maxLength={10}
                                onChangeText={Phone => this.setState({ Phone })}

                            ></TextInput>

                        </View> */}



                            <View>
                                <Text style={mainstyles.contatus_label}>LinkedIn URL</Text>
                                <TextInput style={mainstyles.contatus_input}
                                    placeholder={'LinkedIn URL'}
                                    padding={8}
                                    placeholderTextColor='#000'
                                    onChangeText={linkdin => this.setState({ linkdin })}

                                >
                                </TextInput>

                            </View>


                            <View>
                                <Text style={mainstyles.contatus_label}>Facebook URL</Text>
                                <TextInput style={mainstyles.contatus_input}
                                    placeholder={'Facebook URL'}
                                    padding={8}
                                    placeholderTextColor='#000'
                                    onChangeText={facebook => this.setState({ facebook })}

                                >

                                </TextInput>

                            </View>





                            <View>
                                <Text style={mainstyles.contatus_label}>Company Name</Text>
                                <TextInput style={mainstyles.contatus_input} placeholder={'Company Name'}
                                    placeholderTextColor='#000'
                                    padding={8}
                                    onChangeText={Company_Name => this.setState({ Company_Name })}



                                >

                                </TextInput>

                            </View>


                            <View>
                                <Text style={mainstyles.contatus_label}>Occupation</Text>
                                <TextInput style={mainstyles.contatus_input} placeholder={'Occupation'}
                                    placeholderTextColor='#000'
                                    padding={8}
                                    onChangeText={Occupation => this.setState({ Occupation })}


                                ></TextInput>

                            </View>

                            <View>
                                <Text style={mainstyles.contatus_label}>Education Qualification</Text>
                                <TextInput style={mainstyles.contatus_input} placeholder={'Education Qualification'}
                                    placeholderTextColor='#000'
                                    padding={8}
                                    onChangeText={Education => this.setState({ Education })}




                                ></TextInput>
                            </View>

                            <View>
                                <Text style={mainstyles.contatus_label}>Area Of Expertise Fields</Text>
                                <TextInput style={mainstyles.contatus_input} placeholder={'Area Of Expertise Fields'}
                                    placeholderTextColor='#000'
                                    padding={8}
                                    onChangeText={Expertise => this.setState({ Expertise })}

                                ></TextInput>

                            </View>
                            <View>
                                <Text style={mainstyles.contatus_label}>Company Location</Text>
                                <TextInput style={mainstyles.contatus_input} placeholder={'Company Location'} onChangeText={company_location => this.setState({ company_location })}
                                    value={this.state.company_location}
                                    padding={8}
                                    placeholderTextColor='#000'
                                ></TextInput>

                            </View>
                            <View>
                                <Text style={mainstyles.contatus_label}>State</Text>
                                <TextInput style={mainstyles.contatus_input} placeholder={'State'} onChangeText={state => this.setState({ state })}
                                    value={this.state.state}
                                    padding={8}
                                    placeholderTextColor='#000'
                                ></TextInput>

                            </View>
                            <View>
                                <Text style={mainstyles.contatus_label}>District</Text>
                                <TextInput style={mainstyles.contatus_input} placeholder={'District'} onChangeText={district => this.setState({ district })}
                                    value={this.state.district}
                                    padding={8}
                                    placeholderTextColor='#000'
                                ></TextInput>

                            </View>
                            <View>
                                <Text style={mainstyles.contatus_label}>Pin Code</Text>
                                <TextInput style={mainstyles.contatus_input} placeholder={'Pin Code'} onChangeText={pin => this.setState({ pin })}
                                    value={this.state.pin}
                                    padding={8}
                                    placeholderTextColor='#000'
                                ></TextInput>

                            </View>

                            {/* <View style={{ margin: 5, marginTop: 8 }}>
                            <TextInput style={{ height: 85, color: 'black', width: "90%", borderColor: '#C8C8C8', borderWidth: 1, marginLeft: 15, marginRight: 15, marginTop: 3, paddingLeft: 10, textAlignVertical: 'top' }}
                                placeholder={'Enter Description Here...'}
                                multiline={true}
                                placeholderTextColor='#000'
                                returnKeyType="done"
                                blurOnSubmit={true}
                                onChangeText={Description => this.setState({ Description })}

                            >

                            </TextInput>

                        </View> */}

                        </View>
                    </View>

                    <View style={mainstyles.submitBtnCss}>
                        <TouchableOpacity
                            onPress={() => this.Add_Expert()}

                        >

                            <Text style={mainstyles.submitBtnTextCss}>Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAwareScrollView>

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


const stylesssss = StyleSheet.create({
    container: {

        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    inputContainer: {
        borderBottomColor: '#F5FCFF',
        borderRadius: 3,
        borderBottomWidth: 1,
        width: '90%',
        height: 45,
        marginBottom: 20,
        flexDirection: 'row',
        alignItems: 'center'
    },
    inputs: {
        height: 45,
        marginLeft: 16,
        borderBottomColor: '#FFFFFF',
        flex: 1,
        textAlign: 'left'
    },
    input: {
        margin: 5,
        height: 100,
        borderColor: '#F4F4F4',
        borderWidth: 1,
        marginBottom: 10,
        textAlignVertical: 'top',
    },
    inputIcon: {
        width: 30,
        height: 30,
        marginLeft: 15,
        justifyContent: 'center'
    },
    buttonContainer: {
        height: 55,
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
        backgroundColor: "#0ea457",
        justifyContent: 'center',
        width: '100%'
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
    },
    loginText: {
        color: 'white',
        fontSize: 18,


    }
});

const styless = StyleSheet.create({
    MainContainer: {
        alignItems: 'center',
        margin: 5,
        paddingTop: (Platform.OS === 'ios') ? 20 : 0
    }
});

const styles = StyleSheet.create({
    container: {
        flex: 1,

    },

    sideMenuIcon:
    {

        marginRight: 10,
        marginLeft: 20

    },
    menuText: {

        fontSize: 16,
        color: '#444',
        marginLeft: 5,


    },
    inputContainer: {
        borderBottomColor: '#F5FCFF',
        borderRadius: 3,
        borderBottomWidth: 1,
        width: '90%',
        height: 45,
        marginBottom: 20,
        flexDirection: 'row',
        alignItems: 'center'
    },
    inputs: {
        height: 45,
        marginLeft: 16,
        borderBottomColor: '#FFFFFF',
        flex: 1,
    },
    inputIcon: {
        width: 30,
        height: 30,
        marginLeft: 15,
        justifyContent: 'center'
    },

    buttonContainer: {
        height: 45,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        width: '80%',
        marginLeft: 40,
        borderRadius: 3,
    },
    signupButton: {
        backgroundColor: "#00AD39",
        marginTop: 30,
        justifyContent: 'center',
    },
    signUpText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    }
});