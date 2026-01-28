import React, { useMemo, useState } from "react";

export default function ContactFormApp() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const isEmpty = useMemo(() => {
    const n = form.name.trim();
    const e = form.email.trim();
    const m = form.message.trim();
    return !n || !e || !m;
  }, [form]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  }

  function onSubmit(e) {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError("All fields are required.");
      setSubmitted(null);
      return;
    }

    setSubmitted({ name, email, message });
    setError("");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 p-6 md:p-10">
      <div className="mx-auto w-full max-w-2xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900">Contact Form</h1>
          <p className="mt-1 text-sm text-slate-600">
            Enter your information and submit to see it displayed below.
          </p>
        </header>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-800">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={onChange}
                placeholder="John Doe"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-800">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="john@example.com"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-800"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange}
                placeholder="Hello there!"
                className="mt-1 w-full resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
              />
            </div>

            {error ? (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
              >
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={false}
            >
              Submit
            </button>

            <p className="text-xs text-slate-500">
              Validation: all fields are required.
            </p>
          </form>
        </div>

        {submitted ? (
          <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-lg font-semibold text-slate-900">Submitted Information</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                <dt className="text-slate-600">Name</dt>
                <dd className="mt-1 font-medium text-slate-900">{submitted.name}</dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                <dt className="text-slate-600">Email</dt>
                <dd className="mt-1 font-medium text-slate-900">{submitted.email}</dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                <dt className="text-slate-600">Message</dt>
                <dd className="mt-1 whitespace-pre-wrap font-medium text-slate-900">
                  {submitted.message}
                </dd>
              </div>
            </dl>
          </section>
        ) : null}

        {!submitted && !error ? (
          <p className="mt-6 text-center text-sm text-slate-500">
            Fill out the form and click Submit to display your message.
          </p>
        ) : null}
      </div>
    </div>
  );
}
