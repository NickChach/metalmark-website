import type { ComponentPropsWithoutRef, ReactNode } from "react";

interface ExternalLinkProps extends Omit<ComponentPropsWithoutRef<"a">, "target" | "rel"> {
	href: string;
	children: ReactNode;
}

export default function ExternalLink({ children, ...props }: ExternalLinkProps) {
	return (
		<a {...props} target="_blank" rel="noopener noreferrer">
			{children}
		</a>
	);
}
