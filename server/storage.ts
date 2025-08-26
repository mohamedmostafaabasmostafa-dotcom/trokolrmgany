import { type User, type InsertUser, type Contact, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getContactByPhone(phoneNumber: string): Promise<Contact | undefined>;
  createContact(contact: InsertContact): Promise<Contact>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
    
    // Initialize with some mock contacts for demonstration
    this.initializeMockData();
  }

  private async initializeMockData() {
    const mockContacts = [
      {
        phoneNumber: "+966501234567",
        name: "أحمد محمد العلي",
        country: "المملكة العربية السعودية",
        address: "الرياض، حي الملز، شارع الأمير محمد بن عبدالعزيز"
      },
      {
        phoneNumber: "966501234567",
        name: "أحمد محمد العلي",
        country: "المملكة العربية السعودية",
        address: "الرياض، حي الملز، شارع الأمير محمد بن عبدالعزيز"
      },
      {
        phoneNumber: "+971501234567",
        name: "فاطمة سالم الكعبي",
        country: "دولة الإمارات العربية المتحدة",
        address: "دبي، برج خليفة، وسط مدينة دبي"
      },
      {
        phoneNumber: "971501234567",
        name: "فاطمة سالم الكعبي",
        country: "دولة الإمارات العربية المتحدة",
        address: "دبي، برج خليفة، وسط مدينة دبي"
      },
      {
        phoneNumber: "+201234567890",
        name: "محمد حسن عبدالله",
        country: "جمهورية مصر العربية",
        address: "القاهرة، مدينة نصر، شارع عباس العقاد"
      },
      {
        phoneNumber: "201234567890",
        name: "محمد حسن عبدالله",
        country: "جمهورية مصر العربية",
        address: "القاهرة، مدينة نصر، شارع عباس العقاد"
      },
      {
        phoneNumber: "01012345678",
        name: "أحمد محمود السيد",
        country: "جمهورية مصر العربية",
        address: "الجيزة، الهرم، شارع الهرم"
      },
      {
        phoneNumber: "01123456789",
        name: "فاطمة علي حسن",
        country: "جمهورية مصر العربية",
        address: "الإسكندرية، سيدي جابر، شارع قناة السويس"
      },
      {
        phoneNumber: "01234567890",
        name: "محمد أحمد علي",
        country: "جمهورية مصر العربية",
        address: "القاهرة، مصر الجديدة، شارع الحجاز"
      },
      {
        phoneNumber: "01098765432",
        name: "نورا سعد محمد",
        country: "جمهورية مصر العربية",
        address: "طنطا، شارع الجمهورية"
      },
      {
        phoneNumber: "+962791234567",
        name: "سارة أحمد الزهراني",
        country: "المملكة الأردنية الهاشمية",
        address: "عمان، الدوار السابع، شارع الجاردنز"
      },
      {
        phoneNumber: "962791234567",
        name: "سارة أحمد الزهراني",
        country: "المملكة الأردنية الهاشمية",
        address: "عمان، الدوار السابع، شارع الجاردنز"
      },
      {
        phoneNumber: "+96521234567",
        name: "عبدالرحمن محمد الصباح",
        country: "دولة الكويت",
        address: "مدينة الكويت، منطقة الشرق، شارع الخليج العربي"
      },
      {
        phoneNumber: "96521234567",
        name: "عبدالرحمن محمد الصباح",
        country: "دولة الكويت",
        address: "مدينة الكويت، منطقة الشرق، شارع الخليج العربي"
      },
      {
        phoneNumber: "+966555123456",
        name: "خالد عبدالله السلمي",
        country: "المملكة العربية السعودية",
        address: "جدة، حي الروضة، شارع التحلية"
      },
      {
        phoneNumber: "966555123456",
        name: "خالد عبدالله السلمي",
        country: "المملكة العربية السعودية",
        address: "جدة، حي الروضة، شارع التحلية"
      },
      {
        phoneNumber: "+971509876543",
        name: "نورا أحمد الزعابي",
        country: "دولة الإمارات العربية المتحدة",
        address: "أبوظبي، جزيرة الريم، شارع الكورنيش"
      },
      {
        phoneNumber: "971509876543",
        name: "نورا أحمد الزعابي",
        country: "دولة الإمارات العربية المتحدة",
        address: "أبوظبي، جزيرة الريم، شارع الكورنيش"
      },
      {
        phoneNumber: "+201098765432",
        name: "يوسف محمود أحمد",
        country: "جمهورية مصر العربية",
        address: "الإسكندرية، ستانلي، شارع كورنيش البحر"
      },
      {
        phoneNumber: "201098765432",
        name: "يوسف محمود أحمد",
        country: "جمهورية مصر العربية",
        address: "الإسكندرية، ستانلي، شارع كورنيش البحر"
      },
      {
        phoneNumber: "123456789",
        name: "عمر محمد الحسن",
        country: "الدول العربية",
        address: "منطقة تجريبية للاختبار"
      },
      {
        phoneNumber: "987654321",
        name: "ليلى أحمد الخليل",
        country: "الدول العربية",
        address: "منطقة تجريبية للاختبار"
      }
    ];

    for (const contactData of mockContacts) {
      await this.createContact(contactData);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getContactByPhone(phoneNumber: string): Promise<Contact | undefined> {
    const apiKey = process.env.NUMLOOKUP_API_KEY;
    
    if (!apiKey) {
      console.warn('NUMLOOKUP_API_KEY not found, falling back to local search');
      return this.getLocalContactByPhone(phoneNumber);
    }

    try {
      // Clean and format Egyptian phone number
      let cleanPhone = phoneNumber.replace(/[\s\-\(\)]/g, '');
      
      // Convert Egyptian format to international
      if (cleanPhone.startsWith('01')) {
        cleanPhone = '+2' + cleanPhone;
      } else if (cleanPhone.startsWith('201')) {
        cleanPhone = '+' + cleanPhone;
      } else if (!cleanPhone.startsWith('+20')) {
        cleanPhone = '+20' + cleanPhone.replace(/^20/, '');
      }

      console.log('Calling API with phone:', cleanPhone);

      // Call NumLookupAPI
      const response = await fetch(`https://api.numlookupapi.com/v1/validate/${encodeURIComponent(cleanPhone)}?apikey=${apiKey}`);
      
      if (!response.ok) {
        console.warn('API call failed, status:', response.status);
        return this.getLocalContactByPhone(phoneNumber);
      }

      const data = await response.json();
      console.log('API Response:', data);
      
      if (data.valid) {
        // Create a contact from API data
        const lineTypeArabic = data.line_type === 'mobile' ? 'خط محمول' : 
                              data.line_type === 'landline' ? 'خط أرضي' :
                              data.line_type === 'voip' ? 'خط انترنت' : 'خط اتصال';
        
        const contact: Contact = {
          id: `api-${Date.now()}`,
          phoneNumber: data.international_format || cleanPhone,
          name: lineTypeArabic,
          country: 'جمهورية مصر العربية',
          address: data.carrier || 'مشغل مصري'
        };
        
        return contact;
      }
      
      return undefined;
    } catch (error) {
      console.error('Error calling API:', error);
      return this.getLocalContactByPhone(phoneNumber);
    }
  }

  private getLocalContactByPhone(phoneNumber: string): Contact | undefined {
    // Clean the phone number for comparison - remove all non-digit characters except +
    const cleanPhone = phoneNumber.replace(/[\s\-\(\)]/g, '');
    const cleanPhoneDigitsOnly = phoneNumber.replace(/[^\d]/g, '');
    
    return Array.from(this.contacts.values()).find(contact => {
      const cleanContactPhone = contact.phoneNumber.replace(/[\s\-\(\)]/g, '');
      const cleanContactPhoneDigitsOnly = contact.phoneNumber.replace(/[^\d]/g, '');
      
      // Check for exact match, match without +, or digits-only match
      return cleanContactPhone === cleanPhone || 
             cleanContactPhone === cleanPhoneDigitsOnly ||
             cleanContactPhoneDigitsOnly === cleanPhone ||
             cleanContactPhoneDigitsOnly === cleanPhoneDigitsOnly;
    });
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { ...insertContact, id };
    this.contacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
