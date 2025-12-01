import { BlurView } from 'expo-blur';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const FIGMA_WIDTH = 428;
const FIGMA_HEIGHT = 926;

// Scale factor to convert Figma dimensions to screen dimensions
const scaleX = SCREEN_WIDTH / FIGMA_WIDTH;
const scaleY = SCREEN_HEIGHT / FIGMA_HEIGHT;

// Emoji icons with exact Figma positions
const EMOJI_ICONS = [
  { id: 'valentine', emoji: '💝', x: 279, y: 178 },
  { id: 'cool', emoji: '😎', x: 73, y: 0 },
  { id: 'fire', emoji: '🔥', x: 45, y: 178 },
  { id: 'pepper', emoji: '🌶️', x: 162, y: 29 },
  { id: 'monkey', emoji: '🙈', x: 162, y: 118 },
  { id: 'person-exhausted', emoji: '😩', x: -16, y: 49 },
  { id: 'eyes', emoji: '👀', x: 73, y: 89 },
  { id: 'mouth', emoji: '👄', x: 251, y: 89 },
  { id: 'drops', emoji: '💧', x: 340, y: 49 },
  { id: 'in-love', emoji: '🥰', x: 251, y: 0 },
];

export default function OnboardingScreen() {
  const [selectedGender, setSelectedGender] = useState<string | null>(null);

  const handleGenderSelect = (gender: string) => {
    setSelectedGender(gender);
    // Navigate to notifications onboarding after a short delay
    setTimeout(() => {
      router.push({
        pathname: '/onboarding-notifications',
        params: { gender },
      });
    }, 300);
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

      {/* Body - starts at y: 76, height: 850, itemSpacing: 20 */}
      <View style={styles.body}>
        {/* Content - x: 30, y: 10 within Body, width: 368, height: 572, itemSpacing: 24 */}
        <View style={styles.content}>
          {/* Picture Section - y: 172.5 within Content */}
          <View style={styles.pictureSection}>
            {/* Icons container - y: -212 relative to Picture */}
            <View style={styles.emojiContainer}>
              {EMOJI_ICONS.map((icon) => (
                <View
                  key={icon.id}
                  style={[
                    styles.emojiIcon,
                    {
                      left: icon.x * scaleX,
                      top: icon.y * scaleY,
                    },
                  ]}
                >
                  <Text style={styles.emojiText}>{icon.emoji}</Text>
                </View>
              ))}
            </View>
            {/* App Icon - x: 134, y: 0 within Picture */}
            <View style={styles.appIconContainer}>
              <Image
                source={require('@/assets/images/icon.png')}
                style={styles.appIcon}
                contentFit="cover"
              />
            </View>
          </View>

          {/* Text Section - y: 296.5 within Content */}
          <View style={styles.textSection}>
            <Text style={styles.title}>
              Anonymous chats{'\n'}
              where you can make{'\n'}
              real money
            </Text>
          </View>
        </View>
      </View>

      {/* Gender Picker - Fixed at bottom */}
      <View style={styles.genderPicker}>
        <Text style={styles.genderPickerTitle}>How do you identify yourself?</Text>
        
        <View style={styles.genderVStack}>
          {/* HStack - itemSpacing: 10, width: 368, height: 125 */}
          <View style={styles.genderButtonsRow}>
              <TouchableOpacity
                style={[
                  styles.genderButton,
                  selectedGender === 'female' && styles.genderButtonSelected,
                ]}
                onPress={() => handleGenderSelect('female')}
              >
              <BlurView intensity={30} tint="light" style={styles.genderButtonBlur}>
                <Text style={styles.genderEmoji}>👱‍♀️</Text>
                <Text style={styles.genderLabel}>I'm female</Text>
              </BlurView>
            </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.genderButton,
                  selectedGender === 'male' && styles.genderButtonSelected,
                ]}
                onPress={() => handleGenderSelect('male')}
              >
              <BlurView intensity={30} tint="light" style={styles.genderButtonBlur}>
                <Text style={styles.genderEmoji}>👱‍♂️</Text>
                <Text style={styles.genderLabel}>I'm male</Text>
              </BlurView>
            </TouchableOpacity>
          </View>

          {/* Other Button - itemSpacing: 10 from HStack, width: 368, height: 44 */}
            <TouchableOpacity 
              style={styles.otherButton}
              onPress={() => handleGenderSelect('non-binary')}
            >
            <BlurView intensity={30} tint="light" style={styles.otherButtonBlur}>
              <Text style={styles.otherButtonText}>I'm non-binary</Text>
            </BlurView>
          </TouchableOpacity>
        </View>
      </View>

      {/* Home Indicator */}
      <View style={styles.homeIndicator}>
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
    top: -413.64 * scaleY,
    right: -510.11 * scaleX,
    width: 1437 * scaleX,
    height: 1437 * scaleY,
    transform: [{ rotate: '-5deg' }],
  },
  backgroundGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  body: {
    flex: 1,
    marginTop: 76 * scaleY,
    gap: 20 * scaleY,
  },
  content: {
    paddingHorizontal: 30 * scaleX,
    paddingTop: 10 * scaleY,
    width: 368 * scaleX,
    gap: 24 * scaleY,
  },
  pictureSection: {
    width: 368 * scaleX,
    height: 100 * scaleY,
    position: 'relative',
    marginTop: (172.5 - 10) * scaleY, // y: 172.5 - paddingTop: 10
  },
  emojiContainer: {
    position: 'absolute',
    width: 368 * scaleX,
    height: 222 * scaleY,
    top: -212 * scaleY,
    left: 0,
  },
  emojiIcon: {
    position: 'absolute',
    width: 44 * scaleX,
    height: 44 * scaleY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiText: {
    fontSize: 32,
  },
  appIconContainer: {
    position: 'absolute',
    left: 134 * scaleX,
    top: 0,
    width: 100 * scaleX,
    height: 100 * scaleY,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#F0F0F0',
  },
  appIcon: {
    width: '100%',
    height: '100%',
  },
  textSection: {
    width: 368 * scaleX,
    height: 123 * scaleY,
    marginTop: (296.5 - 172.5 - 100 - 24) * scaleY, // y: 296.5 - picture y: 172.5 - picture height: 100 - gap: 24
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000000',
    lineHeight: 41,
    textAlign: 'center',
  },
  genderPicker: {
    position: 'absolute',
    bottom: 50 * scaleY, // Above home indicator
    left: 30 * scaleX,
    right: 30 * scaleX,
    width: 368 * scaleX,
    gap: 18 * scaleY,
  },
  genderPickerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
    width: 368 * scaleX,
    height: 21 * scaleY,
  },
  genderVStack: {
    width: 368 * scaleX,
    gap: 10 * scaleY,
  },
  genderButtonsRow: {
    flexDirection: 'row',
    gap: 10 * scaleX,
    width: 368 * scaleX,
    height: 125 * scaleY,
  },
  genderButton: {
    width: 179 * scaleX,
    height: 125 * scaleY,
  },
  genderButtonSelected: {
    opacity: 1,
  },
  genderButtonBlur: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8 * scaleY,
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
  genderEmoji: {
    fontSize: 64,
    marginTop: 10 * scaleY,
  },
  genderLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
    marginTop: 8 * scaleY,
    marginBottom: 16 * scaleY,
  },
  otherButton: {
    width: 368 * scaleX,
    height: 44 * scaleY,
  },
  otherButtonBlur: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16 * scaleX,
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
  otherButtonText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000000',
    textAlign: 'center',
  },
  homeIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 34 * scaleY,
    width: '100%',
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
