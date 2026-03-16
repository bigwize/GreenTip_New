import { Platform, Dimensions, StyleSheet } from 'react-native';//
const width = Dimensions.get("window").width;

//import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
//import EStyleSheet from 'react-native-extended-stylesheet';
export default StyleSheet.create({
    stylesIndi_container: {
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
    },
    Main_View: {
        flex: 1, backgroundColor: '#FFFFFF',

    },
    Main_Child: {
        flex: 1, backgroundColor: '#FFFFFF'

    },

    View_v1: {
        flex: 1, backgroundColor: '#FFFFFF'

    },

    View_v2: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        
        padding:'2%'
    },

    View_v3: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderColor: '#ccc',
        elevation: 1.5,
        borderTopWidth: .5,
        height: 50
    },

    View_v4: {
        flex: 1, padding: 10, color: '#000'

    },


    Image_Add_v: {
        padding: 10,
        margin: 5,
        height: 30,
        width: 30,
        marginRight: 8,
        resizeMode: 'stretch',
        alignItems: 'center'
    },

    View_v5: {
        height: 300, width: "96%", borderColor: '#C8C8C8', borderWidth: 1, marginLeft: 8, marginTop: 10, textAlignVertical: 'top', color: '#000',

    },
    View_v5_new: {
        height: 300, width: "100%", borderColor: '#C8C8C8', borderWidth: 1,textAlignVertical: 'top', color: '#000',

    },

    View_v6: {
        flexDirection: 'row',

    },
    Reset_bt: {

        height: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '50%',
        backgroundColor: "#00AD39",
    },

    Reset_tv: {
        color: 'white', fontSize: 18
    },


    Submit_bt: {
        height: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '50%',
        marginLeft: 2,
        backgroundColor: "#00AD39",
    },


    Submit_tv: {

        color: 'white', fontSize: 18

    },

    View_v7: {

        justifyContent: 'flex-start',
        alignItems: 'flex-start'
    },

    View_v8: {
        flex: 1, height: '100%', justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'column'

    },
    View_Model: {
        margin: 0

    },

    View_v9: {
        flex: 1, backgroundColor: '#FFFFFF'

    },

    View_v10: {
        flexDirection: 'row', backgroundColor: '#FFFFFF', marginBottom: 2,marginTop: Platform.OS === 'ios' ? 15 : 0,

    },

    View_v11: {
        flex: 1, height: '100%', width: '100%'
    },

    Add_Category_tv: {
        marginTop: 5, fontSize: 18, color: '#000', alignItems: 'center', textAlign: 'center', marginLeft: '5%', padding: '2%',fontWeight:'bold'
    },


    Close_bt: {
        borderRadius: 150 / 2, marginTop: 12, alignSelf: 'center', marginRight: 5
    },



    View_v12: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF'
    },

    View_v13: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderColor: '#999',
        elevation: 1.5,
        borderTopWidth: 1,
        height: 50
    },

    Search_v: {
        padding: 10,
        margin: 5,
        height: 25,
        width: 25,
        marginRight: 5,
        resizeMode: 'stretch',
        alignItems: 'center'
    },
    Search_cat: {
        flex: 1, padding: 10,fontSize:15
    },

    Sperator: {
        height: 1,
        width: '100%',
        backgroundColor: '#ccc',
    },

    Add_bt: {
        backgroundColor: "#00AD39",
        justifyContent: 'center',
        height: 45,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '50%',
    },

    Add_bt_1: {
        backgroundColor: "#F9AE2D",
        justifyContent: 'center',
        height: 45,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '50%',
    },


    Add_tv_1: {

        color: 'white',
        fontSize: 18,

    },
    Add_tv: {

        color: 'white',
        fontSize: 18,

    },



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
        marginTop: 2,
        height: 40,
        paddingHorizontal: 8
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
        color: 'black',
        fontSize:15
    },

    title: {
        padding: 10
    }



























})