import React, { useState } from "react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
	onLogin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogin }) => {
	const [open, setOpen] = useState(false);

	return (
		<nav className="w-full bg-background/50 backdrop-blur-sm sticky top-0 z-50">
			<div className="container mx-auto px-5">
				<div className="flex items-center justify-between h-16">
					{/* Logo / Branding */}
					<div className="flex items-center gap-3">
						<a href="/" className="flex items-center gap-3">
							<div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold">JS</div>
							<span className="hidden sm:inline text-lg font-semibold">Jobseller</span>
						</a>
					</div>

					{/* Desktop actions */}
					<div className="hidden sm:flex items-center gap-4">
						<Button variant="default" size='default' onClick={onLogin}>Login</Button>
					</div>

					{/* Mobile menu button */}
					<div className="sm:hidden">
						<button
							aria-label="Toggle menu"
							onClick={() => setOpen((v) => !v)}
							className="p-2 rounded-md hover:bg-accent/10"
						>
							<svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
								{open ? (
									<path d="M6 18L18 6M6 6l12 12" />
								) : (
									<>
										<path d="M3 12h18" />
										<path d="M3 6h18" />
										<path d="M3 18h18" />
									</>
								)}
							</svg>
						</button>
					</div>
				</div>
			</div>

			{/* Mobile menu content */}
			{open && (
				<div className="sm:hidden border-t border-border">
					<div className="px-4 py-3">
						<Button
							variant="default"
							size="default"
							onClick={() => {
								setOpen(false);
								onLogin && onLogin();
							}}
						>
							Login
						</Button>
					</div>
				</div>
			)}
		</nav>
	);
};

export default Navbar;
