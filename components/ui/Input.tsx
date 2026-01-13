import React from "react";
import { TextInput, View, Text as RNText } from "react-native";
import { cva, type VariantProps } from "@/lib/cva";

const inputVariants = cva(
  "border rounded-lg px-4 py-3 text-foreground bg-background",
  {
    variants: {
      variant: {
        default: "border-input",
        pill: "rounded-full border-input",
      },
      size: {
        default: "h-12 text-base",
        sm: "h-9 text-sm",
        lg: "h-14 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface InputProps extends VariantProps<typeof inputVariants> {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  multiline?: boolean;
  numberOfLines?: number;
  icon?: React.ReactNode;
  label?: string;
  error?: string;
  className?: string;
}

export function Input({
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType = "default",
  multiline,
  numberOfLines,
  icon,
  label,
  error,
  variant,
  size,
  className,
}: InputProps) {
  return (
    <View className="w-full">
      {label && (
        <RNText className="text-foreground font-medium mb-2">{label}</RNText>
      )}
      <View className="relative">
        {icon && (
          <View className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
            {icon}
          </View>
        )}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          className={inputVariants({
            variant,
            size,
            className: `${icon ? "pl-12" : ""} ${className}`,
          })}
        />
      </View>
      {error && (
        <RNText className="text-destructive text-sm mt-1">{error}</RNText>
      )}
    </View>
  );
}
