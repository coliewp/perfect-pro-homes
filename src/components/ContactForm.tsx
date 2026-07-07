"use client";

import { useState } from "react";
import { Send, CheckCircle2, Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 sm:p-8">
      <div className="border-b border-slate-200 pb-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
          Contact Us & Get a Free Quote
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Have a project in mind? Fill out the form below or call{" "}
          <a href="tel:+17742042528" className="font-bold text-orange-600 hover:underline">
            774-204-2528
          </a>
          .
        </p>
      </div>

      {submitted ? (
        <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-6 text-center my-6">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-emerald-900">Thank You!</h3>
          <p className="text-sm text-emerald-800 mt-2">
            Your request has been received. David&apos;s team will contact you shortly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 px-6 py-2 bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded hover:bg-emerald-700 transition"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="John Smith"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="john@example.com"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="(774) 204-2528"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                City / Address
              </label>
              <input
                type="text"
                name="address"
                placeholder="Newton, Boston, Waltham, etc."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Service Needed
            </label>
            <select
              name="serviceRequested"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none bg-white"
            >
              <option value="Demolition / Trash Removal">Demolition / Trash Removal</option>
              <option value="Drywall and Painting">Drywall and Painting</option>
              <option value="Floor Work">Floor Work</option>
              <option value="Carpentry Solutions">Carpentry Solutions</option>
              <option value="General Home Repair">General Home Repair</option>
              <option value="Other / Free Estimate">Other / Free Estimate</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Project Details <span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Describe your project, timeline, or questions..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm uppercase tracking-wider rounded shadow flex items-center justify-center gap-2 transition"
          >
            <Send className="w-4 h-4" />
            <span>Send Request</span>
          </button>
        </form>
      )}

      <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
        <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-orange-500 flex-shrink-0" /><span>Call or Text: 774-204-2528</span></div>
        <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" /><span>445 Washington St, Newton, MA</span></div>
        <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-orange-500 flex-shrink-0" /><span>hello@davehandyrepairs.com</span></div>
      </div>
    </div>
  );
}
