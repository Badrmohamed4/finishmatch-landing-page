"use client";

import { FormEvent, forwardRef, useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { validateApplicationForm } from "@/lib/validation";
import type { ApplicationFormValues, ApplicationRecord, ServiceOption, UploadedFileMeta } from "@/types";
import Button from "@/components/ui/Button";
import FormField, { inputBaseClass, fieldBorderClass } from "@/components/ui/FormField";
import ServiceCheckboxGroup from "@/components/ui/ServiceCheckboxGroup";
import FileUpload from "@/components/ui/FileUpload";
import ScrollReveal from "@/components/ui/ScrollReveal";

const INITIAL_VALUES: ApplicationFormValues = {
  companyName: "",
  ownerName: "",
  phone: "",
  email: "",
  city: "",
  yearsOfExperience: "",
  companyDescription: "",
  services: [],
  portfolioLink: "",
  instagram: "",
  facebook: "",
  website: "",
  additionalNotes: "",
  confirmAccuracy: false,
};

type SubmitState = "idle" | "submitting" | "success" | "error";

const ApplicationForm = forwardRef<HTMLElement>((_, forwardedRef) => {
  const [values, setValues] = useState<ApplicationFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitState>("idle");
  const [submitErrorMessage, setSubmitErrorMessage] = useState("");

  function update<K extends keyof ApplicationFormValues>(key: K, value: ApplicationFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function toggleService(service: ServiceOption) {
    setValues((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const validationErrors = validateApplicationForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      // Scroll to the first invalid field for a smoother mobile UX.
      const firstKey = Object.keys(validationErrors)[0];
      document.getElementById(firstKey)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (fileError) return;

    setStatus("submitting");
    setSubmitErrorMessage("");

    try {
      // 1. Upload portfolio files to Firebase Storage (if any) under a unique folder.
      const submissionId = crypto.randomUUID();
      const uploadedFiles: UploadedFileMeta[] = [];

      for (const file of files) {
        const storagePath = `applications/${submissionId}/${file.name}`;
        const storageRef = ref(storage, storagePath);
        const snapshot = await uploadBytes(storageRef, file);
        const url = await getDownloadURL(snapshot.ref);
        uploadedFiles.push({ name: file.name, url, size: file.size, type: file.type });
      }

      // 2. Write the structured application record to Firestore.
      const record: ApplicationRecord = {
        companyInformation: {
          companyName: values.companyName.trim(),
          city: values.city.trim(),
          yearsOfExperience: values.yearsOfExperience.trim(),
          companyDescription: values.companyDescription.trim(),
        },
        ownerInformation: {
          ownerName: values.ownerName.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
        },
        services: values.services,
        links: {
          portfolioLink: values.portfolioLink.trim(),
          instagram: values.instagram.trim(),
          facebook: values.facebook.trim(),
          website: values.website.trim(),
        },
        additionalNotes: values.additionalNotes.trim(),
        uploadedFiles,
        submissionDate: new Date().toISOString(),
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "applications"), record);

      setStatus("success");
    } catch (err) {
      console.error("Application submission failed:", err);
      setStatus("error");
      setSubmitErrorMessage(
        "Something went wrong while submitting your application. Please check your connection and try again."
      );
    }
  }

  if (status === "success") {
    return (
      <section id="apply" ref={forwardedRef} className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-lg rounded-3xl bg-surface px-6 py-14 text-center sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path d="M7 13.5 11 17.5l8-9" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="mt-6 font-display text-2xl font-bold text-ink">Application received</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-light">
            Thank you! Your application has been received successfully. Our team
            will review it and contact you if your company is selected for
            early onboarding.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" ref={forwardedRef} className="bg-white px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <ScrollReveal className="text-center">
          <h2 className="font-display text-[28px] font-extrabold tracking-tight text-ink sm:text-4xl">
            Apply to Join
          </h2>
          <p className="mt-3 text-[15px] text-ink-light">
            Takes about 5 minutes. Fields marked * are required.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 flex flex-col gap-8 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-soft sm:p-10"
          >
            {/* --- Company & owner information --- */}
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Company Name" htmlFor="companyName" required error={errors.companyName}>
                <input
                  id="companyName"
                  type="text"
                  value={values.companyName}
                  onChange={(e) => update("companyName", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass(errors.companyName)}`}
                  placeholder="e.g. Cairo Finishing Co."
                />
              </FormField>

              <FormField label="Owner Full Name" htmlFor="ownerName" required error={errors.ownerName}>
                <input
                  id="ownerName"
                  type="text"
                  value={values.ownerName}
                  onChange={(e) => update("ownerName", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass(errors.ownerName)}`}
                  placeholder="Full name"
                />
              </FormField>

              <FormField label="Phone Number" htmlFor="phone" required error={errors.phone}>
                <input
                  id="phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass(errors.phone)}`}
                  placeholder="+20 10 000 0000"
                />
              </FormField>

              <FormField label="Email Address" htmlFor="email" required error={errors.email}>
                <input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass(errors.email)}`}
                  placeholder="you@company.com"
                />
              </FormField>

              <FormField label="Company City" htmlFor="city" required error={errors.city}>
                <input
                  id="city"
                  type="text"
                  value={values.city}
                  onChange={(e) => update("city", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass(errors.city)}`}
                  placeholder="e.g. Cairo, Giza..."
                />
              </FormField>

              <FormField label="Years of Experience" htmlFor="yearsOfExperience" required error={errors.yearsOfExperience}>
                <input
                  id="yearsOfExperience"
                  type="number"
                  min={0}
                  value={values.yearsOfExperience}
                  onChange={(e) => update("yearsOfExperience", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass(errors.yearsOfExperience)}`}
                  placeholder="e.g. 5"
                />
              </FormField>
            </div>

            <FormField
              label="Company Description"
              htmlFor="companyDescription"
              required
              error={errors.companyDescription}
              hint="Tell us about your company, specialties, and notable projects."
            >
              <textarea
                id="companyDescription"
                rows={4}
                value={values.companyDescription}
                onChange={(e) => update("companyDescription", e.target.value)}
                className={`${inputBaseClass} resize-none ${fieldBorderClass(errors.companyDescription)}`}
                placeholder="A few sentences about your company..."
              />
            </FormField>

            {/* --- Services --- */}
            <FormField label="Services Provided" htmlFor="services">
              <ServiceCheckboxGroup selected={values.services} onToggle={toggleService} />
            </FormField>

            {/* --- Portfolio --- */}
            <FormField label="Portfolio" htmlFor="portfolioFiles" hint="Images, PDF, or ZIP — up to 50 MB per file.">
              <FileUpload files={files} onChange={setFiles} error={fileError} setError={setFileError} />
            </FormField>

            <FormField label="Portfolio Website or Google Drive Link" htmlFor="portfolioLink">
              <input
                id="portfolioLink"
                type="url"
                value={values.portfolioLink}
                onChange={(e) => update("portfolioLink", e.target.value)}
                className={`${inputBaseClass} ${fieldBorderClass()}`}
                placeholder="https://..."
              />
            </FormField>

            {/* --- Social media --- */}
            <div className="grid gap-5 sm:grid-cols-3">
              <FormField label="Instagram" htmlFor="instagram">
                <input
                  id="instagram"
                  type="text"
                  value={values.instagram}
                  onChange={(e) => update("instagram", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass()}`}
                  placeholder="@yourcompany"
                />
              </FormField>
              <FormField label="Facebook" htmlFor="facebook">
                <input
                  id="facebook"
                  type="text"
                  value={values.facebook}
                  onChange={(e) => update("facebook", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass()}`}
                  placeholder="facebook.com/..."
                />
              </FormField>
              <FormField label="Website" htmlFor="website">
                <input
                  id="website"
                  type="text"
                  value={values.website}
                  onChange={(e) => update("website", e.target.value)}
                  className={`${inputBaseClass} ${fieldBorderClass()}`}
                  placeholder="yourcompany.com"
                />
              </FormField>
            </div>

            <FormField label="Additional Notes" htmlFor="additionalNotes">
              <textarea
                id="additionalNotes"
                rows={3}
                value={values.additionalNotes}
                onChange={(e) => update("additionalNotes", e.target.value)}
                className={`${inputBaseClass} resize-none ${fieldBorderClass()}`}
                placeholder="Anything else you'd like us to know?"
              />
            </FormField>

            {/* --- Confirmation --- */}
            <div>
              <label htmlFor="confirmAccuracy" className="flex cursor-pointer items-start gap-3 text-sm text-ink">
                <input
                  id="confirmAccuracy"
                  type="checkbox"
                  checked={values.confirmAccuracy}
                  onChange={(e) => update("confirmAccuracy", e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded accent-primary"
                />
                I confirm that all submitted information is correct.
              </label>
              {errors.confirmAccuracy && (
                <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                  {errors.confirmAccuracy}
                </p>
              )}
            </div>

            {status === "error" && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600" role="alert">
                {submitErrorMessage}
              </p>
            )}

            <Button type="submit" fullWidth disabled={status === "submitting"}>
              {status === "submitting" ? "Submitting..." : "Submit Application"}
            </Button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
});

ApplicationForm.displayName = "ApplicationForm";

export default ApplicationForm;
