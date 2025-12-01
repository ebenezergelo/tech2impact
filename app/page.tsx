import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  Shield,
  Zap,
  Target,
  TrendingUp,
  Brain,
  ChevronRight,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-1">
            <img
              src="/fincoach.svg"
              alt="fincoach.ai logo"
              className="h-8 w-8"
            />
            <span className="text-xl font-bold text-black">fincoach.ai</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#features"
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              How it Works
            </Link>
            <Link
              href="#faq"
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
            >
              FAQ
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button size="sm" className="bg-[#009677] hover:bg-[#007a62]">
                Get Started
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-8 md:pt-32">
          {/* Abstract Background Patterns */}
          <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
            <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-[#009677] opacity-20 blur-[100px]"></div>
            <div className="absolute right-[-100px] top-[200px] -z-10 h-[250px] w-[250px] rounded-full bg-emerald-400 opacity-20 blur-[80px]"></div>
            <div className="absolute left-[-50px] bottom-[100px] -z-10 h-[200px] w-[200px] rounded-full bg-teal-300 opacity-20 blur-[60px]"></div>
            <div className="absolute right-[20%] bottom-[-50px] -z-10 h-[180px] w-[180px] rounded-full bg-[#009677] opacity-15 blur-[50px]"></div>
          </div>

          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/50 px-4 py-1.5 text-sm backdrop-blur-sm">
                <Zap className="h-4 w-4" />
                <span>AI-Powered Financial Intelligence</span>
              </div>
              <h1 className="mb-6 text-balance text-5xl font-bold leading-tight text-black md:text-7xl">
                Your Personal AI Financial Coach
              </h1>
              <p className="mb-10 text-pretty text-lg text-gray-600 md:text-xl">
                Transform your financial future with personalized insights
                powered by artificial intelligence. Upload your bank statements
                and get tailored advice from Old Mutual's trusted platform.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link href="/auth/sign-up">
                  <Button
                    size="lg"
                    className="bg-[#009677] hover:bg-[#007a62] text-white h-12 px-8"
                  >
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 px-8 bg-transparent"
                  >
                    See How It Works
                  </Button>
                </Link>
              </div>
            </div>

            <div className="mt-16 relative mx-auto max-w-6xl">
              <div className="relative">
                <img
                  src="/hero.png"
                  alt="Dashboard Preview"
                  className="w-full rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By Section - Marquee */}
        <section className="border-y border-gray-200 bg-gray-50 py-8">
          <div className="container mx-auto px-4">
            <p className="mb-6 text-center text-sm font-medium text-gray-500">
              TRUSTED BY LEADING FINANCIAL INSTITUTIONS
            </p>
            <div className="relative overflow-hidden">
              <div className="flex animate-marquee whitespace-nowrap">
                {[...Array(4)].map((_, setIndex) => (
                  <div key={setIndex} className="flex items-center">
                    <div className="mx-16 flex w-40 items-center justify-center">
                      <img
                        src="/companies/1.svg"
                        alt="Company 1"
                        className="h-8 w-auto opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
                      />
                    </div>
                    <div className="mx-16 flex w-40 items-center justify-center">
                      <img
                        src="/companies/2.svg"
                        alt="Company 2"
                        className="h-8 w-auto opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
                      />
                    </div>
                    <div className="mx-16 flex w-40 items-center justify-center">
                      <img
                        src="/companies/3.svg"
                        alt="Company 3"
                        className="h-8 w-auto opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
                      />
                    </div>
                    <div className="mx-16 flex w-40 items-center justify-center">
                      <img
                        src="/companies/4.svg"
                        alt="Company 4"
                        className="h-8 w-auto opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="container mx-auto px-4 py-20 md:py-32"
        >
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="mb-4 text-4xl font-bold text-black md:text-5xl">
              Everything You Need to Master Your Finances
            </h2>
            <p className="text-lg text-gray-600">
              Powered by advanced AI and backed by Old Mutual's expertise
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#009677]">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-black">
                AI-Powered Insights
              </h3>
              <p className="text-gray-600">
                Get personalized financial advice based on your spending
                patterns, income, and goals using advanced AI analysis.
              </p>
            </Card>
            <Card className="border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#009677]">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-black">
                Risk Profiling
              </h3>
              <p className="text-gray-600">
                Complete psychometric assessments to understand your financial
                personality and risk appetite for better decisions.
              </p>
            </Card>
            <Card className="border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#009677]">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-black">
                Smart Analytics
              </h3>
              <p className="text-gray-600">
                Visualize your spending and earnings with interactive dashboards
                and track your financial health over time.
              </p>
            </Card>
            <Card className="border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#009677]">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-black">
                Bank-Grade Security
              </h3>
              <p className="text-gray-600">
                Your financial data is encrypted and secured with the same
                protection used by leading financial institutions.
              </p>
            </Card>
            <Card className="border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#009677]">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-black">
                Instant Analysis
              </h3>
              <p className="text-gray-600">
                Upload your bank statements in CSV format and get comprehensive
                financial insights in seconds.
              </p>
            </Card>
            <Card className="border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#009677]">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-black">
                Tailored Products
              </h3>
              <p className="text-gray-600">
                Discover Old Mutual financial products perfectly matched to your
                profile and financial goals.
              </p>
            </Card>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="bg-gray-50 py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="mb-4 text-4xl font-bold text-black md:text-5xl">
                Get Started in 3 Simple Steps
              </h2>
              <p className="text-lg text-gray-600">
                Your path to financial wellness is just minutes away
              </p>
            </div>
            <div className="mx-auto max-w-4xl">
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009677] text-white text-xl font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-2xl font-bold text-black">
                      Create Your Profile
                    </h3>
                    <p className="text-gray-600 text-lg">
                      Sign up and complete our quick demographic survey and
                      psychometric assessment to help us understand your
                      financial personality.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009677] text-white text-xl font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-2xl font-bold text-black">
                      Upload Bank Statements
                    </h3>
                    <p className="text-gray-600 text-lg">
                      Securely upload your bank statements in CSV format. Our AI
                      analyzes your spending patterns, income, and financial
                      behavior.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009677] text-white text-xl font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-2xl font-bold text-black">
                      Get Personalized Advice
                    </h3>
                    <p className="text-gray-600 text-lg">
                      Receive AI-powered insights, view your financial
                      dashboard, and discover tailored Old Mutual products that
                      match your needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="mb-4 text-4xl font-bold text-black md:text-5xl">
              Trusted by Thousands
            </h2>
            <p className="text-lg text-gray-600">
              See what our users say about their financial transformation
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-gray-200 p-8">
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 fill-black"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mb-4 text-gray-600">
                "fincoach.ai helped me understand my spending habits and I've
                saved over R15,000 in just 3 months. The personalized advice is
                incredible!"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/reviewers/tabho.png"
                  alt="Thabo Mthembu"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-black">Thabo Mthembu</p>
                  <p className="text-sm text-gray-500">Cape Town</p>
                </div>
              </div>
            </Card>
            <Card className="border-gray-200 p-8">
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 fill-black"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mb-4 text-gray-600">
                "The risk profiling was eye-opening. I found investment products
                that perfectly match my financial goals. Highly recommend!"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/reviewers/sarah.png"
                  alt="Sarah Johnson"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-black">Sarah Johnson</p>
                  <p className="text-sm text-gray-500">Johannesburg</p>
                </div>
              </div>
            </Card>
            <Card className="border-gray-200 p-8">
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 fill-black"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mb-4 text-gray-600">
                "Finally, a financial tool that understands my needs. The
                dashboard makes tracking my progress so easy and motivating."
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/reviewers/steven.png"
                  alt="Steven Klein"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-black">Steven Klein</p>
                  <p className="text-sm text-gray-500">Durban</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="bg-gray-50 py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <div className="mb-16 text-center">
                <h2 className="mb-4 text-4xl font-bold text-black md:text-5xl">
                  Frequently Asked Questions
                </h2>
                <p className="text-lg text-gray-600">
                  Everything you need to know about fincoach.ai
                </p>
              </div>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem
                  value="item-1"
                  className="border border-gray-200 bg-white px-6 rounded-lg"
                >
                  <AccordionTrigger className="text-left font-semibold text-black hover:no-underline">
                    How secure is my financial data?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    Your data security is our top priority. We use bank-grade
                    encryption (AES-256) to protect all your information. Your
                    bank statements are processed securely and never shared with
                    third parties. We comply with all financial data protection
                    regulations.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem
                  value="item-2"
                  className="border border-gray-200 bg-white px-6 rounded-lg"
                >
                  <AccordionTrigger className="text-left font-semibold text-black hover:no-underline">
                    What format should my bank statements be in?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    We accept bank statements in CSV (Comma-Separated Values)
                    format. Most banks allow you to download your statements in
                    this format. If you need help converting your statements,
                    our support team is here to assist you.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem
                  value="item-3"
                  className="border border-gray-200 bg-white px-6 rounded-lg"
                >
                  <AccordionTrigger className="text-left font-semibold text-black hover:no-underline">
                    How does the AI generate financial advice?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    Our AI analyzes your spending patterns, income, risk
                    profile, and financial goals to generate personalized
                    advice. The system is trained on thousands of financial
                    scenarios and follows best practices recommended by
                    financial experts at Old Mutual.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem
                  value="item-4"
                  className="border border-gray-200 bg-white px-6 rounded-lg"
                >
                  <AccordionTrigger className="text-left font-semibold text-black hover:no-underline">
                    Is fincoach.ai free to use?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    Yes! fincoach.ai is completely free to use. You can create
                    your profile, upload statements, and receive personalized
                    financial insights at no cost. Our mission is to make
                    quality financial coaching accessible to everyone.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem
                  value="item-5"
                  className="border border-gray-200 bg-white px-6 rounded-lg"
                >
                  <AccordionTrigger className="text-left font-semibold text-black hover:no-underline">
                    Can I upload statements from multiple banks?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    You can upload statements from multiple banks and accounts.
                    Our system will consolidate all your financial data to give
                    you a complete picture of your financial health across all
                    your accounts.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem
                  value="item-6"
                  className="border border-gray-200 bg-white px-6 rounded-lg"
                >
                  <AccordionTrigger className="text-left font-semibold text-black hover:no-underline">
                    What are the recommended Old Mutual products?
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    Based on your financial profile, risk appetite, and goals,
                    we recommend relevant Old Mutual products such as investment
                    plans, savings accounts, insurance products, and retirement
                    solutions that align with your unique needs.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl">
            <Card className="border-2 border-[#009677] bg-[#009677] p-12 text-center text-white">
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">
                Ready to Transform Your Financial Future?
              </h2>
              <p className="mb-8 text-lg text-gray-300">
                Join thousands of South Africans who are taking control of their
                finances with AI-powered insights.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link href="/auth/sign-up">
                  <Button
                    size="lg"
                    className="bg-white text-black hover:bg-gray-100 h-12 px-8"
                  >
                    Get Started Free
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
