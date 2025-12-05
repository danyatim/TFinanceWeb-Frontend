import type {ButtonHTMLAttributes, ReactNode} from 'react';
import { cn } from '@/utils/helpers';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: 'primary' | 'secondary';
}

export default function Button({
                                   children,
                                   variant = 'primary',
                                   className,
                                   ...props
                               }: ButtonProps) {
    return (
        <button
            className={cn(
                'button',
                variant === 'primary' && 'button-primary',
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
