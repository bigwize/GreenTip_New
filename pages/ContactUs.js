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
  Linking,
  BackHandler,
  FlatList, ActivityIndicator,
  KeyboardAvoidingView
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview'
import Toast from 'react-native-simple-toast';
import Spinner from 'react-native-loading-spinner-overlay';
import { TextInputLayout } from 'rn-textinputlayout';
import AsyncStorage from '@react-native-community/async-storage';
import ProgressLoader from 'rn-progress-loader';
import Constants from '../Constants';
import mainstyles from '../Component/mainstyles'
export default class FAQ extends Component {


  static navigationOptions = {
    title: 'Contact Us',
    headerStyle: {
      backgroundColor: '#0ea457',
    },
    headerTintColor: '#FFFFFF',
    headerTitleAlign: 'center',

    headerTitleStyle: {
      fontSize: 20,

    },

  };
  constructor(props) {
    super(props);
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      isLoading: false,
      first_name: '',
      email: '',
      mobile: '',
      message_user: '',
      spinner: false

    };

  }

  componentWillMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

  }

  componentDidMount() {
    //this.setState({ first_name: '' });

    this.Contact_Us()

    // const { navigation } = this.props;
    // if(navigation.getParam('loginname') == ''){
    //  // var username = navigation.getParam('loginname');

    // }else{
    //   var username = navigation.getParam('loginname');
    //   console.log(username)

    // }

  }

  Contact_Us = async () => {
    
    var userName = await AsyncStorage.getItem('userName')
    var email = await AsyncStorage.getItem('email')
    var contact_no = await AsyncStorage.getItem('contact_no')


    if (userName === '' || userName === undefined || userName === null) {
      this.setState({ first_name: '' });

    } else {
      this.setState({ first_name: userName });
    }

    if (email === '' || email === undefined || email === null) {
      this.setState({ email: '' });

    } else {
      this.setState({ email: email });
    }

    if (contact_no === '' || contact_no === undefined || contact_no === null) {
      this.setState({ mobile: '' });

    } else {
      this.setState({ mobile: contact_no });
    }

  }
  validate_field = () => {
    const { first_name, email, message_user, mobile } = this.state;
    // console.log(first_name)
    const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    // const name_ = /^[a-zA-Z]+$/;
    if (first_name === "") {
      alert("Please Enter First Name")
      return false
    }
    else if (reg.test(email) === false) {
      alert("Enter Valid Email Address")
      return false
    }
    else if (mobile.length < 10) {
      alert("Enter Valid Mobile Number")
      return false
    }

    else if (message_user.length < 10) {
      alert("Message field must be at least 10 characters in length")
      return false
    }
    return true
  }


  Contact_Us_Call = async () => {
    if (this.validate_field()) {
      var res =  await Constants.isNetworkAvailable();
      if (!res) {
        return false;
      }
     
      this.setState({ isLoading: true });
      const { first_name, email, message_user, mobile } = this.state;
      var name_role_type = await AsyncStorage.getItem('role_type');
      console.log('mobilesssss', mobile)
      var params = {
        'name': first_name,
        'email': email,
        'message': message_user,
        'phone': mobile,
      };
      console.log('params', params)
      var formData = new FormData();

      for (var k in params) {
        formData.append(k, params[k]);
      }


      fetch(Constants.FullURL + '/common/contact_us', {
        method: 'POST',
        headers: {
          'authorisation': this.authorisationToken
        },
        body: formData,
      }).then((response) => response.json())

        .then((responseJson) => {
          console.log(responseJson)
          if (responseJson.status === true) {

            this.setState({
              isLoading: false,
            });

           // Alert.alert('Alert', responseJson.message);

            setTimeout(() => {
             // Alert.alert('Alert', responseJson.message);
              Toast.show(responseJson.message, Toast.SHORT);
          }, 500);

          //  Toast.show(responseJson.message, Toast.SHORT);
            if (name_role_type === null) {
              this.setState({ message_user: '' });
              this.setState({ first_name: '' });
              this.setState({ email: '' });
              this.setState({ mobile: '' });
            }
            else {
              this.setState({ message_user: '' });

            }


          } else if (responseJson.status === false) {
            this.setState({
              isLoading: false,
            });
            Alert.alert('Error', responseJson.message);

          }
        })
        .catch(error => {
          this.setState({ isLoading: false });
          // console.log(error);
        })
    }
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

    // if (this.state.isLoading) {
    //   return (

    //   );
    // }

    return (
      <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps='always'
      >
        <View style={{ flex: 1 }}>



          <View style={{ backgroundColor: 'white', flex: 1, padding: 12, paddingBottom: '20%' }} >


            <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />

            <ProgressLoader
              visible={this.state.isLoading}
              isModal={true} isHUD={true}
              hudColor={"#00A637"}
              style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}
              color={"#FFFFFF"} />

            <Text style={{ fontSize: 20, color: '#00AD39' }}>Contact Us</Text>

            <View style={{ flexDirection: 'row', marginTop: 20 }}>

              <View style={{ alignSelf: 'center' }}>
                <Image source={require('../imgs/location_map.png')} style={{}} />
              </View>

              <Text style={{ marginLeft: 12, fontSize: 16, flexWrap: 'wrap', alignSelf: 'center', color: '#4caad3', textDecorationLine: 'underline' }} onPress={() => Linking.openURL(`https://www.google.com/maps/dir//F-374+%26+375,+Sector%E2%80%9363,+NOIDA%E2%80%93201+301+,India/@28.6209807,77.3210044,12z/data=!3m1!4b1!4m9!4m8!1m1!4e2!1m5!1m1!1s0x390cef11e1886f7d:0xae5ce0c36c76008d!2m2!1d77.3910447!2d28.6209987`)}>F-374 & 375, Sector–63, NOIDA–201 301 ,India</Text>

            </View>


            {/*<View style={{ flexDirection: 'row', marginTop: 20 }}>

              <View style={{ alignSelf: 'center' }}>
                <Image source={require('../imgs/mobile_icon.png')} style={{}} />
              </View>

              <View style={{ flexDirection: 'row' }}>
                <Text style={{ marginLeft: 12, fontSize: 16, color: '#4caad3', textDecorationLine: 'underline' }} onPress={() => Linking.openURL(`tel:0120-4044630`)}>0120-4044630,</Text>
                <Text style={{ marginLeft: 3, fontSize: 16, color: '#4caad3', textDecorationLine: 'underline' }} onPress={() => Linking.openURL(`tel:0120-4044660`)}>4044660,</Text>
                <Text style={{ marginLeft: 3, fontSize: 16, color: '#4caad3', textDecorationLine: 'underline' }} onPress={() => Linking.openURL(`tel:0120-4323120`)}>4323120</Text>
              </View>
  </View>*/}
            <View style={{ flexDirection: 'row', marginTop: 20 }}>

              <View style={{ alignSelf: 'center' }}>
                <Image source={require('../imgs/mail_icon.png')} style={{}} />
              </View>

              <Text style={{ marginLeft: 12, fontSize: 16, alignSelf: 'center', color: '#4caad3', textDecorationLine: 'underline' }} onPress={() => Linking.openURL('mailto:contact@greentip.com')}>contact@greentip.com</Text>

            </View>

            <Text style={{ fontSize: 20, color: '#00AD39', marginTop: 20, marginBottom: 10 }}>Send us a message</Text>

            <View>
              <Text style={mainstyles.contatus_label}>Full Name *</Text>
              <TextInput
                style={mainstyles.contatus_input}
                placeholder="Full Name"
                underlineColorAndroid="transparent"
                paddingLeft={10}
                fontSize={15}
                placeholderTextColor='#000'
                maxLength={20}
                value={this.state.first_name}
                onChangeText={first_name => this.setState({ first_name })}
              />
            </View>

            <View>
              <Text style={mainstyles.contatus_label}>Email Address *</Text>
              <TextInput
                style={mainstyles.contatus_input}
                placeholder="Email Address"
                underlineColorAndroid="transparent"
                paddingLeft={10}
                fontSize={15}
                placeholderTextColor='#000'
                keyboardType='email-address'
                value={this.state.email}
                onChangeText={email => this.setState({ email })}

              />
            </View>
            <View>
              <Text style={mainstyles.contatus_label}>Phone Number *</Text>
              <TextInput
                style={mainstyles.contatus_input}
                placeholder="Phone Number"
                underlineColorAndroid="transparent"
                paddingLeft={10}
                fontSize={15}
                returnKeyType="done"
                blurOnSubmit={true}
                maxLength={10}
                placeholderTextColor='#000'
                //returnKeyType={'done'}
                keyboardType='numeric'
                value={this.state.mobile}
                onChangeText={mobile => this.setState({ mobile })}
              />
            </View>

            <View>
              <Text style={mainstyles.contatus_label}>Message *</Text>
              <TextInput
                style={{ height: 100, borderColor: '#C8C8C8', borderWidth: 1, marginTop: 5, textAlignVertical: 'top', color: 'black' }}
                placeholder="Message"
                underlineColorAndroid="transparent"
                paddingLeft={10}
                fontSize={15}
                returnKeyType="done"
                blurOnSubmit={true}
                placeholderTextColor='#000'
                multiline={true}
                value={this.state.message_user}
                //returnKeyType={'done'}
                onChangeText={message_user => this.setState({ message_user })}
              />
            </View>
          </View>

          <View style={mainstyles.submitBtnCss}>
            <TouchableOpacity
              onPress={() => this.Contact_Us_Call()}
            >
              <Text style={mainstyles.submitBtnTextCss}>SUBMIT</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>


    );
  }

}


const styles = StyleSheet.create({
  container: {
    flex: 1,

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
    //marginBottom:5,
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

const stylesIndi = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 70,
    // backgroundColor: 'transparent',
    // backgroundColor:'tr'
  },
  activityIndicator: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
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

