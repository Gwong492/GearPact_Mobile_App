import React from "react";
import { View, Text as RNText } from "react-native";
import { WifiOff } from "lucide-react-native";

interface OfflineIndicatorProps {
  isOffline: boolean;
  pendingSync?: number;
}

export function OfflineIndicator({
  isOffline,
  pendingSync = 0,
}: OfflineIndicatorProps) {
  if (!isOffline && pendingSync === 0) return null;

  return (
    <View className="bg-destructive px-4 py-2">
      <View className="flex-row items-center justify-center gap-2">
        <WifiOff color="#fff" size={16} />
        <RNText className="text-white text-sm font-medium">
          {isOffline ? "Offline Mode" : `${pendingSync} items pending sync`}
        </RNText>
      </View>
    </View>
  );
}
