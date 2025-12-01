import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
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
import { Picker } from '@react-native-picker/picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const FIGMA_WIDTH = 428;
const FIGMA_HEIGHT = 926;

// Scale factor to convert Figma dimensions to screen dimensions
const scaleX = SCREEN_WIDTH / FIGMA_WIDTH;
const scaleY = SCREEN_HEIGHT / FIGMA_HEIGHT;

// Generate months
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Generate days (1-31)
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

// Generate years (from 1950 to current year - 13 for minimum age)
const CURRENT_YEAR = new Date().getFullYear();
const MIN_YEAR = CURRENT_YEAR - 100;
const MAX_YEAR = CURRENT_YEAR - 13;
const YEARS = Array.from({ length: MAX_YEAR - MIN_YEAR + 1 }, (_, i) => MAX_YEAR - i);

export default function BirthdayOnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { gender: initialGender } = useLocalSearchParams<{ gender: string }>();
  const [selectedGender, setSelectedGender] = useState(initialGender || 'female');
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(11); // December (0-indexed)
  const [selectedDay, setSelectedDay] = useState(2);
  const [selectedYear, setSelectedYear] = useState(2005);

  // Get gender display info
  const getGenderDisplay = (genderValue: string) => {
    switch (genderValue) {
      case 'female':
        return { emoji: '👱‍♀️', label: 'Female' };
      case 'male':
        return { emoji: '👱‍♂️', label: 'Male' };
      case 'non-binary':
        return { emoji: '⚧️', label: 'Non-binary' };
      default:
        return { emoji: '👱‍♀️', label: 'Female' };
    }
  };

  const genderDisplay = getGenderDisplay(selectedGender);

  const handleGenderChange = (newGender: string) => {
    setSelectedGender(newGender);
    setShowGenderPicker(false);
  };

  const handleContinue = () => {
    // Navigate to next screen
    // router.push('/onboarding-next');
    console.log('Birthday selected:', `${MONTHS[selectedMonth]} ${selectedDay}, ${selectedYear}`);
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

      {/* Header - Only back button and gender selector */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <BlurView intensity={30} tint="light" style={styles.backButtonBlur}>
            <Text style={styles.backButtonSymbol}>←</Text>
          </BlurView>
        </TouchableOpacity>

        {/* Gender Selector with Dropdown - Centered */}
        <View style={styles.genderSelectorContainer}>
          <TouchableOpacity 
            style={styles.genderButton}
            onPress={() => setShowGenderPicker(!showGenderPicker)}
          >
            <BlurView intensity={30} tint="light" style={styles.genderButtonBlur}>
              <View style={styles.genderButtonContent}>
                <View style={styles.avatar}>
                  <Image
                    source={require('@/assets/images/icon.png')}
                    style={styles.avatarImage}
                    contentFit="cover"
                  />
                  <View style={styles.onlineIndicator} />
                </View>
                <View style={styles.genderTextContainer}>
                  <Text style={styles.genderLabel}>{genderDisplay.label}</Text>
                </View>
                <Text style={styles.genderChevron}>⌄</Text>
              </View>
            </BlurView>
          </TouchableOpacity>

          {/* Gender Dropdown */}
          {showGenderPicker && (
            <View style={styles.genderDropdown}>
              <BlurView intensity={30} tint="light" style={styles.genderDropdownBlur}>
                <TouchableOpacity 
                  style={styles.genderOption}
                  onPress={() => handleGenderChange('female')}
                >
                  <Text style={styles.genderOptionEmoji}>👱‍♀️</Text>
                  <Text style={styles.genderOptionLabel}>Female</Text>
                </TouchableOpacity>
                <View style={styles.genderOptionDivider} />
                <TouchableOpacity 
                  style={styles.genderOption}
                  onPress={() => handleGenderChange('male')}
                >
                  <Text style={styles.genderOptionEmoji}>👱‍♂️</Text>
                  <Text style={styles.genderOptionLabel}>Male</Text>
                </TouchableOpacity>
                <View style={styles.genderOptionDivider} />
                <TouchableOpacity 
                  style={styles.genderOption}
                  onPress={() => handleGenderChange('non-binary')}
                >
                  <Text style={styles.genderOptionEmoji}>⚧️</Text>
                  <Text style={styles.genderOptionLabel}>Non-binary</Text>
                </TouchableOpacity>
              </BlurView>
            </View>
          )}
        </View>
      </View>

      {/* Overlay to close dropdown when tapping outside */}
      {showGenderPicker && (
        <TouchableOpacity 
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setShowGenderPicker(false)}
        />
      )}

      {/* Body - y: 76, height: 850, itemSpacing: 20 */}
      <View style={styles.body}>
        {/* Content - x: 30, y: 10, width: 368, height: 746, itemSpacing: 24 */}
        <View style={styles.content}>
          {/* Text Section - y: 215.5, width: 368, height: 99, itemSpacing: 16 */}
          <View style={styles.textSection}>
            {/* Title - width: 368, height: 41 */}
            <Text style={styles.titleText}>
              Your birthday
            </Text>
            
            {/* Description - y: 57, width: 368, height: 42 */}
            <Text style={styles.descriptionText}>
              This way you and other people will be able to find each other by their age
            </Text>
          </View>

          {/* Date Picker - y: 338.5, width: 368, height: 212, borderRadius: 30 */}
          <View style={styles.datePickerContainer}>
            <View style={styles.pickerContainer}>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={selectedMonth}
                  onValueChange={(itemValue) => setSelectedMonth(itemValue)}
                  style={styles.picker}
                  itemStyle={styles.pickerItem}
                >
                  {MONTHS.map((month, index) => (
                    <Picker.Item key={index} label={month} value={index} />
                  ))}
                </Picker>
              </View>
              
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={selectedDay}
                  onValueChange={(itemValue) => setSelectedDay(itemValue)}
                  style={styles.picker}
                  itemStyle={styles.pickerItem}
                >
                  {DAYS.map((day) => (
                    <Picker.Item key={day} label={day.toString()} value={day} />
                  ))}
                </Picker>
              </View>
              
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={selectedYear}
                  onValueChange={(itemValue) => setSelectedYear(itemValue)}
                  style={styles.picker}
                  itemStyle={styles.pickerItem}
                >
                  {YEARS.map((year) => (
                    <Picker.Item key={year} label={year.toString()} value={year} />
                  ))}
                </Picker>
              </View>
            </View>
          </View>
        </View>

        {/* Button - x: 30, y: 776, width: 368, height: 44, borderRadius: 20 */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={handleContinue}
            activeOpacity={0.8}
          >
            <BlurView intensity={30} tint="light" style={styles.continueButtonBlur}>
              <Text style={styles.continueButtonSymbol}>→</Text>
              <View style={styles.continueButtonLabelWrapper}>
                <Text style={styles.continueButtonLabel}>Continue</Text>
              </View>
              <View style={styles.continueButtonSpacer} />
            </BlurView>
          </TouchableOpacity>
        </View>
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
    height: 76 * scaleY,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16 * scaleX,
    paddingVertical: 16 * scaleY,
    zIndex: 10,
  },
  backButton: {
    width: 44 * scaleX,
    height: 44 * scaleY,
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
  genderSelectorContainer: {
    position: 'relative',
    alignSelf: 'center',
    zIndex: 20,
  },
  genderButton: {
    width: 135 * scaleX,
    height: 44 * scaleY,
  },
  genderButtonBlur: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    paddingHorizontal: 8 * scaleX,
    paddingVertical: 8 * scaleY,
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
  genderButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4 * scaleX,
    height: '100%',
  },
  avatar: {
    width: 28 * scaleX,
    height: 28 * scaleY,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 11 * scaleX,
    height: 11 * scaleY,
    borderRadius: 5.5,
    backgroundColor: '#0ED121',
  },
  genderTextContainer: {
    width: 65 * scaleX,
    height: 22 * scaleY,
  },
  genderLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
    lineHeight: 21,
  },
  genderChevron: {
    fontSize: 18,
    color: 'rgba(0, 0, 0, 0.6)',
  },
  genderDropdown: {
    position: 'absolute',
    top: 52 * scaleY,
    alignSelf: 'center',
    minWidth: 180 * scaleX,
    zIndex: 30,
  },
  genderDropdownBlur: {
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingVertical: 8 * scaleY,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowOpacity: 0.2,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16 * scaleX,
    paddingVertical: 12 * scaleY,
    gap: 12 * scaleX,
  },
  genderOptionEmoji: {
    fontSize: 20,
  },
  genderOptionLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000000',
  },
  genderOptionDivider: {
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    marginVertical: 4 * scaleY,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 15,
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
    top: 10 * scaleY,
    width: 368 * scaleX,
    height: 746 * scaleY,
    gap: 24 * scaleY,
  },
  textSection: {
    position: 'absolute',
    left: 0,
    top: 215.5 * scaleY,
    width: 368 * scaleX,
    height: 99 * scaleY,
    gap: 16 * scaleY,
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
  datePickerContainer: {
    position: 'absolute',
    left: 0,
    top: 338.5 * scaleY,
    width: 368 * scaleX,
    height: 212 * scaleY,
    borderRadius: 30,
    overflow: 'visible',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    ...Platform.select({
      ios: {
        shadowOpacity: 0.1,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  pickerContainer: {
    flexDirection: 'row',
    width: '100%',
    height: '100%',
  },
  pickerWrapper: {
    flex: 1,
    height: '100%',
  },
  picker: {
    width: '100%',
    height: '100%',
  },
  pickerItem: {
    fontSize: 18,
    color: '#000000',
    height: 50 * scaleY,
  },
  buttonContainer: {
    position: 'absolute',
    left: 30 * scaleX,
    top: 776 * scaleY,
    width: 368 * scaleX,
    height: 44 * scaleY,
  },
  continueButton: {
    width: '100%',
    height: '100%',
  },
  continueButtonBlur: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 1)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16 * scaleX,
    paddingVertical: 10.5 * scaleY,
    gap: 4 * scaleX,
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
  continueButtonSymbol: {
    width: 22 * scaleX,
    height: 22 * scaleY,
    fontSize: 22,
    color: 'rgba(0, 0, 0, 0.6)',
  },
  continueButtonLabelWrapper: {
    flex: 1,
    height: 21 * scaleY,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 4 * scaleX,
  },
  continueButtonLabel: {
    width: 328 * scaleX,
    height: 21 * scaleY,
    fontSize: 18,
    fontWeight: '500',
    color: '#000000',
    lineHeight: 21,
    textAlign: 'center',
  },
  continueButtonSpacer: {
    width: 22 * scaleX,
    height: 22 * scaleY,
  },
});
