import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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

interface ForgotPasswordFormData {
  email: string;
}

const ForgotPasswordScreen = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const emailRef = useRef<TextInput>(null);
  // Login Form
  const forgotPasswordForm = useForm<ForgotPasswordFormData>({
    mode: "onChange",
    defaultValues: {
      email: "",
    },
  });

  const handleBackLogin = () => {
    router.back();
  };

  const onForgotPasswordSubmit = (data: ForgotPasswordFormData) => {
    console.log(data);
    setIsSubmitted(true);
  };

  const handleResendEmail = () => {
    const email = forgotPasswordForm.getValues("email");
    if (email) {
      console.log(email);
    }
  };

  if (isSubmitted) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 px-6 justify-center">
          {/* Success Icon */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-gray-100 rounded-full items-center justify-center mb-6">
              <Ionicons name="mail-outline" size={40} color="#10b981" />
            </View>
          </View>
          <Text className="text-2xl font-poppins-bold text-gray-900 mb-4 text-center">
            Check Your Email
          </Text>
          <Text className="text-gray-500 font-poppins">
            We&apos;ve sent you a reset password link to{"\n"}
            <Text className="font-poppins-medium text-gray-600">
              {forgotPasswordForm.getValues("email")}
            </Text>
          </Text>
        </View>
        {/* Instructions */}
        <View className="bg-blue-50 rounded-xl p-4 mb-8">
          <Text className="text-blue-800 font-poppins-medium text-sm mb-2">
            What&apos;s next?
          </Text>
          <Text className="text-blue-700 font-poppins text-sm leading-5">
            1. Check your email inbox {"\n"}
            2. Click the reset password link in the email {"\n"}
            3. Create a new password {"\n"}
            4. Sign in with your new password {"\n"}
          </Text>
        </View>
        {/* Resend the Email */}
        <TouchableOpacity
          activeOpacity={0.7}
          className="bg-blue-600 rounded-xl py-4"
          onPress={handleResendEmail}
        >
          <Text className="text-white text-center">Resend Email</Text>
        </TouchableOpacity>
        {/* Back to Login */}
        <TouchableOpacity
          activeOpacity={0.7}
          className="border border-gray-300 rounded-xl py-4"
          onPress={handleBackLogin}
        >
          <Text className="text-gray-700 text-center text-lg font-poppins-semibold">
            Back to Login
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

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
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleBackLogin}
            className="mr-4 p-2 gap-4 -ml-2 flex-row items-center mt-4"
          >
            <Ionicons name="arrow-back" size={24} color="#374151" />
            <Text className="text-xl font-poppins-semibold text-gray-900">
              Forgot Password
            </Text>
          </TouchableOpacity>
          {/* Main Content */}
          <View className="mt-8">
            <Text className="text-3xl font-poppins-bold text-gray-900 mb-4">
              Reset Your Password
            </Text>
            <Text className="text-gray-500 font-poppins text-base mb-8 leading-6">
              Enter your email address and we&apos;ll send you an link to reset
              your password.
            </Text>
          </View>
          {/* Form Fields */}
          <View>
            {/* Email Field */}
            <View className="mt-4">
              <Text className="text-gray-800 text-base font-poppins-medium mb-3">
                Email Address
              </Text>
              <Controller
                control={forgotPasswordForm.control}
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
                      forgotPasswordForm.formState.errors.email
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
              {forgotPasswordForm.formState.errors.email && (
                <Text className="text-red-500 text-sm font-poppins mt-1">
                  {forgotPasswordForm.formState.errors.email?.message}
                </Text>
              )}
            </View>
          </View>
          {/* Submit Button */}
          <TouchableOpacity
            className={`rounded-xl py-4 my-6 ${
              forgotPasswordForm.formState.isValid
                ? "bg-blue-600"
                : "bg-gray-400"
            }`}
            disabled={!forgotPasswordForm.formState.isValid}
          >
            <Text className="text-white text-center text-lg">
              Send Reset Link
            </Text>
          </TouchableOpacity>
          {/* Help Text */}
          <View className="rounded-xl p-4">
            <Text className="text-gray-600 font-poppins text-sm text-center">
              Remember your password?{" "}
              <Text
                onPress={handleBackLogin}
                className="text-blue-600 font-poppins-semibold"
              >
                Sign In
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({});
