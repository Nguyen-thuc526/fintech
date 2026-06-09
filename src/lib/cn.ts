import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
   return twMerge(clsx(inputs));
}

// Hàm cn này cho phép merge className thông minh: cn('p-4 text-red-500', condition && 'text-blue-500')
// — nếu cả 2 cùng có text-*, Tailwind merge giữ cái sau. Bạn sẽ dùng nó trong mọi component.
// Ví dụ: <div className={cn("p-4", isActive && "text-red-500")}>...</div>
