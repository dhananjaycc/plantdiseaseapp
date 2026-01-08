import HomeScreen from '.HomeScreen.js';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

function Placeholder({ title }) {
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>{title}</Text></View>;
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#009A49',
          tabBarInactiveTintColor: '#8E8E8E',
          tabBarStyle: {
            height: 70,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingBottom: 10,
            paddingTop: 10,
          },
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = 'home';
            else if (route.name === 'Scan') iconName = 'camera';
            else if (route.name === 'History') iconName = 'clock';
            else if (route.name === 'Profile') iconName = 'user';
            return <Icon name={iconName} color={color} size={22} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Scan" children={() => <Placeholder title="Scan" />} />
        <Tab.Screen name="History" children={() => <Placeholder title="History" />} />
        <Tab.Screen name="Profile" children={() => <Placeholder title="Profile" />} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
