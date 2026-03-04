import { useState } from "react";
import Grid from "@/components/shared/Grid";
import Input from "@/components/shared/Input";

export default function ProfileTab({ setUnsaved }) {
  const [image, setImage] = useState(null);

  return (
    <div className="space-y-8">
      {/* ===== MAIN LAYOUT ===== */}
      <div className="flex flex-col lg:flex-row gap-8">
      
        <div className="w-full lg:w-64 shrink-0">
          <div className="rounded-2xl  p-6 flex flex-col items-center text-center">
            {/* Avatar */}
            <div className="relative group">
              <div className="h-20 w-20 rounded-full overflow-hidden border border-[var(--color-primary)] bg-[var(--color-white)] flex items-center justify-center">
                {image ? (
                  <img
                    src={image}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-semibold text-[var(--color-primary)]">
                    T
                  </span>
                )}
              </div>

              {/* Hover Overlay */}
              <label className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center text-xs text-white opacity-0 group-hover:opacity-100 cursor-pointer transition">
                Change
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => {
                    setImage(URL.createObjectURL(e.target.files[0]));
                    setUnsaved(true);
                  }}
                />
              </label>
            </div>

            <p className="mt-4 text-sm font-medium text-[var(--color-black)]">
              Profile Photo
            </p>
          

            {/* Completion */}
            <div className="mt-4 w-full">
              <div className="h-2 w-full bg-[var(--color-white)] rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-[var(--color-primary)]" />
              </div>
              <p className="text-xs text-[var(--color-black)] mt-1">
                Profile 75% complete
              </p>
            </div>
          </div>
        </div>

        {/* ===== RIGHT : PROFILE DETAILS ===== */}
        <div className="flex-1 space-y-8">
          {/* Personal Details */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-black)] mb-4">
              Personal Details
            </h4>

            <Grid>
              <Input
                label="Full Name"
                placeholder="John Doe"
                onChange={() => setUnsaved(true)}
              />
              <Input
                label="Username"
                placeholder="john_doe"
                onChange={() => setUnsaved(true)}
              />
              <Input label="Date of Birth" type="date" />
            </Grid>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-black)] mb-4">
              Contact Information
            </h4>

            <Grid>
              <Input label="Email Address" placeholder="john@email.com" />
              <Input label="Phone Number" placeholder="+91 98765 43210" />
              <Input
                label="Address"
                placeholder="Street, City, Country"
                className="sm:col-span-2"
              />
            </Grid>
          </div>
        </div>
      </div>
    </div>
  );
}
