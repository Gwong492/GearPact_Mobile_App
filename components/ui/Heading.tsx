import React from "react";
import { Text as RNText, TextProps } from "react-native";
import { cva, type VariantProps } from "@/lib/cva";

const headingVariants = cva("font-bold text-foreground", {
  variants: {
    level: {
      h1: "text-4xl",
      h2: "text-3xl",
      h3: "text-2xl",
      h4: "text-xl",
      h5: "text-lg",
      h6: "text-base",
    },
  },
  defaultVariants: {
    level: "h2",
  },
});

interface HeadingProps extends VariantProps<typeof headingVariants>, TextProps {
  children: React.ReactNode;
  className?: string;
}

export function Heading({
  children,
  level,
  className,
  ...props
}: HeadingProps) {
  return (
    <RNText className={headingVariants({ level, className })} {...props}>
      {children}
    </RNText>
  );
}
