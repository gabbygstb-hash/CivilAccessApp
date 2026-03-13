import 'react-native-gesture-handler'; 
import React from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StyleSheet } from "react-native";
import { createDrawerNavigator } from '@react-navigation/drawer';


import LoginScreen from "./components/LoginScreen";
import RegisterScreen from "./components/RegisterScreen";
import Announcements from "./components/Announcements";
import CustomSidebar from "./components/CustomSidebar.js";
import Settings from "./components/Settings";
import SafetyReports from './components/SafetyReports.js';
import FacilitiesAndHotline from './components/FacilitiesAndHotline.js';
import EmergencyAlerts from './components/EmergencyAlerts.js';
import RequestScreen from './components/RequestScreen.js';
import ApplyIDScreen from './components/ApplyIDScreen.js';
import RequestDocumentScreen from './components/RequestDocumentScreen.js';
import VehicleAssistanceScreen from './components/VehicleAssistanceScreen.js';
import ContactHelpScreen from './components/ContactHelpScreen.js';
import SoSScreen from './components/SoSScreen.js';
import LandingPage from './components/LandingPage.js';
import LearnMoreScreen from './components/LearnMoreScreen.js';


const Drawer = createDrawerNavigator();
const CScreen = createNativeStackNavigator();
const RequestStack = createNativeStackNavigator();

function RequestStackGroup() {
  return (
    <RequestStack.Navigator screenOptions={{ headerShown: false }}>
      <RequestStack.Screen name="RequestMain" component={RequestScreen} />
      <RequestStack.Screen name="ApplyID" component={ApplyIDScreen} />
      <RequestStack.Screen name="RequestDoc" component={RequestDocumentScreen} />
      <RequestStack.Screen name="Vehicleassist" component={VehicleAssistanceScreen} />
    </RequestStack.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator 
      drawerContent={(props) => <CustomSidebar {...props} />}
      screenOptions={{
        headerShown: false, 
        drawerStyle: { backgroundColor: '#386660', width: '75%' },
        unmountOnBlur: true,
      }}
    >
      <Drawer.Screen name="Announcements" component={Announcements} />
      <Drawer.Screen name="Settings" component={Settings} />
      <Drawer.Screen name="Safety Reports" component={SafetyReports} />
      <Drawer.Screen name="Emergency Alerts" component={EmergencyAlerts} />
      <Drawer.Screen name="Facilities and Hotlines" component={FacilitiesAndHotline} />
      <Drawer.Screen name="Request" component={RequestStackGroup} options={{unmountOnBlur: true}}/>
      <Drawer.Screen name="Contact help" component={ContactHelpScreen} />
      <Drawer.Screen name="Sos" component={SoSScreen} />

    </Drawer.Navigator>
  );
}

export default function App() {

  return (
    <NavigationContainer>
  
<CScreen.Navigator initialRouteName="landing" screenOptions={{ headerShown: false }}>
  <CScreen.Screen name="login" component={LoginScreen} />
  <CScreen.Screen name="register" component={RegisterScreen} />
  <CScreen.Screen name="MainApp" component={DrawerNavigator} />
  <CScreen.Screen name="landing" component={LandingPage} />
  <CScreen.Screen name="learn" component={LearnMoreScreen} />
</CScreen.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});