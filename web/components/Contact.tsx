import { contact } from '@/lib/data';
import { Mail } from 'lucide-react';

export function Contact() {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold tracking-tight">Let?s build something great</h3>
      <p className="mt-2 text-sm text-muted">
        I?m open to full?time roles, freelance work, and consulting. Email me and I?ll reply within 24 hours.
      </p>
      <div className="mt-6">
        <a href={`mailto:${contact.email}`} className="btn-primary">
          <Mail size={16} />
          {contact.email}
        </a>
      </div>
    </div>
  );
}
