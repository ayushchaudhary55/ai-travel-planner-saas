import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const inputSchema = z.object({
  destination: z.string().min(2),
  startDate: z.string().min(8),
  endDate: z.string().min(8),
  duration: z.number().int().min(1).max(30),
  budgetType: z.enum(["Budget", "Moderate", "Luxury", "Custom"]),
  customBudget: z.number().optional(),
  groupType: z.enum(["Solo", "Couple", "Family", "Friends"]),
  vibe: z.enum(["Adventure", "Relaxation", "Culture/History", "Foodie", "Shopping"]),
  specialRequirements: z.string().optional()
});

function extractJson(text: string) {
  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clerkUser = await currentUser();
    const body = await req.json();
    const input = inputSchema.parse(body);

    const dbUser = await prisma.user.upsert({
      where: { clerkId: userId },
      update: {
        email: clerkUser?.emailAddresses[0]?.emailAddress
      },
      create: {
        clerkId: userId,
        email: clerkUser?.emailAddresses[0]?.emailAddress,
        credits: 3
      }
    });

    if (dbUser.credits <= 0 && dbUser.plan === "FREE") {
      return NextResponse.json(
        { error: "No free credits left. Please upgrade to generate more trips." },
        { status: 402 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Missing GEMINI_API_KEY." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: "models/gemini-2.0-flash-lite"
    });

    const destinationEncoded = encodeURIComponent(input.destination);

    const budgetText =
      input.budgetType === "Custom" && input.customBudget
        ? `Custom total trip budget: ${input.customBudget}`
        : `Budget type: ${input.budgetType}`;

    const prompt = `
You are an expert AI travel planner.

Return ONLY valid JSON. Do not use markdown. Do not use code fences.

The JSON must follow this exact structure:

{
  "tripOverview": {
    "summary": "string",
    "estimatedTotalCost": "string",
    "currencyCode": "string"
  },
  "hotelRecommendations": [
    {
      "hotelName": "string",
      "estimatedPricePerNight": "string",
      "whyItFits": "string",
      "bookingSearchLink": "string"
    }
  ],
  "dailyItinerary": [
    {
      "day": "Day 1",
      "morning": "string",
      "afternoon": "string",
      "evening": "string",
      "mealRecommendations": ["string"],
      "estimatedLocalTransitCost": "string"
    }
  ],
  "bookingLinks": {
    "skyscanner": "string",
    "bookingCom": "string",
    "viator": "string"
  }
}

User preferences:
- Destination: ${input.destination}
- Start date: ${input.startDate}
- End date: ${input.endDate}
- Duration: ${input.duration} days
- ${budgetText}
- Group type: ${input.groupType}
- Travel vibe: ${input.vibe}
- Special requirements: ${input.specialRequirements || "None"}

Rules:
1. Generate exactly ${input.duration} dailyItinerary items.
2. Give 3 hotel recommendations.
3. Use realistic estimated costs.
4. If custom budget is provided, keep the plan within that budget.
5. Use the most likely local currency code.
6. bookingSearchLink must be: https://www.booking.com/searchresults.html?ss=${destinationEncoded}
7. bookingLinks must be:
   skyscanner: https://www.skyscanner.com/transport/flights-to/${destinationEncoded}
   bookingCom: https://www.booking.com/searchresults.html?ss=${destinationEncoded}
   viator: https://www.viator.com/searchResults/all?text=${destinationEncoded}
`;

    let trip;

try {
  const result = await model.generateContent(prompt);
  const raw = result.response.text();
  trip = extractJson(raw);
} catch (error) {
  console.error("Gemini failed, using demo itinerary");

  trip = {
    tripOverview: {
      summary: `Demo itinerary for ${input.destination}`,
      estimatedTotalCost: "₹50,000",
      currencyCode: "INR"
    },
    hotelRecommendations: [],
    dailyItinerary: Array.from({ length: input.duration }, (_, i) => ({
      day: `Day ${i + 1}`,
      morning: "Explore local attractions",
      afternoon: "Visit popular destinations",
      evening: "Enjoy local food and culture",
      mealRecommendations: ["Breakfast", "Lunch", "Dinner"],
      estimatedLocalTransitCost: "₹500"
    })),
    bookingLinks: {
      skyscanner: "",
      bookingCom: "",
      viator: ""
    }
  };
}

    const updatedUser = await prisma.user.update({
      where: { clerkId: userId },
      data: dbUser.plan === "FREE" ? { credits: { decrement: 1 } } : {}
    });

    await prisma.trip.create({
      data: {
        userId: dbUser.id,
        destination: input.destination,
        startDate: new Date(input.startDate),
        endDate: new Date(input.endDate),
        duration: input.duration,
        budgetType: input.budgetType,
        customBudget: input.customBudget,
        groupType: input.groupType,
        vibe: input.vibe,
        specialRequirements: input.specialRequirements,
        resultJson: trip
      }
    });

    return NextResponse.json({ trip, remainingCredits: updatedUser.credits });
  } catch (error) {
    console.error("GENERATE_TRIP_ERROR", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid travel form input." }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Failed to generate itinerary. Please try again." },
      { status: 500 }
    );
  }
}