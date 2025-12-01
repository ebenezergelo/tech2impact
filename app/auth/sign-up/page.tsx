"use client";

import type React from "react";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  race: string;
  city: string;
  province: string;
  employmentStatus: string;
  income: string;
  riskScore: number;
  investmentGoal: string;
  timeHorizon: string;
};

export default function SignUpPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auth State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Profile State
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    dateOfBirth: "",
    race: "",
    city: "",
    province: "",
    employmentStatus: "",
    income: "",
    riskScore: 50,
    investmentGoal: "",
    timeHorizon: "",
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleInputChange = (field: keyof FormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateStep = () => {
    setError(null);
    if (step === 1) {
      if (!email) {
        setError("Email is required");
        return false;
      }
      if (!password) {
        setError("Password is required");
        return false;
      }
      if (!confirmPassword) {
        setError("Please confirm your password");
        return false;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return false;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return false;
      }
    }
    if (step === 2) {
      if (!formData.firstName) {
        setError("First name is required");
        return false;
      }
      if (!formData.lastName) {
        setError("Last name is required");
        return false;
      }
      if (!formData.dateOfBirth) {
        setError("Date of birth is required");
        return false;
      }
    }
    if (step === 3) {
      if (!formData.income) {
        setError("Please enter your income");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSignUp = async () => {
    if (!validateStep()) return;

    setIsLoading(true);
    setError(null);
    const supabase = createClient();

    try {
      console.log("Starting sign up process...");
      // 1. Sign Up
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      console.log("Auth response:", { authData, authError });

      if (authError) {
        console.error("Auth error:", authError);
        throw authError;
      }
      if (!authData.user) {
        console.error("No user returned");
        throw new Error("No user returned from sign up");
      }

      if (!authData.session) {
        console.error(
          "No session returned from signUp. Cannot create profile without session.",
        );
        throw new Error(
          "Sign up successful but no session established. Please disable email confirmation in Supabase.",
        );
      }

      console.log("User created:", authData.user.id);

      // 2. Create Profile
      const profileData = {
        id: authData.user.id,
        email: email,
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        date_of_birth: formData.dateOfBirth || null,
        race: formData.race,
        city: formData.city,
        province: formData.province,
        employment_status: formData.employmentStatus,
        income: Number.parseFloat(formData.income) || 0,
        risk_score: formData.riskScore,
        updated_at: new Date().toISOString(),
      };

      console.log("Attempting to create profile with data:", profileData);

      const { error: profileError } = await supabase
        .from("user_profiles")
        .insert(profileData);

      if (profileError) {
        console.error(
          "Profile creation error full object:",
          JSON.stringify(profileError, null, 2),
        );
        console.error("Profile creation error message:", profileError.message);
        console.error("Profile creation error details:", profileError.details);
        console.error("Profile creation error hint:", profileError.hint);
        throw new Error("Account created but failed to save profile details.");
      }

      console.log("Profile created successfully");

      // 3. Redirect
      router.push("/dashboard");
    } catch (error: unknown) {
      console.error("Sign up process failed:", error);
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-1 mb-2">
            <img
              src="/fincoach.svg"
              alt="fincoach.ai logo"
              className="h-10 w-10"
            />
            <span className="text-2xl font-bold text-black">fincoach.ai</span>
          </Link>
          <h1 className="text-2xl font-bold text-black mt-4">
            Create your account
          </h1>
          <p className="text-gray-600">
            Complete the steps below to get started
          </p>
        </div>

        <div className="mb-8">
          <Progress value={progress} className="h-2" />
          <div className="mt-2 flex justify-between text-sm text-gray-600">
            <span>
              Step {step} of {totalSteps}
            </span>
            <span>{Math.round(progress)}% complete</span>
          </div>
        </div>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-xl text-black">
              {step === 1 && "Account Credentials"}
              {step === 2 && "Personal Information"}
              {step === 3 && "Financial Details"}
              {step === 4 && "Risk Assessment"}
            </CardTitle>
            <CardDescription className="text-gray-600">
              {step === 1 && "Set up your login details"}
              {step === 2 && "Tell us about yourself"}
              {step === 3 && "Help us understand your financial situation"}
              {step === 4 && "Determine your investment risk profile"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => e.preventDefault()}>
              {/* Step 1: Account Credentials */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email" className="text-black">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-gray-300"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password" className="text-black">
                      Password
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Minimum 6 characters"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-gray-300"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="confirm-password" className="text-black">
                      Confirm Password
                    </Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="Re-enter your password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="border-gray-300"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Personal Information */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-black">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) =>
                          handleInputChange("firstName", e.target.value)
                        }
                        placeholder="John"
                        required
                        className="border-gray-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-black">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) =>
                          handleInputChange("lastName", e.target.value)
                        }
                        placeholder="Doe"
                        required
                        className="border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-black">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      placeholder="+27 123 456 7890"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth" className="text-black">
                      Date of Birth
                    </Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) =>
                        handleInputChange("dateOfBirth", e.target.value)
                      }
                      required
                      className="border-gray-300"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="race" className="text-black">
                        Race
                      </Label>
                      <Select
                        value={formData.race}
                        onValueChange={(value) =>
                          handleInputChange("race", value)
                        }
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Select race" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="african">African</SelectItem>
                          <SelectItem value="coloured">Coloured</SelectItem>
                          <SelectItem value="indian">Indian</SelectItem>
                          <SelectItem value="white">White</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer-not-to-say">
                            Prefer not to say
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="province" className="text-black">
                        Province
                      </Label>
                      <Select
                        value={formData.province}
                        onValueChange={(value) =>
                          handleInputChange("province", value)
                        }
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Select province" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="eastern-cape">
                            Eastern Cape
                          </SelectItem>
                          <SelectItem value="free-state">Free State</SelectItem>
                          <SelectItem value="gauteng">Gauteng</SelectItem>
                          <SelectItem value="kwazulu-natal">
                            KwaZulu-Natal
                          </SelectItem>
                          <SelectItem value="limpopo">Limpopo</SelectItem>
                          <SelectItem value="mpumalanga">Mpumalanga</SelectItem>
                          <SelectItem value="northern-cape">
                            Northern Cape
                          </SelectItem>
                          <SelectItem value="north-west">North West</SelectItem>
                          <SelectItem value="western-cape">
                            Western Cape
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-black">
                      City
                    </Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) =>
                        handleInputChange("city", e.target.value)
                      }
                      placeholder="Johannesburg"
                      className="border-gray-300"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Financial Details */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="employmentStatus" className="text-black">
                      Employment Status
                    </Label>
                    <Select
                      value={formData.employmentStatus}
                      onValueChange={(value) =>
                        handleInputChange("employmentStatus", value)
                      }
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select employment status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="employed-full-time">
                          Employed Full-Time
                        </SelectItem>
                        <SelectItem value="employed-part-time">
                          Employed Part-Time
                        </SelectItem>
                        <SelectItem value="self-employed">
                          Self-Employed
                        </SelectItem>
                        <SelectItem value="unemployed">Unemployed</SelectItem>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="retired">Retired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="income" className="text-black">
                      Monthly Income (ZAR)
                    </Label>
                    <Input
                      id="income"
                      type="number"
                      value={formData.income}
                      onChange={(e) =>
                        handleInputChange("income", e.target.value)
                      }
                      placeholder="25000"
                      required
                      className="border-gray-300"
                    />
                    <p className="text-xs text-gray-500">
                      Enter your gross monthly income before tax
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="investmentGoal" className="text-black">
                      Primary Investment Goal
                    </Label>
                    <Select
                      value={formData.investmentGoal}
                      onValueChange={(value) =>
                        handleInputChange("investmentGoal", value)
                      }
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select your goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="retirement">
                          Retirement Planning
                        </SelectItem>
                        <SelectItem value="wealth-building">
                          Wealth Building
                        </SelectItem>
                        <SelectItem value="education">
                          Education Funding
                        </SelectItem>
                        <SelectItem value="home-purchase">
                          Home Purchase
                        </SelectItem>
                        <SelectItem value="emergency-fund">
                          Emergency Fund
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timeHorizon" className="text-black">
                      Investment Time Horizon
                    </Label>
                    <Select
                      value={formData.timeHorizon}
                      onValueChange={(value) =>
                        handleInputChange("timeHorizon", value)
                      }
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select time horizon" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">
                          Short-term (1-3 years)
                        </SelectItem>
                        <SelectItem value="medium">
                          Medium-term (3-7 years)
                        </SelectItem>
                        <SelectItem value="long">
                          Long-term (7+ years)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 4: Risk Assessment */}
              {step === 4 && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-black text-lg">
                        Risk Tolerance Score
                      </Label>
                      <span className="text-2xl font-bold text-black">
                        {formData.riskScore}
                      </span>
                    </div>
                    <Slider
                      value={[formData.riskScore]}
                      onValueChange={(value) =>
                        handleInputChange("riskScore", value[0])
                      }
                      max={100}
                      step={1}
                      className="py-4"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Conservative (0)</span>
                      <span>Moderate (50)</span>
                      <span>Aggressive (100)</span>
                    </div>
                  </div>

                  <div className="rounded-lg bg-gray-50 border border-gray-200 p-6 space-y-4">
                    <h3 className="font-semibold text-black">
                      Understanding Your Risk Score
                    </h3>
                    {formData.riskScore <= 30 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-black">
                          Conservative Investor
                        </p>
                        <p className="text-sm text-gray-600">
                          You prefer stable, low-risk investments with
                          predictable returns. You're comfortable with minimal
                          market fluctuations and prioritize capital
                          preservation.
                        </p>
                      </div>
                    )}
                    {formData.riskScore > 30 && formData.riskScore <= 70 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-black">
                          Moderate Investor
                        </p>
                        <p className="text-sm text-gray-600">
                          You're willing to accept some market volatility for
                          potentially higher returns. You seek a balanced
                          approach between growth and stability.
                        </p>
                      </div>
                    )}
                    {formData.riskScore > 70 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-black">
                          Aggressive Investor
                        </p>
                        <p className="text-sm text-gray-600">
                          You're comfortable with significant market
                          fluctuations and are focused on long-term growth. You
                          can withstand short-term losses for higher potential
                          returns.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-6 rounded-md bg-red-50 border border-red-200 p-3">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <div className="mt-8 flex items-center justify-between gap-4">
                {step > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    className="flex items-center gap-2 bg-transparent"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </Button>
                ) : (
                  <div className="text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                      href="/auth/login"
                      className="font-semibold text-black underline underline-offset-4 hover:text-gray-700"
                    >
                      Sign in
                    </Link>
                  </div>
                )}

                {step < totalSteps ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="bg-[#009677] hover:bg-[#007a62] flex items-center gap-2 ml-auto"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleSignUp}
                    disabled={isLoading}
                    className="bg-[#009677] hover:bg-[#007a62] flex items-center gap-2 ml-auto"
                  >
                    {isLoading ? "Creating Account..." : "Complete Sign Up"}
                    <Check className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
