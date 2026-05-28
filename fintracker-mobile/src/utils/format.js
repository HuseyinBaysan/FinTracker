/**
 * Verilen sayıyı Türk bankacılık standartlarına göre formatlar.
 * Örnek: 12345.6 -> "12.345,60"
 */
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return "0,00";

  // JavaScript'in dahili Intl kütüphanesini kullanarak kusursuz çeviri yapıyoruz
  return new Intl.NumberFormat("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
