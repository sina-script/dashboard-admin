const users = [
  {
    id: 1,
    firstname: "Ehsan",
    lastname: "Karami",
    age: 45,
    role: "Employee",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    firstname: "Sina",
    lastname: "Mohammadi",
    age: 28,
    role: "Admin",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    firstname: "Ali",
    lastname: "Rezaei",
    age: 34,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    firstname: "Zahra",
    lastname: "Hosseini",
    age: 26,
    role: "Employee",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    firstname: "Amir",
    lastname: "Kazemi",
    age: 31,
    role: "Support",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    firstname: "Maryam",
    lastname: "Akbari",
    age: 29,
    role: "Marketer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 7,
    firstname: "Sara",
    lastname: "Ebrahimi",
    age: 24,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 8,
    firstname: "Hossein",
    lastname: "Bagheri",
    age: 42,
    role: "Employee",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 9,
    firstname: "Niloufar",
    lastname: "Abbasi",
    age: 27,
    role: "Support",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 10,
    firstname: "Mohammad",
    lastname: "Karimi",
    age: 36,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 11,
    firstname: "Pouya",
    lastname: "Sharifi",
    age: 30,
    role: "Marketer",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 12,
    firstname: "Mahsa",
    lastname: "Sadeghi",
    age: 33,
    role: "Admin",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 13,
    firstname: "Reza",
    lastname: "Naseri",
    age: 39,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 14,
    firstname: "Fatemeh",
    lastname: "Asadi",
    age: 25,
    role: "Employee",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 15,
    firstname: "Kamran",
    lastname: "Moradi",
    age: 40,
    role: "Support",
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 16,
    firstname: "Arezoo",
    lastname: "Rostami",
    age: 28,
    role: "Marketer",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 17,
    firstname: "Omid",
    lastname: "Yousefi",
    age: 32,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 18,
    firstname: "Elham",
    lastname: "Heidari",
    age: 26,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1517456793572-1d8efd6dc135?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 19,
    firstname: "Babak",
    lastname: "Mahdavi",
    age: 45,
    role: "Employee",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 20,
    firstname: "Sheida",
    lastname: "Farahmand",
    age: 29,
    role: "Support",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 21,
    firstname: "Danial",
    lastname: "Zamani",
    age: 31,
    role: "Marketer",
    image:
      "https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 22,
    firstname: "Farnaz",
    lastname: "Mousavi",
    age: 38,
    role: "Admin",
    image:
      "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 23,
    firstname: "Saeed",
    lastname: "Jamali",
    age: 35,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 24,
    firstname: "Roya",
    lastname: "Tehrani",
    age: 27,
    role: "Employee",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 25,
    firstname: "Peyman",
    lastname: "Soltani",
    age: 33,
    role: "Support",
    image:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 26,
    firstname: "Parisa",
    lastname: "Najafi",
    age: 24,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 27,
    firstname: "Kian",
    lastname: "Khalili",
    age: 29,
    role: "Marketer",
    image:
      "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 28,
    firstname: "Samira",
    lastname: "Bayat",
    age: 30,
    role: "Customer",
    image:
      "https://images.unsplash.com/photo-1521566652839-697aa473761a?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 29,
    firstname: "Navid",
    lastname: "Afshar",
    age: 37,
    role: "Employee",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 30,
    firstname: "Neda",
    lastname: "Ghasemi",
    age: 28,
    role: "Support",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
  },
];

const usersTitle = ["ID","First Name","Last Name","Age","Role", "Profile","Edit" ];

export { users, usersTitle };
