import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/screens/Home';
import Profile from './src/screens/Profile';
import Search from './src/screens/Search';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@react-native-vector-icons/ionicons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const StackNavigator = () => (
  <Stack.Navigator initialRouteName="home"
    screenOptions={{
      headerStyle: {
        backgroundColor: '#fffdfdff'
      }
    }}
  >
    <Stack.Screen
      name="home"
      component={Home}
    />
    <Stack.Screen
      name="profile"
      component={Profile} />
    <Stack.Screen
      name="search"
      component={Search} />
  </Stack.Navigator>
);

const TabNavigator = () => {
  return (
    <Tab.Navigator initialRouteName='home'
      screenOptions={{
        tabBarActiveTintColor: 'red',
        tabBarInactiveTintColor: 'blue',
        tabBarLabelStyle: {
          fontSize: 15
        },
        tabBarStyle: {
          height: 60
        }
      }}
    >
      <Tab.Screen
        name="home"
        component={Home}
        options={{
          tabBarActiveTintColor: 'purple',
          tabBarIcon: () => (

            <Ionicons name="home-outline" size={25} color="purple" />
          )
        }}
      />
      <Tab.Screen
        name="profile"
        component={Profile} />
      <Tab.Screen
        name="search"
        component={Search} />
    </Tab.Navigator>
  )
}

const App = () => (
  <NavigationContainer>
    <TabNavigator />
    {/* <StackNavigator/> */}
  </NavigationContainer>
);

export default App;
