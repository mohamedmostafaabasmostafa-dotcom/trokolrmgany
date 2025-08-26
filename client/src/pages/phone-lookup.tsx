import { useState } from "react";
import PhoneSearchForm from "@/components/phone-search-form";
import SearchResults from "@/components/search-results";
import { Contact } from "@shared/schema";

export default function PhoneLookup() {
  const [searchResult, setSearchResult] = useState<Contact | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearchSuccess = (contact: Contact) => {
    setSearchResult(contact);
    setHasSearched(true);
  };

  const handleSearchError = () => {
    setSearchResult(null);
    setHasSearched(true);
  };

  return (
    <div className="gradient-bg min-h-screen text-white font-arabic" dir="rtl">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-32 h-32 bg-electric-blue rounded-full opacity-5 floating-element"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-cyan-bright rounded-full opacity-5 floating-element floating-delayed-1"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-slate-600 rounded-full opacity-3 floating-element floating-delayed-2"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12 animate-slide-up">
          <div className="inline-block mb-6">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-electric-blue to-cyan-bright rounded-full flex items-center justify-center animate-pulse-glow">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-electric-blue to-cyan-bright bg-clip-text text-transparent">
            كاشف الأرقام
          </h1>
          <p className="text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
            اكتشف معلومات الأرقام المصرية بتقنية متطورة
          </p>
        </header>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <PhoneSearchForm 
            onSuccess={handleSearchSuccess}
            onError={handleSearchError}
          />

          {hasSearched && (
            <SearchResults 
              contact={searchResult}
              hasSearched={hasSearched}
            />
          )}

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-8 mt-12 animate-fade-in">
            <div className="card-gradient rounded-2xl p-6 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-electric-blue to-cyan-bright rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11.5C15.4,11.5 16,12.4 16,13V16C16,16.6 15.6,17 15,17H9C8.4,17 8,16.6 8,16V13C8,12.4 8.4,11.5 9,11.5V10C9,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.2,8.7 10.2,10V11.5H13.8V10C13.8,8.7 12.8,8.2 12,8.2Z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">آمان تام</h3>
              <p className="text-slate-300">حماية كاملة لخصوصيتك وبياناتك</p>
            </div>

            <div className="card-gradient rounded-2xl p-6 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-electric-blue to-cyan-bright rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7,10L12,6L17,10L22,6L22,18L17,22L12,18L7,22L2,18L2,6L7,10M7,12L7,20L11,17L11,9L7,12M13,9L13,17L17,20L17,12L13,9Z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">سرعة فائقة</h3>
              <p className="text-slate-300">نتائج فورية في ثوانٍ معدودة</p>
            </div>

            <div className="card-gradient rounded-2xl p-6 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-electric-blue to-cyan-bright rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.9,17.39C17.64,16.59 16.89,16 16,16H15V13A1,1 0 0,0 14,12H8V10H10A1,1 0 0,0 11,9V7H13A2,2 0 0,0 15,5V4.59C17.93,5.77 20,8.64 20,12C20,14.08 19.2,15.97 17.9,17.39M11,19.93C7.05,19.44 4,16.08 4,12C4,11.38 4.08,10.78 4.21,10.21L9,15V16A2,2 0 0,0 11,18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">تغطية عالمية</h3>
              <p className="text-slate-300">بحث في جميع أنحاء العالم</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 mt-16 border-t border-slate-700">
        <p className="text-slate-400">&copy; 2024 دليل الهاتف الذكي. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
}
