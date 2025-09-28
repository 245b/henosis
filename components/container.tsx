import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps<T extends React.ElementType = "div"> {
  as?: T;
  className?: string;
  children?: React.ReactNode;
}

type ContainerComponent = <T extends React.ElementType = "div">(
  props: ContainerProps<T> & Omit<React.ComponentPropsWithoutRef<T>, keyof ContainerProps>,
) => React.ReactElement | null;

export const Container: ContainerComponent = ({ as, className, children, ...props }) => {
  const Component = (as || "div") as React.ElementType;
  return (
    <Component
      className={cn("mx-auto w-full max-w-6xl px-6 md:px-8 lg:px-12", className)}
      {...props}
    >
      {children}
    </Component>
  );
};
