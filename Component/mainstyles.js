import { StyleSheet } from 'react-native';

export default StyleSheet.create({
	
    right_container: {
      paddingBottom: '3%', flex: 1,
    }, query: {
      padding: 5, fontSize: 15, color: '#000', fontWeight: 'bold', marginLeft: 6, marginRight: 5, marginTop: 5
    },
	 category_ask: {
      fontSize: 14, color: '#000', marginLeft: 10
    },
	norecordFound:{
		 position: 'absolute',
          top: 0, left: 0,
          right: 0, bottom: 0,
          justifyContent: 'center',
          alignItems: 'center'
	},
	norecordFound_Text:{
		textAlign: 'center',
            color: '#000',
            fontSize: 16,
	},
	
	profile_label:{
		 fontSize: 16,
              color: '#000',
              marginLeft: 5,
			  fontWeight:'bold'
	},
	deleteBtn:{
		 flexDirection: 'row', justifyContent: 'space-between'
	},
	deleteBtnBlank:{
		 alignItems:'flex-end'
	}
	,
	bulkemail_label:{
		 width:'90%',
		  marginLeft: 20, marginRight: 20,marginTop:20,
		  fontWeight:'bold',fontSize:16
		
	},
	bulkemail_label1:{
		width:'96%',
		 marginLeft: 10, marginRight: 20,marginTop:20,
		 fontWeight:'bold',fontSize:16
	   
   },
	renderhtml:{
		 marginBottom: 4, padding:'4%' ,fontSize: 16, color: '#000', width: '100%', 
   
		
	},
	sendTo:{
		backgroundColor: '#F4F4F4', padding: 10, paddingLeft: 25, fontSize: 16,fontWeight:'bold',
	},
	attachment:{
		backgroundColor: '#F4F4F4', padding: 10, paddingLeft: 25, fontSize: 16, marginTop: 20,color:'#000',fontWeight:'bold'
	},
	contatus_label:{
		 fontSize: 16,
              color: '#000',
              fontWeight:'bold'
	},
	contatus_input:{
		height: 45, borderColor: '#C8C8C8', borderWidth: 1, marginTop: 5, color: 'black',marginBottom: 10
	},
	submitBtnCss:{
		backgroundColor: '#0ea457',
                 justifyContent: 'center',padding:'2%' 
	},
	submitBtnTextCss:{
		 color: 'white', fontSize: 20,textAlign:'center'
	},
	addExpertContainer:{
		padding:'5%',
	},
	respond_label:{
		width:'100%',
		 marginRight: 20,marginTop:20,
		 fontWeight:'bold',fontSize:16
	   
   },
	
   respond_attachment:{
	backgroundColor: '#F4F4F4', padding: 10,  fontSize: 16, marginTop: 20,color:'#000',fontWeight:'bold'
},
askexpert_labels:{
	width:'96%',
	 marginRight: 20,marginTop:20,
	 fontWeight:'bold',fontSize:16
   
},
	
})