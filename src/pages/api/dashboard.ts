import type { NextApiRequest, NextApiResponse } from "next";
import { dashboardData, type DashboardData } from "@/data/dashboard";

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  timestamp: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<DashboardData>>
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({
      code: 405,
      message: "Method not allowed",
      data: {} as DashboardData,
      timestamp: new Date().toISOString(),
    });
  }

  // Simulate async data fetching
  await new Promise((resolve) => setTimeout(resolve, 50));

  res.status(200).json({
    code: 0,
    message: "success",
    data: dashboardData,
    timestamp: new Date().toISOString(),
  });
}
