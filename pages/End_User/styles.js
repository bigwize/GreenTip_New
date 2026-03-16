import { Platform, Dimensions, StyleSheet } from 'react-native';//
//import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
//import EStyleSheet from 'react-native-extended-stylesheet';

export default StyleSheet.create({
    notFound: {
        textAlign:'center',
        color:'#999',
        fontSize: 16,
        marginTop: '15%'
    },
    MainContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0ea457',
    },

    TouchableOpacityStyle: {
        position: 'absolute',
        width: 50,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        right: 30,
        bottom: 30,
    },

    FloatingButtonStyle: {
        resizeMode: 'contain',
        width: 50,
        height: 50,
        //backgroundColor:'black'
    },

    container: {


        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },

    container_header: {
        flexDirection: 'row',
        marginBottom: 20
    },

    container_header_email_icon: {
        position: 'absolute',
        right: 10,
        alignSelf: 'flex-end'
    },

    container_child: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column'
    },

    model: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        padding: 10,
        alignItems: 'center'
    },

    model_child: {
        flex: 1,
        flexDirection: 'column'
    },

    model_text: {
        color: 'white',
        padding: 2,
        fontSize: 18,
        color: '#00A852',
        marginLeft: 10,
        marginRight: 5
    },

    model_close: {
        borderRadius: 150 / 2,
        marginRight: 5,
        alignSelf: 'center'
    },

    model_Vi: {
        height: 1,
        width: '100%',
        backgroundColor: '#ccc',
    },
    model_name: {
        padding: 2,
        fontSize: 14,
        color: '#000',
        marginLeft: 20,
        marginRight: 5,
        marginTop: 15
    },

    model_Radio_Group: {
        marginBottom: 20,
        marginTop: 15,
        marginLeft: 10
    },
    model_Reset: {
        height: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '50%',
        backgroundColor: "#E8E8E8",
    },

    model_Search: {
        height: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '50%',
        backgroundColor: "#00AD39",
    },

    model_text: {
        color: 'black',
        fontSize: 18
    },

    FlatList: {
        height: 1,
        width: '100%',
        backgroundColor: '#ccc',
    },

    PopoverView: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center'
    },
    PopoverChild: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF'
    },

    PopoverCheckbox: {
        marginTop: 15,
        marginLeft: 10
    },
    PopoverImage: {
        width: 40,
        height: 40,
        borderRadius: 150 / 2,
        marginTop: 15,
        marginLeft: 10

    },

    List_View: {
        flex: 1,
        flexDirection: 'column',
        height: '100%'

    },

    List_name: {
        color: 'white',
        fontSize: 15,
        color: '#3C3C3C',
        marginLeft: 10,
        marginRight: 5,
        marginTop: 10,
        paddingLeft: 5

    },

    List_View_Child: {
        flexDirection: 'row',
        flexWrap: 'wrap'

    },

    List_email: {
        color: 'white',
        fontSize: 14,
        color: '#ACABAB',
        marginLeft: 10,
        marginTop: 2,
        paddingLeft: 5

    },

    Right_Arrow: {
        position: 'absolute',
        right: 10,
        alignSelf: 'flex-end',
        bottom: 5

    },

    List_Status_View: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingBottom: 15,
        alignContent: 'center'
    },

    status_tv: {
        color: 'white',
        fontSize: 14,
        color: '#ACABAB',
        marginLeft: 10,
        marginTop: 2,
        paddingLeft: 5
    },

    status_block: {
        color: 'white', fontSize: 14, color: 'red', marginLeft: 5, marginTop: 2
    },

    status_active: {
        color: 'white', fontSize: 14, color: '#62CB9C', marginLeft: 5, marginTop: 2
    },

    status_pending: {
        color: 'white', fontSize: 14, color: '#FAC564', marginLeft: 5, marginTop: 2
    },

    pop_view: {
        borderColor: 'black', elevation: 5, margin: 2, backgroundColor: '#FFFFFF', marginRight: 0, marginTop: 5
    },
    pop_view_child: {
        flexDirection: 'row', flexWrap: 'wrap', backgroundColor: '#0ea457', padding: 5, alignContent: 'center', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.8, shadowRadius: 2
    },

    edit_tv: {
        color: 'white', fontSize: 15, marginRight: 20
    },

    green_icon: {
        flexDirection: 'row', flexWrap: 'wrap', backgroundColor: '#FFFFFF', padding: 5, alignContent: 'center'
    },

    status_tv: {
        color: 'black', fontSize: 15, marginRight: 20
    },

    delete_icon: {
        flexDirection: 'row', flexWrap: 'wrap', backgroundColor: '#FFFFFF', padding: 5, alignContent: 'center', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.8, shadowRadius: 2
    },

    delete_tv: {
        color: 'black', fontSize: 15, marginRight: 20

    },

    dott_icon: {
        borderRadius: 150 / 2, marginTop: 25, marginRight: 5
    },

    status: {
        color: 'white', fontSize: 14, color: '#ACABAB', marginLeft: 15, marginTop: 2, paddingLeft: 0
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
        borderColor: '#EEEEEE',
        borderWidth: 1,
        marginTop: 15,
        marginLeft: 20,
        textAlignVertical: 'top',
        width: '89%',
        height: 45,
        color: 'black',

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
    },
    containerIndi: {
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