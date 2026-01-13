import React from "react";
import {
  TouchableOpacity,
  Text as RNText,
  ActivityIndicator,
  View,
} from "react-native";
import { cva, type VariantProps } from "@/lib/cva";

const buttonVariants = cva(
  "flex-row items-center justify-center rounded-lg px-4 py-3",
  {
    variants: {
      variant: {
        default: "bg-primary",
        secondary: "bg-secondary",
        outline: "border-2 border-border bg-transparent",
        ghost: "bg-transparent",
        destructive: "bg-destructive",
      },
      size: {
        default: "h-12 px-4",
        sm: "h-9 px-3",
        lg: "h-14 px-6",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const buttonTextVariants = cva("text-base font-semibold text-center", {
  variants: {
    variant: {
      default: "text-primary-foreground",
      secondary: "text-secondary-foreground",
      outline: "text-foreground",
      ghost: "text-foreground",
      destructive: "text-white",
    },
    size: {
      default: "text-base",
      sm: "text-sm",
      lg: "text-lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  onPress?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export function Button({
  onPress,
  children,
  variant,
  size,
  fullWidth,
  disabled,
  loading,
  icon,
  className,
}: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={buttonVariants({ variant, size, fullWidth, className })}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "outline" || variant === "ghost" ? "#000" : "#fff"}
        />
      ) : (
        <>
          {icon && <View className="mr-2">{icon}</View>}
          <RNText className={buttonTextVariants({ variant, size })}>
            {children}
          </RNText>
        </>
      )}
    </TouchableOpacity>
  );
}
