import { Platform, Dimensions, StyleSheet } from 'react-native';//
//import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
//import EStyleSheet from 'react-native-extended-stylesheet';
export default StyleSheet.create({
    Parent_View: {
        flex: 1,
    },
    Margin: {
        flex: 1, width: '100%', margin: 0
    },
    Child_View: {
        flex: 1, backgroundColor: '#FFFFFF'
    },
    Image_View: {
        flexDirection: 'row', backgroundColor: '#FFFFFF', marginBottom: 2,marginTop: Platform.OS == 'ios' ? 20 : 0 
    },

    Image_Style: {
        width: 60, height: 60, borderRadius: 150 / 2, marginTop: 16, marginLeft: 5
    },

    View_V3: {
        flex: 1, height: '100%'
    },

    question_Answer: {
        padding: 0, marginTop: 18, fontSize: 15, color: '#000', marginLeft: 10, marginRight: 5, fontWeight: 'bold'
    },
    category_name_Answer: {
        fontSize: 14, color: '#000', marginLeft: 10
    },

    Ask: {
        paddingTop: 2, paddingBottom: 5, fontSize: 14, color: '#000', marginLeft: 10, marginBottom: 10
    },
    Close: {
        borderRadius: 150 / 2, marginTop: 18, marginRight: 8, alignSelf: 'flex-end', opacity: 0.5
    },

    Answer: {
        backgroundColor: '#f4f4f4', padding: 6, paddingLeft: 10, fontSize: 16
    },
    View_V4: {
        flex: 0, marginBottom: 4, marginTop: 10, backgroundColor: '#FFFFFF'
    },
    View_V5: {
        flexDirection: 'row'
    },
    Image_Child_View: {
        width: 50, height: 50, borderRadius: 150 / 2, marginTop: 10, marginLeft: 5
    },

    View_V6: {
        flex: 1, 
        //height: '100%'

    },

    expert_name: {
        color: 'white', padding: 5, paddingBottom: 0, fontSize: 16, color: '#000', marginLeft: 9, marginTop: 10, fontWeight: 'bold'
    },

    answer_date: {
        color: 'white', fontSize: 12, color: '#000', marginLeft: 10
    },

    View_V7: {
        //height: '77%'
    },

    View_Answer_Scroll: {
        color: 'white', marginBottom: 4, paddingTop: 15, alignSelf: 'stretch', paddingBottom: 5, fontSize: 16, color: '#000', marginLeft: 10, width: '90%', textAlign: 'justify'
    },

    View_V8: {
        flexDirection: 'row', backgroundColor: '#0ea457', alignItems: 'center'
    },

    Menu_Dash: {
        marginLeft: 20, marginTop: 15
    },

    Dash_TV: {
        flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginRight: 20,
    },

    Dash_TV_Child: {
        color: '#FFFFFF', fontSize: 20
    },

    View_V9: {
        flexDirection: 'column', backgroundColor: '#0ea457'
    },

    View_Ask_bt: {
        height: 45,
        justifyContent: 'center',
        alignItems: 'center',
        width: '80%',
        marginLeft: 40,
        borderRadius: 3,
        backgroundColor: "#FFFFFF",
        marginTop: 30,
        marginBottom: 30,
        justifyContent: 'center',
    },


    View_Ask_TV: {

        color: '#2CBB75',
        fontSize: 16,
        fontWeight: 'bold',
    },

    Sperator: {

        height: 1,
        width: '100%',
        backgroundColor: '#ccc',
    },

    Touchable: {
        flex: 1, height: '100%'

    },

    View_V_10: {
        flex: 1, flexDirection: 'column', alignItems: 'center'

    },

    View_V_11: {
        flexDirection: 'row', backgroundColor: '#FFFFFF'

    },

    Image_V: {
        width: 40, height: 40, borderRadius: 150 / 2, marginTop: 10, marginLeft: 15

    },

    View_V_12: {
        flex: 1, paddingBottom: '2%'
    },

    query_v: {
        color: 'white', padding: 5, fontSize: 15, color: '#444', fontWeight: 'bold', marginLeft: 6, marginRight: 5, marginTop: 8
    },

    category_name_v: {
        color: 'white', fontSize: 14, color: '#000', marginLeft: 10
    },

    added_on_v: {
        color: 'white', paddingTop: 2, fontSize: 14, color: '#000', marginLeft: 10
    },

    forward_arrow: {
        alignSelf: 'center', borderRadius: 150 / 2
    },






















    container_stylesIndi: {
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
        flexDirection: 'column'
    }





})