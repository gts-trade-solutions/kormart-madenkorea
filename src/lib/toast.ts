type ToastType = 'success' | 'info' | 'error';

interface ToastOptions {
  message: string;
  type?: ToastType;
  duration?: number;
}

export const showToast = ({ message, type = 'success', duration = 4000 }: ToastOptions) => {
  const toastId = `toast-${Date.now()}`;

  const toast = document.createElement('div');
  toast.id = toastId;
  toast.className = `fixed top-4 right-4 z-[9999] px-6 py-4 rounded-2xl shadow-lg backdrop-blur-sm border transition-all duration-300 transform translate-x-0 max-w-md ${
    type === 'success'
      ? 'bg-white/95 border-sky-200 text-slate-800'
      : type === 'error'
      ? 'bg-white/95 border-red-200 text-slate-800'
      : 'bg-white/95 border-blue-200 text-slate-800'
  }`;

  toast.innerHTML = `
    <div class="flex items-center gap-3">
      <div class="flex-shrink-0">
        ${type === 'success' ? `
          <svg class="w-5 h-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        ` : type === 'error' ? `
          <svg class="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ` : `
          <svg class="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        `}
      </div>
      <p class="text-sm font-medium">${message}</p>
    </div>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.transform = 'translateX(150%)';
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, duration);
};
