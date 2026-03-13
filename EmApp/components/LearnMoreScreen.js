import React from 'react';
import { 
  StyleSheet, View, Text, SafeAreaView, 
  StatusBar, Image, TouchableOpacity, ScrollView 
} from 'react-native';

const LearnMoreScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Image 
            source={require('../images/CaviteSeal.png')} 
            style={styles.logo} 
          />
          <Text style={styles.Title}>CivilAccess</Text>
          <Text style={styles.mainDesc}>Smart Barangay Services & Safety</Text>
          <Text style={styles.mainDesc}>with AI assisted program planner</Text>
        </View>


        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About CivilAccess</Text>
          <Text style={styles.bodyText}>
            CivilAccess is a smart barangay management system designed to modernize 
            how local communities stay informed and safe. By combining safety alerts 
            with efficient administrative tools, we're building stronger, 
            more responsive barangays.
          </Text>
        </View>


        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What We Offer Residents:</Text>
          
          {[
            "Safety alerts",
            "Emergency Alerts",
            "Location-based warnings",
            "Emergency call button",
            "Chat Assistance",
            "Easy access to barangay services and document requests",
            "Community reporting platform"
          ].map((item, index) => (
            <View key={index} style={styles.bulletItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>{item}</Text>
            </View>
          ))}
        </View>


        <TouchableOpacity 
          style={styles.goBackBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.goBackText}>GO BACK</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#386660',
  },
  scrollContent: {
    paddingHorizontal: 30,
    paddingTop: '10%',
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 160, 
    height: 160,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  Title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  mainDesc: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
  },
  subDesc: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  section: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  bodyText: {
    fontSize: 13,
    color: 'white',
    lineHeight: 24,
    textAlign: 'justify',
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingRight: 15,
  },
  bullet: {
    fontSize: 13,
    color: 'white',
    fontWeight: 'bold',
    marginRight: 10,
  },
  bulletText: {
    fontSize: 13,
    color: 'white',
    lineHeight: 22,
  },
  goBackBtn: {
    marginTop: 40,
    backgroundColor: 'transparent',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FBC02D',
  },
  goBackText: {
    color: '#FBC02D',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export default LearnMoreScreen;