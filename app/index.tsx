import React, { useRef, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import Categories from './Categories';
import { categories, cosmetics, Product } from './cosmetics';
import BottomNavigation from './nav';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import SearchBar from './SearchBar';

export default function Index() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const searchInputRef = useRef<any>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id)
        : [...prev, id]
    );
  };

  const openProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const closeProductDetails = () => {
    setModalVisible(false);
    setSelectedProduct(null);
  };

  const handleTabPress = (tabId: string) => {
    setActiveTab(tabId);
    
    if (tabId === 'search') {
      setIsSearchVisible(true);
      // Scroll to top first, then focus after a small delay
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 300);
    } else {
      // Hide search bar when switching to other tabs
      setIsSearchVisible(false);
      setSearchQuery(''); // Clear search when hiding
    }
    
    console.log(`Navigating to ${tabId}`);
  };

  const filteredProducts = cosmetics.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView ref={scrollViewRef} style={styles.container}>
        {isSearchVisible && (
          <SearchBar 
            searchQuery={searchQuery} 
            onSearchChange={setSearchQuery}
            ref={searchInputRef}
          />
        )}
        
        <Categories 
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />

        <View style={styles.productsContainer}>
          <Text style={styles.sectionTitle}>
            Products {filteredProducts.length > 0 && `(${filteredProducts.length})`}
          </Text>
          
          {filteredProducts.length === 0 ? (
            <View style={styles.noResults}>
              <Text style={styles.noResultsText}>No products found</Text>
              <Text style={styles.noResultsSubtext}>Try adjusting your search or category filter</Text>
            </View>
          ) : (
            <View style={styles.productsGrid}>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onToggleFavorite={toggleFavorite}
                  onViewDetails={openProductDetails}
                />
              ))}
            </View>
          )}
        </View>

        <ProductModal
          visible={modalVisible}
          product={selectedProduct}
          onClose={closeProductDetails}
        />

        <View style={styles.bottomSpacing} />
      </ScrollView>
      
      <BottomNavigation 
        activeTab={activeTab}
        onTabPress={handleTabPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  productsContainer: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: "#333",
    marginBottom: 15,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  noResults: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: "#666",
    marginBottom: 5,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 100, // Increased to account for bottom navigation
  },
});