import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, 
  StatusBar, Image, TouchableOpacity, ScrollView 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const EmergencyAlerts = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Alerts');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
    
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation?.openDrawer()}>
          <Ionicons name="menu" size={32} color="white" />
        </TouchableOpacity>
        <View style={styles.logoRow}>
          <Image source={require('../images/CaviteSeal.png')} style={styles.headerLogo} />
          <Text style={styles.headerTitle}>CivilAccess</Text>
        </View>
        <TouchableOpacity 
          onPress={() => navigation.navigate('Settings', { initialView: 'account' })} 
          activeOpacity={0.7}
        >
          <Ionicons name="person-circle" size={32} color="white" />
        </TouchableOpacity>
      </View>

    
      <View style={styles.subNavBar}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'Alerts' && styles.activeTab]}
          onPress={() => setActiveTab('Alerts')}
        >
          <MaterialCommunityIcons name="alert-octagon" size={18} color="white" />
          <Text style={styles.tabText}>Alerts</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'Road' && styles.activeTab]}
          onPress={() => setActiveTab('Road')}
        >
          <MaterialCommunityIcons name="road-variant" size={18} color="white" />
          <Text style={styles.tabText}>Road</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'Weather' && styles.activeTab]}
          onPress={() => setActiveTab('Weather')}
        >
          <MaterialCommunityIcons name="weather-partly-cloudy" size={18} color="white" />
          <Text style={styles.tabText}>Weather</Text>
        </TouchableOpacity>
      </View>

   
      <View style={styles.contentContainer}>
        <ScrollView contentContainerStyle={styles.scrollInsideCard} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>
            {activeTab === 'Alerts' ? 'Emergency Alerts' : 
             activeTab === 'Road' ? 'Road Closures' : 'Weather Warnings'}
          </Text>
          <View style={styles.titleUnderline} />

          <View style={styles.infoSection}>
        

            {activeTab === 'Alerts' && (
              <>
                <View style={[styles.alertCard, { backgroundColor: '#E35248' }]}>
                  <MaterialCommunityIcons name="alert-circle-outline" size={40} color="white" />
                  <Text style={styles.cardType}>CRITICAL</Text>
                  <Text style={styles.cardTitle}>Active Fire</Text>
                  <Text style={styles.cardDesc}>
                    Structural fire reported near Tirona Highway. Emergency services are on-site. Avoid the area.
                  </Text>
                </View>

                <View style={[styles.alertCard, { backgroundColor: '#F0A04B' }]}>
                  <MaterialCommunityIcons name="alert-circle-outline" size={40} color="white" />
                  <Text style={styles.cardType}>Warning</Text>
                  <Text style={styles.cardTitle}>Suspicious Activity</Text>
                  <Text style={styles.cardDesc}>
                    Reports of an unauthorized individual loitering in the Centennial Road residential area. Keep gates locked.
                  </Text>
                </View>

                <View style={[styles.alertCard, { backgroundColor: '#2D9CDB' }]}>
                  <MaterialCommunityIcons name="alert-circle-outline" size={40} color="white" />
                  <Text style={styles.cardType}>Mild</Text>
                  <Text style={styles.cardTitle}>Power Interruption</Text>
                  <Text style={styles.cardDesc}>
                    Scheduled maintenance by Meralco in this Barangay from 1:00 PM to 4:00 PM today.
                  </Text>
                </View>
              </>
            )}


            {activeTab === 'Road' && (
              <>
                <View style={styles.roadCard}>
                  <View style={styles.roadHeader}>
                    <View style={styles.roadBadge}>
                      <Text style={styles.badgeText}>Major Closure</Text>
                    </View>
                    <Text style={styles.timeText}>10:40am</Text>
                  </View>
                  <Text style={styles.roadTitle}>San Sebastian, Kawit Cavite</Text>
                  <Text style={styles.roadSubText}>Road Repair</Text>
                </View>

                <View style={styles.roadCard}>
                  <View style={styles.roadHeader}>
                    <View style={styles.roadBadge}>
                      <Text style={styles.badgeText}>Major Closure</Text>
                    </View>
                    <Text style={styles.timeText}>10:40am</Text>
                  </View>
                  <Text style={styles.roadTitle}>San Sebastian, Kawit Cavite</Text>
                  <Text style={styles.roadSubText}>Road Repair</Text>
                </View>
              </>
            )}

        
            {activeTab === 'Weather' && (
              <>
                <View style={[styles.alertCard, { backgroundColor: '#E35248' }]}>
                  <MaterialCommunityIcons name="weather-pouring" size={40} color="white" />
                  <Text style={styles.cardType}>CRITICAL</Text>
                  <Text style={styles.cardTitle}>Severe Flooding</Text>
                  <Text style={styles.cardDesc}>
                    High tide combined with heavy rain. Water levels rising in San Sebastian. Immediate evacuation advised for low areas.
                  </Text>
                </View>

                <View style={[styles.alertCard, { backgroundColor: '#F0A04B' }]}>
                  <MaterialCommunityIcons name="weather-lightning" size={40} color="white" />
                  <Text style={styles.cardType}>Warning</Text>
                  <Text style={styles.cardTitle}>Thunderstorm Advisory</Text>
                  <Text style={styles.cardDesc}>
                    Heavy rain and lightning expected within the hour. Potential for sudden gutter-deep flooding in inner streets.
                  </Text>
                </View>

                <View style={[styles.alertCard, { backgroundColor: '#2D9CDB' }]}>
                  <MaterialCommunityIcons name="weather-sunny" size={40} color="white" />
                  <Text style={styles.cardType}>Mild</Text>
                  <Text style={styles.cardTitle}>High Heat Index</Text>
                  <Text style={styles.cardDesc}>
                    Heat index expected to reach 41°C. Residents are advised to stay hydrated and limit outdoor activity between 11 AM - 3 PM.
                  </Text>
                </View>
              </>
            )}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#C5EDEB' },
  
  navBar: {
    height: 60, backgroundColor: '#386660', flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15,
    marginTop: StatusBar.currentHeight || 0,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 40, height: 40, marginRight: 8, resizeMode: 'contain' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },

  subNavBar: { 
    flexDirection: 'row', 
    backgroundColor: '#C5EDEB', 
    paddingVertical: 12, 
    justifyContent: 'space-evenly',
    paddingHorizontal: 10,
  },
  tabButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 10,
    backgroundColor: '#386660', 
  },
  activeTab: { 
    borderWidth: 1.5,
    borderColor: 'white',
    elevation: 3,
  },
  tabText: { color: 'white', fontWeight: 'bold', marginLeft: 5, fontSize: 14 },

  contentContainer: { 
    flex: 1, 
    backgroundColor: 'white', 
    marginTop: 5, 
    marginHorizontal: 15, 
    borderTopLeftRadius: 25, 
    borderTopRightRadius: 25,
    elevation: 5,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  scrollInsideCard: { padding: 20, alignItems: 'center' },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A3C34' },
  titleUnderline: { width: '80%', height: 1, backgroundColor: '#CCC', marginVertical: 15 },
  infoSection: { width: '100%' },

  
  alertCard: {
    width: '100%',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
  },
  cardType: { color: 'white', fontWeight: 'bold', fontSize: 18, marginTop: 5, letterSpacing: 1 },
  cardTitle: { color: 'white', fontWeight: 'bold', fontSize: 16, marginTop: 2 },
  cardDesc: { color: 'white', textAlign: 'center', fontSize: 12, marginTop: 5, lineHeight: 16 },


  roadCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    elevation: 2,
  },
  roadHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  roadBadge: { backgroundColor: '#F2C94C', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10 },
  badgeText: { fontWeight: 'bold', fontSize: 12, color: 'black' },
  timeText: { color: '#888', fontSize: 12 },
  roadTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  roadSubText: { fontSize: 16, color: '#666', marginTop: 4 },
});

export default EmergencyAlerts;