const DIVISIONS = ["gd", "rg", "ab", "d1", "l1"];

const DIVISION_LABELS = {
  gd: "GD — Gold",
  rg: "RG — Rose Gold",
  ab: "AB — Aravat Bengal",
  d1: "D1 — Diamond",
  l1: "L1 — Luv Diamond"
};

const STATUS_CONFIG = {
  WHITE: {
    label: "Within Credit Date",
    pillBg: "bg-slate-50 text-slate-900",
    leftBg: "bg-amber-50/70 text-amber-900",
    border: "border-slate-300",
    headerBg: "bg-slate-100 text-slate-800"
  },
  GREEN: {
    label: "Due Payment",
    pillBg: "bg-emerald-50/70 text-emerald-950",
    leftBg: "bg-emerald-100/80 text-emerald-900",
    border: "border-emerald-300",
    headerBg: "bg-emerald-100/80 text-emerald-950"
  },
  ORANGE: {
    label: "Credit Day + 10 Grace Day",
    pillBg: "bg-amber-50/70 text-amber-950",
    leftBg: "bg-amber-100/80 text-amber-900",
    border: "border-amber-300",
    headerBg: "bg-amber-100/80 text-amber-950"
  },
  RED: {
    label: "Critical Overdue",
    pillBg: "bg-rose-50/70 text-rose-950",
    leftBg: "bg-rose-100/80 text-rose-900",
    border: "border-rose-300",
    headerBg: "bg-rose-100/80 text-rose-950"
  },
  ALL_COLORS: {
    label: "TOTAL (All Colors)",
    pillBg: "bg-amber-50 text-slate-950",
    leftBg: "bg-amber-200/80 text-amber-950",
    border: "border-amber-400",
    headerBg: "bg-amber-200/80 text-amber-950"
  },
  PBS_ALL: {
    label: "PBS AMT (All Colors)",
    pillBg: "bg-purple-50 text-purple-950",
    leftBg: "bg-purple-100 text-purple-900",
    border: "border-purple-300",
    headerBg: "bg-purple-100/80 text-purple-950"
  }
};

