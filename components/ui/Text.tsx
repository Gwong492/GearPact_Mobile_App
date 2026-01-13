import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { cva, type VariantProps } from '@/lib/cva';

const textVariants = cva('text-foreground', {
  variants: {
    variant: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      label: 'font-medium text-foreground',
    },
    size: {
      xs: 'text-xs',
      sm: 'text-sm',
      default: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

interface TextProps extends VariantProps<typeof textVariants>, RNTextProps {
  children: React.ReactNode;
  className?: string;
}

export function Text({ children, variant, size, className, ...props }: TextProps) {
  return (
    <RNText className={textVariants({ variant, size, className })} {...props}>
      {children}
    </RNText>
  );
}