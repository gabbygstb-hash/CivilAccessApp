import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, ScrollView, 
  StatusBar, Image, TouchableOpacity, Modal, Linking 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const FacilitiesAndHotline = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Police');
  const [selectedStation, setSelectedStation] = useState(null);

  const facilityData = {
    'Police': {
      title: 'Police Stations',
      icon: 'police-badge',
      stations: [
        { id: 1, name: 'Police Station 1', phone: '911', status: 'OPEN' },
        { id: 2, name: 'Police Station 2', phone: '112', status: 'OPEN' },
      ]
    },
    'Fire': {
      title: 'Fire Stations',
      icon: 'fire-truck',
      stations: [
        { id: 3, name: 'Central Fire Dept', phone: '161', status: 'OPEN' },
      ]
    },
    'Hospital': {
      title: 'Medical Centers',
      icon: 'hospital-building',
      stations: [
        { id: 4, name: 'General Hospital', phone: '888', status: 'OPEN' },
        { id: 5, name: 'City Clinic', phone: '777', status: 'CLOSED' },
      ]
    },
    'Emergency': {
      title: 'Emergency Units',
      icon: 'alarm-light',
      stations: [
        { id: 6, name: 'Red Cross Unit', phone: '143', status: 'OPEN' },
      ]
    }
  };

  const currentData = facilityData[selectedCategory];

  const handleCallPress = (station) => {
    setSelectedStation(station);
    setModalVisible(true);
  };

  const confirmCall = () => {
    if (selectedStation) {
      Linking.openURL(`tel:${selectedStation.phone}`);
    }
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={32} color="white" />
        </TouchableOpacity>
        <View style={styles.logoRow}>
          <Image source={require('../images/CaviteSeal.png')} style={styles.headerLogo} />
          <Text style={styles.headerTitle}>CivilAccess</Text>
        </View>
        <TouchableOpacity 
          onPress={() => navigation.navigate('Settings', { initialView: 'account' })} 
          activeOpacity={0.7}>
          <Ionicons name="person-circle" size={32} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.gridContainer}>
          <TouchableOpacity 
            style={[styles.gridItem, selectedCategory === 'Police' && styles.activeGrid]} 
            onPress={() => setSelectedCategory('Police')}
          >
            <MaterialCommunityIcons name="police-badge" size={50} color="white" />
            <Text style={styles.gridText}>Police Station</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.gridItem, selectedCategory === 'Fire' && styles.activeGrid]} 
            onPress={() => setSelectedCategory('Fire')}
          >
            <MaterialCommunityIcons name="fire-truck" size={50} color="white" />
            <Text style={styles.gridText}>Fire Station</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.gridItem, selectedCategory === 'Hospital' && styles.activeGrid]} 
            onPress={() => setSelectedCategory('Hospital')}
          >
            <MaterialCommunityIcons name="hospital-building" size={50} color="white" />
            <Text style={styles.gridText}>Hospital</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.gridItem, selectedCategory === 'Emergency' && styles.activeGrid]} 
            onPress={() => setSelectedCategory('Emergency')}
          >
            <MaterialCommunityIcons name="alarm-light" size={50} color="white" />
            <Text style={styles.gridText}>Emergency Stations</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.whiteCard}>
          <Text style={styles.sectionTitle}>{currentData.title}</Text>
          <View style={styles.titleUnderline} />

          {currentData.stations.map((station) => (
            <View key={station.id} style={styles.stationCard}>
              <View style={styles.stationHeader}>
                <Text style={styles.stationName}>{station.name}</Text>
                <Text style={[styles.statusText, { color: station.status === 'OPEN' ? '#50C878' : 'red' }]}>
                  {station.status}
                </Text>
                <Ionicons name="location" size={24} color="red" />
              </View>

              <TouchableOpacity 
                style={styles.callButton} 
                onPress={() => handleCallPress(station)}
              >
                <Ionicons name="call" size={20} color="white" style={{ marginRight: 10 }} />
                <Text style={styles.callButtonText}>Call Station</Text>
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity style={styles.barangayButton}>
            <Ionicons name="call" size={24} color="white" style={{ marginRight: 10 }} />
            <Text style={styles.barangayButtonText}>CALL BARANGAY</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal animationType="fade" transparent={true} visible={modalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Call {selectedStation?.name}?</Text>
            <Text style={{marginBottom: 20, color: '#666'}}>{selectedStation?.phone}</Text>
            
            <View style={styles.modalButtonsRow}>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: '#50C878' }]} onPress={confirmCall}>
                <Text style={styles.modalBtnText}>Call</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, { backgroundColor: '#384d48' }]} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#C5EDEB' },
  navBar: { height: 80, backgroundColor: '#386660', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15, paddingTop: 20 },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 40, height: 40, marginRight: 8, resizeMode: 'contain' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  scrollContent: { padding: 15 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  gridItem: { backgroundColor: '#384d48', width: '48%', height: 150, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 5 },
  activeGrid: { borderSize: 3, borderColor: '#50C878', borderWidth: 3 }, // Highlight selected
  gridText: { color: 'white', fontWeight: 'bold', textAlign: 'center', marginTop: 10 },
  whiteCard: { backgroundColor: '#F0F0F0', borderRadius: 25, padding: 20, minHeight: 400 },
  sectionTitle: { fontSize: 24, fontWeight: 'bold', color: '#1A3C34', textAlign: 'center' },
  titleUnderline: { width: '80%', height: 1, backgroundColor: '#AAA', alignSelf: 'center', marginVertical: 10 },
  stationCard: { backgroundColor: 'white', borderRadius: 15, padding: 15, elevation: 3, marginBottom: 15 },
  stationHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  stationName: { fontSize: 18, fontWeight: 'bold' },
  statusText: { fontWeight: 'bold' },
  callButton: { backgroundColor: '#50C878', flexDirection: 'row', height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  callButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  barangayButton: { backgroundColor: '#FF4136', flexDirection: 'row', height: 60, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  barangayButtonText: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalView: { width: '85%', backgroundColor: 'white', borderRadius: 10, padding: 25, alignItems: 'center', elevation: 10 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  modalButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  modalBtn: { flex: 1, height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginHorizontal: 5 },
  modalBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});

export default FacilitiesAndHotline;