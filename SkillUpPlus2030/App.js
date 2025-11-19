import React, { useEffect } from 'react';
import { StatusBar, Platform, View, StyleSheet } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  useEffect(() => {
    if (Platform.OS === 'web') {
      const style = document.createElement('style');
      style.textContent = `
        * {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        
        *::-webkit-scrollbar {
          display: none;
        }
        
        body {
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
          margin: 0 !important;
          padding: 0 !important;
          overflow: hidden !important;
          height: 100vh !important;
        }
        
        #root {
          position: relative !important;
          width: 375px !important;
          height: 812px !important;
          max-width: 375px !important;
          max-height: 812px !important;
          background: #1a1a1a !important;
          border-radius: 50px !important;
          overflow: hidden !important;
          box-shadow: 0 30px 80px rgba(0,0,0,0.6) !important;
          border: 12px solid #1a1a1a !important;
        }
        
        #root::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 180px;
          height: 32px;
          background: #1a1a1a;
          border-radius: 0 0 20px 20px;
          z-index: 10000;
        }
        
        #root::after {
          content: '9:41';
          position: absolute;
          top: 8px;
          left: 20px;
          color: white;
          font-size: 15px;
          font-weight: 600;
          z-index: 10001;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        
        #root > div {
          width: 100% !important;
          height: 100% !important;
          max-width: 375px !important;
          border-radius: 38px !important;
          overflow: hidden !important;
        }
      `;
      document.head.appendChild(style);

      const batteryDiv = document.createElement('div');
      batteryDiv.style.cssText = `
        position: fixed;
        top: calc(50% - 398px);
        right: calc(50% - 167px);
        display: flex;
        gap: 6px;
        align-items: center;
        color: white;
        font-size: 15px;
        font-weight: 600;
        z-index: 10001;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      `;
      batteryDiv.innerHTML = '📶 📡 🔋';
      document.body.appendChild(batteryDiv);
    }
  }, []);

  return (
    <View style={styles.container}>
      <AppNavigator />
      <ExpoStatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: Platform.OS === 'web' ? 375 : '100%',
    height: Platform.OS === 'web' ? 812 : '100%',
    maxWidth: Platform.OS === 'web' ? 375 : '100%',
  },
});
