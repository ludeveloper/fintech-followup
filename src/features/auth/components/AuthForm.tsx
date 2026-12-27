import type { FormEventHandler, ReactNode } from "react"
import { Link } from "react-router-dom"
import { Button } from "../../../shared/ui/Button"

type AuthFormProps = {
	title: string;
	subtitle: string;
	submitLabel: string;
	googleLabel: string;
	googleIconSrc?: string;
	footerText: string;
	footerLinkLabel: string;
	footerLinkTo: string;
	isLoading?: boolean;
	onSubmit?: FormEventHandler<HTMLFormElement>;
	onGoogleClick?: () => void;
	children: ReactNode;
};

export function AuthForm({
	title,
	subtitle,
	submitLabel,
	googleLabel,
	googleIconSrc,
	footerText,
	footerLinkLabel,
	footerLinkTo,
	isLoading,
	children,
}: AuthFormProps) {
	return (
		<div className="space-y-8">
			<div className="flex items-center gap-3">
				<img
					src="/fintech.png"
					alt="Fintech"
				/>
			</div>

			<header>
				<h1 className="text-3xl font-semibold text-ink-900 mt-[5rem]">
					{title}
				</h1>
				<p className="mt-2 text-sm text-ink-500">{subtitle}</p>
			</header>

			<form
				className="space-y-5"
				onSubmit={(event) => event.preventDefault()}
				noValidate
			>
				<fieldset
					className="space-y-4"
					disabled={true}
				>
					{children}
				</fieldset>
				<Button
					type="submit"
					disabled
					className="w-full"
					isLoading={isLoading}
				>
					{submitLabel}
				</Button>
			</form>

			<Button
				type="button"
				disabled
				variant="secondary"
				className="w-full"
				leftIcon={
					googleIconSrc ? (
						<img
							src={googleIconSrc}
							alt=""
							className="h-5 w-5"
						/>
					) : undefined
				}
			>
				{googleLabel}
			</Button>

			<div className="text-center">
				<p className="text-sm text-ink-500">
					{footerText}{' '}
					<span className="relative inline-flex flex-col items-center">
						<Link
							to={footerLinkTo}
							className="font-semibold text-ink-900"
						>
							{footerLinkLabel}
						</Link>
						<img
							src="/green-vector.png"
							alt=""
							className="mt-1 h-2 w-12"
							aria-hidden="true"
						/>
					</span>
				</p>
			</div>
		</div>
	);
}
