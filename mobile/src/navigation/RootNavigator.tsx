/**
 * HealthWay Root Navigator
 * Mounts AuthNavigator or Role Navigators based on AuthContext state
 */
import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { AuthNavigator } from './AuthNavigator';
import { PatientNavigator } from './PatientNavigator';
import { AshaNavigator } from './AshaNavigator';
import { DoctorNavigator } from './DoctorNavigator';
import { AdminNavigator } from './AdminNavigator';
import { colors } from '../theme/colors';

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, session } = useAuth();

  const renderActiveNavigator = () => {
    if (!isAuthenticated) {
      return <AuthNavigator />;
    }

    switch (session.role) {
      case 'patient':
        return <PatientNavigator />;
      case 'asha':
        return <AshaNavigator />;
      case 'doctor':
        return <DoctorNavigator />;
      case 'admin':
        return <AdminNavigator />;
      default:
        return <PatientNavigator />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#071A2F" />

      {/* Active Role or Auth Stack */}
      <View style={styles.container}>
        {renderActiveNavigator()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#071A2F',
  },
  container: {
    flex: 1,
    backgroundColor: colors.slate.bg,
  },
});
