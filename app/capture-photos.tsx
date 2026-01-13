import React, { useState } from "react";
import { View, TouchableOpacity, Image, ScrollView, Alert, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Camera, X, Trash2 } from "lucide-react-native";
import { router } from "expo-router";

interface PhotoData {
  id: string;
  uri: string;
  timestamp: string;
  note: string;
  metadata: {
    deviceId: string;
    claimId: string;
    location?: string;
  };
}

export default function CapturePhotosScreen() {
  const [photos, setPhotos] = useState<PhotoData[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoData | null>(null);
  const [photoNote, setPhotoNote] = useState("");

  const deviceId = "DEVICE-RF-001";
  const claimId = "CLM-NEW";

  const simulatePhotoCapture = () => {
    const mockPhotos = [
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
    ];

    const randomPhoto = mockPhotos[Math.floor(Math.random() * mockPhotos.length)];

    const newPhoto: PhotoData = {
      id: `PHOTO-${Date.now()}`,
      uri: randomPhoto,
      timestamp: new Date().toISOString(),
      note: "",
      metadata: {
        deviceId,
        claimId,
        location: "40.7128° N, 74.0060° W",
      },
    };

    setPhotos((prev) => [...prev, newPhoto]);
    Alert.alert("Success", "Photo captured with metadata");
  };

  const deletePhoto = (photoId: string) => {
    Alert.alert("Delete Photo", "Are you sure you want to delete this photo?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setPhotos((prev) => prev.filter((p) => p.id !== photoId));
          if (selectedPhoto?.id === photoId) {
            setSelectedPhoto(null);
            setPhotoNote("");
          }
        },
      },
    ]);
  };

  const savePhotoNote = () => {
    if (!selectedPhoto) return;

    setPhotos((prev) =>
      prev.map((p) =>
        p.id === selectedPhoto.id ? { ...p, note: photoNote } : p
      )
    );

    Alert.alert("Success", "Note saved to photo");
    setSelectedPhoto(null);
    setPhotoNote("");
  };

  const completeCapture = () => {
    if (photos.length === 0) {
      Alert.alert("No Photos", "Please capture at least one photo");
      return;
    }

    Alert.alert(
      "Complete",
      `${photos.length} photo(s) captured with metadata. Return to claim form?`,
      [
        { text: "Add More Photos", style: "cancel" },
        {
          text: "Done",
          onPress: () => {
            router.back();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Header */}
        <View style={{ padding: 24, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View>
            <Text style={{ fontSize: 24, fontWeight: "bold", color: "#000" }}>Photo Evidence</Text>
            <Text style={{ color: "#666", marginTop: 4 }}>Claim: {claimId}</Text>
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <X color="#000" size={24} />
          </TouchableOpacity>
        </View>

        {/* Info Card */}
        <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
          <View style={{ backgroundColor: "#eff6ff", borderRadius: 12, padding: 16, borderWidth: 1, borderColor: "#bfdbfe" }}>
            <Text style={{ fontSize: 14, color: "#1e3a8a", fontWeight: "600", marginBottom: 8 }}>
              📸 Automatic Metadata Capture
            </Text>
            <Text style={{ fontSize: 12, color: "#1e40af" }}>
              Each photo automatically includes:{"\n"}• Timestamp • Device ID • Claim ID • GPS Location
            </Text>
          </View>
        </View>

        {/* Capture Button */}
        <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
          <TouchableOpacity
            onPress={simulatePhotoCapture}
            style={{ backgroundColor: "#000", borderRadius: 12, padding: 24, alignItems: "center" }}
          >
            <Camera color="#fff" size={40} />
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "600", marginTop: 12 }}>
              {photos.length === 0 ? "Capture First Photo" : "Capture Another Photo"}
            </Text>
            <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 14, marginTop: 4 }}>
              Tap to simulate camera capture
            </Text>
          </TouchableOpacity>
        </View>

        {/* Photo Gallery */}
        {photos.length > 0 && (
          <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <Text style={{ fontSize: 18, fontWeight: "600", color: "#000" }}>
                Captured Photos ({photos.length})
              </Text>
            </View>

            <View style={{ gap: 16 }}>
              {photos.map((photo, index) => (
                <View key={photo.id} style={{ backgroundColor: "#fff", borderRadius: 12, borderWidth: 1, borderColor: "#e5e7eb", overflow: "hidden" }}>
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedPhoto(photo);
                      setPhotoNote(photo.note || "");
                    }}
                  >
                    <Image
                      source={{ uri: photo.uri }}
                      style={{ width: "100%", height: 256 }}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>

                  <View style={{ padding: 16 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <Text style={{ fontWeight: "600", color: "#000", fontSize: 16 }}>
                        Photo {index + 1}
                      </Text>
                      <TouchableOpacity onPress={() => deletePhoto(photo.id)}>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                          <Trash2 color="#dc2626" size={18} />
                          <Text style={{ color: "#dc2626", fontSize: 14 }}>Delete</Text>
                        </View>
                      </TouchableOpacity>
                    </View>

                    <View style={{ gap: 6 }}>
                      <Text style={{ fontSize: 12, color: "#666" }}>
                        🕐 {new Date(photo.timestamp).toLocaleString()}
                      </Text>
                      <Text style={{ fontSize: 12, color: "#666" }}>
                        📱 Device: {photo.metadata.deviceId}
                      </Text>
                      {photo.metadata.location && (
                        <Text style={{ fontSize: 12, color: "#666" }}>
                          📍 Location: {photo.metadata.location}
                        </Text>
                      )}
                      {photo.note && (
                        <View style={{ marginTop: 8, padding: 8, backgroundColor: "#f3f4f6", borderRadius: 8 }}>
                          <Text style={{ fontSize: 12, color: "#000" }}>
                            💬 Note: {photo.note}
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Complete Button */}
        {photos.length > 0 && (
          <View style={{ paddingHorizontal: 24 }}>
            <TouchableOpacity
              onPress={completeCapture}
              style={{ backgroundColor: "#000", borderRadius: 12, padding: 16, alignItems: "center" }}
            >
              <Text style={{ color: "#fff", fontWeight: "600" }}>
                Complete ({photos.length} Photo{photos.length !== 1 ? "s" : ""})
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Empty State */}
        {photos.length === 0 && (
          <View style={{ paddingHorizontal: 24, marginTop: 32 }}>
            <View style={{ backgroundColor: "#fff", borderRadius: 12, borderWidth: 1, borderColor: "#e5e7eb", padding: 32, alignItems: "center" }}>
              <Camera color="#9ca3af" size={48} style={{ marginBottom: 12 }} />
              <Text style={{ color: "#000", fontWeight: "600", textAlign: "center", marginBottom: 8 }}>
                No Photos Yet
              </Text>
              <Text style={{ color: "#666", fontSize: 14, textAlign: "center" }}>
                Capture photos to document damage{"\n"}and attach evidence to your claim
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Photo Note Modal */}
      {selectedPhoto && (
        <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.8)", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <View style={{ backgroundColor: "#fff", borderRadius: 16, width: "100%", maxWidth: 400 }}>
            <View style={{ padding: 24 }}>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <Text style={{ fontSize: 20, fontWeight: "bold", color: "#000" }}>
                  Add Note
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedPhoto(null);
                    setPhotoNote("");
                  }}
                >
                  <X color="#000" size={24} />
                </TouchableOpacity>
              </View>

              <Image
                source={{ uri: selectedPhoto.uri }}
                style={{ width: "100%", height: 192, borderRadius: 12, marginBottom: 16 }}
                resizeMode="cover"
              />

              <View style={{ marginBottom: 16 }}>
                <Text style={{ fontSize: 14, color: "#666", marginBottom: 8 }}>
                  Add a description or note about this photo
                </Text>
                <TextInput
                  placeholder="e.g., Front bumper damage, Engine compartment, etc."
                  value={photoNote}
                  onChangeText={setPhotoNote}
                  multiline
                  numberOfLines={3}
                  style={{
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                    borderRadius: 8,
                    padding: 12,
                    fontSize: 14,
                    minHeight: 80,
                    textAlignVertical: "top"
                  }}
                />
              </View>

              <TouchableOpacity
                onPress={savePhotoNote}
                style={{ backgroundColor: "#000", borderRadius: 12, padding: 16, alignItems: "center" }}
              >
                <Text style={{ color: "#fff", fontWeight: "600" }}>
                  Save Note
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}