import { useState } from "react";
import Grid from "@/components/shared/Grid";
import Input from "@/components/shared/Input";
import Toggle from "@/components/shared/Toggle";

export default function SecurityTab({ setUnsaved }) {
  const [twoFA, setTwoFA] = useState(true);

  const [show, setShow] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  return (
    <div className="space-y-8">
      {/* ===== PASSWORD CARD ===== */}
      <div className="rounded-xl  bg-[var(--color-white)] p-6">
        <h3 className="text-base font-semibold text-[var(--color-black)] mb-1">
          Change Password
        </h3>
        <p className="text-sm text-[var(--color-black)] mb-5">
          Use a strong password to keep your account secure
        </p>

        <Grid>
          {/* Current Password */}
          <PasswordField
            label="Current Password"
            show={show.current}
            onToggle={() =>
              setShow({ ...show, current: !show.current })
            }
            onChange={() => setUnsaved(true)}
          />

          {/* New Password */}
          <PasswordField
            label="New Password"
            show={show.new}
            onToggle={() => setShow({ ...show, new: !show.new })}
            onChange={() => setUnsaved(true)}
          />

          {/* Confirm Password */}
          <PasswordField
            label="Confirm New Password"
            show={show.confirm}
            onToggle={() =>
              setShow({ ...show, confirm: !show.confirm })
            }
            onChange={() => setUnsaved(true)}
          />
        </Grid>
        <div className="flex justify-end pt-2">
          <button
            onClick={() => setUnsaved(false)}
            className="px-6 py-3 rounded-xl text-sm font-semibold
          bg-[var(--color-primary)] text-[var(--color-white)]
          hover:bg-[var(--color-primary-hover)] transition"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* ===== 2FA CARD ===== */}
      <div className="rounded-xl border border-[var(--color-gray)] bg-[var(--color-white)] p-6 flex items-start justify-between gap-4">
        <div>
          <h4 className="text-sm font-semibold text-[var(--color-black)]">
            Two-Factor Authentication
          </h4>
          <p className="text-xs text-[var(--color-black)] mt-1 max-w-sm">
            Require a verification code in addition to your password when signing in
          </p>
        </div>

        <Toggle
          label=""
          value={twoFA}
          onChange={() => {
            setTwoFA(!twoFA);
            setUnsaved(true);
          }}
        />
      </div>

      {/* ===== DANGER ZONE ===== */}
      <div className="rounded-2xl border border-[var(--color-error)]/40 bg-[var(--color-gray)] p-6">
        {/* Header */}


        {/* Action */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl   p-4">
          <div>
            <p className="text-sm font-medium text-[var(--color-error)]">
              Log out from all devices
            </p>
            <p className="text-xs text-[var(--color-privacy)] mt-1 max-w-sm">
              This will immediately sign you out from all active sessions including
              mobile and desktop.
            </p>
          </div>

          <button
            type="button"
            className="px-4 py-2 rounded-xl text-sm font-semibold
      text-[var(--color-white)] border border-[var(--color-error)]
     bg-[var(--color-error)]"
          >
            Log out
          </button>
        </div>
      </div>

    </div>
  );
}

/* ===== Reusable Password Field ===== */
function PasswordField({ label, show, onToggle, onChange }) {
  return (
    <div className="relative">
      <Input
        label={label}
        type={show ? "text" : "password"}
        onChange={onChange}
      />

      <button
        type="button"
        onClick={onToggle}
        className="absolute right-3 top-9 text-xs font-medium text-[var(--color-primary)] hover:underline"
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}
