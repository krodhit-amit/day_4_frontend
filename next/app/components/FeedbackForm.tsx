"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitFeedback } from "@/app/actions/feedbackActions";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-sm border border-black bg-black px-3 py-2 font-semibold text-white disabled:opacity-50"
    >
      {pending ? "Submitting..." : "Submit Feedback"}
    </button>
  );
}

export default function FeedbackForm() {
  const [state, formAction] = useActionState(submitFeedback, {
    success: false,
    message: "",
  });

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        NEXT JS FEEDBACK FORM

        {state?.success ? (
          <div className="p-4 border border-black text-center font-semibold text-lg">
            Feedback submitted successfully.
          </div>
        ) : (
          <form action={formAction} className="space-y-4 border border-black p-4">
            {state?.message && !state?.success && (
              <div className="p-2 border border-red-500 text-red-500 text-sm font-semibold">
                {state.message}
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                className="mt-1 w-full border border-black px-2 py-1 bg-white text-black outline-none focus:ring-1 focus:ring-black"
                placeholder="Enter full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold" htmlFor="employeeId">
                Employee ID
              </label>
              <input
                id="employeeId"
                name="employeeId"
                className="mt-1 w-full border border-black px-2 py-1 bg-white text-black outline-none focus:ring-1 focus:ring-black"
                placeholder="Enter employee ID"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold" htmlFor="feedback">
                Feedback
              </label>
              <textarea
                id="feedback"
                name="feedback"
                rows={4}
                className="mt-1 w-full border border-black px-2 py-1 bg-white text-black outline-none focus:ring-1 focus:ring-black"
                placeholder="Enter feedback"
                required
              />
            </div>

            <div>
              <SubmitButton />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
