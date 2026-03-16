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
import styles from './styles'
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
import Toast from 'react-native-simple-toast';
import { createStackNavigator } from 'react-navigation-stack';
import AsyncStorage from '@react-native-community/async-storage';
import { NavigationEvents } from "react-navigation";
import Spinner from 'react-native-loading-spinner-overlay';
import RadioGroup from 'react-native-radio-buttons-group';
import { CheckBox } from 'react-native-elements'
import ProgressLoader from 'rn-progress-loader';
import Constants from '../../Constants';
import mainstyles from '../../Component/mainstyles';
export default class EndUser extends Component {
    static navigationOptions = ({ navigation }) => {
        const { params = {} } = navigation.state;
        return {
            title: 'User Management',
            headerStyle: {
                backgroundColor: '#0ea457',
            },
            headerTintColor: '#FFFFFF',
            headerTitleAlign: 'center',

            headerTitleStyle: {
                fontSize: 20,

            },
            headerRight: (
                <View style={styles.container_header}>
                    <TouchableOpacity onPress={() => params.sendemail()} style={styles.container_header_email_icon}>

                        <View>
                            <Image source={require('../../imgs/email_icon.png')} style={{ marginRight: 40 }} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => params.handleSave()} style={styles.container_header_email_icon}>
                        <View  >
                            <Image source={require('../../imgs/filter_icon.png')} />
                        </View>
                    </TouchableOpacity>
                </View>
            )
        }
    }

    constructor(props) {
        super(props);
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.state = {
            isVisible: false, //state of modal default false
            isPopoverVisible: 0,
            popoverPlacement: 'left',
            isModalVisible: false,
            isLoading: false,
            spinner: true,
            imgPath: '',
            query_item: '',
            enduser_i: '',
            id: '',
            DiscardReason: '',
            checkedExpert: false,
            checked: [],
            dataSource: [],
            Checked_id: [],

            data: [
                {
                    label: 'Approved',
                    value: '1',
                    color: '#00A852',
                    size: 22
                },
                {
                    label: 'Blocked',
                    value: "2",
                    color: '#00A852',
                    size: 22
                },
                {
                    label: 'Pending',
                    value: '0',
                    color: '#00A852',
                    size: 22
                },

            ],
            currentPage: 1,
            per_page: Constants.PerPage,
            isFirstTime: true,
            total: 0,
        }

    }

    onPress = data => this.setState({ data });


    componentDidMount() {
        this.props.navigation.setParams({ handleSave: this._saveDetails.bind(this) });
        this.props.navigation.setParams({ sendemail: this._Send_Email_.bind(this) });

    }

    componentWillMount() {
        BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
        this.EndUser_Data();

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



    showPopover = (val) => {
        if (this.state.isPopoverVisible == val) {
            this.setState({ isPopoverVisible: 0 });
        } else {
            this.setState({ isPopoverVisible: val });
        }
        console.log(val);
    }


    _saveDetails() {
        this.setState({ isModalVisible: true })
    }

    _Send_Email_ = async () => {
        const { Checked_id, checked } = this.state;

        // console.log('this.state.checked', checked)

        if (Checked_id.toString() === '') {
            alert("Please select at least one checkbox"); return;
        }
        else {
            var that = this;
            var res = await Constants.isNetworkAvailable();
            if (!res) {
                return false;
            }
            this.setState({ isLoading: true });
            const userIdnewww = await AsyncStorage.getItem('id')
            const formData = new FormData();
            formData.append('user_id', userIdnewww);
            formData.append('purpose_hidden', '4');
            formData.append('csv_ids_hidden', Checked_id.toString());
            // console.log('APi Check ','106,105')
            fetch(Constants.FullURL + '/users/manage_end_users', {
                method: 'POST',
                headers: {
                    'authorisation': this.authorisationToken
                },
                body: formData,
            }).then((response) => response.json())

                .then((responseJson) => {
                    console.log(responseJson)
                    if (responseJson.status === true) {
                        const type = responseJson.data;

                        this.setState(
                            {
                                isLoading: false,
                            },
                            function () {
                                // this.arrayholder = type.queries;
                            }
                        );
                        // Alert.alert(responseJson.message);
                        // Toast.show(responseJson.message, Toast.SHORT);
                        setTimeout(() => {
                            Toast.show(responseJson.message, Toast.SHORT);
                        }, 500);
                        //    this.setState({ Checked_id: false});
                        //  this.setState({ checked: false });
                        that.setState({ checked: new Array() });
                        //  this.setState({Checked_id: this.state.Checked_id.filter(item => item !== e.target.value)});
                        //  this.setState({Checked_id:[...this.state.Checked_id_]});
                        that.setState({ Checked_id: new Array() });


                        this.EndUser_Data();



                    } else if (responseJson.status === false) {
                        Alert.alert('Error', responseJson.message);
                        this.setState({ isLoading: false });
                    }
                })
                .catch(error => {
                    this.setState({ isLoading: false });
                    // console.log(error);
                })
        }
    }
    EndUser_Data = async () => {
        this.setState({ isLoading: true });
        var res = await Constants.isNetworkAvailable();
        if (!res) {
            return false;
        }
        const userIdnewww = await AsyncStorage.getItem('id')
        var params = {
            'user_id': userIdnewww,
            'start': this.state.currentPage,
            'per_page': this.state.per_page,
            'list_by': 'end_user'
        };
        console.log('params', params)
        var formData = new FormData();

        for (var k in params) {
            formData.append(k, params[k]);
        }
        fetch(Constants.FullURL + '/users/admin_users', {
            method: 'POST',
            headers: {
                'authorisation': this.authorisationToken
            },
            body: formData,
        }).then((response) => response.json())

            .then((responseJson) => {
                console.log((responseJson))
                if (responseJson.status === true) {
                    const type = responseJson.data;
                    console.log('type', type)

                    this.setState(
                        {
                            isLoading: false,
                            dataSource: this.state.currentPage == 1 ? type.end_user_list : [...this.state.dataSource, ...type.end_user_list],
                            //  imgPath: type.imagepath
                            //   total_inbox:type.total
                            total: type.total,
                            isFirstTime: (type.end_user_list.length == 0) ? false : true
                        },
                        function () {
                            this.arrayholder = type.end_user_list;
                            // this.arrayholder = type.queries;
                        }
                    );


                    //Alert.alert(responseJson.message);

                } else if (responseJson.status === false) {
                    Alert.alert('Error', responseJson.message);
                    this.setState({ isLoading: false });
                }
            })
            .catch(error => {
                this.setState({ isLoading: false });
                // console.log(error);
            })

    }

    Delete_User = async (roleUserID) => {
        Alert.alert(
            'Are you sure you want to perform this action ?',
            '',
            [
                {
                    text: 'Cancel',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                },
                { text: 'OK', onPress: () => this.onDeleteBTN(roleUserID) },
            ]
        );
    }
    onDeleteBTN = async (roleUserID) => {
        var res = await Constants.isNetworkAvailable();
        if (!res) {
            return false;
        }
        this.setState({ isLoading: true });
        const userIdnewww = await AsyncStorage.getItem('id')

        var params = {
            'user_id': userIdnewww,
            'roleUserID': roleUserID,
        };
        console.log('params', params)
        var formData = new FormData();

        for (var k in params) {
            formData.append(k, params[k]);
        }

        fetch(Constants.FullURL + '/users/admin_delete_user', {
            method: 'POST',
            headers: {
                'authorisation': this.authorisationToken
            },
            body: formData,
        }).then((response) => response.json())

            .then((responseJson) => {
                console.log(responseJson)
                if (responseJson.status === true) {
                    const type = responseJson.data;
                    Alert.alert(responseJson.message);
                    this.setState(
                        {
                            isLoading: false,
                        },
                        function () {
                            // this.arrayholder = type.queries;
                        }
                    );
                    this.EndUser_Data();
                } else if (responseJson.status === false) {
                    Alert.alert('Error', responseJson.message);
                    this.setState({ isLoading: false });
                }
            })
            .catch(error => {
                this.setState({ isLoading: false });
                // console.log(error);
            })

    }

    SearchFilterFunction(name, email, status) {
        if (this.state.resetData == true) {
            this.EndUser_Data();
        } else if (name && status && !email) {
            this.state.newData = this.arrayholder.filter(function (item) {
                console.log(item.name == name && item.status == status);
                //applying filter for the inserted text in search bar
                if (item.status == status) {
                    const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
                    const textData = name.toUpperCase();
                    return itemData.indexOf(textData) > -1;
                }
            });
            if (this.state.newData.length != 0) {
                console.log(this.state.newData);
                console.log('yfukyhj654153');
                this.setState({ dataSource: this.state.newData, notFound: false });
            } else {
                console.log('yfukyhj');
                this.setState({ dataSource: '', notFound: true });
            }
        } else if (email && status && !name) {
            this.state.newData = this.arrayholder.filter(function (item) {
                //applying filter for the inserted text in search bar
                if (item.email && item.status == status) {
                    const itemData = item.email ? item.email.toUpperCase() : ''.toUpperCase();
                    const textData = email.toUpperCase();
                    return itemData.indexOf(textData) > -1;
                }
            });
            if (this.state.newData.length != 0) {
                this.setState({ dataSource: this.state.newData, notFound: false });
            } else {
                this.setState({ dataSource: '', notFound: true });
            }
        } else if (status && !name && !email) {
            this.state.newData = this.arrayholder.filter(function (item) {
                const itemData = item.status ? item.status.toUpperCase() : ''.toUpperCase();
                const textData = status.toUpperCase();
                return itemData.indexOf(textData) > -1;
            });
            if (this.state.newData.length != 0) {
                this.setState({ dataSource: this.state.newData, notFound: false });
            } else {
                this.setState({ dataSource: '', notFound: true });
            }
        } else if (name && email && status) {
            this.state.newData = this.arrayholder.filter(function (item) {
                //applying filter for the inserted text in search bar
                if (item.email && item.status == status) {
                    const itemData = item.email ? item.email.toUpperCase() : ''.toUpperCase();
                    const textData = email.toUpperCase();
                    return itemData.indexOf(textData) > -1;
                }
            });
            if (this.state.newData.length != 0) {
                this.setState({ dataSource: this.state.newData, notFound: false });
            } else {
                this.setState({ dataSource: '', notFound: true });
            }
        }
        this.setState({
            name: name ? name : '',
            email: email ? email : ''
        });
        this.setState({ isModalVisible: false, resetData: false })
    }

    handleChange = (index, item) => {
        let checked = [...this.state.checked];
        //  if(checked[index])

        checked[index] = !checked[index];
        this.setState({ checked });


        // console.log('checked[index]', checked[index])
        let Checked_Array = this.state.Checked_id;

        if (checked[index]) {
            Checked_Array.push(parseInt(item));
            //  alert('1')
        } else {

            Checked_Array.pop(index, 1);
            // alert('2')

        }
        this.setState({ Checked_id: Checked_Array });

        console.log('hand', this.state.Checked_id);


    }

    handleLoadMore = async () => {
        console.log('load more handled');
        if (this.state.isFirstTime) {
            this.setState({
                currentPage: this.state.currentPage + 1
            })
            this.EndUser_Data();
        }

    }
    render() {
        let selectedButton = this.state.data.find(e => e.selected == true);
        selectedButton = selectedButton ? selectedButton.value : this.state.data[0].label;
        const { checkedExpert } = this.state;

        let { dataSource, checked, Checked_id } = this.state;

        // if (this.state.isLoading) {
        //     return (
        //         <View style={styles.containerIndi}>
        //             <ActivityIndicator
        //                 visible={this.state.isLoading}
        //                 size="large"
        //                 color='#0ea457'
        //                 style={styles.activityIndicator} />
        //         </View>
        //     );
        // }
        return (

            <View style={{ flex: 1, backgroundColor: 'white' }}>
                <ProgressLoader
                    visible={this.state.isLoading}
                    isModal={true} isHUD={true}
                    hudColor={"#00A637"}
                    style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}
                    color={"#FFFFFF"} />
                <NavigationEvents
                    onDidFocus={this.EndUser_Data}
                    onWillFocus={() => this.setState({ isLoading: false, currentPage: 1 })}
                />
                <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />



                <View style={styles.container}>
                    <View style={styles.container_child}>
                        <Modal transparent={true}
                            animationType={"fade"}
                            isVisible={this.state.isModalVisible}>
                            <View style={styles.model}>
                                <View style={styles.model_child}>
                                    <Text style={styles.model_text}>Filter Your Results</Text>

                                </View>
                                <TouchableOpacity onPress={() => {
                                    this.setState({ isModalVisible: false })
                                }}>
                                    <Image source={require('.././../imgs/close.png')}
                                        style={styles.model_close} />
                                </TouchableOpacity >
                            </View>
                            <View
                                style={styles.model_Vi}
                            />
                            <View style={{ backgroundColor: '#FFFFFF' }}>
                                <Text style={styles.model_name}>Name</Text>

                                <TextInput style={styles.input}
                                    underlineColorAndroid="transparent"
                                    placeholder="Enter user name"
                                    placeholderTextColor='#000'
                                    autoCapitalize="none"
                                    paddingLeft={10}
                                    onChangeText={name => this.setState({ name })}
                                    value={this.state.name}
                                />
                            </View>

                            <View style={{ backgroundColor: '#FFFFFF' }}>
                                <Text style={styles.model_name}>Email Address</Text>

                                <TextInput style={styles.input}
                                    underlineColorAndroid="transparent"
                                    placeholder="Enter email address"
                                    autoCapitalize="none"
                                    paddingLeft={10}
                                    onChangeText={Email_Search => this.setState({ Email_Search })}
                                    value={this.state.Email_Search}
                                />
                            </View>


                            <View style={{ backgroundColor: '#FFFFFF' }}>
                                <Text style={styles.model_name}>Status</Text>
                            </View>

                            <View style={{
                                backgroundColor: '#FFFFFF',
                                justifyContent: 'flex-start',
                                alignItems: 'flex-start'
                            }}>

                                <View style={styles.model_Radio_Group}>
                                    <RadioGroup radioButtons={this.state.data} onPress={this.onPress} flexDirection='row' color='red' />
                                </View>
                            </View>

                            <View style={{
                                flexDirection: 'row',
                            }}>


                                <TouchableOpacity style={styles.model_Reset}
                                    onPress={() => this.setState({ name: '', Email_Search: '', selectedButton: this.state.data[0].value, notFound: false, resetData: true })}>
                                    <Text style={styles.model_text}>Reset</Text>
                                </TouchableOpacity>

                                <TouchableHighlight underlayColor="transparent" style={styles.model_Search}
                                    onPress={() => {
                                        this.SearchFilterFunction(this.state.name, this.state.Email_Search, selectedButton);
                                    }}>
                                    <Text style={styles.model_text}>Search</Text>
                                </TouchableHighlight>

                            </View>

                        </Modal>
                    </View>

                </View>

                <View style={{ flex: 1 }}>
                    {this.state.notFound ? <Text style={styles.notFound}>No user found here</Text> : null}
                    <FlatList
                        data={this.state.dataSource}
                        keyExtractor={(item) => item.id}
                        ItemSeparatorComponent={() => <View
                            style={styles.FlatList}
                        />}
                        initialNumToRender={this.state.per_page}   // how many item to display first
                        onEndReachedThreshold={0.5}
                        onEndReached={() => this.callOnScrollEnd = true}
                        onMomentumScrollEnd={() => {
                            this.callOnScrollEnd && this.handleLoadMore()
                            this.callOnScrollEnd = false
                        }}
                        bounces={false}
                        extraData={this.state}
                        renderItem={({ item, index }) => (
                            <PopoverContainer >
                                <View style={{ flex: 1 }}>
                                    <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />
                                    <TouchableOpacity onPress={() => this.props.navigation.navigate('Profile', { 'ProfileTagEndUser': 'ProfileTagEndUser', 'name': item.name, 'email': item.email, 'contact_no': item.contact_no, 'company_name': item.company_name, 'education_qualification': item.education_qualification, 'expertise_field': item.expertise_field, 'occupation': item.occupation, 'status': item.status, 'created_on': item.created_on, 'id_': item.id, 'image': item.image, 'company_location': item.company_location, 'state': item.state, 'district': item.district, 'pin': item.pin, })}>

                                        <View style={styles.PopoverView}>
                                            <View style={styles.PopoverChild}>
                                                <View style={styles.PopoverCheckbox}>
                                                    <CheckBox onPress={() => this.handleChange(index, item.id)}
                                                        checked={checked[index]} Checked_id={Checked_id[item.id]} />
                                                </View>
                                                {item.image == null ? <Image source={require('../../imgs/no_image.jpg')}
                                                    style={{ alignSelf: 'center', width: 50, height: 50, borderRadius: 150 / 2 }} /> : <Image source={{ uri: 'http://grcgreentip.com/assets/uploads/users/' + item.image }}
                                                        style={{ alignSelf: 'center', width: 50, height: 50, borderRadius: 150 / 2 }} />}

                                                <View style={{ flex: 1, flexDirection: 'row', height: '100%' }}>
                                                    <View style={{ flex: 1, width: '100%', flexShrink: 1 }}>
                                                        <Text style={{ color: 'white', fontSize: 15, color: '#000', marginRight: 5, marginTop: 10, paddingLeft: 5, fontWeight: 'bold' }}> {item.name} </Text>
                                                        <Text style={{ color: 'white', fontSize: 14, color: '#000', marginTop: 2, marginRight: 5, paddingLeft: 5, flexShrink: 1 }}> {item.email}</Text>
                                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingBottom: 15 }}>
                                                            {item.status == 2 ? <Text style={{ color: 'white', fontSize: 14, color: '#000', marginTop: 2, paddingLeft: 5 }}> Status:</Text> : item.status == 1 ? <Text style={{ color: 'white', fontSize: 14, color: '#000', marginTop: 2, paddingLeft: 5 }}> Status:</Text> : item.status == 0 ? <Text style={{ color: 'white', fontSize: 14, color: '#000', marginTop: 2, paddingLeft: 5 }}> Status:</Text> : null}
                                                            {item.status == 2 ? <Text style={{ color: 'white', fontSize: 14, color: 'red', marginLeft: 5, marginTop: 2 }}>Rejected</Text> : item.status == 1 ? <Text style={{ color: 'white', fontSize: 14, color: '#008000', marginLeft: 5, marginTop: 2 }}>Completed</Text> : item.status == 0 ? <Text style={{ color: 'white', fontSize: 14, color: '#d6c400', marginLeft: 5, marginTop: 2 }}>Pending</Text> : null}
                                                        </View>
                                                    </View>
                                                    <Image source={require('../../imgs/forwardArr.png')} style={{ alignSelf: 'center', borderRadius: 150 / 2, marginRight: 5 }} />

                                                </View>

                                                <View style={styles.container}>

                                                    <Popover placement={this.state.popoverPlacement} arrowWidth={12}
                                                        arrowHeight={12} arrowColor="#0ea457" isVisible={this.state.isPopoverVisible === item.id} component={() => (
                                                            <View style={styles.pop_view} >

                                                                <TouchableOpacity onPress={() => this.props.navigation.navigate('EditProfile', { 'ProfileTagEndUser': 'ProfileTagEndUser', 'name': item.name, 'email': item.email, 'image': item.image, 'contact_no': item.contact_no, 'company_name': item.company_name, 'education_qualification': item.education_qualification, 'expertise_field': item.expertise_field, 'occupation': item.occupation, 'status': item.status, 'created_on': item.created_on, 'password': item.password, 'linkdin': item.linkdin, 'facebook': item.facebook, 'description': item.description, 'id': item.id, 'company_location': item.company_location, 'state': item.state, 'district': item.district, 'pin': item.pin, })}>

                                                                    <View style={styles.pop_view_child}>
                                                                        <Image source={require('../../imgs/edit_white_icon.png')} style={{ marginRight: 15 }} />

                                                                        <Text style={styles.edit_tv}>Edit</Text>
                                                                        <Text>
                                                                        </Text>
                                                                    </View>
                                                                </TouchableOpacity>

                                                                <TouchableOpacity onPress={() => {
                                                                    this.Delete_User(item.id);
                                                                }}
                                                                >
                                                                    <View style={styles.delete_icon}>
                                                                        <Image source={require('../../imgs/delete_white_icon.png')} style={{ marginRight: 15, tintColor: '#0ea457' }} />

                                                                        <Text style={styles.delete_tv}>Delete</Text>
                                                                        <Text>
                                                                        </Text>
                                                                    </View>

                                                                </TouchableOpacity>



                                                            </View>
                                                        )}>
                                                        <TouchableOpacity onPress={() => this.showPopover(item.id)}>
                                                            <Image source={require('../../imgs/dott.png')} style={styles.dott_icon} />
                                                        </TouchableOpacity>
                                                    </Popover>


                                                </View>

                                            </View>

                                        </View>
                                    </TouchableOpacity>

                                </View>
                            </PopoverContainer>

                        )}


                    />

                </View>



                <TouchableOpacity
                    activeOpacity={0.7}
                    style={styles.TouchableOpacityStyle}
                    onPress={() => this.props.navigation.navigate('AddEndUser')}
                >
                    <Image
                        source={{
                            uri: 'https://i.stack.imgur.com/bowrw.png',
                        }}
                        style={styles.FloatingButtonStyle}
                    />
                </TouchableOpacity>
            </View>


        )

    }
}







