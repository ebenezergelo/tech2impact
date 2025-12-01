"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Upload,
  FileText,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState<string>("");
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (
        droppedFile.type === "text/csv" ||
        droppedFile.name.endsWith(".csv")
      ) {
        setFile(droppedFile);
        setUploadStatus("idle");
        setMessage("");
      } else {
        setUploadStatus("error");
        setMessage("Please upload a CSV file");
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (
        selectedFile.type === "text/csv" ||
        selectedFile.name.endsWith(".csv")
      ) {
        setFile(selectedFile);
        setUploadStatus("idle");
        setMessage("");
      } else {
        setUploadStatus("error");
        setMessage("Please upload a CSV file");
      }
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setUploadStatus("idle");
    setMessage("");

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Not authenticated");
      }

      const text = await file.text();
      const response = await fetch("/api/process-csv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          csvData: text,
          userId: user.id,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to process CSV");
      }

      setUploadStatus("success");
      setMessage(`Successfully processed ${result.count} transactions`);

      // Redirect to dashboard after a short delay
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } catch (err: any) {
      setUploadStatus("error");
      setMessage(err.message || "Failed to upload and process file");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-black mb-2">
            Upload Bank Statements
          </h1>
          <p className="text-gray-600">
            Upload your CSV bank statements for AI-powered analysis
          </p>
        </div>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl text-black">
              Bank Statement Upload
            </CardTitle>
            <CardDescription className="text-gray-600">
              Upload your bank statement in CSV format. We'll securely analyze
              your transactions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* File Upload Area */}
            <div
              className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                dragActive
                  ? "border-black bg-gray-100"
                  : "border-gray-300 bg-white hover:border-gray-400"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="file-upload"
                accept=".csv"
                onChange={handleFileChange}
                className="hidden"
              />

              {!file ? (
                <div className="space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                    <Upload className="h-8 w-8 text-gray-600" />
                  </div>
                  <div className="space-y-3">
                    <Button
                      onClick={() =>
                        document.getElementById("file-upload")?.click()
                      }
                      className="bg-[#009677] hover:bg-[#007a62]"
                      type="button"
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Choose File
                    </Button>
                    <p className="text-sm text-gray-600">
                      or drag and drop a file here
                    </p>
                  </div>
                  <p className="text-sm text-gray-500">
                    CSV files only (up to 10MB)
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#009677]">
                    <FileText className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-black">{file.name}</p>
                    <p className="text-sm text-gray-500">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setFile(null);
                      setUploadStatus("idle");
                      setMessage("");
                    }}
                  >
                    Remove file
                  </Button>
                </div>
              )}
            </div>

            {/* Status Messages */}
            {uploadStatus === "success" && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  {message}
                </AlertDescription>
              </Alert>
            )}

            {uploadStatus === "error" && (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {message}
                </AlertDescription>
              </Alert>
            )}

            {/* CSV Format Guide */}
            <div className="rounded-lg bg-gray-50 border border-gray-200 p-6 space-y-4">
              <h3 className="font-semibold text-black">
                CSV Format Requirements
              </h3>
              <p className="text-sm text-gray-600">
                Your CSV file should include the following columns:
              </p>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>Date (transaction date)</li>
                <li>Description (transaction description)</li>
                <li>Amount (transaction amount)</li>
                <li>Balance (account balance after transaction)</li>
                <li>Type (debit or credit) - optional</li>
              </ul>
              <p className="text-xs text-gray-500 mt-4">
                Note: You can upload multiple files over time. Each transaction
                will be uniquely identified.
              </p>
            </div>

            {/* Upload Button */}
            <Button
              onClick={handleUpload}
              disabled={!file || isUploading}
              className="w-full bg-[#009677] hover:bg-[#007a62] h-12"
            >
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-5 w-5" />
                  Upload and Process
                </>
              )}
            </Button>

            <div className="text-center">
              <Button
                variant="link"
                onClick={() => router.push("/dashboard")}
                className="text-gray-600"
              >
                Skip for now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
