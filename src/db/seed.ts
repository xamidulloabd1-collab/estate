import { db, uid, now } from "./database";
import type { Tenant, Inspection } from "@/lib/schemas";

export async function seedDemo() {
  const t = now();
  const cities = ["Toshkent", "Samarqand", "Buxoro", "Namangan"];
  const types = ["apartment", "office", "commercial", "house", "complex"] as const;

  const props = Array.from({ length: 12 }).map((_, i) => ({
    id: uid("prop"),
    ref: `UN-${1000 + i}`,
    name: [
      "Navoiy Residence", "Amir Temur Office", "Registon Plaza",
      "Chilonzor Loft", "Yunusobod Court", "Buxoro Trade Center",
      "Samarqand House", "Namangan Mall", "Tashkent Tower",
      "Olmazor Family", "Mirobod Studio", "Qibray Villa",
    ][i],
    type: types[i % types.length],
    address: `${10 + i} ${["Amir Temur", "Mustaqillik", "Navoiy", "Shota Rustaveli"][i % 4]} ko'chasi`,
    city: cities[i % cities.length],
    district: ["Yunusobod", "Mirobod", "Chilonzor"][i % 3],
    description: "UrbanNest Properties tomonidan boshqariladigan zamonaviy obyekt.",
    floors: 3 + (i % 6),
    totalUnits: 4 + (i % 6),
    yearBuilt: 2005 + (i % 18),
    areaSqm: 800 + i * 120,
    status: "active" as const,
    ownership: i % 3 === 0 ? "owned" : "managed",
    imageUrl: `https://picsum.photos/seed/estate${i}/800/520`,
    amenities: ["parking", "security", "elevator"].slice(0, 2 + (i % 2)),
    notes: "",
    lat: 41.3 + i * 0.02,
    lng: 69.2 + i * 0.03,
    createdAt: t,
    updatedAt: t,
  }));

  const units: any[] = [];
  props.forEach((p, pi) => {
    for (let u = 1; u <= 3; u++) {
      const availability: "vacant" | "occupied" = u === 2 ? "vacant" : "occupied";
      const furnished: "furnished" | "unfurnished" = u === 1 ? "furnished" : "unfurnished";
      units.push({
        id: uid("unit"),
        propertyId: p.id,
        number: `${pi + 1}${String.fromCharCode(64 + u)}`,
        floor: u,
        areaSqm: 45 + u * 10,
        bedrooms: 1 + (u % 2),
        bathrooms: 1,
        unitType: p.type === "office" ? "office" : "apartment",
        availability,
        furnished,
        notes: "",
        createdAt: t,
        updatedAt: t,
      });
    }
  });

  const tenantNames = [
    "Aziz Karimov", "Dilnoza Yusupova", "Jasur Toshmatov", "Malika Rahimova",
    "Sardor Aliyev", "Nodira Ismoilova", "Bekzod Ergashev", "Zulfiya Nazarova",
    "Otabek Qodirov", "Shahzoda Umarova", "Rustam Bekmurodov", "Kamola Sattorova",
    "Ilhom Juraev", "Gulnora Xolmatova", "Farrux Mirzayev", "Sevara Abdullayeva",
    "Anvar Sobirov", "Laylo Tursunova",
  ];

  const tenants: Tenant[] = tenantNames.map((name, i) => {
    const category: "individual" | "company" = i % 4 === 0 ? "company" : "individual";
    return {
      id: uid("ten"),
      fullName: name,
      category,
      email: `tenant${i + 1}@urbannest.demo`,
      phone: `+998 90 ${100 + i} ${20 + i} ${30 + i}`,
      status: "active",
      notes: "",
      createdAt: t,
      updatedAt: t,
    };
  });

  const leases: any[] = [];
  let tenantIdx = 0;
  units.forEach((u, i) => {
    if (u.availability === "occupied" && tenantIdx < tenants.length) {
      const start = new Date();
      start.setMonth(start.getMonth() - (i % 10));
      const end = new Date(start);
      end.setFullYear(end.getFullYear() + 1);
      const expiring = end.getTime() - Date.now() < 1000 * 60 * 60 * 24 * 60;
      const status: "expiring" | "active" = expiring ? "expiring" : "active";
      leases.push({
        id: uid("lease"),
        ref: `L-${2000 + i}`,
        propertyId: u.propertyId,
        unitId: u.id,
        tenantId: tenants[tenantIdx].id,
        startDate: start.toISOString().slice(0, 10),
        endDate: end.toISOString().slice(0, 10),
        rentAmount: 2500000 + (i % 6) * 500000,
        deposit: 5000000,
        frequency: "monthly",
        status,
        notes: "",
        createdAt: t,
        updatedAt: t,
      });
      tenantIdx++;
    }
  });

  const vendorNames = [
    "Toshkent Plumbing", "Spark Electric", "CoolAir HVAC", "CleanPro",
    "PaintMaster", "BuildStruct", "ApplianceFix", "General Repairs",
  ];
  const vendors = vendorNames.map((company, i) => ({
    id: uid("vend"),
    company,
    category: ["plumbing", "electrical", "hvac", "cleaning", "painting", "structural", "appliances", "general"][i],
    contact: `+998 71 ${200 + i} 00 ${10 + i}`,
    area: "Toshkent",
    rating: 3.5 + (i % 3) * 0.5,
    notes: "",
    createdAt: t,
    updatedAt: t,
  }));

  const mntCategories = ["plumbing", "electrical", "hvac", "cleaning", "general"] as const;
  const mntPriorities = ["low", "medium", "high", "urgent"] as const;
  const mntStatuses = ["new", "reviewed", "assigned", "in_progress", "completed"] as const;
  const mntDescriptions = [
    "Oqayotgan jo'mrak", "Chiroq ishlamayapti", "Konditsioner xizmat",
    "Tozalash kerak", "Umumiy ta'mirlash",
  ];

  const maintenance = Array.from({ length: 10 }).map((_, i) => {
    const p = props[i % props.length];
    const u = units.find((x) => x.propertyId === p.id);
    return {
      id: uid("mnt"),
      ref: `M-${3000 + i}`,
      propertyId: p.id,
      unitId: u?.id,
      category: mntCategories[i % mntCategories.length],
      description: mntDescriptions[i % mntDescriptions.length],
      priority: mntPriorities[i % mntPriorities.length],
      status: mntStatuses[i % mntStatuses.length],
      dueDate: new Date(Date.now() + (i - 2) * 86400000).toISOString().slice(0, 10),
      vendorId: vendors[i % vendors.length].id,
      estimatedCost: 300000 + i * 50000,
      actualCost: i % 5 === 4 ? 350000 + i * 40000 : undefined,
      completionNotes: "",
      createdAt: t,
      updatedAt: t,
    };
  });

  const inspTypes = ["move_in", "move_out", "routine", "safety", "maintenance"] as const;

  const inspections: Inspection[] = Array.from({ length: 6 }).map((_, i) => {
    const p = props[i % props.length];
    const completed = i < 2;
    const status: "completed" | "scheduled" = completed ? "completed" : "scheduled";
    return {
      id: uid("insp"),
      propertyId: p.id,
      unitId: units.find((x) => x.propertyId === p.id)?.id,
      type: inspTypes[i % inspTypes.length],
      scheduledAt: new Date(Date.now() + (i + 1) * 86400000).toISOString(),
      status,
      checklist: [
        { label: "Eshik/qulflar", done: completed, rating: completed ? 4 : 0 },
        { label: "Santexnika", done: completed, rating: completed ? 5 : 0 },
        { label: "Elektr", done: completed, rating: completed ? 4 : 0 },
      ],
      notes: "",
      createdAt: t,
      updatedAt: t,
    };
  });

  const docTitles = [
    "Kadastr guvohnomasi", "Ijara shartnomasi", "Texnik pasport",
    "Sug'urta polisi", "Inspeksiya hisoboti", "Vendor shartnomasi",
    "Moliyaviy hisobot", "Boshqa hujjat",
  ];
  const docCategories = [
    "ownership", "lease", "property", "inspection",
    "inspection", "vendor", "other", "other",
  ] as const;

  const documents = docTitles.map((title, i) => ({
    id: uid("doc"),
    title,
    category: docCategories[i % docCategories.length],
    propertyId: props[i % props.length].id,
    tenantId: i === 1 ? tenants[0].id : undefined,
    expiresAt: i % 3 === 0 ? new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10) : undefined,
    tags: ["demo"],
    status: "valid" as const,
    createdAt: t,
    updatedAt: t,
  }));

  const finance: any[] = [];
  props.forEach((p, i) => {
    for (let m = 0; m < 6; m++) {
      finance.push({
        id: uid("fin"),
        propertyId: p.id,
        type: "income" as const,
        category: "rent",
        amount: 3500000 + (i % 5) * 400000,
        date: new Date(Date.now() - m * 30 * 86400000).toISOString().slice(0, 10),
        note: "Ijara to'lovi",
        createdAt: t,
      });
      finance.push({
        id: uid("fin"),
        propertyId: p.id,
        type: "expense" as const,
        category: ["utilities", "maintenance", "management"][m % 3],
        amount: 400000 + (i % 4) * 60000,
        date: new Date(Date.now() - m * 30 * 86400000).toISOString().slice(0, 10),
        note: "Xarajat",
        createdAt: t,
      });
    }
  });

  const events = leases.slice(0, 8).map((l, i) => {
    const kind: "lease_start" | "lease_end" = i % 2 === 0 ? "lease_start" : "lease_end";
    return {
      id: uid("evt"),
      title: `Ijara ${i % 2 === 0 ? "boshlanishi" : "tugashi"}: ${l.ref}`,
      kind,
      date: i % 2 === 0 ? l.startDate : l.endDate,
      propertyId: l.propertyId,
      note: "",
    };
  });

  await db.transaction(
    "rw",
    [
      db.properties, db.units, db.tenants, db.leases, db.maintenance,
      db.inspections, db.vendors, db.documents, db.finance, db.events,
    ],
    async () => {
      await db.properties.bulkPut(props);
      await db.units.bulkPut(units);
      await db.tenants.bulkPut(tenants);
      await db.leases.bulkPut(leases);
      await db.vendors.bulkPut(vendors);
      await db.maintenance.bulkPut(maintenance);
      await db.inspections.bulkPut(inspections);
      await db.documents.bulkPut(documents);
      await db.finance.bulkPut(finance);
      await db.events.bulkPut(events);
    }
  );
}

export async function resetDemo() {
  await db.delete();
  location.reload();
}

export async function exportBackup() {
  const data: any = {};
  for (const table of db.tables) data[table.name] = await table.toArray();
  const blob = new Blob([JSON.stringify({ version: 1, data }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `estateos-backup-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function importBackup(file: File) {
  const text = await file.text();
  const parsed = JSON.parse(text);
  await db.transaction("rw", db.tables, async () => {
    for (const table of db.tables) {
      const rows = parsed.data[table.name] || [];
      await table.clear();
      await table.bulkPut(rows);
    }
  });
}