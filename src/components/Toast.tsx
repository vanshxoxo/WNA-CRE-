interface ToastProps {
  message: string;
  isVisible: boolean;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

export function Toast({ message, isVisible, actionLabel, onAction, onDismiss }: ToastProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full sm:w-auto animate-in fade-in slide-in-from-bottom-5 duration-300 pointer-events-auto">
      <div className="bg-[#30231F] text-[#FFFDFC] px-4 sm:px-5 py-3 rounded-2xl shadow-[0_16px_36px_rgba(48,35,31,0.35)] border border-[#E9BFC0]/30 flex items-center justify-between gap-3 text-xs sm:text-sm font-medium">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-[#E9D7A8] text-base shrink-0">✧</span>
          <span className="truncate">{message}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {actionLabel && onAction && (
            <button
              onClick={onAction}
              className="px-2.5 py-1 rounded-lg bg-[#E9BFC0]/20 hover:bg-[#E9BFC0]/30 text-[#E9BFC0] text-xs font-semibold tracking-wider transition-colors"
            >
              {actionLabel}
            </button>
          )}

          {onDismiss && (
            <button
              onClick={onDismiss}
              aria-label="Dismiss message"
              className="text-white/60 hover:text-white p-1 transition-colors text-xs"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
