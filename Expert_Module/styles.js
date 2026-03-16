import { Platform, Dimensions, StyleSheet } from 'react-native';//
const width = Dimensions.get("window").width;
//import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
//import EStyleSheet from 'react-native-extended-stylesheet';
export default StyleSheet.create({
    /* Expert Dashboard Style Start*/
    Parent_View_Dash: {
        flex: 1,
    },

    bg_Dash: {
        width: '100%', height: 250
    },

    View_v1_Dash: {
        flexDirection: 'row'
    },

    menu_dash_Dash: {
        marginLeft: 20, marginTop: 20
    },

    View_v2_Dash: {
        position: 'absolute', right: 10, alignSelf: 'flex-end', top: 1
    },
    inbox_icon_Dash: {
        marginRight: 10, marginTop: 15
    },

    View_v3_Dash: {
        position: 'absolute', right: 10, alignSelf: 'flex-end', borderRadius: 15, backgroundColor: 'red', width: 18, height: 18
    },

    total_tv_dash: {
        color: '#FFFFFF', fontSize: 12, textAlign: 'center', fontWeight: 'bold'
    },

    MainContainer_dash: {
        alignItems: 'center',
        margin: 4,
        paddingTop: (Platform.OS === 'ios') ? 20 : 0
    },

    image_dash: {
        width: 90, height: 90, borderRadius: 150 / 2, marginTop: 5

    },

    View_v4_Dash: {
        alignItems: 'center', margin: 0
    },

    tv_welcome_Dash: {
        color: '#FFFFFF', fontSize: 16, marginTop: 2, alignItems: 'center'
    },

    View_v5_Dash: {
        alignItems: 'center', margin: 0
    },

    user_tv_dash: {
        color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', marginTop: 0, alignItems: 'center'
    },

    View_v6_Dash: {
        height: '100%',marginTop: Platform.OS == 'ios' ? '-10%' : '-16%'
    },

    View_v7_Dash: {
        flexDirection: 'column', elevation: 5, padding: 10, margin: 2, marginLeft: 15, marginTop: 10, borderBottomWidth: 4, borderBottomColor: '#69A0E2', marginRight: 15, backgroundColor: '#FFFFFF'
    },

    View_v8_Dash: {
        flexDirection: 'row'
    },
    image_new_query_dash: {
        borderRadius: 150 / 2, width: 75, height: 75, justifyContent: 'center'
    },

    View_v9_Dash: {
        width: '75%'
    },

    All_Query_tv_dash: {
        color: '#262C2F', fontSize: 30, marginLeft: 25, marginTop: 3, fontWeight: '600', textAlign: 'right', alignItems: 'flex-end'
    },

    All_Query_tv_2_dash: {
        color: '#69A0E2', fontSize: 20, marginLeft: 15, marginTop: 3, textAlign: 'right'
    },


    View_v10_Dash: {
        flexDirection: 'column', elevation: 5, padding: 10, margin: 2, marginLeft: 15, marginTop: 8, borderBottomWidth: 4, borderBottomColor: '#FF9D59', marginRight: 15, backgroundColor: '#FFFFFF'
    },

    respond_dash_image: {
        borderRadius: 150 / 2, width: 75, height: 75
    },
    un_tv_dash: {
        color: '#262C2F', fontSize: 30, marginLeft: 25, marginTop: 3, fontWeight: '600', textAlign: 'right', alignItems: 'flex-end'
    },

    un_t2_dash: {
        color: '#AC3DEA', fontSize: 20, marginLeft: 15, marginTop: 3, textAlign: 'right'
    },
    /* Expert Dashboard Style End*/





    /* All Query Style Start*/


    View_v1_all: {
        flexDirection: 'row'
    },

    View_v2_all: {
        position: 'absolute', right: 10, alignSelf: 'flex-end', bottom: 15
    },


    View_v3_all: {
        marginRight: 10
    },

    margin: {
        flex:1,width:'100%',margin:0
    },


    View_v4_all: {
        position: 'absolute', right: 10, bottom: 20, alignSelf: 'flex-end', borderRadius: 15, backgroundColor: 'red', width: 18, height: 18
    },
    query_count_all: {
        color: '#FFFFFF', fontSize: 12, textAlign: 'center', fontWeight: 'bold'
    },

    container_all: {
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        padding:'2%'
    },

    View_v5_all: {
        flex: 1, justifyContent: 'flex-start',
        alignItems: 'flex-start', flexDirection: 'column'
    },

    View_v6_all: {
        flex: 1, backgroundColor: '#FFFFFF'
    },

    View_v7_all: {
        flexDirection: 'row', backgroundColor: '#FFFFFF', marginBottom: 2,marginTop: Platform.OS == 'ios' ? 20 : 0 
    },

    image_all: {
        width: 60, height: 60, borderRadius: 150 / 2, marginTop: 16, marginLeft: 5
    },

    View_v8_all: {
        flex: 1, 
        //height: '100%'
    },

    q_answer_all: {
        padding: 0, marginTop: 18, fontSize: 15, color: '#000', marginLeft: 10, marginRight: 5, fontWeight: 'bold'
    },


    cat_name_all: {
        fontSize: 14, color: '#000', marginLeft: 10
    },

    ask_all: {
        paddingTop: 2,  fontSize: 14, color: '#000', marginLeft: 10, 
    },

    close_image__all: {
        borderRadius: 150 / 2, marginTop: 18, marginRight: 8, alignSelf: 'flex-end', opacity: 0.5
    },

    ans_tv_all: {
        backgroundColor: '#f4f4f4', padding: 6, paddingLeft: 10, fontSize: 16
    },

    View_v9_all: {
        flex: 0, marginBottom: 4, marginTop: 10, backgroundColor: '#FFFFFF'
    },

    image_list_all: {
        width: 50, height: 50, borderRadius: 150 / 2, marginTop: 10, marginLeft: 5
    },

    expert_name_all: {
        color: 'white', padding: 5, paddingBottom: 0, fontSize: 16, color: '#000', marginLeft: 9, marginTop: 10, fontWeight: 'bold'
    },
    answer_date_all: {
        color: 'white', fontSize: 12, color: '#000', marginLeft: 10
    },


    View_v10_all: {
      //  height: '77%'
    },


    View_v11_tv_all: {
        color: 'white', marginBottom: 4, paddingTop: 15, alignSelf: 'stretch', paddingBottom: 5, fontSize: 16, color: '#000', marginLeft: 10, width: '90%', textAlign: 'justify'
    },

    View_v12_all: {

        flex: 1, justifyContent: 'flex-start',
        alignItems: 'flex-start', flexDirection: 'column'
    },


    View_v13_all: {
        flexDirection: 'row', backgroundColor: '#FFFFFF', padding: 10, alignItems: 'center'
    },

    end_image_all: {
        width: 40, height: 40, borderRadius: 150 / 2, marginLeft: 5
    },
    View_v14_all: {
        flex: 1, flexDirection: 'column'
    },

    query_item_all: {
        color: 'white', padding: 2, fontSize: 15, color: '#000', marginLeft: 10, marginRight: 5
    },


    close_image_all_: {
        borderRadius: 150 / 2, marginRight: 5, alignSelf: 'center'
    },
    View_v15_all: {
        backgroundColor: '#FFFFFF'
    },

    in_pu_all: {
        margin: 2,
        height: 100,
        borderColor: '#EEEEEE',
        borderWidth: 1,
        marginBottom: 30,
        marginTop: 20,
        marginLeft: 20,
        textAlignVertical: 'top',
        width: '90%'
    },




    buttonContainer_all: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        borderRadius: 3,
        backgroundColor: "#00AD39",
        justifyContent: 'center',
    },

    button_tv_all: {
        color: 'white', fontSize: 18

    },


    View_v16_all: {
        flex: 1, backgroundColor: '#fff'
    },

    View_v17_all: {
        flex: 1, flexDirection: 'column', alignItems: 'center'
    },
    View_v18_all: {
        flexDirection: 'row', backgroundColor: '#FFFFFF'
    },

    im_all_v: {
        width: 40, height: 40, borderRadius: 150 / 2, marginTop: 10, marginLeft: 15
    },


    tv_1_all: {
        color: 'white', fontSize: 15, color: '#000', fontWeight: 'bold', marginLeft: 10, marginRight: 5, marginTop: 8
    },

    tv_2_cat_all: {
        color: 'white', fontSize: 14, color: '#000', marginLeft: 10
    },
    tv_3_add_all: {
        color: 'white', paddingTop: 2,  fontSize: 14, color: '#000', marginLeft: 10
    },

    View_v19_all: {
        flexDirection: 'row', flexWrap: 'wrap', paddingBottom: 15
    },
    status_tv_all: {
       fontSize: 14, color: '#000', marginLeft: 10, marginTop: 2, paddingLeft: 0
    },

    discard_tv_all: {
         fontSize: 14, color: 'red', marginLeft: 5, marginTop: 2
    },

    View_v20_all: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 70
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
    View_V_12: {
        flex: 1,  paddingBottom: '3%'
    },

    View_im_all: {
        alignSelf: 'center', borderRadius: 150 / 2,marginRight: 4
    },

    View_v21_all: {
        borderColor: 'black', elevation: 5, margin: 2, backgroundColor: '#FFFFFF', marginRight: 0, marginTop: 5,shadowColor: '#000', shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.8, shadowRadius: 2
    },

    respond_all_tv: {
        backgroundColor: '#FFFFFF', padding: 8, color: 'black', fontSize: 15
    },

    discard_all_tv: {
        backgroundColor: '#FFFFFF', color: 'black', padding: 8, fontSize: 15
    },


    dott_image_all_: {
        borderRadius: 150 / 2, marginTop: 12, marginRight: 5
    },

    stylesIndi_container_all: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 70
    },
    stylesIndi_activityIndicator_all: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: 80
    },


    /* All Query Style End*/





    /* Answered Style Start*/

    view_v1_ans: {
        flexDirection: 'row'

    },
    view_v2_ans: {
        position: 'absolute', right: 10, alignSelf: 'flex-end', bottom: 15

    },
    view_v3_ans: {
        marginRight: 10
    },
    view_v4_ans: {
        position: 'absolute', right: 10, bottom: 20, alignSelf: 'flex-end', borderRadius: 15, backgroundColor: 'red', width: 18, height: 18
    },

    view_v4_ans: {
        color: '#FFFFFF', fontSize: 12, textAlign: 'center', fontWeight: 'bold'
    },

    container_ans: {
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },

    /* Answered Style End*/





    /* Respond By Expert Style Start*/
    View_Main_Respond: {
        flex: 1, backgroundColor: '#FFFFFF'
    },

    View_v1_Respond: {
        flexGrow: 1, justifyContent: 'space-between', flexDirection: 'column',textAlignVertical: 'top'
    },

    View_v2_Respond: {
        backgroundColor: 'white'
    },


    Message_input_Respond: {
        height: "50%", width: "90%", borderColor: '#C8C8C8', borderWidth: 1, marginLeft: 20, marginRight: 20, marginTop: 10, textAlignVertical: 'top',color: 'black',
    },
    View_v3_Respond: {
        justifyContent: 'flex-end'
    },

    View_v4_Respond: {
        width: '100%', height: 55, backgroundColor: '#0ea457',
        alignItems: 'center', justifyContent: 'center'
    },

    View_v5_Respond: {
        color: 'white', fontSize: 20
    },



    /* Respond By Expert Style End*/





})