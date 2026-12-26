import { z } from "zod";

export const PropertyTypeEnum = z.enum([
  "apartment","house","office","commercial","retail","warehouse","land","complex",
]);
export const PropertyStatusEnum = z.enum(["active","archived","maintenance"]);

export const PropertySchema = z.object({
  id: z.string(),
  ref: z.string().min(2),
  name: z.string().min(2),
  type: PropertyTypeEnum,
  address: z.string(),
  city: z.string(),
  district: z.string().optional().default(""),
  description: z.string().optional().default(""),
  floors: z.number().int().nonnegative().default(1),
  totalUnits: z.number().int().nonnegative().default(0),
  yearBuilt: z.number().int().min(1800).max(2100).optional(),
  areaSqm: z.number().nonnegative().default(0),
  status: PropertyStatusEnum.default("active"),
  ownership: z.string().default("owned"),
  imageUrl: z.string().optional(),
  amenities: z.array(z.string()).default([]),
  notes: z.string().optional().default(""),
  lat: z.number().optional(),
  lng: z.number().optional(),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type Property = z.infer<typeof PropertySchema>;

export const UnitSchema = z.object({
  id: z.string(),
  propertyId: z.string(),
  number: z.string(),
  floor: z.number().int().default(1),
  areaSqm: z.number().nonnegative().default(0),
  bedrooms: z.number().int().nonnegative().default(0),
  bathrooms: z.number().int().nonnegative().default(1),
  unitType: z.string().default("apartment"),
  availability: z.enum(["vacant","occupied","maintenance"]).default("vacant"),
  furnished: z.enum(["unfurnished","semi","furnished"]).default("unfurnished"),
  notes: z.string().optional().default(""),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type Unit = z.infer<typeof UnitSchema>;

export const TenantSchema = z.object({
  id: z.string(),
  fullName: z.string().min(2),
  category: z.enum(["individual","company"]).default("individual"),
  email: z.string().email(),
  phone: z.string(),
  status: z.enum(["active","inactive"]).default("active"),
  notes: z.string().optional().default(""),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type Tenant = z.infer<typeof TenantSchema>;

export const LeaseSchema = z.object({
  id: z.string(),
  ref: z.string(),
  propertyId: z.string(),
  unitId: z.string(),
  tenantId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  rentAmount: z.number().nonnegative(),
  deposit: z.number().nonnegative().default(0),
  frequency: z.enum(["monthly","quarterly","yearly"]).default("monthly"),
  status: z.enum(["draft","active","expiring","expired","terminated"]).default("draft"),
  notes: z.string().optional().default(""),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type Lease = z.infer<typeof LeaseSchema>;

export const MaintenanceSchema = z.object({
  id: z.string(),
  ref: z.string(),
  propertyId: z.string(),
  unitId: z.string().optional(),
  category: z.enum(["plumbing","electrical","hvac","cleaning","painting","structural","appliances","general"]),
  description: z.string().min(2),
  priority: z.enum(["low","medium","high","urgent"]).default("medium"),
  status: z.enum(["new","reviewed","assigned","in_progress","completed","archived"]).default("new"),
  dueDate: z.string().optional(),
  vendorId: z.string().optional(),
  estimatedCost: z.number().nonnegative().default(0),
  actualCost: z.number().nonnegative().optional(),
  completionNotes: z.string().optional().default(""),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type MaintenanceRequest = z.infer<typeof MaintenanceSchema>;

export const InspectionSchema = z.object({
  id: z.string(),
  propertyId: z.string(),
  unitId: z.string().optional(),
  type: z.enum(["move_in","move_out","routine","safety","maintenance"]),
  scheduledAt: z.string(),
  status: z.enum(["scheduled","in_progress","completed"]).default("scheduled"),
  checklist: z.array(z.object({ label: z.string(), done: z.boolean().default(false), rating: z.number().min(0).max(5).default(0) })).default([]),
  notes: z.string().optional().default(""),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type Inspection = z.infer<typeof InspectionSchema>;

export const VendorSchema = z.object({
  id: z.string(),
  company: z.string().min(2),
  category: z.string(),
  contact: z.string(),
  area: z.string().default(""),
  rating: z.number().min(0).max(5).default(0),
  notes: z.string().optional().default(""),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type Vendor = z.infer<typeof VendorSchema>;

export const DocumentSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(["property","lease","inspection","maintenance","ownership","vendor","other"]),
  propertyId: z.string().optional(),
  tenantId: z.string().optional(),
  expiresAt: z.string().optional(),
  tags: z.array(z.string()).default([]),
  status: z.enum(["valid","expiring","expired"]).default("valid"),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type DocumentRecord = z.infer<typeof DocumentSchema>;

export const FinanceSchema = z.object({
  id: z.string(),
  propertyId: z.string(),
  unitId: z.string().optional(),
  type: z.enum(["income","expense"]),
  category: z.string(),
  amount: z.number(),
  date: z.string(),
  note: z.string().optional().default(""),
  createdAt: z.number(),
});
export type FinancialRecord = z.infer<typeof FinanceSchema>;

export const CalendarEventSchema = z.object({
  id: z.string(),
  title: z.string(),
  kind: z.enum(["lease_start","lease_end","renewal","inspection","maintenance","document_expiry","other"]),
  date: z.string(),
  propertyId: z.string().optional(),
  note: z.string().optional().default(""),
});
export type CalendarEvent = z.infer<typeof CalendarEventSchema>;
