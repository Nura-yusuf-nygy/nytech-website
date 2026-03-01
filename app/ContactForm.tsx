'use client';

import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simple email link approach for now (can be enhanced with API later)
      const mailtoLink = `mailto:nytechaisoftware@gmail.com?subject=Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}\n\nFrom: ${encodeURIComponent(formData.email)}`;
      window.location.href = mailtoLink;
      
      // Simulate success
      setTimeout(() => {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitting(false);
      }, 500);
    } catch (error) {
      setSubmitStatus('error');
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-white text-black p-6 space-y-3">
      <div>
        <label className="text-sm font-medium">Name</label>
        <input
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 focus:border-[var(--brand-600)] focus:outline-none"
          placeholder="Your name"
        />
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 focus:border-[var(--brand-600)] focus:outline-none"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label className="text-sm font-medium">Message</label>
        <textarea
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
          className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 focus:border-[var(--brand-600)] focus:outline-none"
          rows={4}
          placeholder="What would you like us to build for you?"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Message Sent!' : 'Send message'}
      </button>
      {submitStatus === 'success' && (
        <p className="text-xs text-green-600 text-center">
          ✓ Your email client will open. Please click send to complete.
        </p>
      )}
      {submitStatus === 'error' && (
        <p className="text-xs text-red-600 text-center">
          ✗ Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}

