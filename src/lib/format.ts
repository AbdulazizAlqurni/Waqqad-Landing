const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/** 12 → "١٢". Arabic copy uses Arabic-Indic numerals (brand rule). */
export const arabicDigits = (n: number | string) => String(n).replace(/\d/g, (d) => AR_DIGITS[Number(d)]);
