'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export type Blueprint = { id: string; name: string; variant: string };
export type Entitlement = {
  id: string;
  status: string;
  startsAt: string | null;
  endsAt: string | null;
  maximumAttempts: number | null;
  attemptsUsed: number;
  product: { name: string; blueprints: Blueprint[] };
};
export type Attempt = {
  id: string;
  state: string;
  mode: string;
  createdAt: string;
  submittedAt: string | null;
  resultsAccessExpired: boolean;
  overallBand: number | null;
  blueprint: { name: string; variant: string };
};
export type Product = {
  code: string;
  name: string;
  priceMinor: number;
  currency: string;
  accessDays: number | null;
  maximumAttempts: number | null;
};
export type Order = { id: string; status: string; createdAt: string; product: { name: string } };

export type AssessmentDashboardProps = {
  locale: string;
  entitlements: Entitlement[];
  attempts: Attempt[];
  products: Product[];
  orders: Order[];
  paymentOrder?: { id: string; status: string };
  paymentTestMode: boolean;
  deviceTrusted: boolean | null;
};

function statusLabel(value: string) {
  return value.toLowerCase().replaceAll('_', ' ').replace(/^./u, (first) => first.toUpperCase());
}

function formatDate(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));
}

export default function AssessmentDashboard({
  locale,
  entitlements,
  attempts,
  products,
  orders,
  paymentOrder: initialPaymentOrder,
  paymentTestMode,
  deviceTrusted,
}: AssessmentDashboardProps) {
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [paymentOrder, setPaymentOrder] = useState(initialPaymentOrder);
  const router = useRouter();
  const paymentOrderId = paymentOrder?.id;
  const paymentOrderStatus = paymentOrder?.status;

  const clearCheckoutStorage = useCallback((orderId: string) => {
    for (let index = sessionStorage.length - 1; index >= 0; index -= 1) {
      const key = sessionStorage.key(index);
      if (!key?.startsWith('ielts.checkout.')) continue;
      try {
        const value = JSON.parse(sessionStorage.getItem(key) ?? '{}') as { orderId?: string };
        if (value.orderId === orderId) sessionStorage.removeItem(key);
      } catch {
        sessionStorage.removeItem(key);
      }
    }
  }, []);

  function localizedError(code: string) {
    const messages: Record<string, Record<string, string>> = {
      CHECKOUT_MAINTENANCE: { en: 'Checkout is temporarily unavailable.', fr: 'Le paiement est temporairement indisponible.', ar: 'الدفع غير متاح مؤقتًا.' },
      ATTEMPTS_MAINTENANCE: { en: 'Tests are temporarily unavailable.', fr: 'Les tests sont temporairement indisponibles.', ar: 'الاختبارات غير متاحة مؤقتًا.' },
    };
    return messages[code]?.[locale] ?? code;
  }

  const refreshPaymentOrder = useCallback(async (orderId: string) => {
    const response = await fetch(`/api/payments/orders/${orderId}`, { cache: 'no-store' });
    if (!response.ok) return;
    const payload = await response.json() as { id: string; status: string };
    setPaymentOrder(payload);
    if (payload.status !== 'PENDING') {
      clearCheckoutStorage(orderId);
      router.refresh();
    }
  }, [clearCheckoutStorage, router]);

  useEffect(() => {
    if (!paymentOrderId) return;
    if (paymentOrderStatus !== 'PENDING') {
      clearCheckoutStorage(paymentOrderId);
      return;
    }
    let active = true;
    let elapsed = 0;
    let delay = 1_000;
    let timeout: number | undefined;
    const poll = async () => {
      if (!active) return;
      await refreshPaymentOrder(paymentOrderId);
      elapsed += delay;
      if (active && elapsed < 90_000) {
        delay = Math.min(delay * 2, 10_000);
        timeout = window.setTimeout(() => void poll(), delay);
      }
    };
    timeout = window.setTimeout(() => void poll(), delay);
    return () => { active = false; if (timeout) window.clearTimeout(timeout); };
  }, [clearCheckoutStorage, paymentOrderId, paymentOrderStatus, refreshPaymentOrder]);

  async function startAttempt(entitlementId: string, blueprintId: string) {
    const key = `attempt:${entitlementId}:${blueprintId}`;
    setBusy(key);
    setMessage(null);
    try {
      const response = await fetch('/api/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entitlementId, blueprintId, mode: 'STRICT' }),
      });
      const payload = await response.json() as { id?: string; error?: string };
      if (!response.ok || !payload.id) throw new Error(localizedError(payload.error ?? 'ATTEMPT_CREATION_FAILED'));
      router.push(`/sim/attempt/${payload.id}`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to start this test.');
      setBusy(null);
    }
  }

  async function checkout(productCode: string) {
    setBusy(`checkout:${productCode}`);
    setMessage(null);
    try {
      const storageKey = `ielts.checkout.${productCode}`;
      const stored = sessionStorage.getItem(storageKey);
      let idempotencyKey: string | undefined;
      if (stored) {
        try { idempotencyKey = (JSON.parse(stored) as { idempotencyKey?: string }).idempotencyKey; } catch { sessionStorage.removeItem(storageKey); }
      }
      idempotencyKey ??= crypto.randomUUID();
      sessionStorage.setItem(storageKey, JSON.stringify({ idempotencyKey }));
      const response = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({ productCode, locale }),
      });
      const payload = await response.json() as { orderId?: string; checkoutUrl?: string; error?: string };
      if (!response.ok || !payload.checkoutUrl) {
        if (payload.error !== 'CHECKOUT_CREATION_PENDING_RECONCILIATION') sessionStorage.removeItem(storageKey);
        throw new Error(localizedError(payload.error ?? 'CHECKOUT_CREATION_FAILED'));
      }
      if (payload.orderId) sessionStorage.setItem(storageKey, JSON.stringify({ idempotencyKey, orderId: payload.orderId }));
      window.location.assign(payload.checkoutUrl);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to open payment.');
      setBusy(null);
    }
  }

  return (
    <>
      {(paymentOrder || message) && (
        <p role="status" className="mt-6 rounded-2xl border border-rule bg-white px-5 py-4 text-sm leading-6 text-charcoal">
          {message ?? `Order ${paymentOrder?.status.toLowerCase()}. ${paymentOrder?.status === 'PAID' ? 'Your verified access is ready.' : paymentOrder?.status === 'PENDING' ? 'Waiting for the verified payment notification.' : 'No new access was granted.'}`}
          {paymentOrder?.status === 'PENDING' && <button type="button" onClick={() => void refreshPaymentOrder(paymentOrder.id)} className="ms-3 font-semibold text-crimson underline underline-offset-4">Check status</button>}
          {paymentOrder && <Link href={`/${locale}/account/orders/${paymentOrder.id}`} className="ms-3 font-semibold text-crimson underline underline-offset-4">Receipt</Link>}
        </p>
      )}

      <section className="mt-6 rounded-2xl border border-rule bg-white p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">Progress</p><h2 className="site-display mt-2 text-2xl text-charcoal">Your tests</h2><p className="mt-2 text-sm text-muted">Resume active work or open a stored result.</p></div>
          <Link href="/speaking" className="site-btn-secondary">Speaking appointments</Link>
        </div>
        {!attempts.length && (
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border border-rule bg-paper p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rule bg-white text-crimson" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="18" x2="12" y2="21"/></svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-charcoal">No test attempts yet</p>
                <p className="mt-1 text-sm text-muted">Start our free computer-based IELTS Academic mock or launch an unlocked test below to see your progress here.</p>
              </div>
            </div>
            <Link href={`/${locale}/mock-test`} className="site-btn-primary shrink-0">Try free mock test</Link>
          </div>
        )}
        <div className="mt-5 grid gap-3">
          {attempts.map((attempt) => (
            <article key={attempt.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-rule p-5">
              <div><p className="font-semibold text-charcoal">{attempt.blueprint.name}</p><p className="mt-1 text-sm text-muted">{statusLabel(attempt.state)} · {formatDate(attempt.createdAt, locale)}{attempt.overallBand !== null ? ` · Overall ${attempt.overallBand.toFixed(1)}` : ''}</p></div>
              {(() => {
                if (attempt.resultsAccessExpired) return <span className="rounded-xl bg-paper px-4 py-2 text-sm font-semibold text-muted">Results access ended</span>;
                if (deviceTrusted !== true) return <span className="rounded-xl bg-paper px-4 py-2 text-sm font-semibold text-muted">{deviceTrusted === null ? 'Checking device…' : 'Trust a browser first'}</span>;
                return (attempt.state === 'DRAFT' || attempt.state === 'ACTIVE' || attempt.submittedAt) && <Link className="site-btn-primary" href={`/sim/attempt/${attempt.id}`}>{attempt.submittedAt ? 'View result' : 'Continue'}</Link>;
              })()}
            </article>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-rule bg-white p-6 shadow-soft sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-crimson">Access</p>
        <h2 className="site-display mt-2 text-2xl text-charcoal">Available tests</h2>
        <p className="mt-2 text-sm text-muted">Start a test included with your current access.</p>
        {!entitlements.length && (
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border border-rule bg-paper p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rule bg-white text-charcoal" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-charcoal">No active test pack yet</p>
                <p className="mt-1 text-sm text-muted">Purchase a test pack below or apply for an in-person Oran cohort to unlock full simulated mock access.</p>
              </div>
            </div>
            <Link href={`/${locale}#intake`} className="site-btn-secondary shrink-0">Apply for Oran cohort</Link>
          </div>
        )}
        <div className="mt-5 grid gap-4">
          {entitlements.map((entitlement) => {
            const remaining = entitlement.maximumAttempts === null ? 'Unlimited attempts' : `${Math.max(0, entitlement.maximumAttempts - entitlement.attemptsUsed)} attempt(s) remaining`;
            return <article key={entitlement.id} className="rounded-xl border border-rule p-5"><p className="font-semibold text-charcoal">{entitlement.product.name}</p><p className="mt-1 text-sm text-muted">{remaining}{entitlement.endsAt ? ` · ends ${formatDate(entitlement.endsAt, locale)}` : ''}</p><div className="mt-4 flex flex-wrap gap-2">{entitlement.product.blueprints.map((blueprint) => {
              const key = `attempt:${entitlement.id}:${blueprint.id}`;
              return <button key={blueprint.id} type="button" disabled={deviceTrusted !== true || busy !== null || (entitlement.maximumAttempts !== null && entitlement.attemptsUsed >= entitlement.maximumAttempts)} onClick={() => void startAttempt(entitlement.id, blueprint.id)} className="site-btn-primary disabled:opacity-40">{deviceTrusted !== true ? (deviceTrusted === null ? 'Checking device…' : 'Trust a browser first') : busy === key ? 'Starting…' : `Start ${blueprint.name}`}</button>;
            })}</div></article>;
          })}
        </div>
      </section>

      <section className="site-dark-card mt-6 p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#fde047]">{paymentTestMode ? 'Payment sandbox' : 'Test shop'}</p>
        <h2 className="site-display mt-2 text-2xl text-white">{paymentTestMode ? 'Test the checkout safely' : 'Choose your next test'}</h2>
        <p className="mt-2 text-sm text-[#dfdedf]">{paymentTestMode ? 'Chargily test mode is active. No real money will be charged. Access is added only after a verified test webhook.' : 'Secure checkout. Access is added only after payment is verified.'}</p>
        {!products.length && <p className="mt-5 rounded-xl bg-white/[0.07] p-5 text-sm text-[#dfdedf]">No tests are currently available for purchase.</p>}
        {!!products.length && <div className="mt-5 grid gap-3 md:grid-cols-2">{products.map((product) => <article key={product.code} className="rounded-2xl border border-white/15 bg-white/[0.05] p-5"><p className="font-semibold text-white">{product.name}</p><p className="mt-3 text-3xl font-bold tracking-tight text-white">{new Intl.NumberFormat(locale, { style: 'currency', currency: product.currency, maximumFractionDigits: 0 }).format(product.priceMinor / 100)}</p><p className="mt-1 text-sm text-[#dfdedf]/80">{product.maximumAttempts === null ? 'Unlimited attempts' : `${product.maximumAttempts} attempt`}{product.accessDays ? ` · results available for ${product.accessDays} days` : ''}</p><button type="button" disabled={busy !== null} onClick={() => void checkout(product.code)} className="site-btn-light mt-5 disabled:opacity-40">{busy === `checkout:${product.code}` ? 'Opening payment…' : paymentTestMode ? 'Open test checkout' : 'Buy securely'}</button></article>)}</div>}
      </section>

      {!!orders.length && <section className="mt-6 rounded-2xl border border-rule bg-white p-6 shadow-soft sm:p-8"><h2 className="site-display text-2xl text-charcoal">Recent orders</h2><div className="mt-4 grid gap-2">{orders.map((order) => <Link href={`/${locale}/account/orders/${order.id}`} key={order.id} className="flex items-center justify-between gap-3 rounded-xl border border-rule bg-paper px-4 py-3 text-sm text-charcoal transition hover:border-charcoal"><span>{order.product.name}</span><strong>{statusLabel(order.status)}</strong></Link>)}</div></section>}
    </>
  );
}
