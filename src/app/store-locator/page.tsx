import { MOCK_STORES } from "@/data/mockProducts";
import { MapPin, Phone, Clock, Search } from "lucide-react";

export default function StoreLocatorPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-sm-container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sm-blue uppercase tracking-wider bg-sm-sky px-3 py-1 rounded-full mb-3">
            <MapPin className="w-3.5 h-3.5 text-sm-yellow fill-sm-yellow" /> Nationwide Branches
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Find an SM Store Near You
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Visit any of our SM Store branches across Metro Manila, Luzon, Visayas, and Mindanao for aweSM products and services.
          </p>
        </div>

        {/* Store Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_STORES.map((store) => (
            <div
              key={store.id}
              className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase text-sm-blue bg-sm-sky px-2.5 py-0.5 rounded-full">
                    {store.region}
                  </span>
                  <h3 className="text-lg font-black text-gray-900 mt-1">{store.name}</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-sm-blue/10 text-sm-blue flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-2 text-xs text-gray-600 font-medium border-t border-gray-100 pt-3">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                  <span>{store.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                  <span>{store.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                  <span>{store.phone}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(store.name + " " + store.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-sm-blue text-white text-xs font-bold rounded-xl text-center hover:bg-sm-blue-dark transition-colors block"
                >
                  View on Google Maps &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
