import type { VercelRequest, VercelResponse } from "@vercel/node";
import axios from "axios";
import "dotenv/config";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    return res.status(405).json({
      message: "Method not allowed",
    });
  }

  const city = req.query.q;

  if (typeof city !== "string" || !city.trim() || city.length > 100) {
    return res.status(400).json({
      message: "A valid city name is required",
    });
  }

  const apiKey = process.env.WEATHER_API_KEY;
  const apiUrl = process.env.WEATHER_API_URL;

  if (!apiKey || !apiUrl) {
    return res.status(500).json({
      message: "Weather API is not configured",
    });
  }

  try {
    const response = await axios.get(apiUrl, {
      timeout: 10000,
      params: {
        q: city.trim(),
        appid: apiKey,
        units: "metric",
      },
    });

    return res.status(200).json(response.data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        return res.status(404).json({
          message: "City not found",
        });
      }
    }

    return res.status(502).json({
      message: "Unable to retrieve weather information",
    });
  }
}
