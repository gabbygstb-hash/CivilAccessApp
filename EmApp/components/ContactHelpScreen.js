import React from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, 
  StatusBar, Image, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';

const ContactHelpScreen = ({ navigation }) => {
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
          activeOpacity={0.7}
        >
          <Ionicons name="person-circle" size={32} color="white" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.whiteCard}
      >
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>Support Staff</Text>
          <TouchableOpacity 
            style={styles.absoluteBackBtn} 
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back-circle-outline" size={32} color="#386660" />
          </TouchableOpacity>
        </View>
        <View style={styles.titleUnderline} />

        <ScrollView contentContainerStyle={styles.chatArea} showsVerticalScrollIndicator={false}>
         
          <Text style={styles.timestamp}>7:32PM</Text>

         
          <View style={styles.userMessageWrapper}>
            <View style={styles.userBubble}>
              <Text style={styles.userText}>How do I report a street light that's broken?</Text>
            </View>
          </View>

          
          <View style={styles.staffContainer}>
            <Ionicons name="person-circle" size={45} color="#45D1CD" style={styles.staffAvatar} />
            <View style={styles.staffMessageWrapper}>
              <Text style={styles.staffName}>Brgy Staff</Text>
              <View style={styles.staffBubble}>
                <Text style={styles.staffText}>
                  Go to Safety Reports on the main menu and fill up all the details and description, 
                  you can also pin the exact location
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={styles.bottomSection}>
          <View style={styles.inputWrapper}>
            <TextInput 
              style={styles.chatInput} 
              placeholder="Reply..." 
              placeholderTextColor="#999"
            />
            <TouchableOpacity style={styles.sendBtn}>
              <MaterialCommunityIcons name="send-outline" size={28} color="black" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#386660' }, 
  navBar: {
    height: 60, backgroundColor: '#386660', flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 40, height: 40, marginRight: 8, resizeMode: 'contain' },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },

  whiteCard: { 
    flex: 1, 
    backgroundColor: 'white', 
    marginHorizontal: 10, 
    marginTop: 10, 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20, 
    paddingTop: 15 
  },
  
  cardHeaderRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    width: '100%', 
    height: 40, 
    position: 'relative' 
  },
  cardTitle: { fontSize: 24, fontWeight: 'bold', color: '#1A3C34' },
  absoluteBackBtn: { position: 'absolute', right: 15, top: 0, zIndex: 1 },
  titleUnderline: { width: '80%', height: 1, backgroundColor: '#999', alignSelf: 'center', marginVertical: 10 },

  chatArea: { paddingHorizontal: 15, paddingBottom: 20 },

  
  timestamp: { alignSelf: 'center', color: '#999', fontSize: 12, marginVertical: 10 },
  
  userMessageWrapper: { alignItems: 'flex-end', marginBottom: 20 },
  userBubble: { 
    backgroundColor: '#0396FF', 
    padding: 12, 
    borderRadius: 15, 
    maxWidth: '80%',
    elevation: 2
  },
  userText: { color: 'white', fontSize: 15, fontWeight: '600' },

  staffContainer: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20 },
  staffAvatar: { marginRight: 8 },
  staffMessageWrapper: { flex: 1 },
  staffName: { fontWeight: 'bold', fontSize: 14, color: '#333', marginBottom: 4 },
  staffBubble: { 
    backgroundColor: '#B4B4B4', 
    padding: 12, 
    borderRadius: 15, 
    alignSelf: 'flex-start' 
  },
  staffText: { color: 'white', fontSize: 15, lineHeight: 20 },

  bottomSection: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: 'white',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC', 
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 50,
    backgroundColor: '#FFF',
  },
  chatInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  sendBtn: {
    paddingLeft: 10
  },
});

export default ContactHelpScreen;