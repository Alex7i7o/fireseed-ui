/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useRef, useEffect } from 'react';
import { Modal } from '../Modal';
import { Button } from '../Button';
import { FeedbackButton, type FeedbackButtonStatus } from '../FeedbackButton';
import { haptics } from '../../utils/haptics';

export interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<unknown> | void;
  title?: string;
  message: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  loadingText?: React.ReactNode;
  successText?: React.ReactNode;
  isDestructive?: boolean;
  enableHaptics?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const SUCCESS_CLOSE_DELAY_MS = 450;

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = '¿Confirmar acción?',
  message,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  loadingText,
  successText,
  isDestructive = false,
  enableHaptics = true,
  className,
  children
}: ConfirmModalProps) {
  const [confirmStatus, setConfirmStatus] = useState<FeedbackButtonStatus>('idle');
  const closeTimerRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);
  const isOpenRef = useRef(isOpen);

  useEffect(() => {
    isOpenRef.current = isOpen;
    if (!isOpen && closeTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (closeTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen && enableHaptics) {
      if (isDestructive) {
        haptics.warning();
      } else {
        haptics.light();
      }
    }
  }, [isOpen, isDestructive, enableHaptics]);

  const effectiveStatus: FeedbackButtonStatus = isOpen ? confirmStatus : 'idle';
  const isProcessing = effectiveStatus !== 'idle';

  const handleSafeClose = () => {
    if (isProcessing) return;
    onClose();
  };

  const handleConfirm = async () => {
    if (isProcessing) return;
    setConfirmStatus('loading');
    try {
      const result = onConfirm();
      if (result instanceof Promise) {
        await result;
      }
      if (!isMountedRef.current || !isOpenRef.current) {
        if (isMountedRef.current) {
          setConfirmStatus('idle');
        }
        return;
      }

      setConfirmStatus('success');
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      closeTimerRef.current = window.setTimeout(() => {
        closeTimerRef.current = null;
        if (isMountedRef.current) {
          setConfirmStatus('idle');
          onClose();
        }
      }, SUCCESS_CLOSE_DELAY_MS);
    } catch {
      if (enableHaptics) {
        haptics.error();
      }
      if (isMountedRef.current) {
        setConfirmStatus('idle');
      }
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleSafeClose}
      title={title}
      role="alertdialog"
      closeOnBackdropClick={!isProcessing}
      showCloseButton={!isProcessing}
      className={className}
    >
      <div className="space-y-5">
        <div className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
          {message}
        </div>
        {children}
        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 pt-3 border-t border-border">
          <Button
            variant="outline"
            enableHaptics={enableHaptics}
            disabled={isProcessing}
            className="w-full sm:w-auto min-h-[44px]"
            onClick={handleSafeClose}
          >
            {cancelText}
          </Button>
          <FeedbackButton
            variant={isDestructive ? 'destructive' : 'solid'}
            enableHaptics={enableHaptics}
            className="w-full sm:w-auto min-h-[44px]"
            initialText={confirmText}
            loadingText={loadingText}
            successText={successText}
            status={effectiveStatus}
            onClick={handleConfirm}
          />
        </div>
      </div>
    </Modal>
  );
}
