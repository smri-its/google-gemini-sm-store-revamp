"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { MOCK_PRODUCTS } from "@/data/mockProducts";
import { useCartStore } from "@/store/useCartStore";
import {
  MessageSquare,
  X,
  Send,
  ShoppingBag,
  Check,
  Bot,
  Sparkles,
  PhoneCall,
  User,
  ChevronRight,
  RotateCcw
} from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  products?: Product[];
  timestamp: string;
}

export function PersonalShopperChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  const { addItem } = useCartStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialMessage: Message = {
    id: "msg-1",
    sender: "bot",
    text: "Hello! 👋 I'm your SM Store Personal Shopper. How can I help you shop today? Tell me what you're looking for, or try one of the quick suggestions below!",
    timestamp: "Just now",
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputQuery).trim();
    if (!text) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setSearchQuery("");
    setIsTyping(true);

    setTimeout(() => {
      processBotResponse(text);
      setIsTyping(false);
    }, 800);
  };

  const processBotResponse = (query: string) => {
    const lower = query.toLowerCase();
    let matchedProducts: Product[] = [];
    let botReply = "";

    if (lower.includes("under 500") || lower.includes("under ₱500") || lower.includes("budget")) {
      matchedProducts = MOCK_PRODUCTS.filter((p) => p.price <= 500);
      botReply = "Here are our top-rated budget-friendly finds under ₱500 directly from SM Store:";
    } else if (lower.includes("shoe") || lower.includes("sandal") || lower.includes("crocs") || lower.includes("footwear")) {
      matchedProducts = MOCK_PRODUCTS.filter((p) => p.category === "Footwear" || p.brand === "Crocs" || p.brand === "Parisian");
      botReply = "Here are our best-selling footwear picks including Crocs and Parisian sandals:";
    } else if (lower.includes("kid") || lower.includes("boy") || lower.includes("girl") || lower.includes("baby")) {
      matchedProducts = MOCK_PRODUCTS.filter((p) => p.department === "Kids" || p.brand === "Tough Kids");
      botReply = "Here are top recommended items for kids & baby:";
    } else if (lower.includes("home") || lower.includes("pillow") || lower.includes("bed") || lower.includes("storage")) {
      matchedProducts = MOCK_PRODUCTS.filter((p) => p.department === "Home" || p.brand === "SM Home");
      botReply = "Here are customer favorite SM Home essentials for your space:";
    } else if (lower.includes("jean") || lower.includes("levi") || lower.includes("fashion") || lower.includes("shirt")) {
      matchedProducts = MOCK_PRODUCTS.filter((p) => p.department === "Fashion" || p.brand === "Levi's" || p.brand === "SM Youth");
      botReply = "Check out these authentic fashion and denim picks from SM Store:";
    } else if (lower.includes("deal") || lower.includes("sale") || lower.includes("discount") || lower.includes("promo")) {
      matchedProducts = MOCK_PRODUCTS.filter((p) => p.isOnSale);
      botReply = "Here are today's top discounted AweSM deals:";
    } else {
      matchedProducts = MOCK_PRODUCTS.filter((p) => p.isFeatured || p.isBestSeller).slice(0, 3);
      botReply = `I searched for "${query}"! Here are top recommendations handpicked from SM Store for you:`;
    }

    if (matchedProducts.length === 0) {
      matchedProducts = MOCK_PRODUCTS.slice(0, 3);
    }

    const botMsg: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: botReply,
      products: matchedProducts.slice(0, 3),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, botMsg]);
  };

  const handleAddToCart = (product: Product) => {
    addItem(product, product.sizes[0] || "Standard", product.colors[0]?.name || "Default");
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative bg-sm-blue hover:bg-sm-blue-dark text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-2.5 border border-white/30 glow-blue"
          aria-label="Open Personal Shopper Chatbot"
        >
          <div className="relative">
            <Bot className="w-6 h-6 text-holiday-gold" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
          </div>
          <span className="font-extrabold text-xs tracking-wide hidden sm:inline">
            Personal Shopper
          </span>
        </button>
      )}

      {/* Chat Window Container */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[550px] bg-white rounded-3xl border border-slate-200/80 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-sm-navy via-sm-blue to-sm-blue-dark text-white p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-holiday-gold" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <h3 className="font-black text-sm tracking-tight text-white">SM Personal Shopper</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <p className="text-[10px] text-sky-200 font-medium">Online • Instant Product Assistance</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 text-sky-200 hover:text-white transition-colors"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm font-medium shadow-sm ${
                    msg.sender === "user"
                      ? "bg-sm-blue text-white rounded-br-none"
                      : "bg-white text-gray-800 border border-slate-200/80 rounded-bl-none"
                  }`}
                >
                  <p>{msg.text}</p>
                </div>

                {/* Embedded Product Recommendations */}
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-3 w-full space-y-2">
                    {msg.products.map((product) => {
                      const isAdded = addedItems[product.id];
                      return (
                        <div
                          key={product.id}
                          className="bg-white rounded-2xl border border-slate-200/80 p-3 flex items-center gap-3 shadow-sm hover:border-sm-blue/40 transition-all"
                        >
                          <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border shrink-0">
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>

                          <div className="flex-1 min-w-0 space-y-0.5">
                            <span className="text-[9px] font-black uppercase text-sm-blue block">
                              {product.brand}
                            </span>
                            <Link
                              href={`/products/${product.id}`}
                              className="text-xs font-bold text-gray-900 line-clamp-1 hover:text-sm-blue"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs font-black text-gray-900">
                              ₱{product.price.toLocaleString()}
                            </p>
                          </div>

                          <button
                            onClick={() => handleAddToCart(product)}
                            className={`py-1.5 px-3 rounded-xl font-extrabold text-[10px] flex items-center gap-1 transition-all shrink-0 ${
                              isAdded
                                ? "bg-emerald-600 text-white"
                                : "bg-sm-blue text-white hover:bg-sm-blue-dark"
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3 h-3" /> Added
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-3 h-3" /> Add to Bag
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                <span className="text-[9px] text-gray-400 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-white p-3 rounded-2xl border border-slate-200 w-fit">
                <span className="w-2 h-2 rounded-full bg-sm-blue animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-sm-blue animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-sm-blue animate-bounce [animation-delay:0.4s]" />
                <span className="text-[11px] font-semibold text-slate-500 ml-1">Personal Shopper is thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-[10px] font-bold text-sm-blue shrink-0">
            <button
              onClick={() => handleSend("Best sellers under ₱1,000")}
              className="px-2.5 py-1 rounded-full bg-sm-sky border border-sm-blue/20 hover:bg-blue-100 whitespace-nowrap"
            >
              🔥 Under ₱1,000
            </button>
            <button
              onClick={() => handleSend("Show me Levi's or Crocs")}
              className="px-2.5 py-1 rounded-full bg-sm-sky border border-sm-blue/20 hover:bg-blue-100 whitespace-nowrap"
            >
              👟 Crocs &amp; Levi's
            </button>
            <button
              onClick={() => handleSend("Gift ideas for family")}
              className="px-2.5 py-1 rounded-full bg-sm-sky border border-sm-blue/20 hover:bg-blue-100 whitespace-nowrap"
            >
              🎁 Gift Ideas
            </button>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask your Personal Shopper..."
              value={inputQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-slate-100 text-xs font-semibold text-gray-900 px-4 py-2.5 rounded-full outline-none focus:bg-white focus:ring-2 focus:ring-sm-blue/20 transition-all"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim()}
              className="w-9 h-9 rounded-full bg-sm-blue hover:bg-sm-blue-dark disabled:opacity-40 text-white flex items-center justify-center transition-all shrink-0"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
