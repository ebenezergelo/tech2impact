import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail } from "lucide-react";

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-1 mb-2">
            <img
              src="/fincoach.svg"
              alt="fincoach.ai logo"
              className="h-10 w-10"
            />
            <span className="text-2xl font-bold text-black">fincoach.ai</span>
          </Link>
        </div>
        <Card className="border-gray-200">
          <CardHeader className="space-y-1 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <Mail className="h-8 w-8 text-black" />
            </div>
            <CardTitle className="text-2xl font-bold text-black">
              Check your email
            </CardTitle>
            <CardDescription className="text-gray-600">
              We've sent you a verification link to confirm your email address
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-gray-600">
              Please check your inbox and click the verification link to
              activate your account. Once verified, you can sign in and start
              your financial journey.
            </p>
            <Link href="/auth/login">
              <Button variant="outline" className="w-full bg-transparent">
                Back to login
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
