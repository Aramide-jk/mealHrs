import { PaymentResultView } from "@/features/payments/payment-result-view";

export default async function PaymentResultPage({
  searchParams,
}: Readonly<{
  searchParams: Promise<{
    demo?: string | undefined;
    reference?: string | undefined;
    trxref?: string | undefined;
    orderId?: string | undefined;
  }>;
}>) {
  const { demo, reference, trxref, orderId } = await searchParams;
  const effectiveRef = reference || trxref || undefined;

  return (
    <PaymentResultView
      initialState={demo === "failed" ? "failed" : "pending"}
      reference={effectiveRef}
      orderId={orderId || undefined}
    />
  );
}
