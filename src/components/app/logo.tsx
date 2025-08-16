import { cn } from '@/lib/utils';
import type { SVGProps } from 'react';

export default function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("text-primary", props.className)}
      {...props}
    >
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" stroke="hsl(var(--primary))" fill="hsl(var(--background))"/>
      <path d="M14.5 11.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5z" stroke="hsl(var(--primary))"/>
      <path d="M9.5 14.5V10c0-1.1.9-2 2-2h0" stroke="hsl(var(--primary))"/>
      <path d="M12.5 8v2" stroke="hsl(var(--primary))"/>
      <path d="M10.5 8v2" stroke="hsl(var(--primary))"/>
      <path d="M15 2.5l-2 2" />
      <path d="M9 2.5l2 2" />
      <path d="M2.5 9l2 2" />
      <path d="M2.5 15l2-2" />
      <path d="M21.5 9l-2 2" />
      <path d="M21.5 15l-2-2" />
      <path d="M19 21.5l-2-2" />
      <path d="M5 21.5l2-2" />
    </svg>
  );
}
