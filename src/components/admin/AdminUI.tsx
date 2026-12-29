'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AdminUIContext, type Question } from './useAdminUI';
import { Button, Toast, type ToastMessage } from './ui';

export const AdminUIProvider = ({ children }: { children: ReactNode }) => {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [question, setQuestion] = useState<(Question & { resolve: (yes: boolean) => void }) | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const notify = useCallback((text: string, error = false) => setToast({ text, error }), []);
  const closeToast = useCallback(() => setToast(null), []);
  const confirm = useCallback(
    (options: Question) => new Promise<boolean>((resolve) => setQuestion({ ...options, resolve })),
    []
  );

  useEffect(() => {
    if (question) dialogRef.current?.showModal();
  }, [question]);

  const answer = (value: boolean) => {
    question?.resolve(value);
    setQuestion(null);
  };

  const value = useMemo(() => ({ notify, confirm }), [notify, confirm]);

  return (
    <AdminUIContext.Provider value={value}>
      {children}
      <Toast toast={toast} onClose={closeToast} />
      {question && (
        <dialog
          ref={dialogRef}
          aria-labelledby="confirm-title"
          onCancel={(e) => { e.preventDefault(); answer(false); }}
          className="admin-dialog m-auto w-[calc(100%-2rem)] max-w-md rounded-sm bg-white p-6 font-admin text-gray-900"
        >
          <h2 id="confirm-title" className="text-lg font-bold">{question.title}</h2>
          {question.body && <p className="mt-2 wrap-break-word text-gray-700">{question.body}</p>}
          <div className="mt-6 flex justify-end gap-3">
            <Button onClick={() => answer(false)}>Batal</Button>
            <Button variant={question.danger ? 'dangerSolid' : 'primary'} onClick={() => answer(true)}>
              {question.action}
            </Button>
          </div>
        </dialog>
      )}
    </AdminUIContext.Provider>
  );
};
