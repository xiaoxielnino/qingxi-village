import type { NextApiRequest, NextApiResponse } from "next";
import { dashboardData } from "@/data/dashboard";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ code: 405, message: "Method not allowed" });
  }

  res.status(200).json({
    code: 0,
    message: "success",
    data: {
      summary: {
        servicePoints: dashboardData.summary.servicePoints,
      },
      servicePoints: dashboardData.servicePoints,
      serviceStats: dashboardData.serviceStats,
    },
    timestamp: new Date().toISOString(),
  });
}
