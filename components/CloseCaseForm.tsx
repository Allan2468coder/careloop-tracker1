"use client";

import { useActionState } from "react";
import { closeCase } from "@/lib/actions/cases";
import type { CaseFormState } from "@/lib/case-schemas";

const initialState: CaseFormState = { message: null, errors: {} };

export default function CloseCaseForm({ caseId }: { caseId: string }) {
  const action = closeCase.bind(null, caseId);
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form
      action={formAction}
      className="mt-8 space-y-3 rounded-lg border border-[#8B3A2A]/30 bg-white p-6"
    >
      <h2 className="text-lg font-semibold text-[#1F2933]">
        Soft-delete case (close)
      </h2>
      <p className="text-sm text-[#6B7280]">
        Closing keeps the case in the database for audit history and marks it
        closed. This is the intentional Delete for the Case model.
      </p>
      <div>
        <label
          htmlFor="closureNote"
          className="mb-2 block text-sm font-medium text-[#1F2933]"
        >
          Closure note
        </label>
        <textarea
          id="closureNote"
          name="closureNote"
          required
          minLength={10}
          rows={3}
          aria-describedby="closureNote-error"
          className="block w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-[#0F6B6B] focus:ring-2"
          placeholder="Why this care loop is being closed (min 10 characters)"
        />
        <div id="closureNote-error" aria-live="polite" aria-atomic="true">
          {state.errors?.closureNote?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>
      {state.message ? (
        <p className="text-sm text-red-600" role="alert">
          {state.message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-[#8B3A2A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7A3224] disabled:opacity-60"
      >
        {isPending ? "Closing..." : "Close case"}
      </button>
    </form>
  );
}
