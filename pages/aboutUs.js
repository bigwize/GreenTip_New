import React, { Component } from 'react';
import { StyleSheet, ScrollView, Dimensions, View, BackHandler, Alert, ActivityIndicator, StatusBar,Text } from 'react-native';
import HTML from 'react-native-render-html';
import Spinner from 'react-native-loading-spinner-overlay';
import { WebView } from 'react-native-webview';
import Constants from '../Constants';
export default class AboutUS extends Component {
    static navigationOptions = ({ navigation }) => {
        const pageName = navigation.getParam('page_name');
        return{
            title: pageName,
            headerStyle: {
                backgroundColor: '#0ea457',
            },
            headerTintColor: '#FFFFFF',
            headerTitleAlign: 'center',
            headerTitleStyle: {
                fontSize: 20,
            }
        }
    };
    constructor(props) {
        super(props);
        this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
        this.getAboutUSData();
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
        htmlContent: ''
    }

    getAboutUSData = () => {
        this.setState({ spinner: true });
        const nav = this.props.navigation.state.params;
        console.log(nav.page_name);
        if(nav.page_name == 'About Us'){
            var params = {'page_name': 'about-us'};
        }else if(nav.page_name == 'Terms & condition'){
            var params = {'page_name': 'terms-and-conditions'};
        }else if(nav.page_name == 'Privacy policy'){
            var params = {'page_name': 'privacy-policy'};
            console.log(params);
        }
        
        console.log('params', params)
        var formData = new FormData();

        for (var k in params) {
            formData.append(k, params[k]);
        }

        fetch(Constants.FullURL+'/common/get_page_by_id_mobile', {
            method: 'POST',
            body: formData,
        }).then((response) => response.json())
            .then((responseJson) => {
                console.log(responseJson)
                if (responseJson.status === true) {
                    //Alert.alert(responseJson.url);
                    const content = (responseJson.content).trimRight();
                    this.setState({ htmlContent: content, isLoading: false });
                } else if (responseJson.status === false) {
                    this.setState({
                        isLoading: false
                    });
                    Alert.alert('Error', responseJson.message);
                }
            })
            .catch(error => {
                this.setState({ spinner: false });
                //console.log(error);
            })
    }
    render() {
        if (this.state.isLoading) {
            return (
                <View style={stylesIndi.container}>
                    <ActivityIndicator
                        size="large"
                        color='#0ea457'
                        style={stylesIndi.activityIndicator} />
                </View>
            );
        }
        //var htmlContent = ('<div class=\"row\">\r\n<div class=\"col-md-3 col-sm-3 col-xs-12\">\r\n<h3 class=\"title bord-b\">About GreenTIP</h3>\r\n</div>\r\n<div class=\"col-md-9 col-sm-9 col-xs-12 pl-5\">\r\n<h3 class=\"title text-left\">GRC GreenTIP (Technical Interactive Platform)</h3>\r\n\r\n<div class=\"panel-group\">\r\n<div class=\"panel panel-default\">\r\n<p class=\"text-content\">\r\nGreenTIP is an interactive platform developed by Grass Roots Research &amp; Creation India (P) Limited to hand-hold with stakeholders in the field of environment for sustainable development. GRC India (P) Ltd. is a pioneer environmental consultancy organization working in the field of environment and EIA since 2006.  GRC India has been providing optimal solutions for Environmental Clearances for Industrial and Infrastructural sectoral projects. We have a pool of experts for the entire range of functional areas, who can guide and provide the most satisfactory solutions in the environmental field.</p>\r\n<p class=\"text-content\">\r\nFor more information regarding GRC India, you can visit our website <a href=\"http://www.grc-india.com/\" target=\"_blank\">www.grc-india.com</a><br><br>\r\nThe modus operandi for creating the GreenTIP platform is to make people aware of environmental\r\nissues and their probable and possible solutions which they try and find out at various locations...\r\n</p>\r\n<div class=\"panel-heading\">\r\n<h4 class=\"panel-title\">\r\n<a data-toggle=\"collapse\" href=\"#collapse1\" class=\"down-arrow\" aria-expanded=\"true\" aria-controls=\"collapseOne\"> <img src=\"http://demo.triazinesoft.com/greentip_live/assets/img/down-arrow.png\" alt=\"\"> </a>\r\n</h4>\r\n</div>\r\n<div id=\"collapse1\" class=\"panel-collapse collapse in\" aria-expanded=\"false\" style=\"\">\r\n<div class=\"panel-footer\">\r\n                                    <p class=\"text-content\">\r\n                                        GreenTIP is an interactive platform developed by Grass Roots Research &amp; Creation India (P) Limited to hand-hold with stakeholders in the field of environment for sustainable development. GRC India (P) Ltd. is a pioneer environmental consultancy organization working in the field of environment and EIA since 2006.  GRC India has been providing optimal solutions for Environmental Clearances for Industrial and Infrastructural sectoral projects. We have a pool of experts for the entire range of functional areas, who can guide and provide the most satisfactory solutions in the environmental field.</p>\r\n                                    <p class=\"text-content\">\r\n                                        For more information regarding GRC India, you can visit our website <a href=\"http://www.grc-india.com/\" target=\"_blank\">www.grc-india.com</a><br><br>\r\n                                        The modus operandi for creating the GreenTIP platform is to make people aware of environmental\r\n                                        issues and their probable and possible solutions which they try and find out at various locations...\r\n                                    </p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-md-3 col-sm-3 col-xs-12\">\r\n                    <h3 class=\"title bord-b\">How <br>GreenTIP Works?</h3>\r\n                </div>\r\n                <div class=\"col-md-9 col-sm-9 col-xs-12 pl-5\">\r\n                    <div class=\"howit-work\">\r\n                        <h3 class=\"title text-left\">GreenTIP platform is a web-based portal developed for those professionals who are trying to find environmental solutions and this portal provides the best solutions with concrete answers. </h3>\r\n                        <ul class=\"list-group\">\r\n                            <li class=\"list-item\"><img src=\"/assets/img/work-icon.png\" alt=\"\"> <p>A new user will initially have to visit this website grcgreentip.com and sign up as a user before posting any query</p> </li>\r\n                            <li class=\"list-item\"><img src=\"/assets/img/work-icon.png\" alt=\"\"> <p>Once logged in as a user, one can ask questions related to Construction, Real Estate, Environmental Clearance, NOCs, Mining, Envio-legal matters, and similar sectoral queries by selecting the category from the drop-down list</p></li>\r\n                            <li class=\"list-item\"><img src=\"/assets/img/work-icon.png\" alt=\"\"> <p>Once a query is posted, it will be notified on our portal and it will be assigned to our experts to provide timely answer and solution to it</p></li>\r\n                            <li class=\"list-item\"><img src=\"/assets/img/work-icon.png\" alt=\"\"> <p>For posting any query, click on \"Post Your Query\" box at the About Us page, log in as a user and then select the category and type your comments in the query box.</p></li>\r\n                        </ul>\r\n                    </div>\r\n                </div>\r\n            </div>').trim();
        // <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />
        const nav = this.props.navigation.state.params.page_name;
        return (
            <View style={{ flex: 1 }} >
                <StatusBar barStyle="dark-content" backgroundColor="#0ea457" />

                <WebView
                    style={styles.container}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    scalesPageToFit={false}
                    source={{ html: this.state.htmlContent }
                    }

                />
            </View>

        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        fontSize: 28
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