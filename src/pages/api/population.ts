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
        population: dashboardData.summary.population,
        households: dashboardData.summary.households,
      },
      groups: dashboardData.groups,
      ageStructure: dashboardData.ageStructure,
      buildings: dashboardData.buildings,
    },
    timestamp: new Date().toISOString(),
  });
}
