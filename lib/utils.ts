export const formatCurrency = (amount: number) => `৳${amount}/hr`;

export const formatShortCurrency = (amount: number) => `৳${amount}`;

export const average = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

export const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");
