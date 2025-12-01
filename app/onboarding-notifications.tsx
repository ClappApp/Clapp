import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Notifications from 'expo-notifications';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import {
    Dimensions,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const FIGMA_WIDTH = 428;
const FIGMA_HEIGHT = 926;

// Scale factor to convert Figma dimensions to screen dimensions
const scaleX = SCREEN_WIDTH / FIGMA_WIDTH;
const scaleY = SCREEN_HEIGHT / FIGMA_HEIGHT;

export default function NotificationsOnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { gender } = useLocalSearchParams<{ gender: string }>();

  useEffect(() => {
    // Automatically request notification permission when screen loads (iOS only)
    const requestPermission = async () => {
      if (Platform.OS === 'ios') {
        try {
          // Check current permission status first
          const { status: existingStatus } = await Notifications.getPermissionsAsync();
          
          // Only request if not already determined
          if (existingStatus !== 'granted' && existingStatus !== 'denied') {
            // Small delay to let the screen render first
            setTimeout(async () => {
              const { status } = await Notifications.requestPermissionsAsync();
              if (status === 'granted') {
                console.log('Notification permission granted');
                // Navigate to next screen after permission granted
                router.push({
                  pathname: '/onboarding-birthday',
                  params: { gender: gender || 'female' },
                });
              } else {
                console.log('Notification permission denied');
                // Still navigate even if denied
                router.push({
                  pathname: '/onboarding-birthday',
                  params: { gender: gender || 'female' },
                });
              }
            }, 500);
          } else if (existingStatus === 'granted') {
            // Already granted, navigate immediately
            router.push({
              pathname: '/onboarding-birthday',
              params: { gender: gender || 'female' },
            });
          }
        } catch (error) {
          console.error('Error requesting notification permission:', error);
        }
      } else {
        // For non-iOS, navigate after a delay
        setTimeout(() => {
          router.push({
            pathname: '/onboarding-birthday',
            params: { gender: gender || 'female' },
          });
        }, 1000);
      }
    };

    requestPermission();
  }, []);

  const requestNotificationPermission = async () => {
    try {
      if (Platform.OS === 'ios') {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status === 'granted') {
          // Permission granted, navigate to next screen
          console.log('Notification permission granted');
          router.push({
            pathname: '/onboarding-birthday',
            params: { gender: gender || 'female' },
          });
        } else {
          // Permission denied, still navigate
          console.log('Notification permission denied');
          router.push({
            pathname: '/onboarding-birthday',
            params: { gender: gender || 'female' },
          });
        }
      } else {
        // For non-iOS, just navigate
        router.push({
          pathname: '/onboarding-birthday',
          params: { gender: gender || 'female' },
        });
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      // Navigate even on error
      router.push('/onboarding-birthday');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Background */}
      <View style={styles.backgroundContainer}>
        <View style={styles.backgroundFill} />
        <View style={styles.backgroundImageContainer}>
          <LinearGradient
            colors={['#E3F2FD', '#F3E5F5', '#FFFFFF']}
            style={styles.backgroundGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            locations={[0, 0.5, 1]}
          />
        </View>
      </View>

      {/* Header - Only back button with safe area */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <BlurView intensity={30} tint="light" style={styles.backButtonBlur}>
            <Text style={styles.backButtonSymbol}>←</Text>
          </BlurView>
        </TouchableOpacity>
      </View>

      {/* Body - y: 76, height: 850, itemSpacing: 20 */}
      <View style={styles.body}>
        {/* Content - x: 30, y: 291, width: 368, itemSpacing: 24 */}
        <View style={styles.content}>
          {/* Text Section - y: -122, width: 368, itemSpacing: 16 */}
          <View style={styles.textSection}>
            {/* Title - width: 368, height: 41 */}
            <Text style={styles.titleText}>
              Notifications
            </Text>
            
            {/* Description - y: 57, width: 368, height: 42 */}
            <Text style={styles.descriptionText}>
              We need your permission to let you know about new messages and events
            </Text>
          </View>

          {/* Image Section - Notification alert as static image */}
          <View style={styles.imageSection}>
            {/* Alert Container - x: 48, width: 270, height: 276 */}
            <View style={styles.alertContainer}>
              <BlurView intensity={30} tint="light" style={styles.alertPlatter}>
                {/* Alert Title */}
                <Text style={styles.alertTitle}>
                  "Clapp" Would Like to Send You Notifications
                </Text>
                
                {/* Alert Description */}
                <Text style={styles.alertDescription}>
                  Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.
                </Text>

                {/* Alert Actions */}
                {/* Action 1 - Allow - Triggers official iOS permission dialog */}
                <TouchableOpacity 
                  style={styles.alertAction1}
                  onPress={requestNotificationPermission}
                  activeOpacity={0.7}
                >
                  <Text style={styles.alertActionText}>Allow</Text>
                </TouchableOpacity>
                
                {/* Action 2 - Allow in Scheduled Summary */}
                <TouchableOpacity 
                  style={styles.alertAction2}
                  activeOpacity={0.7}
                >
                  <Text style={styles.alertActionText}>Allow in Scheduled Summary</Text>
                </TouchableOpacity>
                
                {/* Action 3 - Don't Allow */}
                <TouchableOpacity 
                  style={styles.alertAction3}
                  activeOpacity={0.7}
                >
                  <Text style={styles.alertActionText}>Don't Allow</Text>
                </TouchableOpacity>
              </BlurView>
            </View>

            {/* Finger Icon - x: -7, y: 136, width: 44, height: 44 */}
            <View style={styles.fingerIcon}>
              <Text style={styles.fingerEmoji}>👉</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Home Indicator */}
      <View style={[styles.homeIndicator, { paddingBottom: insets.bottom }]}>
        <View style={styles.homeIndicatorBar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backgroundFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
  },
  backgroundImageContainer: {
    position: 'absolute',
    top: -413.644 * scaleY,
    left: 926.887 * scaleX,
    width: 1437 * scaleX,
    height: 1437 * scaleY,
    transform: [
      { rotate: '-5deg' },
      { translateX: -926.887 * scaleX },
    ],
  },
  backgroundGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  backButton: {
    width: 44 * scaleX,
    height: 44 * scaleY,
    marginLeft: 16 * scaleX,
    marginTop: 16 * scaleY,
  },
  backButtonBlur: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowOpacity: 0.15,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  backButtonSymbol: {
    fontSize: 18,
    color: 'rgba(0, 0, 0, 0.6)',
  },
  body: {
    position: 'absolute',
    top: 76 * scaleY,
    left: 0,
    width: 428 * scaleX,
    height: 850 * scaleY,
    gap: 20 * scaleY,
  },
  content: {
    position: 'absolute',
    left: 30 * scaleX,
    top: 291 * scaleY,
    width: 368 * scaleX,
    gap: 24 * scaleY,
  },
  textSection: {
    position: 'absolute',
    left: 0,
    top: -122 * scaleY,
    width: 368 * scaleX,
    alignItems: 'center',
  },
  titleText: {
    width: 368 * scaleX,
    height: 41 * scaleY,
    fontSize: 32,
    fontWeight: '700',
    color: '#000000',
    lineHeight: 41,
    textAlign: 'center',
  },
  descriptionText: {
    position: 'absolute',
    left: 0,
    top: 57 * scaleY,
    width: 368 * scaleX,
    fontSize: 18,
    fontWeight: '400',
    color: '#000000',
    lineHeight: 24,
    textAlign: 'center',
  },
  imageSection: {
    position: 'absolute',
    left: 1 * scaleX,
    top: 1 * scaleY,
    width: 366 * scaleX,
    height: 267 * scaleY,
  },
  alertContainer: {
    position: 'absolute',
    left: 48 * scaleX,
    top: 0,
    width: 270 * scaleX,
    alignItems: 'center',
  },
  alertPlatter: {
    width: 270 * scaleX,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    overflow: 'hidden',
  },
  alertTitle: {
    width: '100%',
    fontSize: 17,
    fontWeight: '600',
    color: '#000000',
    lineHeight: 22,
    textAlign: 'center',
    paddingHorizontal: 16 * scaleX,
    paddingTop: 18 * scaleY,
    paddingBottom: 8 * scaleY,
  },
  alertDescription: {
    width: '100%',
    fontSize: 13,
    fontWeight: '400',
    color: '#000000',
    lineHeight: 18,
    textAlign: 'center',
    paddingHorizontal: 16 * scaleX,
    paddingBottom: 16 * scaleY,
  },
  alertAction1: {
    width: 270 * scaleX,
    height: 44 * scaleY,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(60, 60, 67, 0.29)',
  },
  alertAction2: {
    width: 270 * scaleX,
    height: 44 * scaleY,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(60, 60, 67, 0.29)',
  },
  alertAction3: {
    width: 270 * scaleX,
    height: 44 * scaleY,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(60, 60, 67, 0.29)',
  },
  alertActionText: {
    fontSize: 17,
    fontWeight: '400',
    color: '#007AFF',
    textAlign: 'center',
  },
  fingerIcon: {
    position: 'absolute',
    left: -7 * scaleX,
    top: 150 * scaleY,
    width: 44 * scaleX,
    height: 44 * scaleY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fingerEmoji: {
    fontSize: 32,
  },
  homeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 34 * scaleY,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8 * scaleY,
  },
  homeIndicatorBar: {
    width: 134 * scaleX,
    height: 5 * scaleY,
    borderRadius: 2.5,
    backgroundColor: '#000000',
  },
});


