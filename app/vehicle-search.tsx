import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Search, QrCode } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function VehicleSearchScreen() {
  const router = useRouter();
  const [vinLast8, setVinLast8] = useState('');
  const [loading, setLoading] = useState(false);
  const [vehicle, setVehicle] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (vinLast8.length !== 8) {
      setError('Please enter exactly 8 characters');
      return;
    }

    setLoading(true);
    setError('');
    setVehicle(null);

    // Simulate search
    setTimeout(() => {
      setVehicle({
        id: '1',
        vin: 'WBA3C1C50FK' + vinLast8,
        make: 'BMW',
        model: '328i',
        year: '2015',
        color: 'Black',
        mileage: '85,432',
        warrantyStatus: 'Active',
        warrantyExpiry: '2025-12-31'
      });
      setLoading(false);
    }, 1000);
  };

  const handleSelectVehicle = () => {
    // Navigate to vehicle dashboard with vehicle data
    router.push('/vehicle-dashboard');
  };

  const handleQRScan = () => {
    router.push('/(tabs)/scan');
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View className="p-6">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-6">
            <View className="flex-row items-center">
              <TouchableOpacity onPress={() => router.back()}>
                <ArrowLeft className="text-foreground" size={24} />
              </TouchableOpacity>
              <Heading level="h2" className="ml-4">Vehicle Search</Heading>
            </View>
          </View>

          {/* Search Methods */}
          <View className="mb-6">
            <Text variant="label" className="mb-3">Search by VIN</Text>
            <Input
              placeholder="Enter last 8 characters"
              value={vinLast8}
              onChangeText={(text) => {
                setVinLast8(text.toUpperCase());
                setError('');
              }}
              maxLength={8}
              autoCapitalize="characters"
            />
            {error ? (
              <Text className="text-destructive text-sm mt-2">{error}</Text>
            ) : null}
          </View>

          <Button
            onPress={handleSearch}
            disabled={loading || vinLast8.length !== 8}
            fullWidth
            className="mb-4"
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Search className="text-primary-foreground mr-2" size={20} />
                <Text className="text-primary-foreground font-semibold">Search Vehicle</Text>
              </>
            )}
          </Button>

          {/* OR Divider */}
          <View className="flex-row items-center my-4">
            <View className="flex-1 h-px bg-border" />
            <Text variant="muted" className="mx-4">OR</Text>
            <View className="flex-1 h-px bg-border" />
          </View>

          {/* QR Code Option */}
          <Button
            variant="outline"
            onPress={handleQRScan}
            fullWidth
          >
            <QrCode className="text-foreground mr-2" size={20} />
            <Text className="text-foreground font-semibold">Scan QR Code</Text>
          </Button>

          {/* Vehicle Found */}
          {vehicle ? (
            <View className="mt-6">
              <Card>
                <CardContent>
                  <Heading level="h3" className="mb-4">Vehicle Found</Heading>
                  <View style={{ gap: 12 }}>
                    <View>
                      <Text variant="muted" size="sm">VIN</Text>
                      <Text className="font-semibold">{vehicle.vin}</Text>
                    </View>
                    <View className="flex-row gap-4">
                      <View className="flex-1">
                        <Text variant="muted" size="sm">Year</Text>
                        <Text className="font-semibold">{vehicle.year}</Text>
                      </View>
                      <View className="flex-1">
                        <Text variant="muted" size="sm">Make</Text>
                        <Text className="font-semibold">{vehicle.make}</Text>
                      </View>
                      <View className="flex-1">
                        <Text variant="muted" size="sm">Model</Text>
                        <Text className="font-semibold">{vehicle.model}</Text>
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
                    <View>
                      <Text variant="muted" size="sm">Warranty Status</Text>
                      <View className="flex-row items-center mt-1">
                        <View className="w-2 h-2 rounded-full bg-green-500 mr-2" />
                        <Text className="font-semibold text-green-600">{vehicle.warrantyStatus}</Text>
                      </View>
                    </View>
                  </View>
                </CardContent>
              </Card>

              <Button
                className="mt-4"
                onPress={handleSelectVehicle}
                fullWidth
              >
                <Text className="text-primary-foreground font-semibold">
                  Confirm & View Dashboard
                </Text>
              </Button>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}