import { cn } from "@/src/lib/utils";
import { Container } from "./container";

export function Section({
  id,
  title,
  eyebrow,
  description,
  children,
  className,
}: {
  id?: string;
  title?: string;
  eyebrow?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <Container>
        <div className="mx-auto max-w-3xl">
          {eyebrow && (
            <p className="text-xs uppercase tracking-[0.3em] text-ember">{eyebrow}</p>
          )}
          {title && (
            <h2 className="mt-4 text-3xl font-semibold text-text-primary md:text-4xl">
              {title}
            </h2>
          )}
          {description && <p className="mt-4 text-lg text-text-dim">{description}</p>}
        </div>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
