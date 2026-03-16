import React, { Component } from 'react';
import { StyleSheet, ScrollView, Dimensions, TouchableOpacity, FlatList, View, Text, Image, BackHandler, Alert, ActivityIndicator, StatusBar, PermissionsAndroid, Platform, Linking } from 'react-native';
import HTML from 'react-native-render-html';
import Spinner from 'react-native-loading-spinner-overlay';
import { WebView } from 'react-native-webview';
import { StackActions, NavigationActions, SafeAreaView } from 'react-navigation';
import RNDM from 'react-native-easy-downloader';
//import RNFetchBlob from 'rn-fetch-blob';
import Toast from 'react-native-simple-toast';
import RNFetchBlob from 'react-native-fetch-blob'
import ProgressLoader from 'rn-progress-loader';
import Constants from '../Constants';
import Icon from 'react-native-vector-icons/FontAwesome';
export default class KnowledgeCenter extends Component {
    static navigationOptions = {
        title: 'Knowledge Center',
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
        this.getknwledgeData();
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
        return true;
    }

    state = {
        isLoading: true,
        htmlContent: '',
        links_Array: [],
        content: ''
    }

    getknwledgeData = async() => {
        var res = await Constants.isNetworkAvailable();
      if (!res) {
        return false;
      }
        this.setState({ isLoading: true });
        var params = {
            'page_name': 'knowledge-center'
        };
        console.log('params', params)
        var formData = new FormData();

        for (var k in params) {
            formData.append(k, params[k]);
        }


        fetch(Constants.FullURL + '/common/get_page_by_id_mobile', {
            method: 'POST',
            body: formData,
        }).then((response) => response.json())
            .then((responseJson) => {
                console.log(responseJson)
                if (responseJson.status === true) {
                    //Alert.alert(responseJson.url);
                    const content = (responseJson.content);
                    //console.log(responseJson.content);
                    this.setState(
                        {
                            isLoading: false,
                            dataSource: responseJson.documents,
                            links_Array: responseJson.links,
                            content: responseJson.content,

                            //   total_inbox:type.total
                        },
                        function () {
                            // this.arrayholder = type.queries;
                            this.arrayholder = responseJson.documents
                        }
                    );
                } else if (responseJson.status === false) {
                    this.setState({
                        isLoading: false
                    });
                    Alert.alert('Error', responseJson.message);
                }
            })
            .catch(error => {
                this.setState({ isLoading: false });
               // console.log(error);
            })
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


    checkPermission = async (value) => {

        //Function to check the platform
        //If iOS the start downloading
        //If Android then ask for runtime permission
        if (Platform.OS === 'ios') {
            this.downloadImage(value);
        } else {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                    {
                        title: 'Storage Permission Required',
                        message: 'This app needs access to your storage to download File',
                    }
                );
                if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                    //Once user grant the permission start downloading
                    console.log('Storage Permission Granted.');
                    this.downloadImage(value);
                } else {
                    //If permission denied then show alert 'Storage Permission Not Granted'
                    alert('Storage Permission Not Granted');
                }
            } catch (err) {
                //To handle permission related issue
                console.warn(err);
            }
        }
    };
    downloadImage = (uri) => {
        //let dirs = RNFetchBlob.fs.dirs
        //const { config, fs } = RNFetchBlob;
        //  const downloads = fs.dirs.DownloadDir;
        // let downloads = 'file://' + RNFetchBlob.fs.dirs.DownloadDir;
        const { config, fs } = RNFetchBlob
        let PictureDir = fs.dirs.DownloadDir // this is the pictures directory. You can check the available directories in the wiki.
        let options = {
            fileCache: true,
            addAndroidDownloads: {
                useDownloadManager: true, // setting it to true will use the device's native download manager and will be shown in the notification bar.
                notification: true,
                // path:  PictureDir + "/GRC_Homepage.pdf", // this is the path where your downloaded file will live in
                path: PictureDir + uri.split('/').pop(), // this is the path where your downloaded file will live in
                description: 'pdf'
            }
        }
        config(options).fetch('GET', uri).then((res) => {
            //alert("Success Downloaded");
          //  Toast.show('Downloaded Successfully', Toast.LONG);
            setTimeout(() => {
                Toast.show(responseJson.message, Toast.SHORT);
            }, 500);

            // do some magic here
        })

        //Main function to download the image
        //         let date = new Date(); //To add the time suffix in filename
        //         //Image URL which we want to download
        //         let image_URL =
        //         value;
        //         //Getting the extention of the file
        //         let ext = this.getExtention(image_URL);
        //         ext = '.' + ext[0];
        //         //Get config and fs from RNFetchBlob
        //         //config: To pass the downloading related options
        //         //fs: To get the directory path in which we want our image to download
        //         const { config, fs } = RNFetchBlob;
        //          let PictureDir = fs.dirs.DocumentDir;
        // //         console.log('hello',fs.dirs.DocumentDir)
        // // console.log('hello',fs.dirs.CacheDir)
        // // console.log('hello',fs.dirs.DCIMDir)
        // // console.log('hello',fs.dirs.DownloadDir)

        //         let options = {
        //           fileCache: true,
        //          // path: `${RNFetchBlob.fs.dirs.DownloadDir}/${filename}.${ext}`,
        //           addAndroidDownloads: {
        //             //Related to the Android only
        //             path: `${RNFetchBlob.fs.dirs.DownloadDir}/.${ext}`, // path needed duplicating here
        //             useDownloadManager: true, // without this it works < android 10 , but crashes in android 10
        //             notification: true,
        //            // title,
        //            // mime: mimeType,
        //             mediaScannable: true,
        //         },
        //         };
        //         config(options)

        //           .fetch('GET', image_URL)
        //           .then(res => {
        //             //Showing alert after successful downloading
        //             console.log('res -> ', JSON.stringify(res));
        //           //  alert('Image Downloaded Successfully.');
        //             Toast.show('Image Downloaded Successfully.', Toast.SHORT);

        //           })
        //           .catch(err => console.warn(err));
    };

    getExtention = filename => {
        //To get the file extension
        return /[.]/.exec(filename) ? /[^.]+$/.exec(filename) : undefined;
    };
    checkUrl = (url) => {
        var pattern = /^((http|https|ftp):\/\/)/;

        if (!pattern.test(url)) {
            url = "http://" + url;
        }
        return url;
    }

    render() {
        // if (this.state.isLoading) {
        //     return (
        //         <View style={stylesIndi.container}>
        //             <ActivityIndicator
        //                 size="large"
        //                 color='#0ea457'
        //                 style={stylesIndi.activityIndicator} />
        //         </View>
        //     );
        // }
        //var htmlContent = ('<div class=\"row\">\r\n<div class=\"col-md-3 col-sm-3 col-xs-12\">\r\n<h3 class=\"title bord-b\">About GreenTIP</h3>\r\n</div>\r\n<div class=\"col-md-9 col-sm-9 col-xs-12 pl-5\">\r\n<h3 class=\"title text-left\">GRC GreenTIP (Technical Interactive Platform)</h3>\r\n\r\n<div class=\"panel-group\">\r\n<div class=\"panel panel-default\">\r\n<p class=\"text-content\">\r\nGreenTIP is an interactive platform developed by Grass Roots Research &amp; Creation India (P) Limited to hand-hold with stakeholders in the field of environment for sustainable development. GRC India (P) Ltd. is a pioneer environmental consultancy organization working in the field of environment and EIA since 2006.  GRC India has been providing optimal solutions for Environmental Clearances for Industrial and Infrastructural sectoral projects. We have a pool of experts for the entire range of functional areas, who can guide and provide the most satisfactory solutions in the environmental field.</p>\r\n<p class=\"text-content\">\r\nFor more information regarding GRC India, you can visit our website <a href=\"http://www.grc-india.com/\" target=\"_blank\">www.grc-india.com</a><br><br>\r\nThe modus operandi for creating the GreenTIP platform is to make people aware of environmental\r\nissues and their probable and possible solutions which they try and find out at various locations...\r\n</p>\r\n<div class=\"panel-heading\">\r\n<h4 class=\"panel-title\">\r\n<a data-toggle=\"collapse\" href=\"#collapse1\" class=\"down-arrow\" aria-expanded=\"true\" aria-controls=\"collapseOne\"> <img src=\"http://demo.triazinesoft.com/greentip_live/assets/img/down-arrow.png\" alt=\"\"> </a>\r\n</h4>\r\n</div>\r\n<div id=\"collapse1\" class=\"panel-collapse collapse in\" aria-expanded=\"false\" style=\"\">\r\n<div class=\"panel-footer\">\r\n                                    <p class=\"text-content\">\r\n                                        GreenTIP is an interactive platform developed by Grass Roots Research &amp; Creation India (P) Limited to hand-hold with stakeholders in the field of environment for sustainable development. GRC India (P) Ltd. is a pioneer environmental consultancy organization working in the field of environment and EIA since 2006.  GRC India has been providing optimal solutions for Environmental Clearances for Industrial and Infrastructural sectoral projects. We have a pool of experts for the entire range of functional areas, who can guide and provide the most satisfactory solutions in the environmental field.</p>\r\n                                    <p class=\"text-content\">\r\n                                        For more information regarding GRC India, you can visit our website <a href=\"http://www.grc-india.com/\" target=\"_blank\">www.grc-india.com</a><br><br>\r\n                                        The modus operandi for creating the GreenTIP platform is to make people aware of environmental\r\n                                        issues and their probable and possible solutions which they try and find out at various locations...\r\n                                    </p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-md-3 col-sm-3 col-xs-12\">\r\n                    <h3 class=\"title bord-b\">How <br>GreenTIP Works?</h3>\r\n                </div>\r\n                <div class=\"col-md-9 col-sm-9 col-xs-12 pl-5\">\r\n                    <div class=\"howit-work\">\r\n                        <h3 class=\"title text-left\">GreenTIP platform is a web-based portal developed for those professionals who are trying to find environmental solutions and this portal provides the best solutions with concrete answers. </h3>\r\n                        <ul class=\"list-group\">\r\n                            <li class=\"list-item\"><img src=\"/assets/img/work-icon.png\" alt=\"\"> <p>A new user will initially have to visit this website grcgreentip.com and sign up as a user before posting any query</p> </li>\r\n                            <li class=\"list-item\"><img src=\"/assets/img/work-icon.png\" alt=\"\"> <p>Once logged in as a user, one can ask questions related to Construction, Real Estate, Environmental Clearance, NOCs, Mining, Envio-legal matters, and similar sectoral queries by selecting the category from the drop-down list</p></li>\r\n                            <li class=\"list-item\"><img src=\"/assets/img/work-icon.png\" alt=\"\"> <p>Once a query is posted, it will be notified on our portal and it will be assigned to our experts to provide timely answer and solution to it</p></li>\r\n                            <li class=\"list-item\"><img src=\"/assets/img/work-icon.png\" alt=\"\"> <p>For posting any query, click on \"Post Your Query\" box at the About Us page, log in as a user and then select the category and type your comments in the query box.</p></li>\r\n                        </ul>\r\n                    </div>\r\n                </div>\r\n            </div>').trim();

        return (
            <SafeAreaView>
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between', flexDirection: 'column' }}
                    style={{ backgroundColor: 'white' }}
                >
                    <View style={{ flex: 1 }} >

                        <ProgressLoader
                            visible={this.state.isLoading}
                            isModal={true} isHUD={true}
                            hudColor={"#00A637"}
                            style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}
                            color={"#FFFFFF"} />
                        {/* <WebView
                    style={styles.container}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    scalesPageToFit={false}
                    source={{ html: this.state.htmlContent }}
                /> */}
                        <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />


                        <View style={{ backgroundColor: '#F7F3E6' }} >

                            {/* <View>
                                <Image style={{
                                    alignSelf: 'center'
                                }} resizeMode='contain' source={require('../imgs/knowledge_.png')} />
                            </View> */}

                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 5, marginLeft: 10, marginRight: 10, marginBottom: 10, fontsize: 20 }}>
                                {/* <Text style={{ color: 'black', fontSize: 18, marginTop: 2 }} onPress={() => this.props.navigation.navigate('ForgotPassword')}>{this.state.content}</Text> */}
                                <HTML html={this.state.content} imagesMaxWidth={Dimensions.get('window').width} />

                            </View>

                        </View>
                        <View style={{ marginTop: 10 }}>
                            <FlatList
                                data={this.state.dataSource}
                                ItemSeparatorComponent={this.FlatListItemSeparator}
                                enableEmptySections={true}
                                renderItem={({ item }) => (
                                    //     <View  style={{ flex: 1}}>
                                    //  <Text style={{ color: 'white', padding: 5, fontSize: 15, color: '#444', fontWeight: '600', marginLeft: 6, marginRight: 5, marginTop: 8 }}>{item.value}  </Text>

                                    //     </View>
                                    <TouchableOpacity onPress={() => {
                                        this.checkPermission(item.value)
                                    }}>

                                        <View style={{ flexDirection: 'row', textAlign: 'left', marginTop: 10, marginLeft: 10, marginRight: 10, marginBottom: 5, padding: 5 }}>
                                            {/*  {item.value.split('.').pop() == 'pdf' ? <Image source={require('../imgs/pdf.png')} style={{}} /> : item.value.split('.').pop() == 'doc' ? <Image source={require('../imgs/word.png')} style={{}} /> : null} */}
                                            {/* <Image source={require('../imgs/pdf.png')} style={{}} /> */}
                                            <Text style={{ alignSelf: "center", color: 'black', marginLeft: 10, fontSize: 16 }}>{item.name}</Text>
                                            <View style={{ alignSelf: 'center', position: 'absolute', top: '1%', right: 2 }}>
                                                <Image source={require('../imgs/download.png')} style={{ tintColor: '#00AC52' }} />
                                                {/*  <Text><Icon name="eye" size={20} color="#00AD39" /> View</Text> */}
                                            </View>

                                        </View>
                                    </TouchableOpacity>

                                )}
                                keyExtractor={(item, index) => index.toString()}
                            />
                        </View>
                        <View
                            style={{
                                height: 1,
                                width: '100%',
                                backgroundColor: '#ccc'
                            }}
                        />
                        <View style={{ marginBottom: 5, }}>
                            <FlatList
                                data={this.state.links_Array}
                                ItemSeparatorComponent={this.FlatListItemSeparator}
                                enableEmptySections={true}
                                renderItem={({ item }) => (
                                    //     <View  style={{ flex: 1}}>
                                    //  <Text style={{ color: 'white', padding: 5, fontSize: 15, color: '#444', fontWeight: '600', marginLeft: 6, marginRight: 5, marginTop: 8 }}>{item.value}  </Text>

                                    //     </View>
                                    <TouchableOpacity onPress={() => Linking.openURL(this.checkUrl(item.value))}>
                                        <View style={{ flexDirection: 'row', textAlign: 'left', marginTop: 10, marginLeft: 10, marginRight: 10, marginBottom: 5, padding: 5 }}>
                                            <View style={{ flexDirection: 'row',width:'90%'}}>
											<Image source={require('../imgs/web-link.png')} style={{}} />
                                            <Text style={{ alignSelf: "center", color: 'black',marginLeft:5,fontSize: 15,flexShrink: 2 }}>{item.value}</Text></View>
                                            <View style={{ width:'10%'}}>
                                                <Image source={require('../imgs/link.png')} style={{ tintColor: '#00AC52' }} />
                                            </View>

                                        </View>
                                    </TouchableOpacity>

                                )}
                                keyExtractor={(item, index) => index.toString()}
                            />

                        </View>
                        <View
                            style={{
                                height: 1,
                                width: '100%',
                                backgroundColor: '#ccc'
                            }}
                        />
                    </View>
                </ScrollView>

            </SafeAreaView>


        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
});
const stylesIndi = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 70,
        backgroundColor: '#fff'
    },
    activityIndicator: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 80
    }
})