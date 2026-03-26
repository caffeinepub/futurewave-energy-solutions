export interface UserInputs {
  issue: string; // "Fuel Cost" | "Unreliable Electricity" | "Both"
  buildingType: string; // "Home" | "Business" | "Farm" | "Estate"
  monthlySpend: string;
  currentSetup: string; // "Generator" | "Grid Only" | "Inverter + Battery" | "None"
  budget: string;
}

export interface Recommendation {
  solution: string;
  explanation: string;
  priceRange: string;
  tier: "budget" | "mid" | "premium";
}

export function getRecommendation(inputs: UserInputs): Recommendation {
  const { budget, issue, buildingType } = inputs;

  if (budget === "Under ₦500k") {
    return {
      solution: "Solar Backup Kit",
      explanation:
        "A solar backup kit is the perfect entry point for your energy journey. It powers essential appliances during outages and reduces your reliance on fuel. Easy to install and affordable to maintain.",
      priceRange: "₦350k – ₦500k",
      tier: "budget",
    };
  }

  if (budget === "₦500k–₦1.5m" && issue === "Fuel Cost") {
    return {
      solution: "Solar Generator Replacement",
      explanation:
        "This system is designed to eliminate your generator running costs. Harnessing solar energy during the day and storing it for evening use, you'll slash your monthly fuel bill significantly. Ideal for replacing a noisy, expensive generator.",
      priceRange: "₦700k – ₦1.4m",
      tier: "mid",
    };
  }

  if (budget === "₦500k–₦1.5m") {
    return {
      solution: "Basic Solar System",
      explanation:
        "A reliable solar system that covers your essential power needs throughout the day. It reduces grid dependency and keeps the lights on when the electricity supply is unstable. Great value for money.",
      priceRange: "₦600k – ₦1.2m",
      tier: "mid",
    };
  }

  if (budget === "₦1.5m–₦3m") {
    return {
      solution: "Hybrid Solar System",
      explanation:
        "A hybrid system gives you the best of both worlds — solar power when the sun shines and battery backup for nights and cloudy days. It seamlessly switches between solar, battery, and grid to ensure uninterrupted power supply.",
      priceRange: "₦1.5m – ₦2.8m",
      tier: "mid",
    };
  }

  if (
    budget === "Over ₦3m" &&
    (buildingType === "Business" || buildingType === "Estate")
  ) {
    return {
      solution: "Commercial Solar + Storage",
      explanation:
        "A full commercial-grade solar and battery storage solution tailored for large buildings and businesses. Provides reliable, clean energy around the clock, dramatically reducing your utility bills and protecting against grid outages.",
      priceRange: "₦3m – ₦6m+",
      tier: "premium",
    };
  }

  if (budget === "Over ₦3m") {
    return {
      solution: "Off-Grid Solar System",
      explanation:
        "Complete energy independence. This premium off-grid system generates and stores all the power you need without any reliance on the public grid or fuel. Set it up once and enjoy decades of clean, free energy.",
      priceRange: "₦3m – ₦5m",
      tier: "premium",
    };
  }

  // Default fallback
  return {
    solution: "Hybrid Solar System",
    explanation:
      "Based on your needs, a hybrid solar system offers the most balanced solution. It combines solar generation with battery storage so you're covered day and night, while still allowing grid connection as a backup.",
    priceRange: "₦1.2m – ₦1.8m",
    tier: "mid",
  };
}
