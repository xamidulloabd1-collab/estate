import Dexie, { Table } from "dexie";
import type {
  Property, Unit, Tenant, Lease, MaintenanceRequest,
  Inspection, Vendor, DocumentRecord, FinancialRecord, CalendarEvent,
} from "@/lib/schemas";

export class EstateDB extends Dexie {
  properties!: Table<Property, string>;
  units!: Table<Unit, string>;
  tenants!: Table<Tenant, string>;
  leases!: Table<Lease, string>;
  maintenance!: Table<MaintenanceRequest, string>;
  inspections!: Table<Inspection, string>;
  vendors!: Table<Vendor, string>;
  documents!: Table<DocumentRecord, string>;
  finance!: Table<FinancialRecord, string>;
  events!: Table<CalendarEvent, string>;

  constructor() {
    super("estateos_db");
    this.version(1).stores({
      properties: "id, ref, name, type, city, status",
      units: "id, propertyId, number, availability",
      tenants: "id, fullName, status",
      leases: "id, ref, propertyId, unitId, tenantId, status, endDate",
      maintenance: "id, propertyId, unitId, status, priority, dueDate",
      inspections: "id, propertyId, unitId, status, scheduledAt",
      vendors: "id, company, category",
      documents: "id, title, category, propertyId, tenantId, status",
      finance: "id, propertyId, type, category, date",
      events: "id, kind, date, propertyId",
    });
  }
}

export const db = new EstateDB();

export function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}
export function now() { return Date.now(); }
