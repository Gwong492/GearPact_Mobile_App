import React from "react";
import { View, ScrollView, TouchableOpacity, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import {
FileText,
Camera,
QrCode,
TrendingUp,
Clock,
CheckCircle,
Wrench,
} from "lucide-react-native";

const quickActions = [
{
id: "new-claim",
title: "New Claim",
icon: FileText,
color: "#3B82F6",
onPress: () => router.push("/new-claim"),
},
{
id: "vehicle-search",
title: "Vehicle Search",
icon: Wrench,
color: "#F59E0B",
onPress: () => router.push("/vehicle-search"),
},
{
id: "scan-qr",
title: "New Vehicle",
icon: QrCode,
color: "#8B5CF6",
onPress: () => router.push("/(tabs)/scan"),
},
];

const stats = [
{ label:"Active Claims", value: "3", icon: FileText, color: "#3B82F6" },
{ label: "Pending Review", value: "7", icon: Clock, color: "#F59E0B" },
{ label: "This Month", value: "42", icon: TrendingUp, color: "#10B981" },
];

const recentActivity = [
{
id: "1",
type: "claim_submitted",
title: "Claim #2024-0156 Submitted",
description: "2018 Honda Accord - Transmission",
time: "2 hours ago",
status: "pending",
},
{
id: "2",
type: "claim_approved",
title: "Claim #2024-0155 Approved",
description: "2020 Toyota Camry - Engine",
time: "5 hours ago",
status: "approved",
},
{
id: "3",
type: "photo_uploaded",
title: "Photos Uploaded",
description: "Claim #2024-0154 - 4 photos",
time: "1 day ago",
status: "info",
},
];

export default function HomeScreen() {
return (
<SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
<ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
{/* Header */}
<View style={{ padding: 24, paddingBottom: 16 }}>
<View>
<Text style={{ color: "#666", fontSize: 14 }}>Welcome back,</Text>
<Text
style={{
fontSize: 24,
fontWeight: "bold",
marginTop: 4,
color: "#000",
}}
>
Riverside Auto Repair
</Text>
</View>
<View
style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}
>
<View
style={{
width: 8,
height: 8,
borderRadius: 4,
backgroundColor: "#10B981",
marginRight: 8,
}}
/>
<Text style={{ fontSize: 12, color: "#666" }}>
Online • Device RF-001
</Text>
</View>
</View>

{/* Quick Actions */}
<View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
<Text
style={{
fontSize: 18,
fontWeight: "bold",
marginBottom: 16,
color: "#000",
}}
>
Quick Actions
</Text>
<View style={{ flexDirection: "row", gap: 12 }}>
{quickActions.map((action) => (
<TouchableOpacity
key={action.id}
onPress={action.onPress}
style={{ flex: 1 }}
>
<View
style={{
backgroundColor: "#fff",
borderRadius: 12,
borderWidth: 1,
borderColor: "#e5e5e5",
padding: 16,
alignItems: "center",
}}
>
<View
style={{
padding: 16,
borderRadius: 16,
backgroundColor: `${action.color}20`,
marginBottom: 12,
}}
>
<action.icon color={action.color} size={28} />
</View>
<Text
style={{
color: "#000",
fontWeight: "600",
textAlign: "center",
fontSize: 12,
}}
>
{action.title}
</Text>
</View>
</TouchableOpacity>
))}
</View>
</View>

{/* Stats */}
<View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
<Text
style={{
fontSize: 18,
fontWeight: "bold",
marginBottom: 16,
color: "#000",
}}
>
Overview
</Text>
<View style={{ flexDirection: "row", gap: 12 }}>
{stats.map((stat, index) => (
<View
key={index}
style={{
flex: 1,
backgroundColor: "#fff",
borderRadius: 12,
borderWidth: 1,
borderColor: "#e5e5e5",
padding: 16,
alignItems: "center",
}}
>
<stat.icon
color={stat.color}
size={24}
style={{ marginBottom: 8 }}
/>
<Text
style={{
fontSize: 24,
fontWeight: "bold",
color: "#000",
}}
>
{stat.value}
</Text>
<Text
style={{
fontSize: 10,
color: "#666",
textAlign: "center",
marginTop: 4,
}}
>
{stat.label}
</Text>
</View>
))}
</View>
</View>

{/* Recent Activity */}
<View style={{ paddingHorizontal: 24 }}>
<Text
style={{
fontSize: 18,
fontWeight: "bold",
marginBottom: 16,
color: "#000",
}}
>
Recent Activity
</Text>
<View style={{ gap: 12 }}>
{recentActivity.map((activity) => (
<View
key={activity.id}
style={{
backgroundColor: "#fff",
borderRadius: 12,
borderWidth: 1,
borderColor: "#e5e5e5",
padding: 16,
}}
>
<View
style={{ flexDirection: "row", alignItems: "flex-start" }}
>
<View style={{ marginRight: 12, marginTop: 4 }}>
{activity.status === "approved" && (
<View
style={{
backgroundColor: "#D1FAE5",
padding: 8,
borderRadius: 20,
}}
>
<CheckCircle color="#10B981" size={20} />
</View>
)}
{activity.status === "pending" && (
<View
style={{
backgroundColor: "#FEF3C7",
padding: 8,
borderRadius: 20,
}}
>
<Clock color="#F59E0B" size={20} />
</View>
)}
{activity.status === "info" && (
<View
style={{
backgroundColor: "#DBEAFE",
padding: 8,
borderRadius: 20,
}}
>
<Camera color="#3B82F6" size={20} />
</View>
)}
</View>
<View style={{ flex: 1 }}>
<Text
style={{
color: "#000",
fontWeight: "600",
marginBottom: 4,
}}
>
{activity.title}
</Text>
<Text
style={{
color: "#666",
fontSize: 12,
marginBottom: 8,
}}
>
{activity.description}
</Text>
<Text style={{ color: "#999", fontSize: 10 }}>
{activity.time}
</Text>
</View>
</View>
</View>
))}
</View>
</View>
</ScrollView>
</SafeAreaView>
);
}