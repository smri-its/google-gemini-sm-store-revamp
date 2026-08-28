import { GiftAgent } from "@/components/gift-agent/GiftAgent";
import { Bot, Sparkles, Gift } from "lucide-react";

export default function GiftAgentPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-sm-container mx-auto">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-sm-sky text-sm-blue text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider border border-sm-blue/20">
            <Sparkles className="w-3.5 h-3.5 text-holiday-gold fill-holiday-gold" />
            AI-POWERED GIFT RECOMMENDATIONS
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            SM Store Gift Agent
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Answer 4 quick questions about your gift recipient and let our Smart Gift Agent suggest the best matches from SM Store!
          </p>
        </div>

        <GiftAgent />
      </div>
    </div>
  );
}
