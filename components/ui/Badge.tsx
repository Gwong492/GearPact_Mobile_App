import React from "react";
import { View, Text as RNText } from "react-native";
import { cva, type VariantProps } from "@/lib/cva";

const badgeVariants = cva(
  "rounded-full px-3 py-1 items-center justify-center",
  {
    variants: {
      variant: {
        default: "bg-primary",
        secondary: "bg-secondary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-destructive",
        outline: "border border-border bg-transparent",
      },
      size: {
        default: "px-3 py-1",
        sm: "px-2 py-0.5",
        lg: "px-4 py-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const badgeTextVariants = cva("font-semibold text-xs", {
  variants: {
    variant: {
      default: "text-primary-foreground",
      secondary: "text-secondary-foreground",
      success: "text-white",
      warning: "text-white",
      danger: "text-white",
      outline: "text-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, variant, size, className }: BadgeProps) {
  return (
    <View className={badgeVariants({ variant, size, className })}>
      <RNText className={badgeTextVariants({ variant })}>{children}</RNText>
    </View>
  );
}
