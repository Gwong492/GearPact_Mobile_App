import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Car, FileText, Camera, CheckCircle, Search, QrCode } from 'lucide-react-native';
import { Text } from '@/components/ui/Text';
import { Heading } from '@/components/ui/Heading';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';

type Step = 'search' | 'details' | 'photos' | 'review';

export default function NewClaimScreen() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>('search');
  const [vinLast8, setVinLast8] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [vehicle, setVehicle] = useState<any>(null);
  const [formData, setFormData] = useState({
    claimType: '',
    description: '',
    mileage: ''
  });

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleVehicleSearch = async () => {
    if (vinLast8.length !== 8) {
      setError('Please enter exactly 8 characters');
      return;
    }

    setLoading(true);
    setError('');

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

  const handleQRScan = () => {
    router.push('/(tabs)/scan');
  };

  const renderStepIndicator = () => {
    const steps = [
      { key: 'search', label: 'Vehicle', icon: Car },
      { key: 'details', label: 'Details', icon: FileText },
      { key: 'photos', label: 'Photos', icon: Camera },
      { key: 'review', label: 'Review', icon: CheckCircle }
    ];

    return (
      <View className="flex-row justify-between px-6 mb-6">
        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = step.key === currentStep;
          
          return (
            <View key={step.key} className="flex-1 items-center">
              <View className={`w-10 h-10 rounded-full items-center justify-center ${isActive ? 'bg-primary' : 'bg-muted'}`}>
                <Icon size={20} className={isActive ? 'text-white' : 'text-muted-foreground'} />
              </View>
              <Text size="xs" className={`mt-1 ${isActive ? 'text-foreground font-semibold' : 'text-muted-foreground'}`}>
                {step.label}
              </Text>
            </View>
          );
        })}
      </View>
    );
  };

  const renderSearchStep = () => (
    <View style={{ gap: 16 }}>
      <Heading level="h3" className="mb-2">Search for Vehicle</Heading>
      <Text variant="muted" className="mb-4">
        Search by entering the last 8 characters of the VIN or scan the QR code
      </Text>

      {/* VIN Search */}
      <View>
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
        onPress={handleVehicleSearch}
        disabled={loading || vinLast8.length !== 8}
        fullWidth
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
              <Heading level="h4" className="mb-4">Vehicle Found</Heading>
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
        </View>
      ) : null}
    </View>
  );

  const renderDetailsStep = () => {
    const claimTypes = ['Mechanical', 'Electrical', 'Collision', 'Wear & Tear'];
    
    return (
      <View style={{ gap: 16 }}>
        <Heading level="h3" className="mb-2">Claim Details</Heading>
        
        <View>
          <Text variant="label" className="mb-2">Claim Type *</Text>
          <View className="flex-row flex-wrap" style={{ gap: 8 }}>
            {claimTypes.map((type) => (
              <TouchableOpacity
                key={type}
                onPress={() => updateField('claimType', type)}
                className={`px-4 py-2 rounded-full border ${
                  formData.claimType === type
                    ? 'bg-primary border-primary'
                    : 'bg-background border-border'
                }`}
              >
                <Text className={formData.claimType === type ? 'text-white' : 'text-foreground'}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View>
          <Text variant="label" className="mb-2">Current Mileage *</Text>
          <Input
            placeholder="Enter current mileage"
            value={formData.mileage}
            onChangeText={(text) => updateField('mileage', text)}
            keyboardType="numeric"
          />
        </View>

        <View>
          <Text variant="label" className="mb-2">Description *</Text>
          <Input
            placeholder="Describe the issue in detail..."
            value={formData.description}
            onChangeText={(text) => updateField('description', text)}
            multiline
            numberOfLines={4}
            style={{ minHeight: 100, textAlignVertical: 'top' }}
          />
        </View>
      </View>
    );
  };

  const renderPhotosStep = () => (
    <View style={{ gap: 16 }}>
      <Heading level="h3" className="mb-2">Upload Evidence</Heading>
      <Text variant="muted" className="mb-4">
        Take photos of the damage or issue
      </Text>
      
      <Card>
        <CardContent className="p-4">
          <TouchableOpacity
            onPress={() => Alert.alert('Camera', 'Camera would open here')}
            className="flex-row items-center justify-between"
          >
            <View className="flex-row items-center" style={{ gap: 12 }}>
              <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center">
                <Camera className="text-primary" size={20} />
              </View>
              <View>
                <Text className="font-semibold">Capture Photos</Text>
                <Text variant="muted" size="sm">Take evidence photos</Text>
              </View>
            </View>
          </TouchableOpacity>
        </CardContent>
      </Card>
    </View>
  );

  const renderReviewStep = () => (
    <View style={{ gap: 16 }}>
      <Heading level="h3" className="mb-2">Review Claim</Heading>
      
      <Card>
        <CardContent className="p-4">
          <Text className="font-semibold text-lg mb-3">Vehicle Information</Text>
          <View style={{ gap: 8 }}>
            <View className="flex-row justify-between">
              <Text variant="muted">VIN</Text>
              <Text className="font-medium">{vehicle?.vin}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="muted">Vehicle</Text>
              <Text className="font-medium">{vehicle?.year} {vehicle?.make} {vehicle?.model}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="muted">Color</Text>
              <Text className="font-medium">{vehicle?.color}</Text>
            </View>
          </View>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <Text className="font-semibold text-lg mb-3">Claim Details</Text>
          <View style={{ gap: 8 }}>
            <View className="flex-row justify-between">
              <Text variant="muted">Type</Text>
              <Text className="font-medium">{formData.claimType}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="muted">Mileage</Text>
              <Text className="font-medium">{formData.mileage}</Text>
            </View>
            <View className="mt-2">
              <Text variant="muted" className="mb-1">Description</Text>
              <Text className="font-medium">{formData.description}</Text>
            </View>
          </View>
        </CardContent>
      </Card>
    </View>
  );

  const nextStep = () => {
    if (currentStep === 'search' && !vehicle) {
      Alert.alert('Error', 'Please search and select a vehicle first');
      return;
    }
    
    const steps: Step[] = ['search', 'details', 'photos', 'review'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const prevStep = () => {
    const steps: Step[] = ['search', 'details', 'photos', 'review'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const handleSubmit = () => {
    Alert.alert('Success', 'Claim submitted successfully!', [
      { text: 'OK', onPress: () => router.push('/(tabs)/claims') }
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-border">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft className="text-foreground" size={24} />
        </TouchableOpacity>
        <Heading level="h3" className="flex-1">New Claim</Heading>
      </View>

      <View className="py-6">{renderStepIndicator()}</View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}>
        {currentStep === 'search' && renderSearchStep()}
        {currentStep === 'details' && renderDetailsStep()}
        {currentStep === 'photos' && renderPhotosStep()}
        {currentStep === 'review' && renderReviewStep()}
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 bg-background border-t border-border p-6">
        <View className="flex-row" style={{ gap: 12 }}>
          {currentStep !== 'search' && (
            <Button variant="outline" onPress={prevStep} className="flex-1">
              Back
            </Button>
          )}
          {currentStep !== 'review' ? (
            <Button onPress={nextStep} className="flex-1">
              Continue
            </Button>
          ) : (
            <Button onPress={handleSubmit} className="flex-1">
              Submit Claim
            </Button>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}