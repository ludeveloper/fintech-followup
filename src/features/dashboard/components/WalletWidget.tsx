import { MoreHorizontal } from 'lucide-react';
import { ErrorState } from '../../../shared/ui/ErrorState';
import { Card } from '../../../shared/ui/Card';
import { getErrorMessage } from '../../../shared/api/httpError';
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
	const primary = wallets.find((card) => card.isDefault) ?? wallets[0];
	const secondary =
		wallets.find((card) => card.id !== primary?.id) ?? wallets[1];
	const formatBank = (bank?: string) => {
		if (!bank) {
			return { brand: 'Fintech.', issuer: 'Universal Bank' };
		}
		const [brandRaw, issuerRaw] = bank.split('|');
		return {
			brand: (brandRaw ?? 'Fintech.').trim(),
			issuer: (issuerRaw ?? 'Universal Bank').trim(),
		};
	};
	const formatExpiry = (month?: number, year?: number) => {
		if (!month || !year) {
			return '09/25';
		}
		const paddedMonth = `${month}`.padStart(2, '0');
		const shortYear = `${year}`.slice(-2);
		return `${paddedMonth}/${shortYear}`;
	};
	const primaryBank = formatBank(primary?.bank);
	const secondaryBank = formatBank(secondary?.bank);
	const getNetworkLogo = (network?: string) => {
		const value = network?.toLowerCase() ?? '';
		if (value.includes('visa')) {
			return '/visa-logo.png';
		}
		if (value.includes('mastercard')) {
			return '/mastercard.png';
		}
		return null;
	};
	const primaryNetworkLogo = getNetworkLogo(primary?.network);
	const secondaryNetworkLogo = getNetworkLogo(secondary?.network);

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
							<span className="font-semibold">{primaryBank.brand}</span>
							<span className="text-white/30 px-2">|</span>
							<span className="text-white/30">{primaryBank.issuer}</span>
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
						{primaryNetworkLogo ? (
							<img
								src={primaryNetworkLogo}
								alt={primary?.network ?? 'Card network'}
								className="absolute bottom-5 right-6 h-6"
							/>
						) : null}
						<p className="mt-6 text-lg font-semibold tracking-[0.2em]">
							{primary?.cardNumber ?? '5495 7381 **** ****'}
						</p>
					</div>
				</div>

				<div className="absolute left-6 top-32 h-43 w-[calc(95%-1.5rem)] overflow-hidden rounded-card">
					<img
						src="/secondary_only.png"
						alt="Secondary card"
						className="h-full w-full object-cover rounded-card"
					/>

					<div className="absolute inset-0 pointer-events-none backdrop-blur-[16px] backdrop-saturate-150 backdrop-brightness-110 bg-white/10 ring-1 ring-white/20 rounded-card" />
						<div
							className="absolute inset-0 pointer-events-none opacity-60 rounded-card"
							style={{
								background:
									'linear-gradient(to bottom, rgba(255,255,255,0.25), rgba(243,243,241,1))',
							}}
						/>

					<div className="absolute inset-0 p-5 text-ink-900 z-10">
						<div className="flex items-center flex-start text-xs text-ink-100">
							<span className="font-semibold">{secondaryBank.brand}</span>
							<span className="text-ink-50 px-2">|</span>
							<span className="text-ink-50">{secondaryBank.issuer}</span>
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
									{secondary?.cardNumber ?? '8595 2548 **** ****'}
								</p>
								<p className="mt-1 text-xs text-ink-600">
									{formatExpiry(secondary?.expiryMonth, secondary?.expiryYear)}
								</p>
							</div>

							{secondaryNetworkLogo ? (
								<img
									src={secondaryNetworkLogo}
									alt={secondary?.network ?? 'Card network'}
									className="h-6"
								/>
							) : null}
						</div>
					</div>
				</div>
			</div>
		</Card>
	);
}
