"use client";

import { triggerTestError } from "./actions";

export function TestErrorButtons() {
  return (
    <section className="bg-yellow-50 border border-yellow-300 p-4 rounded-xl space-y-3">
      <h2 className="text-sm font-semibold text-yellow-900">
        Sentry / GlitchTip test
      </h2>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => triggerTestError()}
          className="text-xs bg-yellow-200 hover:bg-yellow-300 text-yellow-900 px-3 py-1 rounded"
        >
          Throw on server
        </button>
        <button
          type="button"
          onClick={() => {
            throw new Error("Sentry test error from client");
          }}
          className="text-xs bg-yellow-200 hover:bg-yellow-300 text-yellow-900 px-3 py-1 rounded"
        >
          Throw on client
        </button>
      </div>
    </section>
  );
}
