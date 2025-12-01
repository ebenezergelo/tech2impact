"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ChatModal } from "@/components/ChatModal";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  Target,
  Upload,
  LogOut,
  User,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import Link from "next/link";

interface FinancialSummary {
  total_income: number;
  total_expenses: number;
  net_savings: number;
  financial_health_score: number;
}

interface UserProfile {
  first_name: string;
  last_name: string;
  risk_score: number;
}

interface CategoryData {
  category: string;
  amount: number;
}

interface TimeSeriesData {
  date: string;
  income: number;
  expenses: number;
}

interface Recommendation {
  title: string;
  description: string;
  category: string;
  priority: "high" | "medium" | "low";
  action?: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [summary, setSummary] = useState<FinancialSummary | null>(null);
  const [incomeByCategory, setIncomeByCategory] = useState<CategoryData[]>([]);
  const [expensesByCategory, setExpensesByCategory] = useState<CategoryData[]>(
    [],
  );
  const [timeSeries, setTimeSeries] = useState<TimeSeriesData[]>([]);
  const [quickRecommendations, setQuickRecommendations] = useState<
    Recommendation[]
  >([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const generateQuickRecommendations = (
    summary: FinancialSummary,
    profile: UserProfile | null,
  ) => {
    const recommendations: Recommendation[] = [];

    if (!summary) return;

    const savingsRate =
      summary.total_income > 0
        ? (summary.net_savings / summary.total_income) * 100
        : 0;

    // Savings recommendations
    if (savingsRate < 10) {
      recommendations.push({
        title: "Increase Your Savings Rate",
        description:
          "Your current savings rate is below the recommended 10%. Try to reduce discretionary spending and automate savings.",
        category: "Savings",
        priority: "high",
        action: "Set up automatic transfers to a savings account",
      });
    } else if (savingsRate >= 20) {
      recommendations.push({
        title: "Excellent Savings Habit",
        description:
          "You're saving over 20% of your income. Consider investing this surplus for long-term growth.",
        category: "Investment",
        priority: "low",
        action: "Explore investment opportunities",
      });
    }

    // Emergency fund
    const monthlyExpenses = summary.total_expenses;
    const emergencyFund = summary.net_savings; // Using net savings as proxy for now
    const monthsCovered =
      monthlyExpenses > 0 ? emergencyFund / monthlyExpenses : 0;

    if (monthsCovered < 3) {
      recommendations.push({
        title: "Build an Emergency Fund",
        description:
          "Aim to save 3-6 months of expenses for unexpected situations. This provides financial security.",
        category: "Savings",
        priority: "high",
        action: "Open a high-interest savings account",
      });
    }

    // Risk-based recommendations
    if (profile && profile.risk_score > 70) {
      recommendations.push({
        title: "Diversify Your Investments",
        description:
          "With your aggressive risk profile, consider a balanced portfolio to manage volatility.",
        category: "Investment",
        priority: "medium",
        action: "Review investment portfolio allocation",
      });
    } else if (profile && profile.risk_score < 30) {
      recommendations.push({
        title: "Consider Growth Opportunities",
        description:
          "Your conservative approach is safe, but consider allocating a small portion to moderate-risk investments for growth.",
        category: "Investment",
        priority: "medium",
        action: "Explore balanced funds",
      });
    }

    // Financial health
    if (summary.financial_health_score < 40) {
      recommendations.push({
        title: "Improve Financial Health",
        description:
          "Focus on reducing expenses and increasing income. Track your spending and create a budget.",
        category: "Planning",
        priority: "high",
        action: "Create a monthly budget plan",
      });
    }

    setQuickRecommendations(recommendations);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <AlertCircle className="h-4 w-4" />;
      case "medium":
        return <Target className="h-4 w-4" />;
      case "low":
        return <CheckCircle2 className="h-4 w-4" />;
      default:
        return <Lightbulb className="h-4 w-4" />;
    }
  };

  const loadDashboardData = async () => {
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/login");
        return;
      }

      // Load user profile
      const { data: profile } = await supabase
        .from("user_profiles")
        .select("first_name, last_name, risk_score")
        .eq("id", user.id)
        .single();

      setUserProfile(profile);

      // Load transactions for category breakdown and summary calculation
      const { data: transactions } = await supabase
        .from("user_entries")
        .select("*")
        .eq("user_id", user.id);

      if (transactions && transactions.length > 0) {
        // Calculate financial summary from actual transactions
        const totalIncome = transactions
          .filter((t) => t.transaction_type === "credit")
          .reduce((sum, t) => sum + Math.abs(t.amount), 0);

        const totalExpenses = transactions
          .filter((t) => t.transaction_type === "debit")
          .reduce((sum, t) => sum + Math.abs(t.amount), 0);

        const netSavings = totalIncome - totalExpenses;
        const savingsRate =
          totalIncome > 0 ? (netSavings / totalIncome) * 100 : 0;
        const financialHealthScore = Math.max(
          0,
          Math.min(100, Math.round(50 + savingsRate / 2)),
        );

        const summaryData = {
          total_income: totalIncome,
          total_expenses: totalExpenses,
          net_savings: netSavings,
          financial_health_score: financialHealthScore,
        };
        setSummary(summaryData);
        generateQuickRecommendations(summaryData, profile);
      } else {
        // No transactions, reset summary
        setSummary({
          total_income: 0,
          total_expenses: 0,
          net_savings: 0,
          financial_health_score: 0,
        });
      }

      if (transactions && transactions.length > 0) {
        // Calculate income by category
        const incomeCategories: Record<string, number> = {};
        const expenseCategories: Record<string, number> = {};

        transactions.forEach((t) => {
          if (t.transaction_type === "credit") {
            incomeCategories[t.category] =
              (incomeCategories[t.category] || 0) + Math.abs(t.amount);
          } else {
            expenseCategories[t.category] =
              (expenseCategories[t.category] || 0) + Math.abs(t.amount);
          }
        });

        setIncomeByCategory(
          Object.entries(incomeCategories)
            .map(([category, amount]) => ({
              category: category
                .replace(/_/g, " ")
                .replace(/\b\w/g, (l) => l.toUpperCase()),
              amount,
            }))
            .sort((a, b) => b.amount - a.amount),
        );

        setExpensesByCategory(
          Object.entries(expenseCategories)
            .map(([category, amount]) => ({
              category: category
                .replace(/_/g, " ")
                .replace(/\b\w/g, (l) => l.toUpperCase()),
              amount,
            }))
            .sort((a, b) => b.amount - a.amount),
        );

        // Calculate time series data (group by month)
        const timeSeriesMap: Record<
          string,
          { income: number; expenses: number }
        > = {};

        transactions.forEach((t) => {
          const date = new Date(t.transaction_date);
          const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

          if (!timeSeriesMap[monthKey]) {
            timeSeriesMap[monthKey] = { income: 0, expenses: 0 };
          }

          if (t.transaction_type === "credit") {
            timeSeriesMap[monthKey].income += Math.abs(t.amount);
          } else {
            timeSeriesMap[monthKey].expenses += Math.abs(t.amount);
          }
        });

        setTimeSeries(
          Object.entries(timeSeriesMap)
            .map(([date, data]) => ({ date, ...data }))
            .sort((a, b) => a.date.localeCompare(b.date)),
        );
      }
    } catch (error) {
      console.error("[v0] Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    sessionStorage.removeItem("fincoach_chat_history");
    router.push("/");
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getHealthColor = (score: number) => {
    if (score >= 70) return "text-green-600";
    if (score >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getRiskLabel = (score: number) => {
    if (score <= 30) return "Conservative";
    if (score <= 70) return "Moderate";
    return "Aggressive";
  };

  const EXPENSE_COLORS = [
    "#000000",
    "#404040",
    "#666666",
    "#808080",
    "#999999",
    "#b3b3b3",
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="container mx-auto max-w-7xl space-y-6">
          <Skeleton className="h-12 w-64" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-80" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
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
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-gray-600" />
              <span className="text-gray-600">
                {userProfile
                  ? `${userProfile.first_name} ${userProfile.last_name}`
                  : "User"}
              </span>
            </div>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl p-6 space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-black mb-1">
              Welcome back, {userProfile?.first_name || "User"}
            </h1>
            <p className="text-gray-600">Here's your financial overview</p>
          </div>
          <div className="flex gap-3">
            <Link href="/upload">
              <Button className="bg-[#009677] hover:bg-[#007a62]">
                <Upload className="h-4 w-4 mr-2" />
                Upload New Statement
              </Button>
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Income
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black">
                {summary ? formatCurrency(summary.total_income) : "R0"}
              </div>
              <p className="text-xs text-gray-500 mt-1">From all sources</p>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Expenses
              </CardTitle>
              <TrendingDown className="h-5 w-5 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black">
                {summary ? formatCurrency(summary.total_expenses) : "R0"}
              </div>
              <p className="text-xs text-gray-500 mt-1">All categories</p>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Net Savings
              </CardTitle>
              <DollarSign className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black">
                {summary ? formatCurrency(summary.net_savings) : "R0"}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {summary && summary.total_income > 0
                  ? `${((summary.net_savings / summary.total_income) * 100).toFixed(1)}% savings rate`
                  : "No data"}
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Financial Health
              </CardTitle>
              <Activity className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${summary ? getHealthColor(summary.financial_health_score) : "text-black"}`}
              >
                {summary?.financial_health_score || 0}/100
              </div>
              <p className="text-xs text-gray-500 mt-1">Health score</p>
            </CardContent>
          </Card>
        </div>

        {/* Risk Profile Card */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-xl text-black flex items-center gap-2">
              <Target className="h-5 w-5" />
              Your Risk Profile
            </CardTitle>
            <CardDescription className="text-gray-600">
              Based on your psychometric assessment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">
                    Risk Appetite
                  </span>
                  <span className="text-sm font-bold text-black">
                    {userProfile ? getRiskLabel(userProfile.risk_score) : "N/A"}
                  </span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#009677] rounded-full transition-all"
                    style={{ width: `${userProfile?.risk_score || 0}%` }}
                  />
                </div>
              </div>
              <div className="text-3xl font-bold text-black">
                {userProfile?.risk_score || 0}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Charts Row 1: Income and Expenses by Category */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-black">
                Income by Category
              </CardTitle>
              <CardDescription className="text-gray-600">
                Breakdown of income sources
              </CardDescription>
            </CardHeader>
            <CardContent>
              {incomeByCategory.length > 0 ? (
                <div className="w-full overflow-x-auto">
                  <div
                    style={{
                      minWidth: `${Math.max(incomeByCategory.length * 80, 400)}px`,
                    }}
                  >
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={incomeByCategory} barSize={60}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                        <XAxis
                          dataKey="category"
                          tick={{ fill: "#666" }}
                          angle={-45}
                          textAnchor="end"
                          height={80}
                        />
                        <YAxis tick={{ fill: "#666" }} />
                        <Tooltip
                          formatter={(value: number) => formatCurrency(value)}
                          contentStyle={{
                            backgroundColor: "#fff",
                            border: "1px solid #e5e5e5",
                          }}
                        />
                        <Bar
                          dataKey="amount"
                          fill="#000000"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <div className="flex h-[300px] items-center justify-center text-gray-500">
                  No income data available
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-black">
                Expenses by Category
              </CardTitle>
              <CardDescription className="text-gray-600">
                Where your money goes
              </CardDescription>
            </CardHeader>
            <CardContent>
              {expensesByCategory.length > 0 ? (
                <div className="w-full overflow-x-auto">
                  <div
                    style={{
                      minWidth: `${Math.max(expensesByCategory.length * 80, 400)}px`,
                    }}
                  >
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={expensesByCategory} barSize={60}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                        <XAxis
                          dataKey="category"
                          tick={{ fill: "#666" }}
                          angle={-45}
                          textAnchor="end"
                          height={80}
                        />
                        <YAxis tick={{ fill: "#666" }} />
                        <Tooltip
                          formatter={(value: number) => formatCurrency(value)}
                          contentStyle={{
                            backgroundColor: "#fff",
                            border: "1px solid #e5e5e5",
                          }}
                        />
                        <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                          {expensesByCategory.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={
                                EXPENSE_COLORS[index % EXPENSE_COLORS.length]
                              }
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <div className="flex h-[300px] items-center justify-center text-gray-500">
                  No expense data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2: Time Series */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-black">
                Income Over Time
              </CardTitle>
              <CardDescription className="text-gray-600">
                Monthly income trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              {timeSeries.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={timeSeries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                    <XAxis dataKey="date" tick={{ fill: "#666" }} />
                    <YAxis tick={{ fill: "#666" }} />
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e5e5",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="income"
                      stroke="#000000"
                      strokeWidth={2}
                      dot={{ fill: "#000000", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-[300px] items-center justify-center text-gray-500">
                  No time series data available
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl text-black">
                Expenses Over Time
              </CardTitle>
              <CardDescription className="text-gray-600">
                Monthly spending trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              {timeSeries.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={timeSeries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                    <XAxis dataKey="date" tick={{ fill: "#666" }} />
                    <YAxis tick={{ fill: "#666" }} />
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e5e5e5",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="expenses"
                      stroke="#666666"
                      strokeWidth={2}
                      dot={{ fill: "#666666", r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-[300px] items-center justify-center text-gray-500">
                  No time series data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Recommendations */}
        {quickRecommendations.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-black tracking-tight">
              Quick Tips
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {quickRecommendations.map((rec, index) => (
                <Card key={index} className="border-gray-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-base font-medium text-black flex items-center gap-2">
                          {rec.title}
                        </CardTitle>
                        <CardDescription className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {rec.category}
                        </CardDescription>
                      </div>
                      <Badge
                        variant="secondary"
                        className={`${getPriorityColor(rec.priority)} border-0 font-normal`}
                      >
                        {rec.priority}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {rec.description}
                    </p>
                    {rec.action && (
                      <div className="flex items-center gap-2 text-sm font-medium text-black bg-gray-50 p-3 rounded-lg">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        {rec.action}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
      <ChatModal />
      <Footer />
    </div>
  );
}
