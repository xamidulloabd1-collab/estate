export const dict = {
  uz: {
    brand: "EstateOS", tagline: "Har bir mulk. Bitta aqlli ish maydoni.",
    nav: {
      overview:"Umumiy", properties:"Mulkлар", portfolioMap:"Portfel xaritasi", units:"Unit va joylar",
      tenants:"Ijarachilar", leases:"Ijaralar", maintenance:"Texnik xizmat", inspections:"Inspeksiyalar",
      documents:"Hujjatlar", vendors:"Vendorlar", finance:"Moliya", analytics:"Analitika",
      calendar:"Kalendar", settings:"Sozlamalar",
    },
    actions: { create:"Yangi", edit:"Tahrirlash", delete:"O'chirish", archive:"Arxivlash", save:"Saqlash", cancel:"Bekor", search:"Qidirish...", exportCSV:"CSV eksport", resetDemo:"Demo reset", backup:"Backup", import:"Import" },
    common: { total:"Jami", occupied:"Band", vacant:"Bo'sh", occupancy:"Bandlik", income:"Daromad", expense:"Xarajat", active:"Faol", archived:"Arxiv", vacantShort:"Bo'sh", status:"Holat", priority:"Muhimlik", type:"Turi", city:"Shahar", address:"Manzil", actions:"Amallar" },
  },
  ru: {
    brand: "EstateOS", tagline: "Каждый объект. Одно умное рабочее пространство.",
    nav: {
      overview:"Обзор", properties:"Объекты", portfolioMap:"Карта портфеля", units:"Юниты", tenants:"Арендаторы",
      leases:"Договоры", maintenance:"Обслуживание", inspections:"Инспекции", documents:"Документы",
      vendors:"Подрядчики", finance:"Финансы", analytics:"Аналитика", calendar:"Календарь", settings:"Настройки",
    },
    actions: { create:"Создать", edit:"Изменить", delete:"Удалить", archive:"Архив", save:"Сохранить", cancel:"Отмена", search:"Поиск...", exportCSV:"Экспорт CSV", resetDemo:"Сброс демо", backup:"Бэкап", import:"Импорт" },
    common: { total:"Всего", occupied:"Занято", vacant:"Свободно", occupancy:"Заполняемость", income:"Доход", expense:"Расход", active:"Активно", archived:"Архив", vacantShort:"Свободно", status:"Статус", priority:"Приоритет", type:"Тип", city:"Город", address:"Адрес", actions:"Действия" },
  },
  en: {
    brand: "EstateOS", tagline: "Every property. One intelligent workspace.",
    nav: {
      overview:"Overview", properties:"Properties", portfolioMap:"Portfolio Map", units:"Units & Spaces", tenants:"Tenants",
      leases:"Leases", maintenance:"Maintenance", inspections:"Inspections", documents:"Documents",
      vendors:"Vendors", finance:"Finance Records", analytics:"Analytics", calendar:"Calendar", settings:"Settings",
    },
    actions: { create:"Create", edit:"Edit", delete:"Delete", archive:"Archive", save:"Save", cancel:"Cancel", search:"Search...", exportCSV:"Export CSV", resetDemo:"Reset Demo", backup:"Backup", import:"Import" },
    common: { total:"Total", occupied:"Occupied", vacant:"Vacant", occupancy:"Occupancy", income:"Income", expense:"Expense", active:"Active", archived:"Archived", vacantShort:"Vacant", status:"Status", priority:"Priority", type:"Type", city:"City", address:"Address", actions:"Actions" },
  },
} as const;

export type Locale = keyof typeof dict;
export const useT = () => {
  const locale = require("@/store/ui").useUI((s: any) => s.locale) as Locale;
  return dict[locale];
};

export function fmtMoney(n: number, locale: string = "uz") {
  return new Intl.NumberFormat(locale, { style: "currency", currency: "UZS", maximumFractionDigits: 0 }).format(n);
}
