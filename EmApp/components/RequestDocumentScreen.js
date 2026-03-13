import React from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, 
  StatusBar, Image, TouchableOpacity, ScrollView, TextInput 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';

const RequestDocumentScreen = ({ navigation }) => {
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
        <Text style={styles.mainHeaderText}>Request Document</Text>
        <View style={styles.underline} />
      </View>


      <View style={styles.whiteCard}>
        <div style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>Document Request Form</Text>
          
          <TouchableOpacity 
            style={styles.absoluteBackBtn} 
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back-circle-outline" size={32} color="#386660" />
          </TouchableOpacity>
        </div>
        <View style={styles.titleUnderline} />

        <ScrollView contentContainerStyle={styles.cardContent} showsVerticalScrollIndicator={false}>
          <View style={styles.formGroup}>
            
            <Text style={styles.label}>Fullname</Text>
            <TextInput style={styles.input} placeholder="" />

            <Text style={styles.label}>Document Type</Text>

            <TouchableOpacity style={styles.dropdownPlaceholder} activeOpacity={0.7}>
               <Text style={styles.dropdownText}>Select Document (e.g. Brgy Clearance)</Text>
               <Ionicons name="chevron-down" size={20} color="#386660" />
            </TouchableOpacity>

            <Text style={styles.label}>Purpose of Request</Text>
            <TextInput style={styles.input} placeholder="" multiline />

            <Text style={styles.label}>Contact Number</Text>
            <TextInput style={styles.input} placeholder="" keyboardType="phone-pad" />

            <Text style={styles.label}>Upload Valid ID</Text>
            <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.7}>
              <Ionicons name="cloud-upload" size={20} color="#386660" />
              <Text style={styles.uploadText}>Select File</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Upload Proof of Residency</Text>
            <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.7}>
              <Ionicons name="cloud-upload" size={20} color="#386660" />
              <Text style={styles.uploadText}>Select File</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.submitBtn} activeOpacity={0.8}>
              <Text style={styles.submitBtnText}>SUBMIT REQUEST</Text>
            </TouchableOpacity>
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
    paddingTop: StatusBar.currentHeight || 0,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 40, height: 40, marginRight: 8, resizeMode: 'contain' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },

  headerArea: { paddingHorizontal: 25, paddingVertical: 20 },
  mainHeaderText: { fontSize: 28, fontWeight: 'bold', color: '#1A3C34', textAlign: 'center', },
  underline: {
    height: 1,
    backgroundColor: '#1A3C34',
    width: '60%',
    marginTop: 4,
    alignSelf: 'center'
  },

  whiteCard: { 
    flex: 1, backgroundColor: 'white', marginHorizontal: 15, 
    borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 15 
  },
  cardHeaderRow: { 
  flexDirection: 'row', 
  alignItems: 'center', 
  justifyContent: 'center', 
  width: '100%', 
  height: 40,
  position: 'relative',    
},

cardTitle: { 
  fontSize: 18, 
  fontWeight: 'bold', 
  color: '#386660', 
  textAlign: 'center',
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  textAlignVertical: 'center', 
},
  absoluteBackBtn: { position: 'absolute', right: 15, top: 0 },
  titleUnderline: { 
    width: '50%', height: 1, backgroundColor: '#1A3C34', 
    alignSelf: 'center', marginVertical: 2 
  },

  cardContent: { paddingHorizontal: 20, paddingBottom: 40 },
  formGroup: { marginTop: 10 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#386660', marginTop: 15, marginBottom: 5 },
  input: { borderBottomWidth: 1, borderBottomColor: '#CCC', paddingVertical: 5, fontSize: 16},
  

  dropdownPlaceholder: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderBottomWidth: 1, borderBottomColor: '#CCC', paddingVertical: 10
  },
  dropdownText: { color: '#777', fontSize: 14 },

  uploadBtn: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F0F0', 
    padding: 12, borderRadius: 10, borderStyle: 'dashed', borderWidth: 1, borderColor: '#386660' 
  },
  uploadText: { marginLeft: 10, color: '#386660', fontSize: 14 },
  submitBtn: { 
    backgroundColor: '#386660', padding: 15, borderRadius: 15, 
    marginTop: 30, alignItems: 'center', elevation: 3 
  },
  submitBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});

export default RequestDocumentScreen;