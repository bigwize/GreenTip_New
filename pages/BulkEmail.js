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
    tintColor,
    ScrollView,
    StatusBar,
    FlatList,
    ActivityIndicator,
    Platform,
    checked,
    checkedEmail,
    Dimensions

} from 'react-native';
import { BackHandler } from 'react-native';
import { Checkbox } from 'react-native-paper';
import Toast from 'react-native-simple-toast';
import Modal from 'react-native-modal';
import { SearchBar } from 'react-native-elements';
const iconWallet = require("../imgs/close.png");
import AsyncStorage from '@react-native-community/async-storage';
const iconChecked = require("../imgs/ck.png");
import { NavigationEvents } from "react-navigation";
import DocumentPicker from 'react-native-document-picker';
const width = Dimensions.get("window").width;
const RNFS = require('react-native-fs');
import ProgressLoader from 'rn-progress-loader';
import Constants from '../Constants';
import mainstyles from '../Component/mainstyles'
export default class BulkEmail extends Component {
    static navigationOptions = {
        title: 'Bulk Email',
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
        //setting default state
        this.forceUpdateHandler = this.forceUpdateHandler.bind(this);
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.state = { isLoading: true, search: '' };
        this.arrayholder = [];
        this.state = {
            indexChecked: [],
            indexChecked_Name: []
        };
        this.state = {
            file_name: '',
            category_name: '',
            category_id: [],
            Subject: '',
            message: '',
            email: '',
            real_Path: '',
            real_Path_uri: '',
            real_Path_name: '',
            real_Path_type: ''
        };
    }
    state = {
        checked: false,
        termsAccepted: false,
        checkedEmail: false,
        isVisible: false, //state of modal default false
        isModalVisible: false,
        checkedUser: false,
        checkedExpert: false,
        mdchecked: false,
    };

    forceUpdateHandler() {
        this.forceUpdate();
    };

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

    toggleModal = () => {

        this.setState({ isModalVisible: !this.state.isModalVisible });
    };


    async componentDidMount() {
        var res = await Constants.isNetworkAvailable();
        if (!res) {
            return false;
        }
        return fetch(Constants.FullURL + '/common/industrial_categories')
            .then(response => response.json())
            .then(responseJson => {
                this.setState(
                    {
                        isLoading: false,
                        dataSource: responseJson.data,
                    },
                    function () {
                        this.arrayholder = responseJson.data;
                    }
                );
            })
            .catch(error => {
                // console.error(error);
            });
    }
    search = text => {
        console.log(text);
    };
    clear = () => {
        this.search.clear();
    };
    SearchFilterFunction(text) {
        //passing the inserted text in textinput
        const newData = this.arrayholder.filter(function (item) {
            //applying filter for the inserted text in search bar
            const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
            const textData = text.toUpperCase();
            return itemData.indexOf(textData) > -1;
        });
        this.setState({
            //setting the filtered newData on datasource
            //After setting the data it will automatically re-render the view
            dataSource: newData,
            search: text,
        });
    }
    ListViewItemSeparator = () => {
        //Item sparator view
        return (
            <View style={{
                height: 1,
                width: '85%',
                backgroundColor: '#ccc',
                marginLeft: '18%'
            }}
            />
        );
    };

    Add_Category = (name, id) => {
        // this.setState({
        //     category_name: name,
        //     category_id: id,
        // });

        //console.log('id',id)
        var newArray = this.state.category_id.slice();
        newArray.push(id);
        this.setState({ category_id: newArray, category_name: name })
        this.setState({ isModalVisible: !this.state.isModalVisible });
    }
    Fle_Picker = async () => {
        try {
            const res = await DocumentPicker.pick({
                type: [DocumentPicker.types.images, DocumentPicker.types.pdf, DocumentPicker.types.zip, DocumentPicker.types.allFiles],
            });
            const split = res.uri.split('/');
            const name = split.pop();
            const inbox = split.pop();
            const realPath = `${RNFS.TemporaryDirectoryPath}${inbox}/${name}`;
            this.setState({
                file_name: res.name,
                real_Path_uri: res.uri,
                real_Path_name: res.name,
                real_Path_type: res.type,
            });
            // console.log('uri', res.uri)
            // console.log('type', res.type)
            // console.log('name', res.name)
            // console.log('size', res.size)
        } catch (err) {
            if (DocumentPicker.isCancel(err)) {
                // User cancelled the picker, exit any dialogs or menus and move on
            } else {
                throw err;
            }
        }
    }
    validate_field = () => {
        const { first_name, email, message_user, isModalVisible, Check_Box, category_name, Subject, message, checkedEmail } = this.state;
        const reg = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}\b/i;
        const name_ = /^[a-zA-Z]+$/;
        // console.log('checkedEmail', checkedEmail)

