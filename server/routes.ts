import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { phoneSearchSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Phone lookup endpoint
  app.post("/api/phone-lookup", async (req, res) => {
    try {
      const { phoneNumber } = phoneSearchSchema.parse(req.body);
      
      // Simulate a brief delay for realistic API behavior
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const contact = await storage.getContactByPhone(phoneNumber);
      
      if (!contact) {
        return res.status(404).json({ 
          message: "لم يتم العثور على معلومات لهذا الرقم",
          error: "CONTACT_NOT_FOUND"
        });
      }

      res.json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: error.errors[0]?.message || "بيانات غير صحيحة",
          errors: error.errors 
        });
      }
      
      console.error("Phone lookup error:", error);
      res.status(500).json({ message: "حدث خطأ في الخادم" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
