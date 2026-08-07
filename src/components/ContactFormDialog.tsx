import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

// Paste your Google Apps Script web-app URL here (see GOOGLE_SHEETS_SETUP.md)
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz5TiD260NqQe4aXcRZ5dOlRnv_4CbVfeEbjAllhfbT1M9CkUw-_2fL8Zj_oab1wLW7/exec";

interface ContactFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ContactFormDialog = ({ open, onOpenChange }: ContactFormDialogProps) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim() || !phone.trim()) {
      toast({ title: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    if (!GOOGLE_SCRIPT_URL) {
      toast({
        title: "Form is not connected yet.",
        description: "Add your Google Apps Script URL in ContactFormDialog.tsx.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ firstName, lastName, phone, email, message }),
      });
    } catch (err) {
      setSubmitting(false);
      console.error("Lead submit failed:", err);
      toast({
        title: "Something went wrong.",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(false);

    toast({ title: "Thank you!", description: "Our team will reach out shortly." });
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setMessage("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Learn More</DialogTitle>
          <DialogDescription className="text-xs">
            This site aligns with two major City of Chicago grant programs applicable to qualifying commercial developments. Both programs evaluate project feasibility based on estimated construction costs and developer capacity. Grant amounts typically range from $50K–$250K depending on project scope, timeline, and community impact.
          </DialogDescription>
          <DialogDescription className="text-xs">
            Grants range from $250,000 to $5M. CDG Medium caps @ $5M.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                maxLength={100}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                maxLength={100}
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(312) 555-0100"
              maxLength={20}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email (optional)</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              maxLength={255}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="message">Message (optional)</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your concept or questions…"
              maxLength={2000}
              rows={4}
            />
          </div>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Sending…" : "Submit"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ContactFormDialog;