        if (this.state.checked == undefined && this.state.checkedEmail == undefined && this.state.checkedUser == undefined && this.state.checkedExpert == undefined && this.state.mdchecked == undefined) {
            alert("Please select at least one checkbox")
            return false
        } else if (this.state.checkedEmail == true) {
            if (reg.test(email) === false) {
                alert("Enter Valid Email Address")
                return false
            }
            if (Subject == "") {
                alert("Please Enter Subject")
                return false
            }
            if (message == "") {
                alert("Please Enter Message")
                return false
            }
        }
        else if (this.state.checked == true) {
            if (category_name == "") {
                alert("Please select Industrial Category")
                return false
            }
            if (Subject == "") {
                alert("Please Enter Subject")
                return false
            }
            if (message == "") {
                alert("Please Enter Message")
                return false
            }
        }

        else if (this.state.checkedUser == true) {

            if (Subject == "") {
                alert("Please Enter Subject")
                return false
            }
            if (message == "") {
                alert("Please Enter Message")
                return false
            }
        }

        else if (this.state.checkedExpert == true) {

            if (Subject == "") {
                alert("Please Enter Subject")
                return false
            }
            if (message == "") {
                alert("Please Enter Message")
                return false
            }
        }
        else if (this.state.mdchecked == true) {

            if (Subject == "") {
                alert("Please Enter Subject")
                return false
            }
            if (message == "") {
                alert("Please Enter Message")
                return false
            }
        }
        // else if (this.state.checkedEmail == true) {
        //     if (Subject == "") {
        //         alert("Please Enter Subject")
        //         return false
        //     }
        // }

        // else if (this.state.checkedEmail == true) {
        //     if (message == "") {
        //         alert("Please Enter Message")
        //         return false
        //     }
        // }

