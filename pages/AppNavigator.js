import { createAppContainer, DrawerItems } from 'react-navigation';
import { createStackNavigator} from '@react-navigation/stack';
import Login from './login';
import SignUp from './signUp';
import ForgotPassword from './forgotPassword';
import Dashboard from './Dashboard';

const AppNavigator = createStackNavigator({
    Login: { screen: Login },
    SignUp: { screen: SignUp },
    ForgotPassword: { screen: ForgotPassword},
    Dashboard: { screen: Dashboard }
},
{
    initialRouteName: 'Login',
    //header: null
});

const App = createAppContainer(AppNavigator);

export default App;