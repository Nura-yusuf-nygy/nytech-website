'use client';

import { useState } from 'react';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-[var(--brand-600)] text-white rounded-full p-4 shadow-lg hover:bg-[var(--brand-500)] transition-colors z-40 flex items-center gap-2"
        aria-label="Open live chat"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <span className="hidden md:inline">Chat with us</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-xl shadow-2xl border border-[var(--border)] z-40 flex flex-col">
          {/* Chat Header */}
          <div className="bg-[var(--brand-600)] text-white p-4 rounded-t-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
              <h3 className="font-semibold">NYTECH Support</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200"
              aria-label="Close chat"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-80">
            <div className="flex items-start gap-2">
              <div className="h-8 w-8 rounded-full bg-[var(--brand-500)] flex items-center justify-center text-white text-sm font-bold">
                N
              </div>
              <div className="bg-gray-100 rounded-lg p-3 text-sm">
                <p>Hi there! 👋 Welcome to NYTECH. How can we help you today?</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-xs text-[var(--muted)] font-semibold mb-2">Quick Links:</p>
              <button
                onClick={() => window.location.href = '#services'}
                className="block w-full text-left p-3 rounded-lg border border-[var(--border)] hover:bg-[var(--brand-50)] transition-colors text-sm"
              >
                📋 View Our Services
              </button>
              <button
                onClick={() => window.location.href = '#contact'}
                className="block w-full text-left p-3 rounded-lg border border-[var(--border)] hover:bg-[var(--brand-50)] transition-colors text-sm"
              >
                💬 Get a Quote
              </button>
              <button
                onClick={() => window.location.href = 'mailto:nytechaisoftware@gmail.com'}
                className="block w-full text-left p-3 rounded-lg border border-[var(--border)] hover:bg-[var(--brand-50)] transition-colors text-sm"
              >
                ✉️ Email Us
              </button>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-[var(--border)]">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 rounded-lg border border-[var(--border)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand-600)]"
                readOnly
              />
              <button
                onClick={() => window.location.href = 'mailto:nytechaisoftware@gmail.com?subject=Live Chat Inquiry'}
                className="bg-[var(--brand-600)] text-white p-2 rounded-lg hover:bg-[var(--brand-500)] transition-colors"
                aria-label="Send message"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-[var(--muted)] mt-2 text-center">
              Responses typically within 1 business day
            </p>
          </div>
        </div>
      )}
    </>
  );
}

