import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  User,
  Bell,
  Lock,
  HelpCircle,
  Info,
  LogOut,
  ChevronRight,
  Mail,
  Briefcase,
  Phone,
  MapPin,
  Shield,
  FileText,
  Sun,
  Moon,
} from "lucide-react-native";
import { useColorScheme } from "nativewind";

export default function ProfileScreen() {
  const { colorScheme, setColorScheme } = useColorScheme();

  const [profile, setProfile] = useState({
    name: "John Anderson",
    email: "john.anderson@warrantyco.com",
    phone: "+1 (555) 123-4567",
    role: "Senior Claims Adjuster",
    company: "WarrantyCo Insurance",
  });

  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () =>
          Alert.alert("Logged Out", "You have been successfully logged out"),
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 128 }}>
        {/* Header */}
        <View className="p-6">
          <Text className="text-foreground text-2xl font-bold">
            Profile & Settings
          </Text>
        </View>

        {/* Profile Card */}
        <View className="px-6 mb-6">
          <View className="bg-card border border-border rounded-lg p-6">
            <View className="items-center mb-4">
              <View className="w-24 h-24 rounded-full bg-primary items-center justify-center mb-3">
                <User className="text-primary-foreground" size={48} />
              </View>
              <Text className="text-foreground text-xl font-bold">
                {profile.name}
              </Text>
              <Text className="text-muted-foreground text-sm mt-1">
                {profile.role}
              </Text>
            </View>

            <View className="gap-2">
              <View className="flex-row items-center gap-2">
                <Mail className="text-muted-foreground" size={16} />
                <Text className="text-muted-foreground text-sm">
                  {profile.email}
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Phone className="text-muted-foreground" size={16} />
                <Text className="text-muted-foreground text-sm">
                  {profile.phone}
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Briefcase className="text-muted-foreground" size={16} />
                <Text className="text-muted-foreground text-sm">
                  {profile.company}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Appearance */}
        <View className="px-6 mb-6">
          <Text className="text-foreground text-lg font-bold mb-3">
            Appearance
          </Text>
          <View className="bg-card border border-border rounded-lg">
            <TouchableOpacity
              onPress={() =>
                setColorScheme(colorScheme === "dark" ? "light" : "dark")
              }
              className="flex-row items-center justify-between p-4"
            >
              <View className="flex-row items-center gap-3">
                {colorScheme === "dark" ? (
                  <Moon className="text-foreground" size={20} />
                ) : (
                  <Sun className="text-foreground" size={20} />
                )}
                <View>
                  <Text className="text-foreground font-medium">Theme</Text>
                  <Text className="text-muted-foreground text-xs">
                    {colorScheme === "dark" ? "Dark Mode" : "Light Mode"}
                  </Text>
                </View>
              </View>
              <View
                className={`w-12 h-6 rounded-full ${colorScheme === "dark" ? "bg-primary" : "bg-muted"}`}
              >
                <View
                  className={`w-5 h-5 rounded-full bg-white mt-0.5 ${colorScheme === "dark" ? "ml-6" : "ml-0.5"}`}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notifications */}
        <View className="px-6 mb-6">
          <Text className="text-foreground text-lg font-bold mb-3">
            Notifications
          </Text>
          <View className="bg-card border border-border rounded-lg">
            <TouchableOpacity
              onPress={() => setPushNotifications(!pushNotifications)}
              className="flex-row items-center justify-between p-4 border-b border-border"
            >
              <View className="flex-row items-center gap-3">
                <Bell className="text-foreground" size={20} />
                <View>
                  <Text className="text-foreground font-medium">
                    Push Notifications
                  </Text>
                  <Text className="text-muted-foreground text-xs">
                    Receive push notifications
                  </Text>
                </View>
              </View>
              <View
                className={`w-12 h-6 rounded-full ${pushNotifications ? "bg-primary" : "bg-muted"}`}
              >
                <View
                  className={`w-5 h-5 rounded-full bg-white mt-0.5 ${pushNotifications ? "ml-6" : "ml-0.5"}`}
                />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setEmailNotifications(!emailNotifications)}
              className="flex-row items-center justify-between p-4"
            >
              <View className="flex-row items-center gap-3">
                <Mail className="text-foreground" size={20} />
                <View>
                  <Text className="text-foreground font-medium">
                    Email Notifications
                  </Text>
                  <Text className="text-muted-foreground text-xs">
                    Receive updates via email
                  </Text>
                </View>
              </View>
              <View
                className={`w-12 h-6 rounded-full ${emailNotifications ? "bg-primary" : "bg-muted"}`}
              >
                <View
                  className={`w-5 h-5 rounded-full bg-white mt-0.5 ${emailNotifications ? "ml-6" : "ml-0.5"}`}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Support */}
        <View className="px-6 mb-6">
          <Text className="text-foreground text-lg font-bold mb-3">
            Support & Help
          </Text>
          <View className="bg-card border border-border rounded-lg">
            <TouchableOpacity
              onPress={() =>
                Alert.alert("Support", "Email: support@warrantyco.com")
              }
              className="flex-row items-center justify-between p-4 border-b border-border"
            >
              <View className="flex-row items-center gap-3">
                <HelpCircle className="text-foreground" size={20} />
                <Text className="text-foreground">Contact Support</Text>
              </View>
              <ChevronRight className="text-muted-foreground" size={20} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => Alert.alert("Version", "WarrantyClaim Pro v1.0.0")}
              className="flex-row items-center justify-between p-4"
            >
              <View className="flex-row items-center gap-3">
                <Info className="text-foreground" size={20} />
                <Text className="text-foreground">App Version</Text>
              </View>
              <Text className="text-muted-foreground">1.0.0</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout */}
        <View className="px-6 mb-6">
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-destructive rounded-lg p-4 flex-row items-center justify-center gap-2"
          >
            <LogOut className="text-white" size={20} />
            <Text className="text-white font-semibold">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
