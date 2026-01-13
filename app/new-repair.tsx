import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Camera, Plus, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function NewRepairScreen() {
  const router = useRouter();
  const [repairType, setRepairType] = useState('');
  const [description, setDescription] = useState('');
  const [mileage, setMileage] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);

  const handleAddPhoto = () => {
    router.push('/capture-photos');
  };

  const handleSubmit = () => {
    // Handle repair submission
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <View className="p-6">
          {/* Header */}
          <View className="flex-row items-center mb-6">
            <TouchableOpacity onPress={() => router.back()}>
              <ArrowLeft className="text-foreground" size={24} />
            </TouchableOpacity>
            <Heading level="h2" className="ml-4">New Repair</Heading>
          </View>

          {/* Vehicle Info */}
          <Card className="mb-6">
            <CardContent>
              <Text variant="muted" size="sm" className="mb-1">Vehicle</Text>
              <Text className="font-bold text-lg">2015 BMW 328i</Text>
              <Text variant="muted" size="sm">VIN: WBA3C1C50FK12345678</Text>
            </CardContent>
          </Card>

          {/* Repair Form */}
          <View style={{ gap: 16 }}>
            <View>
              <Text variant="label" className="mb-2">Repair Type</Text>
              <Input
                placeholder="e.g., Oil Change, Brake Repair"
                value={repairType}
                onChangeText={setRepairType}
              />
            </View>

            <View>
              <Text variant="label" className="mb-2">Description</Text>
              <Input
                placeholder="Describe the repair work needed"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
                style={{ minHeight: 100, textAlignVertical: 'top' }}
              />
            </View>

            <View className="flex-row gap-4">
              <View className="flex-1">
                <Text variant="label" className="mb-2">Current Mileage</Text>
                <Input
                  placeholder="85,432"
                  value={mileage}
                  onChangeText={setMileage}
                  keyboardType="numeric"
                />
              </View>

              <View className="flex-1">
                <Text variant="label" className="mb-2">Estimated Cost</Text>
                <Input
                  placeholder="$0.00"
                  value={estimatedCost}
                  onChangeText={setEstimatedCost}
                  keyboardType="numeric"
                />
              </View>
            </View>

            {/* Photos Section */}
            <View>
              <Text variant="label" className="mb-2">Photos</Text>
              <Button
                variant="outline"
                onPress={handleAddPhoto}
                fullWidth
              >
                <Camera className="text-foreground mr-2" size={20} />
                <Text className="text-foreground font-semibold">Add Photos</Text>
              </Button>
            </View>

            {/* Submit Button */}
            <Button
              onPress={handleSubmit}
              fullWidth
              className="mt-4"
              disabled={!repairType || !description}
            >
              <Text className="text-primary-foreground font-semibold">
                Submit Repair Request
              </Text>
            </Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}