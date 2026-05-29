// Unfazed Streetwear Market — P&L data
// Editable in-app; these are realistic placeholder figures.
// Each leaf line item carries an `amount` (the editable value).
// Section/grand totals are computed live in the app.

window.UNFAZED_EVENTS = [
  {
    id: "fanum-sep-2025",
    host: "Fanum",
    handle: "@fanum",
    monthLabel: "Sep",
    yearLabel: "2025",
    dateLong: "September 13, 2025",
    city: "Atlanta, GA",
    venue: "Foundry at Puritan Mill",
    attendance: 3200,
    image: "fanum-ticketing.png",
    imageCaption: "Eventbrite — event sales breakdown · Net sales $7,003 (online)",
    revenue: {
      vendor: [
        { label: "Full booths (10×10)", note: "30 × $1,000", amount: 30000 },
        { label: "Half booths", note: "60 × $650", amount: 39000 },
        { label: "Food vendors", note: "Collective", amount: 4000 },
      ],
      ticket: [
        { label: "Online sales", note: "Eventbrite — net", amount: 7003 },
        { label: "At-door sales", note: "Cash / day-of", amount: 4000 },
      ],
    },
    costs: {
      venue: [
        { label: "Space rental", note: "Foundry at Puritan Mill — 1 day", amount: 9000 },
        { label: "Security & staffing", note: "", amount: 1000 },
        { label: "Production & equipment", note: "Stage, AV, lighting", amount: 1500 },
        { label: "Permits & insurance", note: "", amount: 500 },
      ],
      host: [
        { label: "Talent fee", note: "Fanum appearance", amount: 36000 },
        { label: "Travel & hospitality", note: "", amount: 3000 },
        { label: "Content & promo", note: "Social pushes, recap", amount: 1000 },
      ],
      marketing: [
        { label: "Facebook ads", note: "Paid social", amount: 1700 },
      ],
    },
  },
  {
    id: "duke-dec-2025",
    host: "Duke Dennis",
    handle: "@dukedennis",
    monthLabel: "Dec",
    yearLabel: "2025",
    dateLong: "December 20, 2025",
    city: "Atlanta, GA",
    venue: "Foundry at Puritan Mill",
    attendance: 4500,
    image: "duke-ticketing.png",
    imageCaption: "Eventbrite — event sales breakdown · Net sales $13,740 (online)",
    revenue: {
      vendor: [
        { label: "Full booths (10×10)", note: "30 × $1,000", amount: 30000 },
        { label: "Half booths", note: "60 × $650", amount: 39000 },
        { label: "Food vendors", note: "Collective", amount: 4000 },
      ],
      ticket: [
        { label: "Online sales", note: "Eventbrite — net", amount: 13740 },
        { label: "At-door sales", note: "Cash / day-of", amount: 4370 },
      ],
    },
    costs: {
      venue: [
        { label: "Space rental", note: "Foundry at Puritan Mill — 1 day", amount: 9000 },
        { label: "Security & staffing", note: "", amount: 1000 },
        { label: "Production & equipment", note: "Stage, AV, lighting", amount: 1500 },
        { label: "Permits & insurance", note: "", amount: 500 },
      ],
      host: [
        { label: "Talent fee", note: "Duke Dennis appearance", amount: 43500 },
        { label: "Travel & hospitality", note: "", amount: 3000 },
        { label: "Content & promo", note: "Social pushes, recap", amount: 1000 },
      ],
      marketing: [
        { label: "Ad spend", note: "Paid social & promo", amount: 3500 },
      ],
    },
  },
  {
    id: "quan-feb-2026",
    host: "Quan",
    handle: "@quan",
    monthLabel: "Feb",
    yearLabel: "2026",
    dateLong: "February 14, 2026",
    city: "Atlanta, GA",
    venue: "Foundry at Puritan Mill",
    attendance: 1800,
    image: "quan-ticketing.png",
    imageCaption: "Eventbrite — event sales breakdown · Net sales $13,908 (online)",
    headerNote: "The Quan market — at a lean $25,000 host cost — gave us the runway to plan ahead for both DDG & Quavo.",
    revenue: {
      vendor: [
        { label: "Full booths (10×10)", note: "30 × $1,000", amount: 30000 },
        { label: "Half booths", note: "60 × $650", amount: 39000 },
        { label: "Food vendors", note: "Collective", amount: 1500 },
      ],
      ticket: [
        { label: "Online sales", note: "Eventbrite — net", amount: 13908 },
        { label: "At-door sales", note: "Cash / day-of", amount: 3703 },
      ],
    },
    costs: {
      venue: [
        { label: "Space rental", note: "Foundry at Puritan Mill — 1 day", amount: 9000 },
        { label: "Security & staffing", note: "", amount: 1000 },
        { label: "Production & equipment", note: "Stage, AV, lighting", amount: 1500 },
        { label: "Permits & insurance", note: "", amount: 500 },
      ],
      host: [
        { label: "Talent fee", note: "Quan appearance", amount: 21000 },
        { label: "Travel & hospitality", note: "", amount: 3000 },
        { label: "Content & promo", note: "Social pushes, recap", amount: 1000 },
      ],
      marketing: [
        { label: "Ad spend", note: "Paid social & promo", amount: 6000 },
      ],
    },
  },
  {
    id: "yachty-apr-2026",
    host: "Lil Yachty",
    handle: "@lilyachty",
    monthLabel: "Apr",
    yearLabel: "2026",
    dateLong: "April 18, 2026",
    city: "Atlanta, GA",
    venue: "Foundry at Puritan Mill",
    attendance: 5200,
    image: "yachty-ticketing.png",
    imageCaption: "Posh — event overview · Total revenue $19,613.70 (new ticketing platform)",
    headerNote: "Ticketing for this market moved to Posh — our new platform — capturing $18,356 online and $1,380 in-person.",
    revenue: {
      vendor: [
        { label: "Full booths (10×10)", note: "30 × $1,000 + $2,000 forfeited (2 brands dropped)", amount: 32000 },
        { label: "Half booths", note: "60 × $650", amount: 39000 },
        { label: "Food vendors", note: "Collective", amount: 2500 },
      ],
      ticket: [
        { label: "Online sales", note: "Posh — new platform", amount: 18356 },
        { label: "In-person sales", note: "Posh — day-of", amount: 1380 },
        { label: "Cash sales", note: "At door", amount: 1345 },
      ],
      sponsorship: [
        { label: "Yacht Water", note: "Secured", amount: 7000 },
      ],
    },
    costs: {
      venue: [
        { label: "Space rental", note: "Foundry at Puritan Mill — 1 day", amount: 9000 },
        { label: "Security & staffing", note: "", amount: 1000 },
        { label: "Production & equipment", note: "Stage, AV, lighting", amount: 1500 },
        { label: "Permits & insurance", note: "", amount: 500 },
      ],
      host: [
        { label: "Talent fee", note: "Lil Yachty appearance", amount: 46000 },
        { label: "Travel & hospitality", note: "", amount: 3000 },
        { label: "Content & promo", note: "Social pushes, recap", amount: 1000 },
      ],
      marketing: [
        { label: "Ad spend", note: "Paid social & promo", amount: 2000 },
      ],
    },
  },
  {
    id: "ddg-jun-2026",
    host: "DDG",
    handle: "@ddg",
    monthLabel: "Jun",
    yearLabel: "2026",
    dateLong: "June 27, 2026",
    city: "Atlanta, GA",
    venue: "Foundry at Puritan Mill",
    attendance: 3800,
    ticketTitle: "Projected Ticket Revenue",
    image: "ddg-ticketing.png",
    imageCaption: "Eventbrite — 2025 event sales breakdown · Net sales $18,743 (online)",
    revenue: {
      vendor: [
        { label: "Full booths (10×10)", note: "30 × $1,000", amount: 30000 },
        { label: "Half booths", note: "60 × $650", amount: 39000 },
        { label: "Food vendors", note: "Collective", amount: 4000 },
      ],
      ticket: [
        { label: "Online sales", note: "Based on 2025 actuals", amount: 19000 },
      ],
    },
    costs: {
      venue: [
        { label: "Space rental", note: "Foundry at Puritan Mill — 1 day", amount: 9000 },
        { label: "Security & staffing", note: "", amount: 1000 },
        { label: "Production & equipment", note: "Stage, AV, lighting", amount: 1500 },
        { label: "Permits & insurance", note: "", amount: 500 },
      ],
      host: [
        { label: "Talent fee", note: "DDG appearance", amount: 36000 },
        { label: "Travel & hospitality", note: "", amount: 3000 },
        { label: "Content & promo", note: "Social pushes, recap", amount: 1000 },
      ],
      marketing: [
        { label: "Ad spend", note: "Paid social & promo", amount: 6500 },
      ],
    },
  },
  {
    id: "quavo-aug-2026",
    host: "Quavo",
    handle: "@quavo",
    monthLabel: "Aug",
    yearLabel: "2026",
    dateLong: "August 22, 2026",
    city: "Atlanta, GA",
    venue: "Foundry at Puritan Mill",
    attendance: 6000,
    ticketTitle: "Projected Ticket Revenue",
    headerNote: "Main objective: sponsorships cover all event costs for a 100% profit margin. Upcoming Aug 2026 — tickets projected at $20,000; sponsorship projected at $60,000 ($44,000 secured & counting).",
    revenue: {
      vendor: [
        { label: "Full booths (10×10)", note: "30 × $1,000", amount: 30000 },
        { label: "Half booths", note: "60 × $650", amount: 39000 },
        { label: "Food vendors", note: "Reduced — Raising Cane's initial presence", amount: 2000 },
      ],
      ticket: [
        { label: "Online + in-person", note: "Projected", amount: 20000 },
      ],
      sponsorship: [
        { label: "Nike", note: "Secured", amount: 15000 },
        { label: "Raising Cane's", note: "Secured", amount: 16000 },
        { label: "Fetti", note: "Secured", amount: 5000 },
        { label: "Hibbett Sports", note: "Secured", amount: 5000 },
        { label: "Crep Shoe Cleaner", note: "Secured", amount: 3000 },
        { label: "In pipeline", note: "Unsecured · & counting", amount: 16000 },
      ],
    },
    costs: {
      venue: [
        { label: "Space rental", note: "Foundry at Puritan Mill — 1 day", amount: 9000 },
        { label: "Security & staffing", note: "", amount: 1000 },
        { label: "Production & equipment", note: "Stage, AV, lighting", amount: 1500 },
        { label: "Permits & insurance", note: "", amount: 500 },
      ],
      host: [
        { label: "Talent fee", note: "Quavo appearance + performance", amount: 46000 },
        { label: "Travel & hospitality", note: "", amount: 3000 },
        { label: "Content & promo", note: "Social pushes, recap", amount: 1000 },
      ],
    },
  },
  {
    id: "tbd-oct-2026",
    host: "Host TBD",
    handle: "",
    monthLabel: "Oct",
    yearLabel: "2026",
    dateLong: "October 2026",
    city: "Atlanta, GA",
    venue: "Foundry at Puritan Mill",
    attendance: 0,
    ticketTBD: true,
    sponsorshipTBD: true,
    hostTBD: true,
    headerNote: "Host to be announced. Vendor revenue and venue cost are planning placeholders; tickets, sponsorship, and host cost are TBD.",
    revenue: {
      vendor: [
        { label: "Full booths (10×10)", note: "30 × $1,000", amount: 30000 },
        { label: "Half booths", note: "60 × $650", amount: 39000 },
        { label: "Food vendors", note: "Collective", amount: 4000 },
      ],
      ticket: [
        { label: "Online + in-person", note: "Event upcoming", amount: 0, tbd: true },
      ],
      sponsorship: [
        { label: "Sponsors", note: "Pipeline TBD", amount: 0, tbd: true },
      ],
    },
    costs: {
      venue: [
        { label: "Space rental", note: "Foundry at Puritan Mill — 1 day", amount: 9000 },
        { label: "Security & staffing", note: "", amount: 1000 },
        { label: "Production & equipment", note: "Stage, AV, lighting", amount: 1500 },
        { label: "Permits & insurance", note: "", amount: 500 },
      ],
      host: [
        { label: "Talent fee", note: "Host TBD", amount: 0, tbd: true },
      ],
    },
  },
  {
    id: "tbd-dec-2026",
    host: "Host TBD",
    handle: "",
    monthLabel: "Dec",
    yearLabel: "2026",
    dateLong: "December 2026",
    city: "Atlanta, GA",
    venue: "Foundry at Puritan Mill",
    attendance: 0,
    ticketTBD: true,
    sponsorshipTBD: true,
    hostTBD: true,
    headerNote: "Host to be announced. Vendor revenue and venue cost are planning placeholders; tickets, sponsorship, and host cost are TBD.",
    revenue: {
      vendor: [
        { label: "Full booths (10×10)", note: "30 × $1,000", amount: 30000 },
        { label: "Half booths", note: "60 × $650", amount: 39000 },
        { label: "Food vendors", note: "Collective", amount: 4000 },
      ],
      ticket: [
        { label: "Online + in-person", note: "Event upcoming", amount: 0, tbd: true },
      ],
      sponsorship: [
        { label: "Sponsors", note: "Pipeline TBD", amount: 0, tbd: true },
      ],
    },
    costs: {
      venue: [
        { label: "Space rental", note: "Foundry at Puritan Mill — 1 day", amount: 9000 },
        { label: "Security & staffing", note: "", amount: 1000 },
        { label: "Production & equipment", note: "Stage, AV, lighting", amount: 1500 },
        { label: "Permits & insurance", note: "", amount: 500 },
      ],
      host: [
        { label: "Talent fee", note: "Host TBD", amount: 0, tbd: true },
      ],
    },
  },
];
