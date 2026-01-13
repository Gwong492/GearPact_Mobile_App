import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle, Calendar, DollarSign, User, Car, FileText, Camera } from 'lucide-react-native';

const MOCK_CLAIM = {
  claimNumber: 'CLM-2024-001',
  status: 'approved',
  vehicleInfo: '2019 Honda Accord LX',
  vin: '1HGCV1F3XKA123456',
  customerName: 'John Smith',
  customerPhone: '(555) 123-4567',
  dateSubmitted: '2024-01-15',
  dateApproved: '2024-01-17',
  amount: 1250.00,
  description: 'Transmission repair - slipping gears and delayed engagement. Replaced valve body and transmission fluid.',
  photos: [
    'https://images.unsplash.com/photo-1517340073101-289191978ae8?w=900&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1729179666011-38d13280b92f?w=900&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1660142107232-e26dd2036dd8?w=900&auto=format&fit=crop&q=60',
  ],
  timeline: [
    { date: '2024-01-15 09:30 AM', event: 'Claim submitted', icon: FileText },
    { date: '2024-01-15 02:15 PM', event: 'Under review', icon: CheckCircle },
    { date: '2024-01-17 11:00 AM', event: 'Approved', icon: CheckCircle },
  ],
};

export default function ClaimDetailScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between p-6 pb-4">
          <TouchableOpacity onPress={() => router.back()} className="flex-row items-center gap-2">
            <ArrowLeft className="text-foreground" size={24} />
            <Text className="text-foreground text-lg font-semibold">Back</Text>
          </TouchableOpacity>
          <View className="flex-row items-center gap-1 px-3 py-1.5 rounded-full bg-green-100">
            <CheckCircle className="text-green-600" size={16} />
            <Text className="text-green-600 text-sm font-medium">Approved</Text>
          </View>
        </View>

        {/* Claim Number */}
        <View className="px-6 mb-6">
          <Text className="text-muted-foreground text-sm">Claim Number</Text>
          <Text className="text-foreground text-2xl font-bold">{MOCK_CLAIM.claimNumber}</Text>
        </View>

        {/* Vehicle Info */}
        <View className="px-6 mb-6">
          <View className="bg-card border border-border rounded-lg p-4 gap-3">
            <View className="flex-row items-center gap-2">
              <Car className="text-primary" size={20} />
              <Text className="text-foreground font-semibold">Vehicle Information</Text>
            </View>
            <View>
              <Text className="text-muted-foreground text-sm">Model</Text>
              <Text className="text-foreground font-medium">{MOCK_CLAIM.vehicleInfo}</Text>
            </View>
            <View>
              <Text className="text-muted-foreground text-sm">VIN</Text>
              <Text className="text-foreground font-mono">{MOCK_CLAIM.vin}</Text>
            </View>
          </View>
        </View>

        {/* Customer Info */}
        <View className="px-6 mb-6">
          <View className="bg-card border border-border rounded-lg p-4 gap-3">
            <View className="flex-row items-center gap-2">
              <User className="text-primary" size={20} />
              <Text className="text-foreground font-semibold">Customer Information</Text>
            </View>
            <View>
              <Text className="text-muted-foreground text-sm">Name</Text>
              <Text className="text-foreground font-medium">{MOCK_CLAIM.customerName}</Text>
            </View>
            <View>
              <Text className="text-muted-foreground text-sm">Phone</Text>
              <Text className="text-foreground font-medium">{MOCK_CLAIM.customerPhone}</Text>
            </View>
          </View>
        </View>

        {/* Claim Details */}
        <View className="px-6 mb-6">
          <View className="bg-card border border-border rounded-lg p-4 gap-3">
            <View className="flex-row items-center gap-2">
              <DollarSign className="text-primary" size={20} />
              <Text className="text-foreground font-semibold">Claim Details</Text>
            </View>
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-muted-foreground text-sm">Amount</Text>
                <Text className="text-primary text-xl font-bold">${MOCK_CLAIM.amount.toFixed(2)}</Text>
              </View>
              <View>
                <Text className="text-muted-foreground text-sm text-right">Submitted</Text>
                <Text className="text-foreground font-medium">{MOCK_CLAIM.dateSubmitted}</Text>
              </View>
            </View>
            <View>
              <Text className="text-muted-foreground text-sm mb-1">Description</Text>
              <Text className="text-foreground">{MOCK_CLAIM.description}</Text>
            </View>
          </View>
        </View>

        {/* Photos */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center gap-2 mb-3">
            <Camera className="text-foreground" size={20} />
            <Text className="text-foreground font-semibold">Evidence Photos ({MOCK_CLAIM.photos.length})</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {MOCK_CLAIM.photos.map((photo, index) => (
              <Image
                key={index}
                source={{ uri: photo }}
                className="w-32 h-32 rounded-lg bg-muted"
              />
            ))}
          </ScrollView>
        </View>

        {/* Timeline */}
        <View className="px-6">
          <View className="flex-row items-center gap-2 mb-3">
            <Calendar className="text-foreground" size={20} />
            <Text className="text-foreground font-semibold">Timeline</Text>
          </View>
          <View className="gap-4">
            {MOCK_CLAIM.timeline.map((item, index) => {
              const Icon = item.icon;
              return (
                <View key={index} className="flex-row items-start gap-3">
                  <View className="w-8 h-8 bg-primary/10 rounded-full items-center justify-center">
                    <Icon className="text-primary" size={16} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-foreground font-medium">{item.event}</Text>
                    <Text className="text-muted-foreground text-sm">{item.date}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}