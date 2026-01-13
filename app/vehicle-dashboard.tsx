import React from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Wrench, Calendar, MapPin, Phone, Shield, Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

// Mock data - in real app, this would come from route params or API
const vehicle = {
  id: '1',
  vin: 'WBA3C1C50FK12345678',
  make: 'BMW',
  model: '328i',
  year: '2015',
  color: 'Black',
  mileage: '85,432',
  warrantyStatus: 'Active',
  warrantyExpiry: '2025-12-31',
  registrationDate: '2024-01-15'
};

const previousRepairs = [
  {
    id: '1',
    date: '2024-02-15',
    type: 'Oil Change',
    cost: '$89.99',
    status: 'Completed',
    mileage: '82,150'
  },
  {
    id: '2',
    date: '2024-01-10',
    type: 'Brake Pad Replacement',
    cost: '$345.00',
    status: 'Completed',
    mileage: '80,500'
  },
  {
    id: '3',
    date: '2023-11-20',
    type: 'Tire Rotation',
    cost: '$65.00',
    status: 'Completed',
    mileage: '78,200'
  }
];

const initialPhotos = [
  { id: '1', uri: 'https://images.unsplash.com/photo-1727189899461-b888a5890287?w=900&auto=format&fit=crop&q=60', label: 'Front' },
  { id: '2', uri: 'https://images.unsplash.com/photo-1729179666011-38d13280b92f?w=900&auto=format&fit=crop&q=60', label: 'Rear' },
  { id: '3', uri: 'https://images.unsplash.com/photo-1675351085230-ab39b2289ff4?w=900&auto=format&fit=crop&q=60', label: 'Left Side' },
  { id: '4', uri: 'https://images.unsplash.com/photo-1635099404457-91c3d0dade3b?w=900&auto=format&fit=crop&q=60', label: 'Right Side' }
];

export default function VehicleDashboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Header */}
        <View className="p-6 pb-4">
          <View className="flex-row items-center justify-between mb-6">
            <View className="flex-row items-center">
              <TouchableOpacity onPress={() => router.back()}>
                <ArrowLeft className="text-foreground" size={24} />
              </TouchableOpacity>
              <Heading level="h2" className="ml-4">Vehicle Dashboard</Heading>
            </View>
          </View>

          {/* Vehicle Info Card */}
          <Card className="mb-6">
            <CardContent>
              <View className="flex-row items-center justify-between mb-4">
                <Heading level="h3">{vehicle.year} {vehicle.make} {vehicle.model}</Heading>
                <Badge variant={vehicle.warrantyStatus === 'Active' ? 'success' : 'default'}>
                  <Shield size={12} className="mr-1" />
                  <Text size="sm">{vehicle.warrantyStatus}</Text>
                </Badge>
              </View>
              
              <View style={{ gap: 12 }}>
                <View className="flex-row gap-4">
                  <View className="flex-1">
                    <Text variant="muted" size="sm">VIN</Text>
                    <Text className="font-semibold text-xs">{vehicle.vin}</Text>
                  </View>
                </View>
                
                <View className="flex-row gap-4">
                  <View className="flex-1">
                    <Text variant="muted" size="sm">Color</Text>
                    <Text className="font-semibold">{vehicle.color}</Text>
                  </View>
                  <View className="flex-1">
                    <Text variant="muted" size="sm">Mileage</Text>
                    <Text className="font-semibold">{vehicle.mileage}</Text>
                  </View>
                </View>

                <View className="flex-row gap-4">
                  <View className="flex-1">
                    <Text variant="muted" size="sm">Registered</Text>
                    <Text className="font-semibold">{vehicle.registrationDate}</Text>
                  </View>
                  <View className="flex-1">
                    <Text variant="muted" size="sm">Warranty Expires</Text>
                    <Text className="font-semibold">{vehicle.warrantyExpiry}</Text>
                  </View>
                </View>
              </View>
            </CardContent>
          </Card>

          {/* New Repair Button */}
          <Button
            onPress={() => router.push('/new-repair')}
            fullWidth
            className="mb-6"
          >
            <Plus className="text-primary-foreground mr-2" size={20} />
            <Text className="text-primary-foreground font-semibold">Start New Repair</Text>
          </Button>
        </View>

        {/* Previous Repairs */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Heading level="h3">Previous Repairs</Heading>
            <Text variant="muted" size="sm">{previousRepairs.length} total</Text>
          </View>

          <View style={{ gap: 12 }}>
            {previousRepairs.map((repair) => (
              <Card key={repair.id}>
                <CardContent>
                  <View className="flex-row items-start justify-between mb-3">
                    <View className="flex-1">
                      <Text className="font-semibold mb-1">{repair.type}</Text>
                      <View className="flex-row items-center">
                        <Calendar size={14} className="text-muted-foreground mr-1" />
                        <Text variant="muted" size="sm">{repair.date}</Text>
                      </View>
                    </View>
                    <Badge variant="success">
                      <Text size="sm">{repair.status}</Text>
                    </Badge>
                  </View>
                  
                  <View className="flex-row items-center justify-between pt-3 border-t border-border">
                    <View className="flex-row items-center">
                      <MapPin size={14} className="text-muted-foreground mr-1" />
                      <Text variant="muted" size="sm">{repair.mileage} mi</Text>
                    </View>
                    <Text className="font-bold text-primary">{repair.cost}</Text>
                  </View>
                </CardContent>
              </Card>
            ))}
          </View>
        </View>

        {/* Initial Registration Photos */}
        <View className="px-6">
          <Heading level="h3" className="mb-4">Initial Registration Photos</Heading>
          <View className="flex-row flex-wrap gap-3">
            {initialPhotos.map((photo) => (
              <View key={photo.id} className="basis-[48%]">
                <Card>
                  <Image
                    source={{ uri: photo.uri }}
                    style={{ width: '100%', height: 120, borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
                    resizeMode="cover"
                  />
                  <CardContent className="py-2">
                    <Text size="sm" className="text-center font-semibold">{photo.label}</Text>
                  </CardContent>
                </Card>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}