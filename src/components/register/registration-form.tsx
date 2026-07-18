"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Plus, Trash2, CheckCircle2, Terminal, ArrowRight, Download, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { EVENT_CONFIG } from "@/lib/event-config";
import {
  registrationSchema,
  type RegistrationFormValues,
  experienceLevels,
  interestOptions,
  yearOptions,
} from "@/lib/validations/registration";
import { cn } from "@/lib/utils";

const steps = [
  { id: "personal", title: "Personal Info" },
  { id: "academic", title: "Academic Details" },
  { id: "team", title: "Team Setup" },
  { id: "interests", title: "Interests" },
  { id: "review", title: "Review" },
];

function PersonalInfo({ form }: { form: ReturnType<typeof useForm<RegistrationFormValues>> }) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="fullName">Full Name</Label>
        <Input id="fullName" {...form.register("fullName")} placeholder="Enter your full name" className="bg-background/50" />
        {form.formState.errors.fullName && (
          <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" {...form.register("email")} placeholder="you@example.com" className="bg-background/50" />
        {form.formState.errors.email && (
          <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" type="tel" {...form.register("phone")} placeholder="+91 98765 43210" className="bg-background/50" />
        {form.formState.errors.phone && (
          <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
        )}
      </div>
    </div>
  );
}

function AcademicInfo({ form }: { form: ReturnType<typeof useForm<RegistrationFormValues>> }) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="college">College</Label>
        <Input id="college" {...form.register("college")} placeholder="Your college name" className="bg-background/50" />
        {form.formState.errors.college && (
          <p className="text-xs text-destructive">{form.formState.errors.college.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="department">Department</Label>
        <Input id="department" {...form.register("department")} placeholder="e.g., CSE, IT, ECE" className="bg-background/50" />
        {form.formState.errors.department && (
          <p className="text-xs text-destructive">{form.formState.errors.department.message}</p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="year">Year</Label>
          <select
            id="year"
            {...form.register("year")}
            className="flex h-9 w-full rounded-lg border border-input bg-background/50 px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <option value="">Select year</option>
            {yearOptions.map((y) => (
              <option key={y.value} value={y.value}>{y.label}</option>
            ))}
          </select>
          {form.formState.errors.year && (
            <p className="text-xs text-destructive">{form.formState.errors.year.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="section">Section (Optional)</Label>
          <Input id="section" {...form.register("section")} placeholder="e.g., A" className="bg-background/50" />
        </div>
      </div>
    </div>
  );
}

function TeamSetup({ form }: { form: ReturnType<typeof useForm<RegistrationFormValues>> }) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "members",
  });
  const type = form.watch("participationType");

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>Participation Type</Label>
        <div className="grid grid-cols-2 gap-3">
          {(["solo", "team"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                form.setValue("participationType", t);
                if (t === "solo") {
                  form.setValue("teamName", undefined);
                  form.setValue("members", []);
                }
              }}
              className={cn(
                "rounded-xl border-2 p-4 text-center transition-all",
                type === t
                  ? "border-primary bg-primary/10"
                  : "border-border/40 hover:border-border/80"
              )}
            >
              <p className="font-heading font-semibold capitalize">{t}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {t === "solo" ? "Go it alone" : "2-4 members"}
              </p>
            </button>
          ))}
        </div>
        {form.formState.errors.participationType && (
          <p className="text-xs text-destructive">{form.formState.errors.participationType.message}</p>
        )}
      </div>

      {type === "team" && (
        <>
          <div className="space-y-2">
            <Label htmlFor="teamName">Team Name</Label>
            <Input id="teamName" {...form.register("teamName")} placeholder="Enter your team name" className="bg-background/50" />
            {form.formState.errors.teamName && (
              <p className="text-xs text-destructive">{form.formState.errors.teamName.message}</p>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Team Members (max 3)</Label>
              {fields.length < 3 && (
                <button
                  type="button"
                  onClick={() => append({ name: "", email: "", phone: "" })}
                  className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  <Plus className="h-3 w-3" /> Add Member
                </button>
              )}
            </div>
            {fields.map((field, index) => (
              <div key={field.id} className="rounded-xl border border-border/40 bg-background/30 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-muted-foreground">Member {index + 1}</span>
                  <button type="button" onClick={() => remove(index)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <Input {...form.register(`members.${index}.name`)} placeholder="Name" className="bg-background/50" />
                <Input {...form.register(`members.${index}.email`)} placeholder="Email" type="email" className="bg-background/50" />
                <Input {...form.register(`members.${index}.phone`)} placeholder="Phone" type="tel" className="bg-background/50" />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Interests({ form }: { form: ReturnType<typeof useForm<RegistrationFormValues>> }) {
  const selected = form.watch("areasOfInterest") || [];

  const toggle = (value: string) => {
    const current = form.getValues("areasOfInterest") || [];
    if (current.includes(value)) {
      form.setValue("areasOfInterest", current.filter((v) => v !== value), { shouldValidate: true });
    } else {
      form.setValue("areasOfInterest", [...current, value], { shouldValidate: true });
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>Experience Level</Label>
        <div className="grid grid-cols-3 gap-2">
          {experienceLevels.map((level) => (
            <button
              key={level.value}
              type="button"
              onClick={() => form.setValue("experienceLevel", level.value, { shouldValidate: true })}
              className={cn(
                "rounded-lg border p-3 text-center transition-all text-sm",
                form.watch("experienceLevel") === level.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border/40 hover:border-border/80"
              )}
            >
              {level.label}
            </button>
          ))}
        </div>
        {form.formState.errors.experienceLevel && (
          <p className="text-xs text-destructive">{form.formState.errors.experienceLevel.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Areas of Interest</Label>
        <div className="flex flex-wrap gap-2">
          {interestOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggle(opt.value)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-all",
                selected.includes(opt.value)
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border/40 text-muted-foreground hover:border-border/80"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {form.formState.errors.areasOfInterest && (
          <p className="text-xs text-destructive">{form.formState.errors.areasOfInterest.message}</p>
        )}
      </div>

      <div className="flex items-start gap-3 pt-2">
        <input
          type="checkbox"
          id="agreeToTerms"
          {...form.register("agreeToTerms")}
          className="mt-1 h-4 w-4 rounded border-border accent-primary"
        />
        <Label htmlFor="agreeToTerms" className="text-sm text-muted-foreground cursor-pointer">
          I agree to the event rules and terms of participation. I understand that my data will be used for registration purposes only.
        </Label>
      </div>
      {form.formState.errors.agreeToTerms && (
        <p className="text-xs text-destructive">{form.formState.errors.agreeToTerms.message}</p>
      )}
    </div>
  );
}

function Review({ form }: { form: ReturnType<typeof useForm<RegistrationFormValues>> }) {
  const data = form.watch();
  return (
    <div className="space-y-4">
      <h3 className="font-heading font-semibold text-lg">Review Your Application</h3>
      <div className="rounded-xl border border-border/40 divide-y divide-border/40">
        {[
          { label: "Name", value: data.fullName },
          { label: "Email", value: data.email },
          { label: "Phone", value: data.phone },
          { label: "College", value: data.college },
          { label: "Department", value: data.department },
          { label: "Year", value: yearOptions.find((y) => y.value === data.year)?.label },
          { label: "Type", value: data.participationType?.toUpperCase() },
          ...(data.teamName ? [{ label: "Team Name", value: data.teamName }] : []),
          { label: "Experience", value: data.experienceLevel },
          { label: "Interests", value: data.areasOfInterest?.join(", ") },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between px-5 py-3">
            <span className="text-sm text-muted-foreground">{item.label}</span>
            <span className="text-sm font-medium text-right max-w-[60%]">{item.value || "-"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SuccessScreen({ registrationId }: { registrationId: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-lg mx-auto text-center space-y-8 py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-10 w-10 text-green-400" />
        </div>
      </motion.div>

      <div className="space-y-2">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-heading text-2xl font-bold text-gradient"
        >
          ACCESS GRANTED
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground"
        >
          Your registration has been confirmed.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl border border-primary/20 bg-primary/5 p-6 space-y-3"
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Operator ID</span>
          <span className="font-mono text-primary font-semibold">{registrationId}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Status</span>
          <Badge variant="outline" className="border-green-500/30 text-green-400">CONFIRMED</Badge>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Date</span>
          <span>{EVENT_CONFIG.date}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Venue</span>
          <span>{EVENT_CONFIG.venue}</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col sm:flex-row gap-3 justify-center"
      >
        <Link href="/dashboard">
          <Button className="w-full sm:w-auto">
            Go to Dashboard
            <LayoutDashboard className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export function RegistrationForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [regId, setRegId] = useState("");

  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      college: "",
      department: "",
      year: "",
      section: "",
      participationType: "solo",
      teamName: "",
      members: [],
      experienceLevel: "beginner",
      areasOfInterest: [],
      agreeToTerms: false,
    },
  });

  const validateStep = async (stepIndex: number): Promise<boolean> => {
    let fields: (keyof RegistrationFormValues)[] = [];
    switch (stepIndex) {
      case 0:
        fields = ["fullName", "email", "phone"];
        break;
      case 1:
        fields = ["college", "department", "year"];
        break;
      case 2:
        fields = ["participationType", "teamName", "members"];
        break;
      case 3:
        fields = ["experienceLevel", "areasOfInterest", "agreeToTerms"];
        break;
    }
    const result = await form.trigger(fields);
    return result;
  };

  const nextStep = async () => {
    const valid = await validateStep(step);
    if (valid && step < steps.length - 1) {
      setStep((s) => s + 1);
    }
  };

  const prevStep = () => setStep((s) => Math.max(0, s - 1));

  const onSubmit = async () => {
    const valid = await form.trigger();
    if (!valid) return;

    const data = form.getValues();
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setRegId(result.registrationId);
        localStorage.setItem("cipher_registration_id", result.registrationId);
        setSubmitted(true);
        toast.success("Registration successful!");
      } else {
        toast.error(result.message || "Registration failed. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center px-4">
        <SuccessScreen registrationId={regId} />
      </div>
    );
  }

  const currentStep = steps[step];

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-start justify-center px-4">
      <div className="w-full max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <p className="font-mono text-xs text-primary tracking-[0.2em] uppercase mb-2">Registration</p>
          <h1 className="font-heading text-3xl font-bold">Join the Mission</h1>
          <p className="text-muted-foreground text-sm mt-2">
            Complete your operator profile to register for {EVENT_CONFIG.shortName}.
          </p>
        </motion.div>

        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all border-2",
                  i < step
                    ? "bg-primary border-primary text-white"
                    : i === step
                    ? "border-primary text-primary"
                    : "border-border text-muted-foreground"
                )}
              >
                {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </div>
              {i < steps.length - 1 && (
                <div className={cn("w-12 sm:w-20 h-0.5 mx-1", i < step ? "bg-primary" : "bg-border")} />
              )}
            </div>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="rounded-2xl border border-border/40 bg-surface/50 backdrop-blur-xl p-6 sm:p-8">
            <h2 className="font-heading font-semibold text-lg mb-6">{currentStep.title}</h2>
            {step === 0 && <PersonalInfo form={form} />}
            {step === 1 && <AcademicInfo form={form} />}
            {step === 2 && <TeamSetup form={form} />}
            {step === 3 && <Interests form={form} />}
            {step === 4 && <Review form={form} />}
          </div>
        </motion.div>

        <div className="flex items-center justify-between mt-6">
          <Button
            variant="ghost"
            onClick={prevStep}
            disabled={step === 0}
            className="text-muted-foreground"
          >
            <ChevronLeft className="mr-1 h-4 w-4" /> Back
          </Button>
          {step < steps.length - 1 ? (
            <Button onClick={nextStep}>
              Next <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={onSubmit} disabled={form.formState.isSubmitting} className="bg-primary hover:bg-primary/90">
              {form.formState.isSubmitting ? "Submitting..." : "Submit Registration"}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
