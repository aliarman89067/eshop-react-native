import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const OnBoardingScreen = () => {
  const handleGetStarted = () => {
    router.replace("/(routes)/login");
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/onboarding/onboarding.jpg")}
        style={styles.backgroundImage}
      />
      {/* Overlay gradient for better text visibility */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.7)"]}
        style={styles.overlay}
      />
      <View style={styles.contentContianer}>
        <Text style={styles.title}>Welcome to EShop</Text>
        <Text style={styles.subTitle}>
          Discover amazing product and shop with edge
        </Text>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.button}
          onPress={handleGetStarted}
        >
          <LinearGradient
            style={styles.buttonGradient}
            colors={["#ff6b6b", "#4166f0"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnBoardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  backgroundImage: {
    width,
    height,
    position: "absolute",
    top: 0,
    left: 0,
    resizeMode: "cover",
  },
  overlay: {
    position: "absolute",
    right: 0,
    left: 0,
    bottom: 0,
    height: height * 0.6,
  },
  contentContianer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
    textAlign: "center",
  },
  subTitle: {
    fontSize: 16,
    color: "white",
    marginBottom: 30,
    textAlign: "center",
    opacity: 0.8,
  },
  button: {
    width: "100%",
    marginTop: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  buttonGradient: {
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
});
