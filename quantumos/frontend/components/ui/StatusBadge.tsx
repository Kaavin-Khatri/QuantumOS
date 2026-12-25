import React from "react";

interface StatusBadgeProps {
  status: "Waiting" | "Running" | "Done" | "Failed";
  className?: string;
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  let bgColor = "bg-[#4B5563]"; // Waiting
  let dotAnimation = "";

  if (status === "Running") {
    bgColor = "bg-[#3B82F6]";
    dotAnimation = "animate-pulse";
  } else if (status === "Done") {
    bgColor = "bg-[#10B981]";
  } else if (status === "Failed") {
    bgColor = "bg-[#EF4444]";
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`w-2 h-2 rounded-full ${bgColor} ${dotAnimation}`} />
      <span className="text-xs font-mono text-gray-400">{status}</span>
    </div>
  );
}
