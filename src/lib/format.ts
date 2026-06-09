export function formatCurrency(amount: number, currency = 'VND'): string {
   return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency,
   }).format(amount);
}

export function formatDate(date: Date | string): string {
   const d = typeof date === 'string' ? new Date(date) : date;
   return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
   }).format(d);
}
