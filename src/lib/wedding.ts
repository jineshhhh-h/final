/** Everything printed on the invitation. Change words here, not in the components. */
export const wedding = {
  hastMelapAt: "2027-02-02T16:45:00+05:30",
  shloka: ["वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।", "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥"],
  invocations: [
    "श्री गणेशाय नमः",
    "श्री ऋषभनाथाय नमः",
    "श्री मुनिसुव्रत स्वामीनाथाय नमः",
    "श्री घंटाकर्ण महावीराय नमः",
    "श्री अंबे माताय नमः",
  ],
  couple: [
    {
      name: "Yash",
      study: "M.B.A. Marketing",
      child: "Son of",
      parents: ["A.Sou. Alkaben", "& Rajeshbhai Lalan"],
      grandchild: "Grandson of",
      grandparent: "Matrushri Nirmalaben Mulchand Ravji Lalan",
      village: "Koday",
    },
    {
      name: "Maansi",
      study: "M.B.A. Marketing",
      child: "Daughter of",
      parents: ["Late Prajnaben", "& Jiteshbhai Devshi Gosrani"],
      grandchild: "Granddaughter of",
      grandparent: "Matrushri Savitaben Devshi Gosrani",
      village: "Sodsala",
    },
  ],
  venue: {
    name: "Shree Halari Visha Oshwal Samaj",
    lines: [
      "118/112, Dada Saheb Phalke Road",
      "Opp. Ranjit Studio, Dadar (East)",
      "Mumbai 400 014",
    ],
    maps: "https://www.google.com/maps/search/?api=1&query=Halari+Visha+Oshwal+Samaj+Dada+Saheb+Phalke+Road+Dadar+East+Mumbai",
  },
  hosts: [
    { name: "Alka Rajesh Lalan" },
    { name: "Meena Nilesh Furia", relation: "Fui · Fuva", place: "Bidada" },
    { name: "Sumitra Ramesh Gala", relation: "Mama · Mami", place: "Bidada" },
    { name: "Dimple Harshad Gala", relation: "Mama · Mami", place: "Bidada" },
    { name: "Ranjan Shantilal Dedhia", relation: "Masa · Masi", place: "Bhujpur" },
    { name: "Siddhi Aditya Talati", relation: "Sister · Brother-in-law", place: "Pratapgarh" },
    { name: "Charmi Punit Vadhan", relation: "Uncle · Aunt", place: "Rav" },
  ] as { name: string; relation?: string; place?: string }[],
};

export type Remaining = { days: number; hours: number; minutes: number; seconds: number };

/** Time left until `target`, or null once it has arrived. */
export function timeUntil(target: string, now: number): Remaining | null {
  const s = Math.floor((new Date(target).getTime() - now) / 1000);
  if (s <= 0) return null;
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}
