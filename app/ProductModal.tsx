import React from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Product } from './cosmetics';

interface ProductModalProps {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ visible, product, onClose }: ProductModalProps) {
  if (!product) return null;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>

            <Image source={{ uri: product.image }} style={styles.image} />
            
            <View style={styles.productInfo}>
              <Text style={styles.brand}>{product.brand}</Text>
              <Text style={styles.name}>{product.name}</Text>
              
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Colors</Text>
                <Text style={styles.sectionText}>{product.colors}</Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>About This Product</Text>
                <Text style={styles.sectionText}>{product.background}</Text>
              </View>
              
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>How to Use</Text>
                <Text style={styles.sectionText}>{product.howToUse}</Text>
              </View>

              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionText}>See more</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    minHeight: '70%',
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    margin: 20,
  },
  closeText: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
  },
  image: {
    width: '80%',
    height: 200,
    borderRadius: 15,
    alignSelf: 'center',
    marginBottom: 20,
  },
  productInfo: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  brand: {
    fontSize: 16,
    color: "#666",
    marginBottom: 5,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: "#333",
    marginBottom: 10,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: "#333",
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  actionButton: {
    backgroundColor: "#ff6b9d",
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  actionText: {
    color: "white",
    fontSize: 16,
    fontWeight: 'bold',
  },
});