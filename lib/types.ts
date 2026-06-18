export type TravelFormInput = {
  destination: string;
  startDate: string;
  endDate: string;
  duration: number;
  budgetType: "Budget" | "Moderate" | "Luxury" | "Custom";
  customBudget?: number;
  groupType: "Solo" | "Couple" | "Family" | "Friends";
  vibe: "Adventure" | "Relaxation" | "Culture/History" | "Foodie" | "Shopping";
  specialRequirements?: string;
};

export type TripPlan = {
  tripOverview: {
    summary: string;
    estimatedTotalCost: string;
    currencyCode: string;
  };
  hotelRecommendations: {
    hotelName: string;
    estimatedPricePerNight: string;
    whyItFits: string;
    bookingSearchLink: string;
  }[];
  dailyItinerary: {
    day: string;
    morning: string;
    afternoon: string;
    evening: string;
    mealRecommendations: string[];
    estimatedLocalTransitCost: string;
  }[];
  bookingLinks: {
    skyscanner: string;
    bookingCom: string;
    viator: string;
  };
};
