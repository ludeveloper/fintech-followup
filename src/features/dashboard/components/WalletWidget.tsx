import { MoreHorizontal } from 'lucide-react';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { Card } from '../../../shared/ui/Card';
import { getErrorMessage } from '../../../shared/api/httpError';
import { formatMoney } from '../../../shared/utils/formatMoney';
import { useWallets } from '../hooks';
import { WalletSkeleton } from './skeletons';

export function WalletWidget() {
	const { data, isLoading, isError, error, refetch } = useWallets();

	if (isLoading) {
		return <WalletSkeleton />;
	}

	if (isError) {
		return (
			<Card>
				<ErrorState
					message={getErrorMessage(error)}
					onRetry={() => refetch()}
					actionLabel="Try again"
				/>
			</Card>
		);
	}

	const wallets = data ?? [];
	const primary = wallets[0];
	const secondary = wallets[1];

	return (
		<Card className="space-y-5 overflow-hidden">
			<div className="flex items-center justify-between">
				<h3 className="text-lg font-semibold text-ink-900">Wallet</h3>
				<button
					type="button"
					className="rounded-full p-1 text-ink-400 hover:bg-ink-50"
					aria-label="Wallet options"
				>
					<MoreHorizontal
						className="h-5 w-5"
						aria-hidden="true"
					/>
				</button>
			</div>

			<div className="relative h-56">
				<div className="absolute left-0 top-0 h-44 w-full overflow-hidden rounded-card">
					<img
						src="/first_card.png"
						alt="Primary card"
						className="h-full w-full object-cover"
					/>
					<div className="absolute inset-0 p-5 text-white">
						<div className="flex items-center flex-start text-xs text-white/70">
							<span className="font-semibold">Fintech.</span>
							<span className="text-white/30 px-2">|</span>
							<span className="text-white/30">Universal Bank</span>
						</div>
						<img
							src="/chip.png"
							alt=""
							className="mt-4 h-7 w-10"
							aria-hidden="true"
						/>
						<img
							src="/wifi.3 1.png"
							alt=""
							className="absolute right-6 top-16 h-5 w-6"
							aria-hidden="true"
						/>
						<p className="mt-6 text-lg font-semibold tracking-[0.2em]">
							5495 7381 **** ****
						</p>
						<p className="mt-2 text-xs text-white/70">
							{primary ? formatMoney(primary.balance) : formatMoney(0)}
						</p>
					</div>
				</div>

				<div className="absolute left-6 top-32 h-42 w-[calc(95%-1.5rem)] overflow-hidden rounded-card">
					<img
						src="/secondary_card.png"
						alt="Secondary card"
						className="h-full w-full object-cover"
					/>
					<div className="absolute inset-0 p-5 text-ink-900">
						<div className="flex items-center flex-start text-xs text-ink-100">
							<span className="font-semibold">Fintech.</span>
							<span className="text-ink-50 px-2">|</span>
							<span className="text-ink-50">Commercial Bank</span>
						</div>
						<img
							src="/chip.png"
							alt=""
							className="mt-4 h-7 w-10"
							aria-hidden="true"
						/>
						<img
							src="/wifi.3 1.png"
							alt=""
							className="absolute right-6 top-16 h-5 w-6 opacity-70"
							aria-hidden="true"
						/>
						<div className="mt-6 flex items-end justify-between">
							<div>
								<p className="text-sm font-semibold tracking-[0.2em]">
									8595 2548 **** ****
								</p>
								<p className="mt-1 text-xs text-ink-600">09/25</p>
							</div>
							<img
								src="/visa-logo.png"
								alt="Visa"
								className="h-6"
							/>
						</div>
						<p className="mt-2 text-xs text-ink-600">
							{secondary ? formatMoney(secondary.balance) : formatMoney(0)}
						</p>
					</div>
				</div>
			</div>
		</Card>
	);
}