        return true
    }
    Send_Email = async () => {
        if (this.validate_field()) {
            var res = await Constants.isNetworkAvailable();
            if (!res) {
                return false;
            }
            this.setState({ isLoading: true });
            var that = this;
            const userId = await AsyncStorage.getItem('id')
            const { message_user, email, Subject, message, real_Path, real_Path_uri, real_Path_name, real_Path_type, } = this.state;
            var photo = {
                uri: real_Path_uri,
                type: real_Path_type,
                name: real_Path_name
            };
            console.log('iddd', this.state.indexChecked.map(i => Number(i)))

            //console.log('photo', photo.uri)
            const formData = new FormData();
            formData.append("user_id", userId);
            if (this.state.checkedExpert == true) {
                formData.append("sent_to[0]", 'experts');
            }
            if (this.state.checkedUser == true) {
                formData.append("sent_to[1]", 'users');
            }
            if (this.state.checked == true) {
                formData.append("sent_to[2]", 'industrial_category');
            }
            formData.append("sent_to[3]", 'Admin');
            if (this.state.checkedEmail == true) {
                formData.append("sent_to[4]", 'emailid');
            }
            if (this.state.mdchecked == true) {
                formData.append("sent_to[5]", 'md');
            }
            formData.append("email", email.replace(/\s/g, ""));
            formData.append("category_id[0]", this.state.indexChecked.toString());
            formData.append("subject", Subject);
            formData.append("message", message);
            if (photo.uri != '' && photo.type != '' && photo.name != '') {
                formData.append('attachment_file', photo);
            }
            fetch(Constants.FullURL + '/users/bulkEmailNotification', {
                method: 'POST',
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                body: formData,
            }).then((response) => response.json())

                .then((responseJson) => {
                    console.log(responseJson)

                    if (responseJson.status === true) {

                        this.setState({
                            // isLoading: false,
                        });
                        // Alert.alert(responseJson.message);
                        this.setState({
                            isLoading: false,
                            file_name: '',
                            // checked: false,
                            // checkedEmail: false,
                            // checkedUser: false,
                            // checkedExpert: false,
                        });
                        //Alert.alert(responseJson.message);

                        setTimeout(() => {
                            Toast.show(responseJson.message, Toast.SHORT);
                        }, 500);


                        // const { checked } = this.state;
                        // const { checkedEmail } = this.state;
                        // const { checkedUser } = this.state;
                        // const { checkedExpert } = this.state;
                        that.setState({ checked: undefined });
                        that.setState({ checkedEmail: undefined });
                        that.setState({ checkedUser: undefined });
                        that.setState({ checkedExpert: undefined });
                        that.setState({ mdchecked: undefined });
                        that.setState({ file_name: '' });
                        that.setState({ message: '' });
                        that.setState({ Subject: '' });
                        that.setState({ real_Path_uri: '' });
                        that.setState({ real_Path_type: '' });
                        that.setState({ real_Path_name: '' });

                        //  console.log('email.trim', email.replace(/\s/g, ""))
                        //  console.log('photo.type', photo.type)
                        //  console.log('photo.name', photo.name)

                        // var photo = {
                        //     uri: '',
                        //     type: '',
                        //     name: ''
                        // };
                        // photo.uri = '';
                        // photo.type = '';
                        // photo.name = '';
                        this.forceUpdateHandler();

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

    checkCategory() {
        // console.log('categorysss', this.state.checked);
        this.setState({
            checked: !this.state.checked, category_name: '', category_id: [], indexChecked: [],
            indexChecked_Name: []
        });
    }

    Select_Category(id, name) {

        var indexChecked = [...this.state.indexChecked] // clone state
        var indexChecked_Name = [...this.state.indexChecked_Name] // clone state


        if (indexChecked.includes(id))
            indexChecked = indexChecked.filter(_id => _id !== id)
        else
            indexChecked.push(id)

        this.setState({ indexChecked })


        if (indexChecked_Name.includes(name))
            indexChecked_Name = indexChecked_Name.filter(_id => _id !== name)
        else
            indexChecked_Name.push(name)

        this.setState({ indexChecked_Name })

        // console.log('id', id)
        // var newArray = this.state.indexChecked.slice();
        // var newArray1 = this.state.indexChecked_Name.slice();

        // newArray.push(id);
        // newArray1.push(name);


        // this.setState({ indexChecked: newArray, indexChecked_Name: newArray1 })
    }
    render() {

        // if (this.state.isLoading) {
        //     return (
        //         <View style={stylesIndi.container}>
        //             <ActivityIndicator
        //                 visible={this.state.isLoading}
        //                 size="large"
        //                 color='#0ea457'
        //                 style={stylesIndi.activityIndicator} />
        //         </View>
        //     );
        // }
        const { checked } = this.state;
        const { checkedEmail } = this.state;
        const { checkedUser } = this.state;
        const { checkedExpert } = this.state;
        const { mdchecked } = this.state;
        return (
            <View style={{ flex: 1 }}>

                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', flexDirection: 'column' }}
                    style={{ backgroundColor: 'white' }}
                >
                    <View style={{ flex: 1 }}>
                        <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />
                        <ProgressLoader
                            visible={this.state.isLoading}
                            isModal={true} isHUD={true}
                            hudColor={"#00A637"}
                            style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}
                            color={"#FFFFFF"} />

                        <View>
                            <Text style={mainstyles.sendTo}>Send To *</Text>
                        </View>

                        <View style={{ flex: 1, flexDirection: 'column', paddingBottom: '20%' }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20 }}>
                                <Checkbox.Android status={checkedExpert ? 'checked' : 'unchecked'} onPress={() => { this.setState({ checkedExpert: !checkedExpert }); }} />
                                <Text style={{ fontSize: 12 }}> Experts</Text>
                                <View style={{ alignItems: 'center', flexDirection: 'row', justifyContent: 'center', flex: 1 }}>
                                    <Checkbox.Android status={checkedUser ? 'checked' : 'unchecked'} onPress={() => { this.setState({ checkedUser: !checkedUser }); }} />
                                    <Text style={{ fontSize: 12 }}>Users</Text>
                                </View>
                            </View>

                            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20 }}>
                                <Checkbox.Android status={checked ? 'checked' : 'unchecked'} onPress={() => { this.checkCategory() }} />
                                <Text style={{ fontSize: 12 }}> Industrial Category</Text>
                                <View style={{ alignItems: 'center', flexDirection: 'row', justifyContent: 'center', flex: 1, marginRight: 20 }}>
                                    <Checkbox.Android status={checkedEmail ? 'checked' : 'unchecked'} onPress={() => { this.setState({ checkedEmail: !checkedEmail }); }} />
                                    <Text style={{ fontSize: 12 }}>Only Email id</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 20 }}>
                                <Checkbox.Android status={mdchecked ? 'checked' : 'unchecked'} onPress={() => { this.setState({ mdchecked: !mdchecked }); }} />
                                <Text style={{ fontSize: 12 }}>MD</Text>

                            </View>
                            {
                                this.state.checkedEmail ?
                                    <View>
                                        <View style={{ flexDirection: 'row', borderRadius: 1, borderStyle: 'dashed', borderWidth: 1, borderColor: '#62D5A8', marginTop: 20, alignItems: 'center', marginLeft: 20, marginRight: 20 }}>
                                            <TextInput style={{ fontSize: 15, padding: 10, color: 'black', height: 45, width: "90%", }}
                                                placeholder={'Add email address'}
                                                underlineColorAndroid="transparent"
                                                keyboardType='email-address'
                                                placeholderTextColor='#000'
                                                maxLength={200}
                                                //value={this.state.email.trim()}
                                                onChangeText={email => this.setState({ email })}
                                            >

                                            </TextInput>

                                            <View style={{ position: 'absolute', right: 5, alignSelf: 'flex-end', padding: Platform.OS == 'ios' ? 5 : 10 }}>
                                                <Image source={require('../imgs/add_button.png')} style={{ width: 30, height: 30 }} />
                                            </View>
                                        </View>
                                        <Text style={{ fontSize: 12, color: '#CFCFCF', alignContent: 'flex-start', marginLeft: 20, marginRight: 20, marginTop: 5 }}>Add comma separated email address</Text>
                                    </View>
                                    : null
                            }
                            {
                                this.state.checked ?
                                    <View>
                                        <TouchableOpacity onPress={this.toggleModal}

                                        >
                                            <View style={{ flexDirection: 'row', borderRadius: 1, borderStyle: 'dashed', borderWidth: 1, borderColor: '#62D5A8', marginTop: 20, alignItems: 'center', marginLeft: 20, marginRight: 20 }}>
                                                <TextInput style={{ fontSize: 15, padding: 10, color: 'black' }
                                                }
                                                    underlineColorAndroid="transparent"
                                                    editable={false}
                                                    placeholderTextColor='#000'
                                                    placeholder={'Select Industrial Category'}
                                                // maxLength={200}

                                                >{this.state.indexChecked_Name.join(",")}
                                                </TextInput>
                                                <View style={{ position: 'absolute', right: 10, alignSelf: 'flex-end', padding: Platform.OS == 'ios' ? 5 : 10 }}>
                                                    <Image source={require('../imgs/add_button.png')} style={{ width: 30, height: 30 }} />
                                                </View>
                                            </View>
                                        </TouchableOpacity>

                                    </View>

                                    : null
                            }
                            <View >
                                <Text style={mainstyles.bulkemail_label}>Subject *</Text>
                                <TextInput
                                    style={{ height: 45, color: 'black', width: "90%", borderColor: '#C8C8C8', borderWidth: 1, marginLeft: 20, marginRight: 20, marginTop: 5 }}
                                    // Adding hint in TextInput using Placeholder option.
                                    placeholder="Subject"
                                    placeholderTextColor='#000'
                                    // Making the Under line Transparent.
                                    underlineColorAndroid="transparent"
                                    paddingLeft={10}
                                    fontSize={15}
                                    value={this.state.Subject}
                                    onChangeText={Subject => this.setState({ Subject })}

                                />
                            </View>

                            <View>
                                <Text style={mainstyles.bulkemail_label}>Message *</Text>
                                <TextInput
                                    style={{
                                        height: 150, color: 'black', width: "90%", borderColor: '#C8C8C8', borderWidth: 1, marginLeft: 20, marginRight: 20, marginTop: 10, textAlignVertical: 'top', color: '#000',
                                    }}
                                    // Adding hint in TextInput using Placeholder option.
                                    placeholder="Message"
                                    placeholderTextColor='#000'
                                    // Making the Under line Transparent.
                                    returnKeyType="done"
                                    underlineColorAndroid="transparent"
                                    paddingLeft={10}
                                    fontSize={15}
                                    blurOnSubmit={true}
                                    numberOfLines={10}
                                    multiline={true}
                                    value={this.state.message}
                                    onChangeText={message => this.setState({ message })}
                                />
                            </View>

                            <View>
                                <Text style={mainstyles.attachment}>Attachment</Text>
                            </View>
                            <TouchableHighlight underlayColor="#ffffff00" onPress={() => {
                                this.Fle_Picker();
                            }} >
                                <View style={{
                                    flexDirection: 'row', borderRadius: 1,
                                    borderStyle: 'dashed',
                                    borderWidth: 1,
                                    borderColor: '#62D5A8',
                                    marginTop: 20,
                                    alignItems: 'center',
                                    marginLeft: 20, marginRight: 20
                                }}>
                                    <TextInput style={{ fontSize: 15, padding: 10, width: '80%', color: 'black' }
                                    }
                                        underlineColorAndroid="transparent"
                                        placeholder={'Choose File'}
                                        editable={false}
                                        placeholderTextColor='#000'
                                    >{this.state.file_name}
                                    </TextInput>

                                    <View style={{ width: '10%', paddingLeft: 10, position: 'absolute', right: 10, alignSelf: 'flex-end', padding: Platform.OS == 'ios' ? 5 : 10 }}>

                                        <Image source={require('../imgs/upload_docc.png')} style={{ width: 30, height: 30 }} />

                                    </View>
                                </View>
                            </TouchableHighlight>

                        </View>

                        <View style={{
                            justifyContent: 'flex-start',
                            alignItems: 'flex-start'
                        }}>
                            <View style={{ flex: 1, height: '100%', justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'column' }}>
                                <Modal style={{ margin: 0 }} isVisible={this.state.isModalVisible}>
                                    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
                                        <View style={{ flexDirection: 'row', backgroundColor: '#FFFFFF', marginBottom: 2, marginTop: Platform.OS === 'ios' ? 20 : 0, }}>
                                            <View style={{ flex: 1, height: '100%' }}>
                                                <Text style={{ color: 'white', marginTop: 5, fontSize: 22, color: 'black', alignItems: 'center', alignSelf: 'center' }}>Add category</Text>
                                            </View>
                                            <TouchableOpacity onPress={this.toggleModal}>
                                                <Image source={require('../imgs/close.png')} style={{ borderRadius: 150 / 2, marginTop: 10, alignSelf: 'flex-end', padding: 5, marginRight: 5 }} />
                                            </TouchableOpacity>
                                        </View>

                                        <View style={stylessssss.container}>
                                            <View style={stylessssss.SectionStyle}>
                                                <Image
                                                    source={require('../imgs/search.png')}
                                                    style={stylessssss.ImageStyle}
                                                />
                                                <TextInput
                                                    style={{ flex: 1, padding: 10, color: 'black' }}
                                                    onChangeText={text => this.SearchFilterFunction(text)}
                                                    value={this.state.search}
                                                    placeholderTextColor='#C7C7CD'
                                                    onClear={text => this.SearchFilterFunction('')}
                                                    underlineColorAndroid="transparent"
                                                    placeholder={'Search Category'}

                                                />
                                            </View>
                                        </View>

                                        <View style={styles.viewStyle}>
                                            <FlatList
                                                data={this.state.dataSource}
                                                ItemSeparatorComponent={() => <View
                                                    style={{
                                                        height: 1,
                                                        width: '100%',
                                                        backgroundColor: '#ccc',
                                                    }}
                                                />}
                                                keyExtractor={(item) => item.id}
                                                extraData={this.state}
                                                //Item Separator View
                                                renderItem={({ item }) => (
                                                    <View style={styles_Cat.wrapContent}>
                                                        <TouchableHighlight
                                                            style={styles_Cat.boxSelect}
                                                            underlayColor="transparent"
                                                            onPress={() => this.Select_Category(item.id, item.name)}
                                                        // onPress={() => this.setState({ indexChecked: item.id, indexChecked_Name: item.name })}
                                                        >
                                                            <View style={styles_Cat.contentChecked}>
                                                                <Text style={styles_Cat.alignCenter}>{item.name}</Text>
                                                                {this.state.indexChecked.includes(item.id) ? <Image source={iconChecked} style={styles_Cat.iconChecked} /> : null}
                                                            </View>
                                                        </TouchableHighlight>
                                                    </View>

                                                )}
                                                enableEmptySections={true}
                                                style={{ marginTop: 10 }}
                                            />
                                            <TouchableHighlight onPress={() => {
                                                this.Add_Category(this.state.indexChecked_Name, this.state.indexChecked);
                                            }} style={[stylesssss.buttonContainer, stylesssss.loginButton]}
                                            //  onPress={()=>this.props.navigation.navigate('NewQuery')}
                                            >
                                                <Text style={stylesssss.loginText}>Add</Text>
                                            </TouchableHighlight>
                                        </View>

                                    </View>
                                </Modal>
                            </View>
                        </View>
                    </View>
                </ScrollView>

                <View style={{ justifyContent: 'flex-end' }}>
                    <TouchableOpacity
                        onPress={() => this.Send_Email()}

                        style={{
                            width: '100%', height: 55, backgroundColor: '#0ea457',
                            alignItems: 'center', justifyContent: 'center'
                        }}
                    >
                        <Text style={{ color: 'white', fontSize: 20 }}>Send</Text>
                    </TouchableOpacity>
                </View>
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

const styles_Cat = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#a8e9f4"
    },

    wrapContent: {
        position: 'relative',
        flexDirection: 'row',
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'flex-start',
        margin: 8,
        height: 40,
        paddingHorizontal: 10
    },

    boxSelect: {
        justifyContent: 'flex-start',
        alignContent: 'center',
        borderRadius: 5,
        paddingLeft: 10,
        width: width - 10
    },

    contentChecked: {
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%',
        flexDirection: 'row'
    },

    iconChecked: {
        marginRight: 30,
        tintColor: '#0ea457'

    },

    alignCenter: {
        lineHeight: 40,
        color: 'black'
    },

    title: {
        padding: 10
    }
});

const stylessssss = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginTop: 10
    },
    SectionStyle: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderBottomWidth: .5,
        borderColor: '#000',
        borderTopWidth: .5,
        height: 50,
        marginTop: 10,
    },
    ImageStyle: {
        padding: 10,
        margin: 5,
        height: 25,
        width: 25,
        marginRight: 5,
        resizeMode: 'stretch',
        alignItems: 'center',
        tintColor: '#D9D9D9',

    },

});

const styles = StyleSheet.create({
    viewStyle: {
        justifyContent: 'center',
        flex: 1,
        backgroundColor: '#FFFFFF'
    },
    textStyle: {
        padding: 10,
    },
    ImageStyle: {
        padding: 5,
        margin: 5,
        height: 18,
        marginLeft: 12,
        width: 18,
        resizeMode: 'stretch',
        alignItems: 'flex-start'
    },
    searchIcon: {
        padding: 10,
    },
    textInputStyle: {
        height: 50,
        borderWidth: 1,
        paddingLeft: 10,
        borderColor: '#C2C2C2',
        backgroundColor: '#ffffff',
    },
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
    },
    loginText: {
        color: 'white',
        fontSize: 18,
    }
});
