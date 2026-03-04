import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

const ProductsScreen = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://fakestoreapi.com/products');
      const data: Product[] = await response.json();
      setProducts(data);
    } catch (error) {
      console.log('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({item}: {item: Product}) => (
    <Pressable
      style={styles.item}
      onPress={() =>
        Alert.alert('Product Selected', `${item.title} - $${item.price}`)
      }>
      <Image source={{uri: item.image}} style={styles.image} />
      <View style={{flex: 1}}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>
    </Pressable>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, padding: 10},

  item: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#eee',
    marginBottom: 10,
    borderRadius: 8,
  },

  image: {
    width: 60,
    height: 60,
    marginRight: 10,
    resizeMode: 'contain',
  },

  title: {
    fontWeight: 'bold',
  },

  price: {
    color: 'green',
    marginTop: 5,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProductsScreen;