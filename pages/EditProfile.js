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
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scrollview'
import { DrawerActions } from 'react-navigation-drawer';
import Toast from 'react-native-simple-toast';
import { BackHandler } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import DocumentPicker from 'react-native-document-picker';
const RNFS = require('react-native-fs');
import ProgressLoader from 'rn-progress-loader';
import Icon from 'react-native-vector-icons/FontAwesome';
import Constants from '../Constants';
import mainstyles from '../Component/mainstyles';
import ImagePicker from 'react-native-image-picker';
export default class EditProfile extends Component {

  static navigationOptions = ({ navigation }) => {
    const { params = {} } = navigation.state;
    if (params.handleSave === 'ProfileExpert') {
      return {

        title: 'Edit Profile',
        headerStyle: {
          backgroundColor: '#0ea457',
        },
        headerTintColor: '#FFFFFF',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: 20,
        },

      };
    } else if (params.ProfileTagEndUser === 'ProfileTagEndUser') {
      return {

        title: 'Edit Profile',
        headerStyle: {
          backgroundColor: '#0ea457',
        },
        headerTintColor: '#FFFFFF',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: 20,
        },

      };
    }
    else {
      return {

        title: 'Edit Profile',
        headerStyle: {
          backgroundColor: '#0ea457',
        },
        headerTintColor: '#FFFFFF',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: 20,
        },

      };
    }

  };

  constructor(props) {
    super(props);
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
    this.state = {
      isLoading: false,
      name: '',
      email: '',
      image: '',
      contact_no: '',
      company_name: '',
      occupation: '',
      education_qualification: '',
      expertise_field: '',
      visible: false,
      isVisible: false, //state of modal default false  ,
      mobile: '',
      email_save: '',
      companyname: '',
      Qualification: '',
      Expertise: '',
      Occupation: '',
      Address: '',
      ProfileTag: '',
      ProfileTagEndUser: '',
      password: '',
      id: '',
      role_type: '',
      linkdin: '',
      facebook: '',
      description: '',
      real_Path_uri: '',
      real_Path_name: '',
      real_Path_type: '',
      company_location: '',
      state: '',
      district: '',
      pin: '',
    }
  }



  componentWillMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
    const { navigation } = this.props;
    this.setState({ ProfileTag: navigation.getParam('ProfileTag') })
    this.setState({ ProfileTagEndUser: navigation.getParam('ProfileTagEndUser') })

    if (navigation.getParam('ProfileTag') === 'ProfileExpert') {
      // this.setState({ mobile: navigation.getParam('contact_no') })
      this.setState({ email_save: navigation.getParam('email') })
      this.setState({ companyname: navigation.getParam('company_name') })
      this.setState({ Qualification: navigation.getParam('education_qualification') })
      this.setState({ Expertise: navigation.getParam('expertise_field') })
      this.setState({ Occupation: navigation.getParam('occupation') })
      this.setState({ id: navigation.getParam('id') })
      this.setState({ password: navigation.getParam('password') })
      this.setState({ name: navigation.getParam('name') })
      this.setState({ linkdin: navigation.getParam('linkdin') })
      this.setState({ facebook: navigation.getParam('facebook') })
      this.setState({ description: navigation.getParam('description') })
      this.setState({ Address: navigation.getParam('address') })
      this.setState({ company_location: navigation.getParam('company_location') })
      this.setState({ state: navigation.getParam('state') })
      this.setState({ district: navigation.getParam('district') })
      this.setState({ pin: navigation.getParam('pin') })
      //  this.setState({ image: navigation.getParam('image') })
      var im = navigation.getParam('image');
      // this.state = { image: imgUrl };
      // console.log(im)
      if (im === null) {
        this.setState({ image: Constants.APIURL + 'assets/grocery_crud/themes/bootstrap/img/a0.jpg' })
        console.log('und', this.state.image_1)

      } else {
        this.setState({ image: Constants.APIURL + 'assets/uploads/users/' + im })

      }
    }
    else if (navigation.getParam('ProfileTagEndUser') === 'ProfileTagEndUser') {

      this.setState({ mobile: navigation.getParam('contact_no') })
      this.setState({ email_save: navigation.getParam('email') })
      this.setState({ companyname: navigation.getParam('company_name') })
      this.setState({ Qualification: navigation.getParam('education_qualification') })
      this.setState({ Expertise: navigation.getParam('expertise_field') })
      this.setState({ Occupation: navigation.getParam('occupation') })
      this.setState({ id: navigation.getParam('id') })
      this.setState({ password: navigation.getParam('password') })
      this.setState({ name: navigation.getParam('name') })
      this.setState({ Address: navigation.getParam('address') });
      this.setState({ company_location: navigation.getParam('company_location') })
      this.setState({ state: navigation.getParam('state') })
      this.setState({ district: navigation.getParam('district') })
      this.setState({ pin: navigation.getParam('pin') })
      // this.setState({ image: navigation.getParam('image') })

      var im = navigation.getParam('image');
      // this.state = { image: imgUrl };
      // console.log(im)
      if (im === null) {
        this.setState({ image: Constants.APIURL + 'assets/grocery_crud/themes/bootstrap/img/a0.jpg' })
        //  console.log('und', this.state.image_1)

      } else {
        this.setState({ image: Constants.APIURL + 'assets/uploads/users/' + im })

      }
    }
    else {
      this.setState({ mobile: navigation.getParam('mobile') })
      this.setState({ email_save: navigation.getParam('email_save') })
      this.setState({ companyname: navigation.getParam('companyname') })
      this.setState({ Qualification: navigation.getParam('Qualification') })
      this.setState({ Expertise: navigation.getParam('Expertise') })
      this.setState({ Occupation: navigation.getParam('Occupation') })
      //   this.setState({ image: navigation.getParam('image') })
      this.setState({ name: navigation.getParam('name') })
      this.setState({ role_type: navigation.getParam('role_type') })
      this.setState({ Address: navigation.getParam('address') })
      var im = navigation.getParam('image');
      this.setState({ company_location: navigation.getParam('company_location') })
      this.setState({ state: navigation.getParam('state') })
      this.setState({ district: navigation.getParam('district') })
      this.setState({ pin: navigation.getParam('pin') })
      // this.state = { image: imgUrl };
      // console.log(im)
      if (im === null) {
        this.setState({ image: Constants.APIURL + 'assets/grocery_crud/themes/bootstrap/img/a0.jpg' })
        //console.log('und', this.state.image_1)

      } else {
        this.setState({ image: im })

      }

    }


  }

  componentDidMount() {

    if (this.state.ProfileTag === 'ProfileExpert') {
      this.props.navigation.setParams({ handleSave: this.state.ProfileTag });
    }
    else if (this.state.ProfileTagEndUser === 'ProfileTagEndUser') {
      this.props.navigation.setParams({ ProfileTagEndUser: this.state.ProfileTagEndUser });

    }
    else {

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

  validate_field = () => {
    const { navigation } = this.props;
    this.setState({ ProfileTag: navigation.getParam('ProfileTag') })
    this.setState({ ProfileTagEndUser: navigation.getParam('ProfileTagEndUser') })

    if (navigation.getParam('ProfileTag') === 'ProfileExpert') {
      const { mobile, email_save, password, linkdin, facebook, companyname, Qualification, Expertise, Occupation, description } = this.state;

      const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      const name_ = /^[a-zA-Z]+$/;
      // if (mobile == "") {
      //   alert("Enter Mobile Number")
      //   return false
      // }
      // else if (reg.test(email_save) === false) {
      //   alert("Enter Valid Email Address")
      //   return false
      // }

      // else if (linkdin == "") {
      //   alert("Enter Valid Linkdin Url")
      //   return false
      // }
      // else if (facebook == "") {
      //   alert("Enter Valid Facebook Url")
      //   return false
      // }
      // else if (companyname == "") {
      //   alert("Enter Valid Company Name")
      //   return false
      // }
      // else if (Qualification == "") {
      //   alert("Enter Valid Qualification")
      //   return false
      // }
      // else if (Expertise == "") {
      //   alert("Enter Valid Expertise")
      //   return false
      // }
      // else if (Occupation == "") {
      //   alert("Enter Valid Occupation")
      //   return false
      // }
      // else if (description == "") {
      //   alert("Enter Valid Description")
      //   return false
      // }

      return true
    }

    else if (navigation.getParam('ProfileTagEndUser') === 'ProfileTagEndUser') {

      console.log('nav', navigation.getParam('ProfileTagEndUser'))

      const { mobile, email_save, companyname, Qualification, Expertise, Occupation } = this.state;

      const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      const name_ = /^[a-zA-Z]+$/;
      if (mobile === null) {
        alert("Enter Mobile Number")
        return false
      }
      else if (reg.test(email_save) === false) {
        alert("Enter Valid Email Address")
        return false
      }
      // else if (companyname == "") {
      //   alert("Enter Valid Company Name")
      //   return false
      // }
      // else if (Qualification == "") {
      //   alert("Enter Valid Qualification")
      //   return false
      // }
      // else if (Expertise == "") {
      //   alert("Enter Valid Expertise")
      //   return false
      // }
      // else if (Occupation == "") {
      //   alert("Enter Valid Occupation")
      //   return false
      // }

      return true

    }
    else {

      const { mobile, email_save, companyname, Qualification, Expertise, Occupation } = this.state;

      const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      const name_ = /^[a-zA-Z]+$/;
      if (mobile == "") {
        alert("Enter Mobile Number")
        return false
      }
      else if (reg.test(email_save) === false) {
        alert("Enter Valid Email Address")
        return false
      }
      // else if (companyname == "") {
      //   alert("Enter Valid Company Name")
      //   return false
      // }
      // else if (Qualification == "") {
      //   alert("Enter Valid Qualification")
      //   return false
      // }
      // else if (Expertise == "") {
      //   alert("Enter Valid Expertise")
      //   return false
      // }
      // else if (Occupation == "") {
      //   alert("Enter Valid Occupation")
      //   return false
      // }

      return true

    }
  }


  Save_Edit_Expert = async () => {
    if (this.validate_field()) {
      var res = await Constants.isNetworkAvailable();
      if (!res) {
        return false;
      }
      this.setState({ isLoading: true });
      const { navigation } = this.props;
      const userIdnewww = await AsyncStorage.getItem('id')
      const role_id = navigation.getParam('id')
      const { name, mobile, email_save, password, linkdin, facebook, companyname, Qualification, Expertise, Occupation, id, description, image, real_Path_type, real_Path_name, company_location, state, district, pin } = this.state;
      // console.log('first_name', name)
      // console.log('email', email_save)
      // console.log('role_id', role_id)
      console.log('name', name)
      console.log('userIdnewww', userIdnewww)
      console.log('role_id', role_id)
      console.log('email_save', email_save)
      console.log('linkdin', linkdin)
      console.log('facebook', facebook)
      console.log('Qualification', Qualification)
      console.log('companyname', companyname)
      console.log('Expertise', Expertise)
      console.log('Occupation', Occupation)
      console.log('linkdin', linkdin)


      const photo = {
        uri: image,
        type: real_Path_type,
        name: real_Path_name
      };

      // console.log('photo',photo)

      const formData = new FormData();

      if (photo.type === '') {
        formData.append('userFile', '');
      } else {
        formData.append('userFile', photo);
      }
      formData.append("first_name", name);
      formData.append("last_name", '.');
      formData.append("email", email_save);
      formData.append('contact_no', '');
      formData.append('company_name', companyname);
      formData.append('occupation', Occupation);
      formData.append('expertise_field', Expertise);
      formData.append('education_qualification', Qualification);
      // formData.append('password', '1111111111');
      formData.append('user_id', userIdnewww);
      formData.append('roleUserID', role_id);
      formData.append('list_by', 'expert_user');
      // formData.append('description', description);
      formData.append('linkdin', linkdin);
      formData.append('facebook', facebook);
      formData.append('company_location', company_location);
      formData.append('state', state);
      formData.append('district', district);
      formData.append('pin', pin);

      fetch(Constants.FullURL + '/users/admin_update_user', {
        method: 'POST',
        headers: {
          'authorisation': this.authorisationToken
        },
        body: formData,
      }).then((response) => response.json())

        .then((responseJson) => {
          //console.log(responseJson)
          if (responseJson.status === true) {
            //Alert.alert(responseJson.message);
            // Toast.show(responseJson.message, Toast.LONG);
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
          // console.log('error', error);
        })
    }
  }

  Save_Edit_User = async () => {
    if (this.validate_field()) {
      var res = await Constants.isNetworkAvailable();
      if (!res) {
        return false;
      }
      this.setState({ isLoading: true });
      const { navigation } = this.props;
      const userIdnewww = await AsyncStorage.getItem('id')
      const role_id = navigation.getParam('id')
      const { name, mobile, email_save, companyname, Qualification, Expertise, Occupation, id, password, image, real_Path_type, real_Path_name, company_location, state, district, pin } = this.state;
      const photo = {
        uri: image,
        type: real_Path_type,
        name: real_Path_name
      };

      console.log('mobile', mobile)
      const formData = new FormData();
      if (photo.type === '') {
        formData.append('userFile', image);
      } else {
        formData.append('userFile', photo);
      }
      formData.append("first_name", name);
      formData.append("last_name", '.');
      formData.append("email", email_save);
      formData.append('contact_no', mobile);
      formData.append('company_name', companyname);
      formData.append('occupation', Occupation);
      formData.append('expertise_field', Expertise);
      formData.append('education_qualification', Qualification);
      // formData.append('password', password);
      formData.append('user_id', userIdnewww);
      formData.append('roleUserID', role_id);
      formData.append('list_by', 'end_user');
      //  formData.append('description', '');
      formData.append('linkdin', '');
      formData.append('facebook', '');
      formData.append('company_location', company_location);
      formData.append('state', state);
      formData.append('district', district);
      formData.append('pin', pin);
      fetch(Constants.FullURL + '/users/admin_update_user', {
        method: 'POST',
        headers: {
          'authorisation': this.authorisationToken
        },
        body: formData,
      }).then((response) => response.json())

        .then((responseJson) => {
          console.log(responseJson)
          if (responseJson.status === true) {
            // Alert.alert(responseJson.message);
            // Toast.show(responseJson.message, Toast.LONG);
            setTimeout(() => {
              Toast.show(responseJson.message, Toast.SHORT);
            }, 500);

            { this.setState({ isVisible: false }) }

            this.setState({
              isLoading: false,
            });

            this.props.navigation.navigate('EndUser');


          } else if (responseJson.status === false) {
            this.setState({
              isLoading: false,
            });
            Alert.alert('Error', responseJson.message);

          }
        })
        .catch(error => {
          this.setState({ isLoading: false });
          //console.log(error);
        })
    }


  }

  Save_Profile = async () => {
    if (this.validate_field()) {
      var res = await Constants.isNetworkAvailable();
      if (!res) {
        return false;
      }
      this.setState({ isLoading: true });
      const userIdnewww = await AsyncStorage.getItem('id')
      const { mobile, email_save, companyname, Qualification, Expertise, Occupation, image, real_Path_type, real_Path_name, Address, company_location, state, district, pin } = this.state;
      const photo = {
        uri: image,
        type: real_Path_type,
        name: real_Path_name
      };
      console.log('userIdnewww', userIdnewww)
      console.log('huyyyyyyyyy', userIdnewww)
      console.log('companyname', companyname)

      const formData = new FormData();
      if (photo.type === '') {
        formData.append('userFile', image);
      } else {
        formData.append('userFile', photo);
      }
      formData.append("name", this.state.name);
      formData.append("phone", mobile);
      if(companyname === null){
        formData.append("company_name", '');
      }
      else{
        formData.append("company_name", companyname);

      }

      if(Occupation === null){
        formData.append("occupation", '');
      }
      else{
        formData.append("occupation", Occupation);

      }
      if(Qualification === null){
        formData.append("education_qualification", '');
      }
      else{
        formData.append("education_qualification", Qualification);

      }
      if(Expertise === null){
        formData.append("expertise_field", '');
      }
      else{
        formData.append("expertise_field", Expertise);

      }
      formData.append('user_id', userIdnewww);
      formData.append('address', Address);
      formData.append('company_location', company_location);
      formData.append('state', state);
      formData.append('district', district);
      formData.append('pin', pin);
      // console.log('Admin Photo formData', formData)
      fetch(Constants.FullURL + '/users/edit_profile', {
        method: 'POST',
        headers: {
          'authorisation': this.authorisationToken
        },
        body: formData,
      }).then((response) => response.json())

        .then((responseJson) => {
          console.log(responseJson)
          if (responseJson.status === true) {
            // Alert.alert(responseJson.message);
            // Toast.show(responseJson.message, Toast.LONG);
            setTimeout(() => {
              Toast.show(responseJson.message, Toast.SHORT);
            }, 500);

            { this.setState({ isVisible: false }) }

            this.setState({
              isLoading: false,
            });
            this.props.navigation.navigate('Profile');

          } else if (responseJson.status === false) {
            this.setState({
              isLoading: false,
            });
            Alert.alert('Error', responseJson.message);
          }
        })
        .catch(error => {
          this.setState({ isLoading: false });
          //console.log(error);
        })
    }


  }


  Fle_Picker = () => {
    let options = {
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    ImagePicker.launchImageLibrary(options, (res) => {
      //  console.log('Response = ', res);

      if (res.didCancel) {
        console.log('User cancelled image picker');
      } else if (res.error) {
        console.log('ImagePicker Error: ', res.error);
      } else if (res.customButton) {
        console.log('User tapped custom button: ', res.customButton);
        alert(res.customButton);
      } else {
        const source = { uri: res.uri };

        if(res.fileName==null){
         // res.type='image/jpeg'
          res.fileName='image'
  
        }
        // console.log('response', JSON.stringify(res));

       console.log('uri', res.uri)
       console.log('type', res.type)
        console.log('name', res.fileName)
        console.log('size', res.fileSize)
        this.setState({
          // filePath: res,
          // fileData: res.data,
          // fileUri: res.uri,
          image: res.uri,
          real_Path_name: res.fileName,
          real_Path_type: res.type,


        });
      }
    });
  }


  Fle_Picker_A = async () => {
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

    // if (this.state.isLoading) {
    //   return (
    //     <View style={stylesIndi.container}>
    //       <ActivityIndicator
    //         visible={this.state.isLoading}
    //         size="large"
    //         color='#0ea457'
    //         style={stylesIndi.activityIndicator} />
    //     </View>
    //   );
    // }
    return (
      <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps='always'
      >
        <View style={{ flex: 1, flexDirection: 'column', backgroundColor: '#FFFFFF' }}>

          <View style={{ flex: 1, flexDirection: 'column', backgroundColor: '#FFFFFF' }}>
            <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />
            <ProgressLoader
              visible={this.state.isLoading}
              isModal={true} isHUD={true}
              hudColor={"#00A637"}
              style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}
              color={"#FFFFFF"} />
            <View style={{ flex: 1, flexDirection: 'column', backgroundColor: '#FFFFFF', marginBottom: '20%' }}>

              <View style={{ flexDirection: 'row', padding: 10 }}>
                <TouchableHighlight underlayColor="#ffffff00" onPress={() => {
                  this.Fle_Picker();
                }} >
                  <View style={{ flexDirection: 'row' }}>
                    {/* 'http://grcgreentip.com/assets/uploads/users/' + */}
                    {this.state.ProfileTag == 'ProfileExpert' ? <Image source={{ uri: this.state.image }}
                      style={{
                        width: 80, height: 80, borderRadius: 150 / 2, marginLeft: 5,
                      }} /> : this.state.ProfileTagEndUser == 'ProfileTagEndUser' ? <Image source={{ uri: this.state.image }}
                        style={{
                          width: 80, height: 80, borderRadius: 150 / 2, marginLeft: 5,
                        }} /> : <Image source={{ uri: this.state.image != null ? this.state.image : "" }}
                          style={{
                            width: 80, height: 80, borderRadius: 150 / 2, marginLeft: 5,
                          }} />}
                    <Image source={require('../imgs/edit_icon.png')}
                      style={{
                        // marginBottom: 20
                        //backgroundColor: '#ccc',
                        position: 'absolute',
                        right: 0,
                        bottom: 0
                      }} />
                  </View>
                </TouchableHighlight>

                <View style={{ flex: 1, flexDirection: 'column', height: '100%' }}>
                  <Text style={{ fontWeight: 'bold', padding: 5, fontSize: 18, color: '#000', marginLeft: 10, marginRight: 5, marginTop: 30, alignContent: 'center' }}>{this.state.name}</Text>
                  {this.state.ProfileTag != 'ProfileExpert' && this.state.ProfileTagEndUser != 'ProfileTagEndUser' && this.state.role_type != '1' && this.state.role_type != '3' && this.state.role_type != '2' ? <Text style={{ fontSize: 14, color: '#000', marginLeft: 10 }}> Admin </Text> : null}
                </View>
              </View>
              {this.state.ProfileTag != 'ProfileExpert' ? <View style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#C8C8C8',
                height: 45,
                borderRadius: 5,
                width: "90%",
                marginLeft: 15, marginRight: 15,
                margin: 10
              }}>
                <Image
                  source={require('../imgs/mobile_icon.png')} //Change your icon image here
                  style={{
                    padding: 10,
                    margin: 5,
                    resizeMode: 'stretch',
                    alignItems: 'center'
                  }}
                />
                <TextInput
                  style={{ flex: 1, color: 'black' }}
                  underlineColorAndroid="transparent"
                  keyboardType={'numeric'}
                  placeholderTextColor='#000'
                  maxLength={10}
                  returnKeyType="done"
                  value={this.state.mobile}
                  onChangeText={mobile => this.setState({ mobile })}
                >

                </TextInput>
              </View> : null}


              {this.state.ProfileTag == 'ProfileExpert' ? <View style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#C8C8C8',
                height: 45,
                borderRadius: 5,
                width: "90%",
                marginLeft: 15, marginRight: 15,
                margin: 10
              }}>

                <Image
                  source={require('../imgs/mail_icon.png')} //Change your icon image here
                  style={{
                    padding: 10,
                    margin: 5,
                    resizeMode: 'stretch',
                    alignItems: 'center'
                  }}
                />

                <TextInput
                  style={{ flex: 1, color: 'black' }}
                  keyboardType={'email-address'}
                  editable={false}
                  onChangeText={email_save => this.setState({ email_save })}
                  underlineColorAndroid="transparent"
                  value={this.state.email_save}
                  placeholderTextColor='#000'

                >
                </TextInput>
              </View> : this.state.ProfileTagEndUser == 'ProfileTagEndUser' ?
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderWidth: 1,
                    borderColor: '#C8C8C8',
                    height: 45,
                    borderRadius: 5,
                    width: "90%",
                    marginLeft: 15, marginRight: 15,
                    margin: 10
                  }}>

                    <Image
                      source={require('../imgs/mail_icon.png')} //Change your icon image here
                      style={{
                        padding: 10,
                        margin: 5,
                        resizeMode: 'stretch',
                        alignItems: 'center'
                      }}
                    />

                    <TextInput
                      style={{ flex: 1, color: 'black' }}
                      keyboardType={'email-address'}
                      editable={false}
                      onChangeText={email_save => this.setState({ email_save })}
                      underlineColorAndroid="transparent"
                      value={this.state.email_save}
                      placeholderTextColor='#000'

                    >
                    </TextInput>
                  </View> : <View style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderWidth: 1,
                    borderColor: '#C8C8C8',
                    height: 45,
                    borderRadius: 5,
                    width: "90%",
                    marginLeft: 15, marginRight: 15,
                    margin: 10
                  }}>

                    <Image
                      source={require('../imgs/mail_icon.png')} //Change your icon image here
                      style={{
                        padding: 10,
                        margin: 5,
                        resizeMode: 'stretch',
                        alignItems: 'center'
                      }}
                    />

                    <TextInput
                      style={{ flex: 1, color: 'black' }}
                      keyboardType={'email-address'}
                      editable={false}
                      onChangeText={email_save => this.setState({ email_save })}
                      underlineColorAndroid="transparent"
                      value={this.state.email_save}
                      editable={false}
                      placeholderTextColor='#000'

                    >
                    </TextInput>
                  </View>}

              <View style={mainstyles.addExpertContainer}>
                <View>
                  <Text style={mainstyles.contatus_label}>Full Name *</Text>
                  <TextInput
                    style={mainstyles.contatus_input} onChangeText={name => this.setState({ name })}
                    value={this.state.name}
                    padding={8}
                    placeholderTextColor='#000'
                  >
                  </TextInput>

                </View>



                {this.state.ProfileTag === 'ProfileExpert' ? <View>
                  <Text style={mainstyles.contatus_label}>LinkedIn URL</Text>
                  <TextInput style={mainstyles.contatus_input}
                    placeholder={'LinkedIn URL'} onChangeText={linkdin => this.setState({ linkdin })}
                    value={this.state.linkdin}
                    padding={8}
                    placeholderTextColor='#000'
                  >

                  </TextInput>

                </View> : null}

                {this.state.ProfileTag === 'ProfileExpert' ? <View>
                  <Text style={mainstyles.contatus_label}>Facebook URL</Text>
                  <TextInput style={mainstyles.contatus_input}
                    placeholder={'Facebook URL'} onChangeText={facebook => this.setState({ facebook })}
                    value={this.state.facebook}
                    padding={8}
                    placeholderTextColor='#000'
                  >
                  </TextInput>

                </View> : null}

                <View>
                  <Text style={mainstyles.contatus_label}>Company Name</Text>
                  <TextInput style={mainstyles.contatus_input} placeholder={'Company Name'} onChangeText={companyname => this.setState({ companyname })}
                    value={this.state.companyname}
                    padding={8}
                    placeholderTextColor='#000'

                  >

                  </TextInput>

                </View>

                <View>
                  <Text style={mainstyles.contatus_label}>Education Qualification</Text>
                  <TextInput style={mainstyles.contatus_input} placeholder={'Education Qualification'} onChangeText={Qualification => this.setState({ Qualification })}
                    value={this.state.Qualification}
                    padding={8}
                    placeholderTextColor='#000'


                  ></TextInput>

                </View>
                <View>
                  <Text style={mainstyles.contatus_label}>Area Of Expertise Fields</Text>
                  <TextInput style={mainstyles.contatus_input} placeholder={'Area Of Expertise Fields'}
                    onChangeText={Expertise => this.setState({ Expertise })}
                    value={this.state.Expertise}
                    padding={8}
                    placeholderTextColor='#000'
                  ></TextInput>
                </View>
                <View>
                  <Text style={mainstyles.contatus_label}>Occupation</Text>
                  <TextInput style={mainstyles.contatus_input} placeholder={'Occupation'} onChangeText={Occupation => this.setState({ Occupation })}
                    value={this.state.Occupation}
                    placeholderTextColor='#000'
                    padding={8}
                  ></TextInput>

                </View>


                <View>
                  <Text style={mainstyles.contatus_label}>Address</Text>
                  <TextInput style={mainstyles.contatus_input} placeholder={'Address'} onChangeText={Address => this.setState({ Address })}
                    value={this.state.Address}
                    padding={8}
                    placeholderTextColor='#000'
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

                {/* {this.state.ProfileTag === 'ProfileExpert' ? <View style={{ margin: 5, marginLeft: 15, marginTop: 8 }}>

                <Text style={{
                  fontSize: 16,
                  color: '#BCBBBB',
                  marginLeft: 5,
                }} >Description</Text>
              </View> : null}
              {this.state.ProfileTag === 'ProfileExpert' ? <View style={{ margin: 5 }}>
                <TextInput style={{ height: 85, textAlignVertical: 'top', color: 'black', width: "90%", borderColor: '#C8C8C8', borderWidth: 1, marginLeft: 15, marginRight: 15, marginTop: 3, paddingLeft: 10 }}
                  onChangeText={description => this.setState({ description })}
                  value={this.state.description}
                  placeholderTextColor='#C7C7CD'
                ></TextInput>

              </View> : null} */}

              </View>

            </View>
          </View>
          <View style={mainstyles.submitBtnCss}>
            {this.state.ProfileTag === 'ProfileExpert' ?
              <TouchableOpacity
                onPress={() => this.Save_Edit_Expert()}

              >

                <Text style={mainstyles.submitBtnTextCss} >Save</Text>
              </TouchableOpacity> : this.state.ProfileTagEndUser === 'ProfileTagEndUser' ? <TouchableOpacity
                onPress={() => this.Save_Edit_User()}

              >

                <Text style={mainstyles.submitBtnTextCss}>Save</Text>
              </TouchableOpacity> : <TouchableOpacity
                onPress={() => this.Save_Profile()}

              >

                  <Text style={mainstyles.submitBtnTextCss}>Save</Text>
                </TouchableOpacity>}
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