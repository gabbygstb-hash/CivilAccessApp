import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, 
  StatusBar, Image, TouchableOpacity, ScrollView, TextInput 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';

const SoSScreen = ({ navigation }) => {
  const [viewState, setViewState] = useState('form');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      

      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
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


      <View style={styles.headerArea}>
        <Text style={styles.mainHeaderText}>Barangay SoS</Text>
        <View style={styles.underline} />
      </View>


      <View style={styles.whiteCard}>
        <div style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>
            {viewState === 'form' ? 'Send SoS' : 'SoS Status'}
          </Text>
        </div>
        <View style={styles.titleUnderline} />

        <ScrollView contentContainerStyle={styles.cardContent} showsVerticalScrollIndicator={false}>
          
          {viewState === 'form' ? (

            <View style={styles.formGroup}>
              <Text style={styles.label}>SoS Type</Text>
              <TouchableOpacity style={styles.dropdownBox}>
                 <Text style={styles.dropdownPlaceholder}>Select Emergency Type</Text>
                 <Ionicons name="chevron-down" size={20} color="#386660" />
              </TouchableOpacity>

              <Text style={styles.label}>Message</Text>
              <TextInput style={[styles.input, styles.textArea]} multiline numberOfLines={4} />

              <Text style={styles.label}>Pin Location</Text>
              <TouchableOpacity style={styles.mapPlaceholder}>
                 <Ionicons name="location" size={40} color="#386660" />
                 <Text style={styles.mapText}>Tap to pin location</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.submitBtn} 
                onPress={() => setViewState('processing')}
              >
                <Text style={styles.submitBtnText}>SEND SOS</Text>
              </TouchableOpacity>
            </View>
          ) : (

            <View style={styles.statusContainer}>
              

              <View style={styles.nestedCard}>
                <Text style={styles.nestedLabel}>SoS Status:</Text>
                <Text style={styles.nestedValue2}>Processing</Text>
              </View>


              <View style={styles.nestedCard}>
                <Text style={styles.nestedLabel}>Responder:</Text>
                <Text style={styles.nestedValue}>Jhaypee Silvestre</Text>
              </View>


              <View style={styles.nestedCard}>
                <Text style={styles.nestedLabel}>Estimated Time of Arrival:</Text>
                <Text style={styles.nestedValue}>10 Minutes</Text>
              </View>


              <TouchableOpacity 
                style={[styles.submitBtn, {backgroundColor: '#FF4136'}]} 
                onPress={() => setViewState('form')}
              >
                <Text style={styles.submitBtnText}>BACK</Text>
              </TouchableOpacity>
            </View>
          )}

        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#C5EDEB' },
  navBar: { height: 60, backgroundColor: '#386660', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 40, height: 40, marginRight: 8, resizeMode: 'contain' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  headerArea: { paddingHorizontal: 25, paddingVertical: 20 },
  mainHeaderText: { fontSize: 28, fontWeight: 'bold', color: '#1A3C34', textAlign: 'center' },
  underline: { height: 1, backgroundColor: '#1A3C34', width: '60%', marginTop: 4, alignSelf: 'center' },
  whiteCard: { flex: 1, backgroundColor: 'white', marginHorizontal: 15, borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 15 },
  cardHeaderRow: { 
  flexDirection: 'row', 
  alignItems: 'center', 
  justifyContent: 'center', 
  width: '100%', 
  height: 50,
  position: 'relative',
  marginTop: 5,
},
cardTitle: { 
  fontSize: 25, 
  fontWeight: 'bold', 
  color: '#386660', 
  textAlign: 'center',

  position: 'absolute', 
  left: 0, 
  right: 0, 
  textAlignVertical: 'center' 
},
absoluteBackBtn: { 
  position: 'absolute', 
  right: 15, 
  zIndex: 1 
},
  titleUnderline: { width: '50%', height: 1, backgroundColor: '#1A3C34', alignSelf: 'center', marginVertical: 2 },
  cardContent: { paddingHorizontal: 20, paddingBottom: 40 },
  formGroup: { marginTop: 10 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#386660', marginTop: 15, marginBottom: 5 },
  input: { borderBottomWidth: 1, borderBottomColor: '#CCC', paddingVertical: 5, fontSize: 16 },
  textArea: { height: 60, textAlignVertical: 'top' },
  dropdownBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#CCC', paddingVertical: 8 },
  dropdownPlaceholder: { color: '#888', fontSize: 16 },
  mapPlaceholder: { width: '100%', height: 150, backgroundColor: '#E8F2F1', borderRadius: 15, marginTop: 10, borderWidth: 1, borderColor: '#4CAF50', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' },
  mapText: { color: '#386660', marginTop: 8, fontSize: 14, fontWeight: '500' },
  submitBtn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 15, marginTop: 30, alignItems: 'center', elevation: 3 },
  submitBtnText: { color: 'white', fontWeight: 'bold', fontSize: 20 }, 


  statusContainer: { marginTop: 20 },
  nestedCard: {
    backgroundColor: '#F9F9F9',
    padding: 25, 
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#EEE',
    elevation: 3,
  },
  nestedLabel: { 
    fontSize: 18,
    color: '#666', 
    fontWeight: '600'
  },
  nestedValue: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#1A3C34', 
    marginTop: 8 ,
    textAlign: 'center'
  },
  nestedValue2: { 
    fontSize: 24,
    fontWeight: 'bold', 
    color: '#5d9eff', 
    marginTop: 8, 
    textAlign: 'center'
  },
});

export default SoSScreen;