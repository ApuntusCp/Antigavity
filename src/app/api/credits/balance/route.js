import { NextResponse } from 'next/server';
import { requireUmmaUser } from '../../../../utils/umma-studio/auth-guard';
import { getEconomyConfig, getWalletSummary } from '../../../../utils/credits-economy';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const auth = await requireUmmaUser(request, { limit: 40, windowMs: 60_000 });
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error, code: auth.code }, { status: auth.status });
  }

  const [config, wallet] = await Promise.all([getEconomyConfig(), getWalletSummary(auth.uid)]);
  const balanceCop = Math.round(wallet.balanceCln * Number(config.copPerCredit || 100));

  return NextResponse.json({
    ok: true,
    unitName: config.unitName,
    unitSymbol: config.unitSymbol,
    copPerCredit: config.copPerCredit,
    balanceCln: wallet.balanceCln,
    balanceCop,
    dailySpentCln: wallet.dailySpentCln,
    dailyConsumeCapCln: config.antiAbuse?.dailyConsumeCapCln ?? 5000,
    totalEarnedCln: wallet.totalEarnedCln,
    totalSpentCln: wallet.totalSpentCln,
    packages: config.packages,
    modelRatesClnPer1kTokens: config.modelRatesClnPer1kTokens,
    ledger: wallet.ledger,
  });
}
