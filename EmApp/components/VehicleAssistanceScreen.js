import React from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, 
  StatusBar, Image, TouchableOpacity, ScrollView, TextInput 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';

const VehicleAssistanceScreen = ({ navigation }) => {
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
        <Text style={styles.mainHeaderText}>Vehicle Assistance</Text>
        <View style={styles.underline} />
      </View>


      <View style={styles.whiteCard}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>Assistance Request Form</Text>
          <TouchableOpacity 
            style={styles.absoluteBackBtn} 
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back-circle-outline" size={32} color="#386660" />
          </TouchableOpacity>
        </View>
        <View style={styles.titleUnderline} />

        <ScrollView contentContainerStyle={styles.cardContent} showsVerticalScrollIndicator={false}>
          <View style={styles.formGroup}>
            

            <Text style={styles.label}>Vehicle Model</Text>
            <TextInput style={styles.input} placeholder="" />


            <Text style={styles.label}>Plate Number</Text>
            <TextInput style={styles.input} placeholder="" autoCapitalize="characters" />


            <Text style={styles.label}>Contact Number</Text>
            <TextInput style={styles.input} placeholder="" keyboardType="phone-pad" />


            <Text style={styles.label}>Description</Text>
            <TextInput 
              style={[styles.input, styles.textArea]} 
              placeholder="" 
              multiline 
              numberOfLines={4}
            />


            <Text style={styles.label}>Pin Location</Text>
            <TouchableOpacity style={styles.mapPlaceholder} activeOpacity={0.8}>
               <Ionicons name="location" size={40} color="#386660" />
               <Text style={styles.mapText}>Tap to pin location</Text>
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
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 40, height: 40, marginRight: 8, resizeMode: 'contain' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },

  headerArea: { paddingHorizontal: 25, paddingVertical: 20 },
  mainHeaderText: { fontSize: 28, fontWeight: 'bold', color: '#1A3C34', textAlign: 'center' },
  underline: { height: 1, backgroundColor: '#1A3C34', width: '60%', marginTop: 4, alignSelf: 'center' },

  whiteCard: { 
    flex: 1, backgroundColor: 'white', marginHorizontal: 15, 
    borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingTop: 15 
  },
  
  cardHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', width: '100%', height: 40, position: 'relative' },
  cardTitle: { 
    fontSize: 18, fontWeight: 'bold', color: '#386660', textAlign: 'center',
    position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, textAlignVertical: 'center' 
  },
  absoluteBackBtn: { position: 'absolute', right: 15, top: 0, zIndex: 1 },
  titleUnderline: { width: '50%', height: 1, backgroundColor: '#1A3C34', alignSelf: 'center', marginVertical: 2 },

  cardContent: { paddingHorizontal: 20, paddingBottom: 40 },
  formGroup: { marginTop: 10 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#386660', marginTop: 15, marginBottom: 5 },
  input: { borderBottomWidth: 1, borderBottomColor: '#CCC', paddingVertical: 5, fontSize: 16 },
  textArea: { height: 60, textAlignVertical: 'top' },


  mapPlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: '#E8F2F1',
    borderRadius: 15,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#386660',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: { color: '#386660', marginTop: 8, fontSize: 14, fontWeight: '500' },

  submitBtn: { 
    backgroundColor: '#386660', padding: 15, borderRadius: 15, 
    marginTop: 30, alignItems: 'center', elevation: 3 
  },
  submitBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});

export default VehicleAssistanceScreen;