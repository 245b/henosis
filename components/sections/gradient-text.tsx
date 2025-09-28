export function GradientText({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-ember via-amber to-teal bg-clip-text text-transparent">
      {children}
    </span>
  );
}
