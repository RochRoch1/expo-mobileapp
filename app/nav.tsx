import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NavigationItem {
  id: string;
  icon: any;
  label: string;
}

interface BottomNavigationProps {
  activeTab: string;
  onTabPress: (tabId: string) => void;
}

const navigationItems: NavigationItem[] = [
    { id: 'home', icon: { uri: 'https://static.thenounproject.com/png/3574480-200.png' }, label: '' },
    { id: 'search', icon: { uri: 'https://icons.veryicon.com/png/o/miscellaneous/prototyping-tool/search-bar-01.png' }, label: '' },
    { id: 'settings', icon: { uri: 'https://static-00.iconduck.com/assets.00/settings-icon-512x512-ku8vk4t7.png' }, label: '' },
  ];

export default function BottomNavigation({ activeTab, onTabPress }: BottomNavigationProps) {
  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        {navigationItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.tab,
              activeTab === item.id && styles.activeTab
            ]}
            onPress={() => onTabPress(item.id)}
            activeOpacity={0.7}
          >
            <Image 
              source={item.icon} 
              style={[
                styles.iconImage,
                activeTab === item.id && styles.activeIconImage
              ]} 
            />
            {activeTab === item.id && (
              <Text style={styles.label}>{item.label}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    paddingBottom: 20,
    paddingTop: 10,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: 'white',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  iconImage: {
    width: 20,
    height: 20,
    tintColor: "#999",
  },
  activeIconImage: {
    tintColor: '#333',
    marginRight: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
});