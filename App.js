import React from 'react';
import { createAppContainer } from 'react-navigation';
import { createStackNavigator } from 'react-navigation-stack'
import { createDrawerNavigator } from 'react-navigation-drawer';
import Login from './pages/login';
import ForgotPassword from './pages/forgotPassword';
import Dashboard from './pages/Dashboard';
import Signup from './pages/Signup';
import DrawerMenu from './pages/DrawerMenu';
import NewQuery from './pages/NewQuery';
import AdminRespondQuery from './pages/adminRespondQuery';
import RespondAnswer from './pages/respondAnswerQuery';
import AssignExpert from './pages/AssignExpert';
import BulkEmail from './pages/BulkEmail';
import Splash from './pages/Splash';
import AdminResponded from './pages/AdminResponded';
import AboutUS from './pages/aboutUs';
import ChangePassword from './pages/changePassword';
import KnowledgeCenter from './pages/knowledgeCenter';
import Profile from './pages/profile';
import Test from './pages/Test';
import Common from './pages/Common';
import FAQ from './pages/FAQ';
import ContactUs from './pages/ContactUs';
import EditProfile from './pages/EditProfile';
import EndUser from './pages/End_User/EndUser';
import ExpertManagement from './pages/Exper_Management/ExpertManagement';
import AddEndUser from './pages/AddEndUser'
import AddExpert from './pages/AddExpert'
import EndUserDashboard from './User_Module/EndUserDashboard'
import Askourexpert from './User_Module/Askourexpert'
import Expert_Dashboard from './/Expert_Module/Expert_Dashboard'
import All_Query from './//Expert_Module/All_Query'
import Answered_Query from './//Expert_Module/Answered_Query'
import Unanswered_Query from './//Expert_Module/Unanswered_Query'
import MD_Dashboard from './MD_module/md_Dashboard/md_dashboard'
import RespondByExpert from './//Expert_Module/RespondByExpert'
import MD_NewQuery from './MD_module/md_newQuery/md_newQuery'
import MD_Respond from './MD_module/md_respond/md_respond'
import Report_Dashboard from './MD_module/md_Report/Report_Dashboard'
import New_Query_Report from './MD_module/md_Report/New_Query_Report'
import Pending_Query_Report from './MD_module/md_Report/Pending_Query_Report'
import Close_Query_Report from './MD_module/md_Report/Close_Query_Report'
import Total_Query_Report from './MD_module/md_Report/Total_Query_Report'
import QueryDashboard from './User_Module/QueryDashboard'
const AppNavigation = createStackNavigator({
  Login: {
    screen: Login
  },
  SignUp: { screen: Signup },
  ForgotPassword: { screen: ForgotPassword },
  Dashboard: { screen: Dashboard },

  NewQuery: {
    screen: NewQuery,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },

  AdminRespondQuery: {
    screen: AdminRespondQuery,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  RespondAnswer: {
    screen: RespondAnswer,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  AssignExpert: {
    screen: AssignExpert,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  BulkEmail: {
    screen: BulkEmail,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Splash: { screen: Splash },
  AdminResponded: {
    screen: AdminResponded,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  AboutUS: {
    screen: AboutUS,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  ChangePassword: {
    screen: ChangePassword,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  KnowledgeCenter: {
    screen: KnowledgeCenter,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Profile: {
    screen: Profile,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Common: { screen: Common },
  Test: { screen: Test },
  FAQ: {
    screen: FAQ,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  ContactUs: {
    screen: ContactUs,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  EditProfile: {
    screen: EditProfile,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  EndUser: {
    screen: EndUser,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  ExpertManagement: {
    screen: ExpertManagement,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  AddEndUser: {
    screen: AddEndUser,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  AddExpert: {
    screen: AddExpert,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  EndUserDashboard: { screen: EndUserDashboard },
  Askourexpert: {
    screen: Askourexpert,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  QueryDashboard: {
    screen: QueryDashboard,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Expert_Dashboard: { screen: Expert_Dashboard },
  All_Query: {
    screen: All_Query,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Answered_Query: {
    screen: Answered_Query,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Unanswered_Query: {
    screen: Unanswered_Query,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  MD_Dashboard: { screen: MD_Dashboard },
  RespondByExpert: {
    screen: RespondByExpert,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  MD_NewQuery: {
    screen: MD_NewQuery,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  MD_Respond: {
    screen: MD_Respond,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Report_Dashboard: {
    screen: Report_Dashboard,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  New_Query_Report: {
    screen: New_Query_Report,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Pending_Query_Report: {
    screen: Pending_Query_Report,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Close_Query_Report: {
    screen: Close_Query_Report,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  },
  Total_Query_Report: {
    screen: Total_Query_Report,
    navigationOptions: {
      headerBackTitle: 'Back'
    }
  }


},
  {
    initialRouteName: 'Splash',
    contentComponent: DrawerMenu,

  });
const DrawerNavigation = createDrawerNavigator(
  {
    Login: {
      screen: AppNavigation
    }
  },
  {
    initialRouteName: "Login",
    drawerBackgroundColor: "green",
    contentOptions: {
      activeTintColor: "red"
    },
    contentComponent: DrawerMenu
  }
);
export default createAppContainer(DrawerNavigation);


