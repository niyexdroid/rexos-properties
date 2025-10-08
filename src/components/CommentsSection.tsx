"use client";
import { useEffect, useState } from "react";

interface CommentRec {
  id: string;
  name: string;
  email?: string;
  message: string;
  createdAt: string;
}

export default function CommentsSection() {
  const [comments, setComments] = useState<CommentRec[]>([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/comments", { cache: "no-store" });
    if (res.ok) setComments(await res.json());
  };
  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError("Name and comment required");
      return;
    }
    setError(null);
    setSubmitting(true);
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSubmitting(false);
    if (res.ok) {
      const created: CommentRec = await res.json();
      setComments((c) => [created, ...c]);
      setForm({ name: "", email: "", message: "" });
    } else setError("Failed to post comment");
  };

  return (
    <section className="py-20 bg-[#1A3763] text-white" id="comments">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Share Your Experience</h2>
          <p className="text-white/70 text-sm max-w-2xl mx-auto leading-relaxed">
            We&apos;d love to hear from our clients! Share your thoughts,
            experiences, or feedback about our properties and services.
          </p>
        </div>
        <form
          onSubmit={submit}
          className="grid grid-cols-1 gap-6 mb-16 md:grid-cols-2"
          noValidate
        >
          <div className="space-y-2">
            <label className="text-sm" htmlFor="cName">
              Full name
            </label>
            <input
              id="cName"
              className="bg-transparent border border-white/40 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-white/50"
              placeholder="Enter full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm" htmlFor="cEmail">
              Email (Optional)
            </label>
            <input
              id="cEmail"
              type="email"
              className="bg-transparent border border-white/40 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-white/50"
              placeholder="Example@gmail.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm" htmlFor="cMsg">
              Your Comment
            </label>
            <textarea
              id="cMsg"
              className="bg-transparent border border-white/40 rounded px-3 py-2 w-full h-40 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
              placeholder="Tell us about your experience with Rexos Properties..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button
              disabled={submitting}
              className="border border-white px-6 py-2 rounded hover:bg-white hover:text-[#1A3763] transition disabled:opacity-50"
            >
              {submitting ? "Posting..." : "Post Comment"}
            </button>
          </div>
          {error && (
            <p className="md:col-span-2 text-sm text-red-300">{error}</p>
          )}
        </form>

        <h3 className="text-2xl font-semibold mb-6">Client Comments</h3>
        <div className="space-y-4">
          {comments.length === 0 && (
            <p className="text-white/70 text-sm">
              No comments yet. Be the first!
            </p>
          )}
          {comments.map((c) => (
            <div
              key={c.id}
              className="bg-white/5 border border-white/10 rounded p-5 text-sm leading-relaxed"
            >
              <p className="mb-3 whitespace-pre-line">{c.message}</p>
              <div className="flex justify-between text-xs text-white/70">
                <span className="font-medium">{c.name}</span>
                <span>
                  {new Date(c.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
