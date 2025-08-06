
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MailWarning } from "lucide-react";

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendVerification: () => void;
  email: string;
}

export function VerificationModal({ isOpen, onClose, onSendVerification, email }: VerificationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="bg-yellow-100 p-3 rounded-full">
              <MailWarning className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <DialogTitle className="text-center text-xl font-bold">Verify Your Email</DialogTitle>
          <DialogDescription className="text-center">
            To ensure your account is secure, please verify your email address before placing an order.
            A verification link will be sent to <strong>{email}</strong>.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col gap-2 sm:flex-row">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={() => {
            onSendVerification();
            onClose();
          }}>Send Verification Link</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
