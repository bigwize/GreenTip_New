import React, { Component } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  TouchableHighlight,
  Image,
  ImageBackground,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
  BackHandler,
  FlatList,
  StatusBar
} from 'react-native';
import DatePicker from 'react-native-datepicker';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-community/async-storage';
import ProgressLoader from 'rn-progress-loader';
import { NavigationEvents } from "react-navigation";
import Constants from '../Constants';
import DateFilter from '../Component/dateFilter';
import mainstyles from '../Component/mainstyles';
export default class AdminRespondQuery extends Component {
  static navigationOptions = ({ navigation }) => {
    const respond_query = navigation.getParam('respond_query');
    return {
      title: 'Respond',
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
            <Text style={{ color: '#FFFFFF', fontSize: 12, textAlign: 'center', fontWeight: 'bold' }}>{respond_query}</Text>
          </View>
        </View>
      )
    }
  }

  state = {
    isLoading: false,
    imgPath: '',
    date: '',
    date_End: '',
    dataSource: [],
    currentPage: 1,
    per_page: Constants.PerPage,
    isFirstTime: true,
    total: 0,


  }


  componentWillMount() {
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
    this.DashboardDataRespond();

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

  constructor() {
    
    super();
    this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
  }


  FlatListItemSeparator = () => {
    return (
      <View
        style={{
          height: 1,
          width: '100%',
          backgroundColor: '#ccc'
        }}
      />
    );
  }
  DashboardDataRespond = async () => {
    this.setState({ isLoading: true });
    var res = await Constants.isNetworkAvailable();
      if (!res) {
        return false;
      }
    const userIdnewww = await AsyncStorage.getItem('id')

    var params = {
      'user_id': userIdnewww,
      'response_type': 'in_progress_query',
      'start': this.state.currentPage,
      'per_page': this.state.per_page
    };

    console.log('params', params)

    var formData = new FormData();

    for (var k in params) {
      formData.append(k, params[k]);
    }

    fetch(Constants.FullURL + '/users/dashboard', {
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
          console.log('mukeshhhhhh', type)

          this.setState(
            {
              isLoading: false,
              dataSource: this.state.currentPage == 1 ? type.queries : [...this.state.dataSource, ...type.queries],
              imgPath: type.imagepath,
              total: type.total,
              isFirstTime: (type.queries.length == 0) ? false : true
            },
            function () {
              this.arrayholder = type.queries;
            }
          );


          //Alert.alert(responseJson.message);

        } else if (responseJson.status === false) {
          Alert.alert('Error', responseJson.message);
        }
      })
      .catch(error => {
        this.setState({ isLoading: true });
        //console.log(error);
      })

  }

  ResetData = async () => {
    this.setState({ date: '' });
    this.setState({ date_End: '' });
    this.setState({ currentPage: 1 });
    this.DashboardDataRespond();

  }


  getData = (data) => {
    console.log('mydate', data.date);
    const newData = this.arrayholder.filter(function (item) {

      //applying filter for the inserted text in search bar
      return item.asked_date.substring(0, item.asked_date.length - 9) >= data.date && item.asked_date.substring(0, item.asked_date.length - 9) <= data.date_End

    });
    this.setState({
      dataSource: newData,

    });
  }

  handleLoadMore = async () => {
    console.log('load more handled');
    if (this.state.isFirstTime) {
      this.setState({
        currentPage: this.state.currentPage + 1
      })
      this.DashboardDataRespond();
    }

  }
  render() {


    return (
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />

        <ProgressLoader
          visible={this.state.isLoading}
          isModal={true} isHUD={true}
          hudColor={"#00A637"}
          style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}
          color={"#FFFFFF"} />
        <NavigationEvents
          onDidFocus={this.DashboardDataRespond}
          onWillFocus={() => this.setState({ isLoading: false, currentPage: 1 })}

        />
        <View style={{ backgroundColor: '#fff' }}>
          <DateFilter getData={this.getData} ResetData={this.ResetData} />
        </View>
        {this.state.dataSource.length === 0 ? <View style={mainstyles.norecordFound}>
          <Text style={mainstyles.norecordFound_Text}>No Query found here</Text>
        </View> : null}


        <FlatList
          data={this.state.dataSource}
          ItemSeparatorComponent={this.FlatListItemSeparator}
          initialNumToRender={this.state.per_page}   // how many item to display first
          onEndReachedThreshold={0.5}
          onEndReached={() => this.callOnScrollEnd = true}
          onMomentumScrollEnd={() => {
            this.callOnScrollEnd && this.handleLoadMore()
            this.callOnScrollEnd = false
          }}
          bounces={false}
          //Item Separator View
          renderItem={({ item }) => (
            <View style={{ flex: 0 }}>
              <TouchableOpacity onPress={() => this.props.navigation.navigate('RespondAnswer', { adminData: item, imgpath: this.state.imgPath, id: item.id, 'img': item.user_image, adminDataaaa: item.answerData.user_id, })}>
                <View style={{ flexDirection: 'row', backgroundColor: '#FFFFFF' }}>
                  {item.user_image == null ? <Image source={require('../imgs/no_image.jpg')}
                    style={{ alignSelf: 'center', width: 50, height: 50, borderRadius: 150 / 2, marginLeft: 15 }} /> : <Image source={{ uri: this.state.imgPath + item.user_image }} style={{ alignSelf: 'center', width: 50, height: 50, borderRadius: 150 / 2, marginLeft: 15 }} />}
                  <View style={mainstyles.right_container}>
                    <Text style={mainstyles.query}>{item.question}  </Text>
                    <Text style={mainstyles.category_ask}>Category: {item.category_name} </Text>
                    <Text style={mainstyles.category_ask}>Ask: {item.asked_date} </Text>
                    <Text style={mainstyles.category_ask}>Asked By: {item.name} </Text>
                  </View>
                  <Image source={require('../imgs/forwardArr.png')} style={{ alignSelf: 'center', borderRadius: 150 / 2, marginRight: 5 }} />
                </View>
              </TouchableOpacity>
            </View>


          )}

          enableEmptySections={true}
          keyExtractor={(item, index) => index.toString()}
        />

      </View>
    );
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