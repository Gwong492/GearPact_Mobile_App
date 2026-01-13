import React from "react";
import { View, Image, Text as RNText, ImageSourcePropType } from "react-native";
import { cva, type VariantProps } from "@/lib/cva";

const avatarVariants = cva(
  "rounded-full bg-muted items-center justify-center",
  {
    variants: {
      size: {
        sm: "w-8 h-8",
        default: "w-12 h-12",
        lg: "w-16 h-16",
        xl: "w-20 h-20",
        "2xl": "w-24 h-24",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const avatarTextVariants = cva("font-semibold text-muted-foreground", {
  variants: {
    size: {
      sm: "text-xs",
      default: "text-base",
      lg: "text-xl",
      xl: "text-2xl",
      "2xl": "text-3xl",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

interface AvatarProps extends VariantProps<typeof avatarVariants> {
  source?: ImageSourcePropType;
  fallback?: string;
  className?: string;
}

export function Avatar({ source, fallback, size, className }: AvatarProps) {
  const initials = fallback
    ? fallback
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <View className={avatarVariants({ size, className })}>
      {source ? (
        <Image
          source={source}
          className="w-full h-full rounded-full"
          resizeMode="cover"
        />
      ) : (
        <RNText className={avatarTextVariants({ size })}>{initials}</RNText>
      )}
    </View>
  );
}
