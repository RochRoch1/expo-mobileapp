import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Product } from './cosmetics';

interface ProductCardProps {
  product: Product;

  onToggleFavorite: (id: number) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ 
  product, 
  onViewDetails 
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <TouchableOpacity 
        style={styles.favoriteButton}
      >
      </TouchableOpacity>
      
      <Image source={{ uri: product.image }} style={styles.image} />
      
      <View style={styles.info}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.name}>{product.name}</Text>
        
        <TouchableOpacity 
          style={styles.detailsButton}
          onPress={() => onViewDetails(product)}
        >
          <Text style={styles.detailsText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 12,
    marginBottom: 15,
    width: '48%',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
  },
  favoriteIcon: {
    fontSize: 20,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },
  info: {
    alignItems: 'flex-start',
  },
  brand: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: "#333",
    marginBottom: 4,
  },
  detailsButton: {
    backgroundColor: "#ff6b9d",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  detailsText: {
    color: "white",
    fontSize: 12,
    fontWeight: '600',
  },
});