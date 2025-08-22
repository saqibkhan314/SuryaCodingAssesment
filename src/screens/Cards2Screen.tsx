// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, FlatList, Image } from "react-native";
// import axios from "axios";

// interface Product {
//   name: string;
//   description: string;
//   price: number;
//   status: string;
//   isNew: boolean;
//   unitsSold: number;
//   imageUrl: string;
// }

// const Cards2Screen = () => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get("http://interview.surya-digital.in/get-products")
//       .then((res) => {
//         setProducts(res.data || []);
//       })
//       .catch((err) => console.error(err))
//       .finally(() => setLoading(false));
//   }, []);

//   const renderProduct = ({ item }: { item: Product }) => (
//     <View style={styles.card}>
//       {/* Product Image */}
//       <View style={styles.imageWrapper}>
//         <Image source={{ uri: item.imageUrl }} style={styles.image} />
//         {/* Badge for isNew or Out of Stock */}
//         {item.isNew && (
//           <View style={[styles.badge, styles.badgeGreen]}>
//             <Text style={styles.badgeText}>New</Text>
//           </View>
//         )}
//         {item.status === "Out of Stock" && (
//           <View style={[styles.badge, styles.badgeRed]}>
//             <Text style={styles.badgeText}>Out of Stock</Text>
//           </View>
//         )}
//         {item.status === "Low Stock" && (
//           <View style={[styles.badge, styles.badgeOrange]}>
//             <Text style={styles.badgeText}>Low Stock</Text>
//           </View>
//         )}
//       </View>

//       {/* Product Info */}
//       <View style={styles.info}>
//         <Text style={styles.title}>{item.name}</Text>
//         <Text style={styles.description} numberOfLines={2}>
//           {item.description}
//         </Text>
//         <Text style={styles.price}>₹{item.price.toLocaleString("en-IN")}</Text>
//         <Text style={styles.stock}>
//           {item.status} • {item.unitsSold} sold
//         </Text>
//       </View>
//     </View>
//   );

//   if (loading) {
//     return (
//       <View style={styles.loading}>
//         <Text>Loading products...</Text>
//       </View>
//     );
//   }

//   return (
//     <FlatList
//       data={products}
//       keyExtractor={(item, index) => index.toString()}
//       renderItem={renderProduct}
//       contentContainerStyle={styles.list}
//       showsVerticalScrollIndicator={false}
//     />
//   );
// };

// export default Cards2Screen;

// const styles = StyleSheet.create({
//   list: {
//     padding: 12,
//   },
//   card: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     marginBottom: 16,
//     overflow: "hidden",
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   imageWrapper: {
//     position: "relative",
//     width: "100%",
//     height: 180,
//   },
//   image: {
//     width: "100%",
//     height: "100%",
//     resizeMode: "cover",
//   },
//   badge: {
//     position: "absolute",
//     top: 10,
//     right: 10,
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 8,
//   },
//   badgeGreen: {
//     backgroundColor: "#00C853",
//   },
//   badgeRed: {
//     backgroundColor: "#D32F2F",
//   },
//   badgeOrange: {
//     backgroundColor: "#FFA000",
//   },
//   badgeText: {
//     color: "#fff",
//     fontSize: 12,
//     fontWeight: "600",
//   },
//   info: {
//     padding: 12,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginBottom: 4,
//   },
//   description: {
//     fontSize: 13,
//     color: "#666",
//     marginBottom: 6,
//   },
//   price: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 4,
//   },
//   stock: {
//     fontSize: 12,
//     color: "#888",
//   },
//   loading: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });


















import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import axios from "axios";

interface Product {
  name: string;
  description: string;
  price: number;
  status: string;
  isNew: boolean;
  unitsSold: number;
  imageUrl: string;
}

const Cards2Screen = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://interview.surya-digital.in/get-products")
      .then((res) => {
        setProducts(res.data || []);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const renderProduct = ({ item }: { item: Product }) => {
    const isOutOfStock = item.status === "Out of Stock";

    return (
      <View style={styles.card}>
        {/* Product Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: item.imageUrl }}
            style={[styles.image, isOutOfStock && styles.dimmed]}
          />

          {/* Badges */}
          {item.isNew && (
            <View style={[styles.badge, styles.badgeGreen]}>
              <Text style={styles.badgeText}>New</Text>
            </View>
          )}
          {isOutOfStock && (
            <View style={[styles.badge, styles.badgeRed]}>
              <Text style={styles.badgeText}>Out of Stock</Text>
            </View>
          )}
          {item.status === "Low Stock" && (
            <View style={[styles.badge, styles.badgeOrange]}>
              <Text style={styles.badgeText}>Low Stock</Text>
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={[styles.info, isOutOfStock && styles.dimmed]}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>
          <Text style={styles.price}>₹{item.price.toLocaleString("en-IN")}</Text>
          <Text style={styles.stock}>
            {item.status} • {item.unitsSold} sold
          </Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <Text>Loading products...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderProduct}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default Cards2Screen;

const styles = StyleSheet.create({
  list: {
    padding: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  imageWrapper: {
    position: "relative",
    width: "100%",
    height: 180,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  info: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: "#666",
    marginBottom: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  stock: {
    fontSize: 12,
    color: "#888",
  },

  // Common badge style
  badge: {
    position: "absolute",
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeGreen: {
    backgroundColor: "#00C853", // Green for New
  },
  badgeRed: {
    backgroundColor: "#D32F2F", // Red for Out of Stock
  },
  badgeOrange: {
    backgroundColor: "#FFA000", // Orange for Low Stock
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },

  // Dim effect for Out of Stock
  dimmed: {
    opacity: 0.4,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
