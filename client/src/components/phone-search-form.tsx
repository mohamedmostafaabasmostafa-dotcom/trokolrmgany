import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { phoneSearchSchema, type PhoneSearch, type Contact } from "@shared/schema";

interface PhoneSearchFormProps {
  onSuccess: (contact: Contact) => void;
  onError: () => void;
}

export default function PhoneSearchForm({ onSuccess, onError }: PhoneSearchFormProps) {
  const { toast } = useToast();
  
  const form = useForm<PhoneSearch>({
    resolver: zodResolver(phoneSearchSchema),
    defaultValues: {
      phoneNumber: "",
    },
  });

  const searchMutation = useMutation({
    mutationFn: async (data: PhoneSearch) => {
      const response = await apiRequest("POST", "/api/phone-lookup", data);
      return response.json();
    },
    onSuccess: (contact: Contact) => {
      toast({
        title: "تم العثور على المعلومات",
        description: "تم الحصول على معلومات الرقم بنجاح",
      });
      onSuccess(contact);
    },
    onError: (error: any) => {
      console.error("Search error:", error);
      
      if (error.message.includes("404")) {
        toast({
          title: "لم يتم العثور على معلومات",
          description: "هذا الرقم غير مسجل في قاعدة البيانات",
          variant: "destructive",
        });
      } else {
        toast({
          title: "خطأ في البحث",
          description: "حدث خطأ أثناء البحث عن الرقم، يرجى المحاولة مرة أخرى",
          variant: "destructive",
        });
      }
      onError();
    },
  });

  const onSubmit = (data: PhoneSearch) => {
    searchMutation.mutate(data);
  };

  return (
    <div className="card-gradient rounded-3xl p-8 md:p-12 shadow-2xl animate-slide-up mb-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">
          ابحث عن معلومات الرقم
        </h2>
        <p className="text-slate-300 text-lg mb-6">
          اكتشف معلومات أي رقم مصري بدقة فائقة
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="block text-lg font-medium text-slate-200 mb-3">
                  رقم الهاتف
                </FormLabel>
                <div className="relative">
                  <FormControl>
                    <Input
                      {...field}
                      type="tel"
                      dir="ltr"
                      placeholder="01012345678"
                      className="phone-input w-full px-6 py-6 rounded-3xl text-white text-xl placeholder-slate-400 input-glow transition-all duration-300 pl-14 border-0 shadow-2xl"
                      data-testid="input-phone-number"
                    />
                  </FormControl>
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                    <svg className="w-5 h-5 text-electric-blue" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                    </svg>
                  </div>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            disabled={searchMutation.isPending}
            className="btn-gradient w-full py-6 px-8 rounded-3xl text-white text-xl font-bold ripple shadow-2xl hover:shadow-cyan-500/50 transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-1"
            data-testid="button-search-phone"
          >
            {searchMutation.isPending ? (
              <span>
                <svg className="w-5 h-5 inline-block ml-2 animate-spin" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z" opacity=".25"/>
                  <path d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"/>
                </svg>
                جاري البحث...
              </span>
            ) : (
              <span>
                <svg className="w-5 h-5 inline-block ml-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
                البحث عن المعلومات
              </span>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
