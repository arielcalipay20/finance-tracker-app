export const toInputDate = (date: Date) => date.toISOString().split("T")[0];
export const toNumber = (value: string) => Number(value);
export const toNumberAbsolute = (value: number | null) => Number(value);
export const toString = (value: number) => value.toString();
