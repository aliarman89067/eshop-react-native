import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface LoginFormData {
  email: string;
  password: string;
}

const LoginScreen = () => {
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef<TextInput>(null);
  // Login Form
  const loginForm = useForm<LoginFormData>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleSignupNavigation = () => {
    router.push("/(routes)/signup");
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          className="flex-1 px-6"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="mt-16 mb-8">
            <Text className="text-3xl font-poppins-bold text-gray-900 mb-2">
              Welcome Back
            </Text>
            <Text className="text-gray-500 font-poppins text-base">
              Sign in to your account
            </Text>
          </View>
          {/* Form Fields */}
          <View className="gap-6 mt-8">
            {/* Email Field */}
            <View>
              <Text className="text-gray-800 text-base font-poppins-medium mb-3">
                Email
              </Text>
              <Controller
                control={loginForm.control}
                name="email"
                rules={{
                  required: "Email is rquired!",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Please enter a valid email!",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    className={`flex-row items-center bg-gray-50 rounded-xl px-4 py-4 border ${
                      loginForm.formState.errors.email
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  >
                    <MaterialCommunityIcons
                      name="email-outline"
                      size={20}
                      color="#9ca3af"
                    />
                    <TextInput
                      ref={emailRef}
                      className="flex-1 ml-3 text-gray-800 font-poppins"
                      placeholder="Enter your email"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      //   editable={!loginMutation.isPending}
                    />
                  </View>
                )}
              />
              {loginForm.formState.errors.email && (
                <Text className="text-red-500 text-sm font-poppins mt-1">
                  {loginForm.formState.errors.email?.message}
                </Text>
              )}
            </View>
            <View>
              <Text className="text-gray-800 text-base font-poppins-medium mb-3">
                Password
              </Text>
              <Controller
                control={loginForm.control}
                name="password"
                rules={{
                  required: "Email is rquired!",
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    className={`flex-row items-center bg-gray-50 rounded-xl px-4 py-4 border ${
                      loginForm.formState.errors.password
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  >
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color="#9ca3af"
                    />
                    <TextInput
                      ref={emailRef}
                      className="flex-1 ml-3 text-gray-800 font-poppins"
                      placeholder="Enter your password"
                      placeholderTextColor="#9ca3af"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      secureTextEntry={showPassword}
                      //   editable={!loginMutation.isPending}
                    />
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => setShowPassword(!showPassword)}
                    >
                      <Ionicons
                        name={showPassword ? "eye-outline" : "eye-off-outline"}
                        size={20}
                        color="#9ca3af"
                      />
                    </TouchableOpacity>
                  </View>
                )}
              />
              {loginForm.formState.errors.password && (
                <Text className="text-red-500 text-sm font-poppins mt-1">
                  {loginForm.formState.errors.password?.message}
                </Text>
              )}
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              className="self-end mt-2"
              onPress={() => router.push("/(routes)/forgot-password")}
            >
              <Text className="text-blue-600 font-poppins-medium">
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>
          {/* Submit Button */}
          <TouchableOpacity
            className={`rounded-xl py-4 mt-8 ${
              loginForm.formState.isValid ? "bg-blue-600" : "bg-gray-400"
            }`}
            disabled={!loginForm.formState.isValid}
          >
            <Text className="text-white text-center text-lg">Sign in</Text>
          </TouchableOpacity>
          {/* Divider */}
          <View className="flex-row items-center my-8">
            <View className="flex-1 h-px bg-gray-300"></View>
            <Text className="mx-4 text-gray-400 font-poppins">
              or using other method
            </Text>
            <View className="flex-1 h-px bg-gray-300"></View>
          </View>
          {/* Social Login Buttons */}
          <View className="space-y-4 mt-8">
            {/* Google Sign In */}
            <TouchableOpacity
              activeOpacity={0.7}
              className="flex-row items-center mb-3 justify-center bg-white border border-gray-200 rounded-xl py-4"
            >
              <View className="w-6 h-6 mr-3">
                <Ionicons name="logo-google" size={20} />
              </View>
              <Text className="text-gray-800 text-base">
                Sign In With Google
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.7}
              className="flex-row items-center mb-3 justify-center bg-white border border-gray-200 rounded-xl py-4"
            >
              <View className="w-6 h-6 mr-3">
                <Ionicons name="logo-facebook" size={20} />
              </View>
              <Text className="text-gray-800 text-base">
                Sign In With Facebook
              </Text>
            </TouchableOpacity>
          </View>
          {/* Switch to sign up */}
          <View className="flex-row justify-center mb-8">
            <Text className="text-gray-600 font-poppins">
              Don&apos;t have an account?{" "}
            </Text>
            <TouchableOpacity onPress={handleSignupNavigation}>
              <Text className="text-blue-600 font-poppins">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({});
