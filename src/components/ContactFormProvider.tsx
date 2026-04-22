import { createContext, useContext, useState, ReactNode } from "react";
import ContactFormDialog from "@/components/ContactFormDialog";

const ContactFormContext = createContext<{ openContactForm: () => void }>({
  openContactForm: () => {},
});

export const useContactForm = () => useContext(ContactFormContext);

export const ContactFormProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);

  return (
    <ContactFormContext.Provider value={{ openContactForm: () => setOpen(true) }}>
      {children}
      <ContactFormDialog open={open} onOpenChange={setOpen} />
    </ContactFormContext.Provider>
  );
};