let PARTIES_DATA = [
  {
    id: 1,
    code: "C-1042",
    name: "MANISH (Zaveri Bullion)",
    zone: "West",
    paymentIncharge: "Ramesh Sharma",
    salesIncharge: "Kiran Patil",
    zoneIncharge: "Vikas Deshmukh",
    orders: [
      {
        orderNo: "ORD-101",
        orderDate: "02-Nov-2026",
        status: "WHITE",
        divisions: {
          gd: { gr: 60, fineAmt: 8500000, otherAmt: 450000, pbsAmt: 6200000 },
          rg: { gr: 25, fineAmt: 3500000, otherAmt: 180000, pbsAmt: 2400000 },
          ab: { gr: 15, fineAmt: 2100000, otherAmt: 120000, pbsAmt: 1500000 },
          d1: { gr: 14, fineAmt: 800000,  otherAmt: 60000,  pbsAmt: 1200000 },
          l1: { gr: 10, fineAmt: 250000,  otherAmt: 50000,  pbsAmt: 700000 }
        }
      },
      {
        orderNo: "ORD-108",
        orderDate: "09-Nov-2026",
        status: "GREEN",
        divisions: {
          gd: { gr: 20, fineAmt: 2100000, otherAmt: 90000, pbsAmt: 2500000 },
          rg: { gr: 10, fineAmt: 1100000, otherAmt: 45000, pbsAmt: 1200000 },
          ab: { gr: 5,  fineAmt: 550000,  otherAmt: 25000, pbsAmt: 800000 },
          d1: { gr: 8,  fineAmt: 420000,  otherAmt: 20000, pbsAmt: 1200000 },
          l1: { gr: 2,  fineAmt: 180000,  otherAmt: 10000, pbsAmt: 805000 }
        }
      }
    ]
  },
  {
    id: 2,
    code: "C-2089",
    name: "Kalyan Jewellers Regional Hub",
    zone: "South",
    paymentIncharge: "S. Venkat",
    salesIncharge: "M. Namboodiri",
    zoneIncharge: "A. Ramanathan",
    orders: [
      {
        orderNo: "ORD-204",
        orderDate: "05-Nov-2026",
        status: "GREEN",
        divisions: {
          gd: { gr: 30, fineAmt: 400000, otherAmt: 25000, pbsAmt: 700000 },
          rg: { gr: 20, fineAmt: 220000, otherAmt: 15000, pbsAmt: 450000 },
          ab: { gr: 15, fineAmt: 150000, otherAmt: 10000, pbsAmt: 350000 },
          d1: { gr: 55, fineAmt: 310000, otherAmt: 45000, pbsAmt: 750000 },
          l1: { gr: 20, fineAmt: 40000,  otherAmt: 10000, pbsAmt: 250000 }
        }
      },
      {
        orderNo: "ORD-219",
        orderDate: "12-Nov-2026",
        status: "WHITE",
        divisions: {
          gd: { gr: 12, fineAmt: 180000, otherAmt: 12000, pbsAmt: 300000 },
          rg: { gr: 8,  fineAmt: 95000,  otherAmt: 8000,  pbsAmt: 150000 },
          ab: { gr: 5,  fineAmt: 60000,  otherAmt: 5000,  pbsAmt: 100000 },
          d1: { gr: 15, fineAmt: 140000, otherAmt: 15000, pbsAmt: 250000 },
          l1: { gr: 5,  fineAmt: 30000,  otherAmt: 5000,  pbsAmt: 100000 }
        }
      }
    ]
  },
  {
    id: 3,
    code: "C-3011",
    name: "Shree Ganesh Antique Works",
    zone: "West",
    paymentIncharge: "Nitin Solanki",
    salesIncharge: "Pooja Shah",
    zoneIncharge: "Vikas Deshmukh",
    orders: [
      {
        orderNo: "ORD-312",
        orderDate: "18-Oct-2026",
        status: "ORANGE",
        divisions: {
          gd: { gr: 5,  fineAmt: 40000,  otherAmt: 5000,  pbsAmt: 90000 },
          rg: { gr: 4,  fineAmt: 30000,  otherAmt: 4000,  pbsAmt: 70000 },
          ab: { gr: 10, fineAmt: 110000, otherAmt: 16000, pbsAmt: 180000 },
          d1: { gr: 3,  fineAmt: 25000,  otherAmt: 3000,  pbsAmt: 60000 },
          l1: { gr: 2,  fineAmt: 15000,  otherAmt: 2000,  pbsAmt: 50000 }
        }
      }
    ]
  },
  {
    id: 4,
    code: "C-4099",
    name: "Tribhovandas & Sons",
    zone: "North",
    paymentIncharge: "Harpreet Singh",
    salesIncharge: "Amit Verma",
    zoneIncharge: "Rajeev Chawla",
    orders: [
      {
        orderNo: "ORD-401",
        orderDate: "14-Sep-2026",
        status: "RED",
        divisions: {
          gd: { gr: 45, fineAmt: 6200000, otherAmt: 320000, pbsAmt: 5400000 },
          rg: { gr: 18, fineAmt: 2400000, otherAmt: 110000, pbsAmt: 2200000 },
          ab: { gr: 12, fineAmt: 1500000, otherAmt: 90000,  pbsAmt: 1800000 },
          d1: { gr: 15, fineAmt: 1850000, otherAmt: 140000, pbsAmt: 3100000 },
          l1: { gr: 10, fineAmt: 950000,  otherAmt: 60000,  pbsAmt: 1700000 }
        }
      },
      {
        orderNo: "ORD-422",
        orderDate: "24-Oct-2026",
        status: "ORANGE",
        divisions: {
          gd: { gr: 15, fineAmt: 1800000, otherAmt: 85000, pbsAmt: 1400000 },
          rg: { gr: 8,  fineAmt: 900000,  otherAmt: 40000, pbsAmt: 750000 },
          ab: { gr: 5,  fineAmt: 450000,  otherAmt: 25000, pbsAmt: 500000 },
          d1: { gr: 7,  fineAmt: 650000,  otherAmt: 35000, pbsAmt: 800000 },
          l1: { gr: 5,  fineAmt: 350000,  otherAmt: 15000, pbsAmt: 450000 }
        }
      }
    ]
  },
  {
    id: 5,
    code: "C-5120",
    name: "Mehta Diamond Castings",
    zone: "East",
    paymentIncharge: "Subhash Roy",
    salesIncharge: "Animesh Sen",
    zoneIncharge: "Debabrata Ghosh",
    orders: [
      {
        orderNo: "ORD-510",
        orderDate: "07-Nov-2026",
        status: "WHITE",
        divisions: {
          gd: { gr: 40, fineAmt: 2800000, otherAmt: 120000, pbsAmt: 2100000 },
          rg: { gr: 75, fineAmt: 3200000, otherAmt: 210000, pbsAmt: 1800000 },
          ab: { gr: 25, fineAmt: 950000,  otherAmt: 65000,  pbsAmt: 900000 },
          d1: { gr: 30, fineAmt: 820000,  otherAmt: 85000,  pbsAmt: 1100000 },
          l1: { gr: 10, fineAmt: 130000,  otherAmt: 20000,  pbsAmt: 500000 }
        }
      }
    ]
  }
];