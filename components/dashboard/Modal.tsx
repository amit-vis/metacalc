// components/dashboard/Modal.tsx
"use client";

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
  title?: string;
}

export default function Modal({ children, onClose, title }: ModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-sm rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl shadow-black/50 p-5">
        {title && (
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-100 text-[16px] font-extrabold">{title}</h3>
            <button onClick={onClose} className="text-slate-500 hover:text-slate-300 text-xl leading-none">
              ✕
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}