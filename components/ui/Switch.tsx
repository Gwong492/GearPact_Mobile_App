import React from "react";
import {
  Switch as RNSwitch,
  View,
  Text as RNText,
  TouchableOpacity,
} from "react-native";
import { cn } from "@/lib/cva";

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  value,
  onValueChange,
  label,
  description,
  disabled = false,
  className,
}: SwitchProps) {
  const handlePress = () => {
    if (!disabled) {
      onValueChange(!value);
    }
  };

  if (label) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled}
        activeOpacity={0.7}
        className={cn("flex-row items-center justify-between py-3", className)}
      >
        <View className="flex-1 mr-3">
          <RNText className="text-base text-foreground font-medium">
            {label}
          </RNText>
          {description && (
            <RNText className="text-sm text-muted-foreground mt-0.5">
              {description}
            </RNText>
          )}
        </View>
        <RNSwitch
          value={value}
          onValueChange={onValueChange}
          disabled={disabled}
          trackColor={{ false: "#d4d4d8", true: "#a1a1aa" }}
          thumbColor={value ? "#18181b" : "#f4f4f5"}
          ios_backgroundColor="#d4d4d8"
        />
      </TouchableOpacity>
    );
  }

  return (
    <RNSwitch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: "#d4d4d8", true: "#a1a1aa" }}
      thumbColor={value ? "#18181b" : "#f4f4f5"}
      ios_backgroundColor="#d4d4d8"
      className={className}
    />
  );
}
