// src/app/contact/page.tsx

import ContactForm from '@/components/main/ContactForm';
import FAQSection from '@/components/main/FAQSection';

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <ContactForm />
      <FAQSection />
    </main>
  );
}