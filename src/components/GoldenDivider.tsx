interface GoldenDividerProps {
  className?: string;
}

export default function GoldenDivider({ className = '' }: GoldenDividerProps) {
  return (
    <div
      className={`h-[1px] w-full bg-gradient-to-r from-transparent via-ba-gold to-transparent ${className}`}
    />
  );
}
