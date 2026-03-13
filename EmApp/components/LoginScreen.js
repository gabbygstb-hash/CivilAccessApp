import React, { useState } from 'react';
import { 
  StyleSheet, View, Text, TextInput, TouchableOpacity, 
  Image, SafeAreaView, StatusBar, ActivityIndicator 
} from 'react-native';
import { supabase } from '../database/supabase';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async () => {
    setErrorMsg(''); 

    if (!email || !password) {
      setErrorMsg("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password: password,
      });


      if (error) {
        setErrorMsg("Invalid email or password.");
        return;
      }

      navigation.replace('MainApp'); 
    } catch (err) {
      console.error("Login Error:", err.message);
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome Back!</Text>
        <Text style={styles.subText}>Login to Continue</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.logoContainer}>
          <Image source={require('../images/CaviteSeal.png')} style={styles.logo} />
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={(t) => { setEmail(t); setErrorMsg(''); }} 
            placeholder=""
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password:</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={(t) => { setPassword(t); setErrorMsg(''); }} 
            placeholder=""
            secureTextEntry
          />

          <TouchableOpacity 
            style={styles.loginButton} 
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#333" />
            ) : (
              <Text style={styles.loginButtonText}>Login</Text>
            )}
          </TouchableOpacity>

          {errorMsg ? (
            <Text style={styles.errorLabel}>{errorMsg}</Text>
          ) : null}

          <TouchableOpacity onPress={() => navigation.navigate('register')}>
            <Text style={styles.footerText}>
              Don't have an account? <Text style={styles.link}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#386660' },
  header: { height: '30%', justifyContent: 'center', alignItems: 'center' },
  welcomeText: { fontSize: 50, fontWeight: 'bold', color: '#fff' },
  subText: { fontSize: 25, color: '#fff', marginTop: 5 },
  card: { flex: 1, backgroundColor: '#F2F2F2', borderTopLeftRadius: 40, borderTopRightRadius: 40, paddingHorizontal: 30, alignItems: 'center' },
  logoContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#fff', alignSelf: 'center', marginTop: -50, justifyContent: 'center', alignItems: 'center', elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.3, shadowRadius: 5, zIndex: 5 },
  logo: { width: 100, height: 100, resizeMode: 'contain' },
  form: { width: '100%', marginTop: 30 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 },
  input: { backgroundColor: '#fff', height: 50, borderRadius: 8, paddingHorizontal: 15, marginBottom: 20, borderWidth: 1, borderColor: '#ddd' },
  loginButton: { backgroundColor: '#FFD147', height: 55, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  loginButtonText: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  footerText: { textAlign: 'center', color: '#888' },
  link: { textDecorationLine: 'underline' },
  errorLabel: {
    color: '#FF4136',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '600',
    paddingVertical: 8,
    borderRadius: 5,
  },
});

export default LoginScreen;