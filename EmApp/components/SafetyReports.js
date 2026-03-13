import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, ScrollView, 
  StatusBar, Image, TouchableOpacity, TextInput 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SafetyReports = ({ navigation }) => {

  const [showForm, setShowForm] = useState(false);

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
        {!showForm ? (

          <View>
            <View style={styles.reportCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.reportTitle}>Report 1</Text>
                <View style={[styles.statusBadge, { backgroundColor: '#4CAF50' }]}>
                  <Text style={styles.statusText}>Verified</Text>
                </View>
              </View>
              <View style={styles.innerBox}>
                <Ionicons name="location" size={24} color="#FF4136" />
              </View>
            </View>

            <View style={styles.reportCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.reportTitle}>Report 2</Text>
                <View style={[styles.statusBadge, { backgroundColor: '#FFC107' }]}>
                  <Text style={styles.statusText}>For Review</Text>
                </View>
              </View>
              <View style={styles.innerBox}>
                <Ionicons name="location" size={24} color="#FF4136" />
              </View>
            </View>
          </View>
        ) : (

          <View style={styles.formContainer}>
            <View style={styles.formHeaderRow}>
               <Text style={styles.submitTitle}>Submit Report</Text>
            </View>
            <View style={styles.titleUnderline} />

            <View style={styles.formCard}>
                <TouchableOpacity onPress={() => setShowForm(false)} style={{ alignSelf: 'flex-end'}}>
                  <Ionicons name="close-circle" size={40} color="#386660" />
               </TouchableOpacity>
              <Text style={styles.label}>Fullname</Text>
              <TextInput style={styles.input} placeholder="" />

              <Text style={styles.label}>Contact Number</Text>
              <TextInput style={styles.input} keyboardType="phone-pad" />

              <Text style={styles.label}>Description of Report</Text>
              <TextInput 
                style={[styles.input, { height: 100 }]} 
                multiline={true} 
                placeholder=""
              />

              <Text style={styles.label}>Pin Location</Text>
              <View style={styles.mapPlaceholder}>

                <Ionicons name="location" size={32} color="red" style={styles.mapPin} />
              </View>

              <TouchableOpacity style={styles.submitButton} onPress={() => setShowForm(false)}>
                <Text style={styles.submitButtonText}>Submit Report</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

 
      {!showForm && (
        <TouchableOpacity style={styles.fab} onPress={() => setShowForm(true)}>
          <Ionicons name="add" size={40} color="white" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#C5EDEB' },
  navBar: {
    height: 60, backgroundColor: '#386660', flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15,
    paddingTop: StatusBar.currentHeight || 0,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 40, height: 40, marginRight: 8, resizeMode: 'contain' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  
  // List 
  reportCard: { backgroundColor: 'white', borderRadius: 20, padding: 15, marginBottom: 20, elevation: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  reportTitle: { fontSize: 24, fontWeight: 'bold', color: '#1A3C34' },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 15 },
  statusText: { color: 'white', fontSize: 14, fontWeight: '600' },
  innerBox: { height: 120, borderWidth: 1, borderColor: '#CCC', borderRadius: 15, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 10 },
  
  // Form 
  formContainer: { width: '100%' },
  formHeaderRow: { flexDirection: '', justifyContent: 'space-between', alignItems: 'center', padding: 25 },
  submitTitle: { fontSize: 28, fontWeight: 'bold', color: '#1A3C34' },
  titleUnderline: { width: '100%', height: 2, backgroundColor: '#386660', marginVertical: 10 },
  formCard: { backgroundColor: '#ffffff', borderRadius: 20, padding: 20 },
  label: { fontSize: 18, fontWeight: 'bold', color: '#1A3C34', marginBottom: 5 },
  input: { backgroundColor: 'white', borderRadius: 10, padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#B2DFDB' },
  mapPlaceholder: { width: '100%', height: 150, backgroundColor: '#FFF', borderRadius: 15, borderStyle: 'dashed', borderWidth: 1, borderColor: '#666', justifyContent: 'center', alignItems: 'center' },
  mapPin: { position: 'absolute', bottom: 10, right: 10 },
  submitButton: { backgroundColor: '#4CAF50', height: 55, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  submitButtonText: { color: 'white', fontSize: 22, fontWeight: 'bold' },

  fab: { position: 'absolute', bottom: 30, right: 30, backgroundColor: '#386660', width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center', elevation: 8 },
});

export default SafetyReports;