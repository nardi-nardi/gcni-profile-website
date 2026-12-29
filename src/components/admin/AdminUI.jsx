import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AdminUIContext } from './useAdminUI';
import { Button, Toast } from './ui';

export const AdminUIProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const [question, setQuestion] = useState(null);
  const dialogRef = useRef(null);

  const notify = useCallback((text, error = false) => setToast({ text, error }), []);
  const closeToast = useCallback(() => setToast(null), []);
  const confirm = useCallback(
    (options) => new Promise((resolve) => setQuestion({ ...options, resolve })),
    []
  );

  useEffect(() => {
    if (question) dialogRef.current?.showModal();
  }, [question]);

  const answer = (value) => {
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
          className="admin-dialog m-auto w-[calc(100%-2rem)] max-w-md rounded bg-white p-6 font-admin text-gray-900"
        >
          <h2 id="confirm-title" className="text-lg font-bold">{question.title}</h2>
          {question.body && <p className="mt-2 break-words text-gray-700">{question.body}</p>}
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
