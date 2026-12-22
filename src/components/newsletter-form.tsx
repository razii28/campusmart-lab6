"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

type State = { message?: string; error?: string };

async function subscribe(_prev: State, formData: FormData): Promise<State> {
  await new Promise((r) => setTimeout(r, 1000));
  const email = String(formData.get("email") ?? "");
  if (!email.endsWith(".edu.pk")) {
    return { error: "Please use your university email (.edu.pk)." };
  }
  return { message: `Subscribed ${email} to weekly deals!` };
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="rounded-md bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
    >
      {pending ? "Subscribing..." : "Subscribe"}
    </button>
  );
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribe, {});

  return (
    <form
      action={formAction}
      className="flex flex-col gap-2 sm:flex-row sm:items-start"
    >
      <div>
        <label htmlFor="newsletter-email" className="sr-only">
          Email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="you@umt.edu.pk"
          className="rounded-md border px-3 py-2"
        />
        {state.error && (
          <p role="alert" className="text-sm text-red-600">
            {state.error}
          </p>
        )}
        {state.message && (
          <p className="text-sm text-green-700">{state.message}</p>
        )}
      </div>
      <SubmitButton />
    </form>
  );
}