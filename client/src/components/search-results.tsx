import { Contact } from "@shared/schema";

interface SearchResultsProps {
  contact: Contact | null;
  hasSearched: boolean;
}

export default function SearchResults({ contact, hasSearched }: SearchResultsProps) {
  if (!hasSearched) return null;

  if (!contact) {
    return (
      <div className="animate-slide-up">
        <div className="result-card rounded-3xl p-8 md:p-12 shadow-2xl mb-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
              </svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              لم يتم العثور على معلومات
            </h3>
            <p className="text-slate-300">
              هذا الرقم غير مسجل في قاعدة البيانات
            </p>
          </div>
        </div>
      </div>
    );
  }

  const makeCall = () => {
    window.open(`tel:${contact.phoneNumber}`, '_self');
  };

  const openWhatsApp = () => {
    const cleanNumber = contact.phoneNumber.replace(/[^\d+]/g, '');
    window.open(`https://wa.me/${cleanNumber}`, '_blank');
  };

  const openTelegram = () => {
    const cleanNumber = contact.phoneNumber.replace(/[^\d+]/g, '');
    window.open(`https://t.me/${cleanNumber}`, '_blank');
  };

  return (
    <div className="animate-slide-up">
      <div className="result-card rounded-3xl p-8 md:p-12 shadow-2xl mb-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-4 animate-bounce-subtle">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
            </svg>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
            تم العثور على المعلومات
          </h3>
          <p className="text-slate-300">
            معلومات شاملة عن الرقم المطلوب
          </p>
        </div>

        {/* Contact Information */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-6">
            <div className="flex items-center space-x-4 space-x-reverse p-4 bg-slate-800 rounded-xl">
              <div className="w-12 h-12 bg-electric-blue rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"/>
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">نوع الشريحة</p>
                <p className="text-white text-lg font-bold" data-testid="text-contact-name">{contact.name}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 space-x-reverse p-4 bg-slate-800 rounded-xl">
              <div className="w-12 h-12 bg-cyan-bright rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.9,17.39C17.64,16.59 16.89,16 16,16H15V13A1,1 0 0,0 14,12H8V10H10A1,1 0 0,0 11,9V7H13A2,2 0 0,0 15,5V4.59C17.93,5.77 20,8.64 20,12C20,14.08 19.2,15.97 17.9,17.39M11,19.93C7.05,19.44 4,16.08 4,12C4,11.38 4.08,10.78 4.21,10.21L9,15V16A2,2 0 0,0 11,18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">الدولة</p>
                <p className="text-white text-lg font-bold" data-testid="text-contact-country">{contact.country}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-4 space-x-reverse p-4 bg-slate-800 rounded-xl">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">رقم الهاتف</p>
                <p className="text-white text-lg font-bold" dir="ltr" data-testid="text-contact-phone">{contact.phoneNumber}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 space-x-reverse p-4 bg-slate-800 rounded-xl">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22S19,14.25 19,9A7,7 0 0,0 12,2Z"/>
                </svg>
              </div>
              <div>
                <p className="text-slate-400 text-sm">الشركة المشغلة</p>
                <p className="text-white text-lg font-bold" data-testid="text-contact-address">{contact.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-3 gap-6">
          <button 
            onClick={makeCall}
            className="action-btn bg-gradient-to-br from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl ripple transition-all duration-300"
            data-testid="button-call"
          >
            <svg className="w-5 h-5 inline-block ml-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            اتصال مباشر
          </button>

          <button 
            onClick={openWhatsApp}
            className="action-btn bg-gradient-to-br from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl ripple transition-all duration-300"
            data-testid="button-whatsapp"
          >
            <svg className="w-5 h-5 inline-block ml-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.051 3.488"/>
            </svg>
            واتساب
          </button>

          <button 
            onClick={openTelegram}
            className="action-btn bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl ripple transition-all duration-300"
            data-testid="button-telegram"
          >
            <svg className="w-5 h-5 inline-block ml-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.820 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
            تيليجرام
          </button>
        </div>
      </div>
    </div>
  );
}
