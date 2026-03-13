import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, TouchableOpacity, 
  Image, Switch, StatusBar, TextInput, ScrollView, 
  ActivityIndicator, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../database/supabase';

const Settings = ({ navigation, route }) => {
  const [view, setView] = useState('main'); 
  const [isEnabled, setIsEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  

  const [newUsername, setNewUsername] = useState('');
  const [newMobile, setNewMobile] = useState('');

  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    mobile: ''
  });

  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  useEffect(() => {
    if (route.params?.initialView) {
      setView(route.params.initialView);
    }
  }, [route.params?.initialView]);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError || !user) {
        console.error("Auth error:", authError);
        return;
      }

      const { data, error } = await supabase
        .from('residents')
        .select('first_name, last_name, username, mobile_number')
        .eq('id', user.id)
        .single();

      if (data) {
        setUserData({
          firstName: data.first_name || 'N/A',
          lastName: data.last_name || 'N/A',
          username: data.username || 'User',
          mobile: data.mobile_number || '',
          email: user.email 
        });
      }
    } catch (err) {
      console.error("Unexpected error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const updates = {};
      if (newUsername) updates.username = newUsername;
      if (newMobile) updates.mobile_number = newMobile;

      if (Object.keys(updates).length === 0) {
        setView('main');
        return;
      }

      const { error } = await supabase
        .from('residents')
        .update(updates)
        .eq('id', user.id);

      if (error) throw error;
      
      Alert.alert("Success", "Profile updated successfully!");
      fetchUserData(); 
      setView('main');
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color="#386660" />
      </View>
    );
  }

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

      <ScrollView contentContainerStyle={{...styles.profileSection, flexGrow: 1}} 
      showsVerticalScrollIndicator={false}
      bounces={false}>

        {view === 'account' && <Text style={styles.pageTitle}>Profile of {userData.username}</Text>}

        <View style={styles.avatarContainer}>
          <Ionicons name="person-circle" size={180} color="#1A3C34" />
          

          {view === 'account' && (
            <TouchableOpacity style={styles.editIconCorner}>
              <Ionicons name="create-outline" size={32} color="#1A3C34" />
            </TouchableOpacity>
          )}
        </View>
        
        <View style={styles.whiteCard}>
 
          <Text style={styles.userName}>{userData.lastName}, {userData.firstName}</Text>
          <Text style={styles.userEmail}>{userData.email}</Text>


          {view === 'main' ? (

            <>
              <View style={styles.optionsContainer}>
                <View style={styles.optionItem}>
                  <Text style={styles.optionText}>Notifications</Text>
                  <Switch
                    trackColor={{ false: "#767577", true: "#386660" }}
                    onValueChange={toggleSwitch}
                    value={isEnabled}
                  />
                </View>

                <TouchableOpacity style={styles.optionItem} onPress={() => setView('account')}>
                  <Text style={styles.optionText}>Account Settings</Text>
                  <Ionicons name="chevron-forward" size={30} color="#888" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.optionItem}>
                  <Text style={styles.optionText}>Privacy and Data Policy</Text>
                  <Ionicons name="chevron-forward" size={30} color="#888" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.logoutButton} onPress={() => navigation.navigate('login')}>
                <Text style={styles.logoutButtonText}>Logout</Text>
              </TouchableOpacity>
            </>
          ) : (

            <View style={styles.formContainer}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardHeaderText}>Account Settings</Text>
                <TouchableOpacity onPress={() => setView('main')}>
                  <Ionicons name="chevron-back-circle" size={24} color="#CCC" />
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>Username</Text>
              <TextInput 
                style={styles.input} 
                placeholder="" 
                onChangeText={setNewUsername}
                value={newUsername}
              />
              
              <Text style={styles.label}>Phone Number</Text>
              <TextInput 
                style={styles.input} 
                keyboardType="phone-pad" 
                onChangeText={setNewMobile}
                value={newMobile}
              />
              
              <Text style={styles.label}>Change Password and Authentication</Text>
              <TouchableOpacity style={styles.ChangeButton}>
                <Text style={styles.ChangeButtonText}>Change Password</Text>
              </TouchableOpacity>
              
              <Text style={styles.label}>Deactivate Account</Text>
              <TouchableOpacity style={styles.deactButton}>
                <Text style={styles.deactButtonText}>Deactivate</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}

        </View>
      </ScrollView>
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
  profileSection: { alignItems: 'center', paddingBottom: 0, flex: 1 },
  pageTitle: { fontSize: 30, fontWeight: 'bold', color: '#1A3C34', marginTop: 10 },
  avatarContainer: { 
    marginTop: 10, 
    zIndex: 1, 
    position: 'relative',
    width: 200, 
    alignItems: 'center',
  },

  editIconCorner: { 
    position: 'absolute', 
    top: 120, 
    left: 250, 
    backgroundColor: 'white', 
    borderRadius: 20,
    padding: 4,
    elevation: 4,
  },
  whiteCard: {
  backgroundColor: 'white', 
  width: '100%', 

  borderTopLeftRadius: 30, 
  borderTopRightRadius: 30,
  borderBottomLeftRadius: 0, 
  borderBottomRightRadius: 0,
  
  marginTop: -80, 
  paddingTop: 90, 
  paddingHorizontal: 20, 
  paddingBottom: 40,
  alignItems: 'center', 
  flex: 1, 
},
  userName: { fontSize: 28, fontWeight: 'bold', color: '#1A3C34' },
  userEmail: { fontSize: 14, color: '#1A3C34', textDecorationLine: 'underline', marginBottom: 20 },
  optionsContainer: { width: '100%', marginBottom: 20 },
  optionItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: '#CCC', borderRadius: 12,
    paddingVertical: 12, paddingHorizontal: 15, marginBottom: 15,
  },
  optionText: { fontSize: 18, color: '#888' },
  logoutButton: {
    backgroundColor: '#FF4136', width: '100%', height: 55,
    borderRadius: 12, justifyContent: 'center', alignItems: 'center'
  },
  logoutButtonText: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  
  formContainer: { width: '100%' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  cardHeaderText: { fontSize: 18, color: '#888' },
  label: { fontSize: 14, color: '#888', marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#CCC', borderRadius: 10, height: 40, marginBottom: 10, paddingHorizontal: 10 },
  saveButton: { backgroundColor: '#4CAF50', height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 30},
  ChangeButton: { 
  backgroundColor: '#FFD147', 
  height: 40, 
  width: 300,
  borderRadius: 12, 
  justifyContent: 'center', 
  alignItems: 'center', 
  alignSelf: 'center',
  marginTop: 10, 
  marginBottom: 10
},
  deactButton: { backgroundColor: '#FF4136', height: 40, 
  width: 300,
  borderRadius: 12, 
  justifyContent: 'center', 
  alignItems: 'center', 
  alignSelf: 'center',
  marginTop: 10 },
  saveButtonText: { color: 'white', fontSize: 20, fontWeight: 'bold', justifyContent: 'center', alignItems: 'center' },
  ChangeButtonText: { color: '#333', fontSize: 16, fontWeight: 'semi-bold' },
  deactButtonText: { color: 'white', fontSize: 16, fontWeight: 'semi-bold' },
});

export default Settings;