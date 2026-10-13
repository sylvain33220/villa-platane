export const formatReservationAmount = (
  amount: number | string | null | undefined,
  currency: string | null | undefined,
): string => {
  if (amount === null || amount === undefined || amount === "") {
    return "Not specified";
  }

  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) {
    return "Not specified";
  }

  const validCurrency =
    typeof currency === "string" &&
    /^[A-Z]{3}$/.test(currency.toUpperCase())
      ? currency.toUpperCase()
      : null;

  if (!validCurrency) {
    return numericAmount.toLocaleString("en-GB", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " (currency unspecified)";
  }

  try {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: validCurrency,
    }).format(numericAmount);
  } catch {
    return `${numericAmount.toFixed(2)} ${validCurrency}`;
  }
};