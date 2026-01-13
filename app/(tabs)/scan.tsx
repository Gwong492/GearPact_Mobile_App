import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  QrCode,
  FileText,
  Car,
  CheckCircle2,
  AlertCircle,
} from "lucide-react-native";
import { router } from "expo-router";

interface ScannedData {
  vin?: string;
  year?: string;
  make?: string;
  model?: string;
  warrantyId?: string;
}

export default function ScanScreen() {
  const [manualInput, setManualInput] = useState("");
  const [scannedData, setScannedData] = useState<ScannedData | null>(null);
  const [loading, setLoading] = useState(false);

  const parseInput = (
    input: string
  ): { type: string; value: string } | null => {
    const trimmed = input.trim().toUpperCase();
    if (/^[A-HJ-NPR-Z0-9]{17}$/.test(trimmed)) {
      return { type: "VIN", value: trimmed };
    }
    if (/^W-[A-Z0-9]{8,12}$/.test(trimmed)) {
      return { type: "WARRANTY", value: trimmed };
    }
    return null;
  };

  const fetchVehicleData = async (input: string): Promise<ScannedData> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const parsed = parseInput(input);
    if (!parsed) throw new Error("Invalid format");

    if (parsed.type === "VIN") {
      return {
        vin: parsed.value,
        year: "2021",
        make: "Toyota",
        model: "Camry",
        warrantyId:
          "W-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      };
    } else {
      return {
        warrantyId: parsed.value,
        vin: "1HGBH41JXMN109186",
        year: "2022",
        make: "Honda",
        model: "Accord",
      };
    }
  };

  const handleSubmit = async () => {
    if (!manualInput.trim()) {
      Alert.alert("Error", "Please enter a VIN or Warranty ID");
      return;
    }
    setLoading(true);
    try {
      const data = await fetchVehicleData(manualInput);
      setScannedData(data);
    } catch (error) {
      Alert.alert("Invalid Input", "Please enter a valid VIN or Warranty ID");
    } finally {
      setLoading(false);
    }
  };

  const useScannedData = () => {
    if (!scannedData) return;
    Alert.alert("Success", "Vehicle data will be used in new claim form", [
      { text: "Create Claim", onPress: () => router.push("/new-claim") },
    ]);
  };

  const resetScanner = () => {
    setScannedData(null);
    setManualInput("");
  };

  const simulateQRScan = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const mockVIN = "1HGCM82633A123456";
    setManualInput(mockVIN);
    try {
      const data = await fetchVehicleData(mockVIN);
      setScannedData(data);
    } catch (error) {
      Alert.alert("Error", "Failed to process QR code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 128 }}>
        {/* Header */}
        <View className="p-6 pb-4">
          <Text className="text-foreground text-2xl font-bold">QR Scanner</Text>
          <Text className="text-muted-foreground text-sm mt-1">
            Scan or enter vehicle information
          </Text>
        </View>

        {/* Scanned Data Display */}
        {scannedData ? (
          <View className="px-6 mb-6">
            <View className="bg-card border border-border rounded-lg p-4">
              <View className="flex-row items-center mb-4">
                <CheckCircle2 className="text-green-500 mr-2" size={24} />
                <Text className="text-foreground font-semibold text-lg">
                  Data Retrieved
                </Text>
              </View>

              <View className="mb-4 pb-4 border-b border-border">
                <View className="flex-row items-center mb-2">
                  <Car className="text-primary mr-2" size={20} />
                  <Text className="text-foreground font-semibold">
                    Vehicle Information
                  </Text>
                </View>
                <Text className="text-muted-foreground text-sm mb-1">
                  VIN: {scannedData.vin}
                </Text>
                {scannedData.year && scannedData.make && scannedData.model && (
                  <Text className="text-foreground font-medium">
                    {scannedData.year} {scannedData.make} {scannedData.model}
                  </Text>
                )}
              </View>

              {scannedData.warrantyId && (
                <View className="mb-4">
                  <View className="flex-row items-center mb-2">
                    <FileText className="text-primary mr-2" size={20} />
                    <Text className="text-foreground font-semibold">
                      Warranty Information
                    </Text>
                  </View>
                  <Text className="text-muted-foreground text-sm">
                    ID: {scannedData.warrantyId}
                  </Text>
                </View>
              )}

              <View className="flex-row gap-3 mt-4">
                <TouchableOpacity
                  onPress={resetScanner}
                  className="flex-1 bg-card border border-border rounded-lg p-3"
                >
                  <Text className="text-foreground font-semibold text-center">
                    Scan Another
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={useScannedData}
                  className="flex-1 bg-primary rounded-lg p-3"
                >
                  <Text className="text-primary-foreground font-semibold text-center">
                    Use Data
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ) : (
          <>
            {/* QR Scan Button */}
            <View className="px-6 mb-4">
              <TouchableOpacity onPress={simulateQRScan} disabled={loading}>
                <View className="bg-card border border-border rounded-lg p-4 flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <View className="bg-primary/10 p-3 rounded-lg mr-3">
                      <QrCode className="text-primary" size={24} />
                    </View>
                    <View>
                      <Text className="text-foreground font-semibold">
                        Scan QR Code
                      </Text>
                      <Text className="text-muted-foreground text-sm">
                        {loading ? "Scanning..." : "Tap to simulate scan"}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View className="px-6 mb-4 flex-row items-center">
              <View className="flex-1 h-px bg-border" />
              <Text className="text-muted-foreground text-sm px-3">OR</Text>
              <View className="flex-1 h-px bg-border" />
            </View>

            {/* Manual Entry */}
            <View className="px-6 mb-6">
              <View className="bg-card border border-border rounded-lg p-4">
                <View className="flex-row items-center mb-3">
                  <FileText className="text-primary mr-2" size={20} />
                  <Text className="text-foreground font-semibold">
                    Manual Entry
                  </Text>
                </View>

                <Text className="text-muted-foreground text-sm mb-3">
                  Enter a VIN or Warranty ID
                </Text>

                <TextInput
                  className="bg-input border border-border rounded-lg p-3 text-foreground mb-3"
                  placeholder="e.g., 1HGBH41JXMN109186"
                  placeholderTextColor="#888"
                  value={manualInput}
                  onChangeText={setManualInput}
                  autoCapitalize="characters"
                />

                <TouchableOpacity
                  onPress={handleSubmit}
                  disabled={loading || !manualInput.trim()}
                  className={`rounded-lg p-3 ${loading || !manualInput.trim() ? "bg-muted" : "bg-primary"}`}
                >
                  <Text className="text-primary-foreground font-semibold text-center">
                    {loading ? "Looking up..." : "Look Up"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Info */}
            <View className="px-6">
              <View className="bg-card border border-border rounded-lg p-4">
                <View className="flex-row items-start">
                  <AlertCircle className="text-primary mr-2 mt-1" size={20} />
                  <View className="flex-1">
                    <Text className="text-foreground font-semibold mb-2">
                      Supported Formats
                    </Text>
                    <Text className="text-muted-foreground text-sm">
                      • VIN: 17 alphanumeric characters{"\n"}• Warranty ID: W-
                      followed by 8-12 characters
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
