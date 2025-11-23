"use client"

import React, { useState } from "react";
import { StatusMessage } from "../../types";
import { Clock, CheckCircle, AlertCircle, AlertTriangle } from "lucide-react";
import Link from "next/link";

const DeleteAccount = () => {
    const [email, setEmail] = useState<string>("");
    const [confirmEmail, setConfirmEmail] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [status, setStatus] = useState<StatusMessage | null>(null);
    const [showConfirmation, setShowConfirmation] = useState<boolean>(false);

    const handleInitialSubmit = (e: React.FormEvent): void => {
        e.preventDefault();
        
        if (!email) {
            setStatus({ type: "error", message: "Please enter your email address." });
            return;
        }

        if (!confirmEmail) {
            setStatus({ type: "error", message: "Please confirm your email address." });
            return;
        }

        if (email !== confirmEmail) {
            setStatus({ type: "error", message: "Email addresses do not match." });
            return;
        }

        setStatus(null);
        setShowConfirmation(true);
    };

    const handleDelete = async (): Promise<void> => {
        setLoading(true);
        setStatus(null);

        try {
            const response = await fetch("/api/delete-account", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus({
                    type: "success",
                    message: "Your account has been successfully deleted. All your data has been permanently removed.",
                });
                setEmail("");
                setConfirmEmail("");
                setShowConfirmation(false);
                alert("Account Deleted Successfully")
            } else {
                setStatus({
                    type: "error",
                    message: data.error || "Failed to delete account.",
                });
                setShowConfirmation(false);
            }
        } catch (error) {
            setStatus({
                type: "error",
                message: "An error occurred. Please try again.",
            });
            setShowConfirmation(false);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = (): void => {
        setShowConfirmation(false);
        setStatus(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Back Button */}
                <Link href={"/"}>
                    <button
                        className="mb-6 text-blue-600 hover:text-blue-700 flex items-center gap-2 cursor-pointer transition-colors"
                    >
                        ← Back to Home
                    </button>
                </Link>

                {/* Delete Card */}
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <div className="flex items-center justify-center mb-6">
                        <div className="bg-red-100 p-3 rounded-full">
                            <AlertTriangle className="h-12 w-12 text-red-600" />
                        </div>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
                        Delete Your Account
                    </h1>
                    <p className="text-gray-600 text-center mb-8">
                        We&apos;re sorry to see you go. This action will permanently delete
                        your AttendIt account and all associated data.
                    </p>

                    {!showConfirmation ? (
                        <form onSubmit={handleInitialSubmit}>
                            <div className="mb-4">
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-gray-900 mb-2"
                                >
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                        setEmail(e.target.value)
                                    }
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 transition placeholder:text-gray-400"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>

                            <div className="mb-6">
                                <label
                                    htmlFor="confirmEmail"
                                    className="block text-sm font-medium text-gray-900 mb-2"
                                >
                                    Confirm Email Address
                                </label>
                                <input
                                    type="email"
                                    id="confirmEmail"
                                    value={confirmEmail}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                        setConfirmEmail(e.target.value)
                                    }
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 transition placeholder:text-gray-400"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition font-medium cursor-pointer"
                            >
                                Continue to Delete
                            </button>
                        </form>
                    ) : (
                        <div className="space-y-4">
                            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4">
                                <h3 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                                    <AlertTriangle className="h-5 w-5" />
                                    Final Confirmation
                                </h3>
                                <p className="text-sm text-yellow-800">
                                    Are you absolutely sure? This will permanently delete your account and all data including:
                                </p>
                                <ul className="text-sm text-yellow-800 mt-2 ml-4 list-disc">
                                    <li>Profile information</li>
                                    <li>Attendance records</li>
                                    <li>All associated data</li>
                                </ul>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={handleCancel}
                                    disabled={loading}
                                    className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition font-medium cursor-pointer disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDelete}
                                    disabled={loading}
                                    className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition font-medium disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                                >
                                    {loading ? "Deleting..." : "Yes, Delete Forever"}
                                </button>
                            </div>
                        </div>
                    )}

                    {status && (
                        <div
                            className={`mt-6 p-4 rounded-lg flex items-start gap-3 ${status.type === "success"
                                ? "bg-green-50 text-green-800 border-2 border-green-200"
                                : "bg-red-50 text-red-800 border-2 border-red-200"
                                }`}
                        >
                            {status.type === "success" ? (
                                <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" />
                            ) : (
                                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                            )}
                            <p className="text-sm">{status.message}</p>
                        </div>
                    )}

                    {!showConfirmation && (
                        <div className="mt-8 p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                            <p className="text-sm text-gray-700">
                                <strong>Important:</strong> This action is permanent and cannot be
                                undone. All your data will be permanently deleted from our servers.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DeleteAccount;