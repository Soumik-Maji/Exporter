export const tmpdata = [
  {
    "Serial Number": 1,
    "Job Name": "automotive engineer",
    "Frequency": "monthly",
    "Status": "success",
    "Start Time": "11:13 AM",
    "End Time": "5:46 PM"
  },
  {
    "Serial Number": 2,
    "Job Name": "chartered public finance accountant",
    "Frequency": "weekly",
    "Status": "success",
    "Start Time": "6:13 AM",
    "End Time": "10:39 AM"
  },
  {
    "Serial Number": 3,
    "Job Name": "child psychotherapist",
    "Frequency": null,
    "Status": undefined,
    "Start Time": "11:41 AM",
    "End Time": "3:56 PM"
  },
  {
    "Serial Number": 4,
    "Job Name": "software engineer",
    "Frequency": "weekly",
    "Status": "in progress",
    "Start Time": "7:20 PM",
    "End Time": "9:18 PM"
  },
  {
    "Serial Number": undefined,
    "Job Name": "chartered loss adjuster",
    "Frequency": "hourly",
    "Status": "in progress",
    "Start Time": "8:47 PM",
    "End Time": "7:35 AM"
  },
  {
    "Serial Number": 5,
    "Job Name": "health physicist",
    "Frequency": "hourly",
    "Status": "success",
    "Start Time": "1:46 AM",
    "End Time": "9:40 AM"
  },
  {
    "Serial Number": 6,
    "Job Name": "clinical embryologist",
    "Frequency": "monthly",
    "Status": "success",
    "Start Time": "5:13 AM",
    "End Time": "8:00 AM"
  },
  {
    "Serial Number": 7,
    "Job Name": "health and safety adviser",
    "Frequency": "monthly",
    "Status": "scheduled",
    "Start Time": "10:36 PM",
    "End Time": "2:08 AM"
  },
  {
    "Serial Number": 8,
    "Job Name": "research (physical sciences) scientist",
    "Frequency": "hourly",
    "Status": "failed",
    "Start Time": "10:31 PM",
    "End Time": "6:22 AM"
  },
  {
    "Serial Number": 9,
    "Job Name": "herbalist",
    "Frequency": "hourly",
    "Status": "failed",
    "Start Time": "10:41 PM",
    "End Time": "4:33 AM"
  },
  {
    "Serial Number": 10,
    "Job Name": "broadcasting/film/video sound technician",
    "Frequency": "daily",
    "Status": "success",
    "Start Time": "2:41 PM",
    "End Time": "12:25 AM"
  },
  {
    "Serial Number": 11,
    "Job Name": "exercise physiologist",
    "Frequency": "monthly",
    "Status": "success",
    "Start Time": "3:37 PM",
    "End Time": "2:26 AM"
  },
  {
    "Serial Number": 12,
    "Job Name": "counsellor",
    "Frequency": "hourly",
    "Status": "failed",
    "Start Time": "4:06 AM",
    "End Time": "10:37 AM"
  },
  {
    "Serial Number": 13,
    "Job Name": "corporate treasurer",
    "Frequency": "weekly",
    "Status": "scheduled",
    "Start Time": "9:23 PM",
    "End Time": "5:47 AM"
  },
  {
    "Serial Number": 14,
    "Job Name": "press photographer",
    "Frequency": "hourly",
    "Status": "success",
    "Start Time": "2:10 AM",
    "End Time": "9:36 AM"
  },
  {
    "Serial Number": 15,
    "Job Name": "physiotherapist",
    "Frequency": "daily",
    "Status": "in progress",
    "Start Time": "10:57 AM",
    "End Time": "5:20 PM"
  },
  {
    "Serial Number": 16,
    "Job Name": "statistician",
    "Frequency": "hourly",
    "Status": "failed",
    "Start Time": "3:56 AM",
    "End Time": "7:39 AM"
  },
  {
    "Serial Number": 17,
    "Job Name": "music therapist",
    "Frequency": "monthly",
    "Status": "in progress",
    "Start Time": "4:25 PM",
    "End Time": "10:54 PM"
  },
  {
    "Serial Number": 18,
    "Job Name": "trading standards officer",
    "Frequency": "monthly",
    "Status": "success",
    "Start Time": "10:48 AM",
    "End Time": "6:20 PM"
  },
  {
    "Serial Number": 19,
    "Job Name": "trade mark attorney",
    "Frequency": "weekly",
    "Status": "success",
    "Start Time": "10:09 AM",
    "End Time": "1:02 PM"
  },
  {
    "Serial Number": 875,
    "Job Name": "",
    "Frequency": "hourly",
    "Status": "success",
    "Start Time": "8:50 PM",
    "End Time": "7:35 AM"
  }
]

export const xmlData1 = [
  {
    "@id": 1,
    name: "Alice",
    "first name": "Alice Smith",
    "customer-id": "C101",
    "customer@id": "C102",
    "123code": "X001",
    "_private": "secret",
    "-prefix": "dash",
    ".prefix": "dot",
    "": "empty column name",
    "city/state": "Bangalore",
    "department & role": "Engineering & Development",
    description: "Tom < Jerry > Bob",
    quote: 'She said "Hello"',
    apostrophe: "It's working",
    unicode: "東京 – café – नमस्ते",
    empty: "",
    nullValue: null,
    undefinedValue: undefined,
    numberValue: 123.45,
    booleanValue: true,
    dateValue: new Date("2026-12-20T10:00:00Z"),
    controlChar: "Hello\u0001World"
  },
  {
    "@id": 2,
    name: "Bob",
    "first name": "Bob Jones",
    "customer-id": "C201",
    "customer@id": "C202",
    "123code": "X002",
    "_private": "hidden",
    "-prefix": "another-dash",
    ".prefix": "another-dot",
    "": "another empty column",
    "city/state": "Chennai",
    "department & role": "Research",
    description: "A & B",
    quote: 'Another "quote"',
    apostrophe: "Don't panic",
    unicode: "München – 東京",
    empty: "",
    nullValue: null,
    undefinedValue: undefined,
    numberValue: -42,
    booleanValue: false,
    dateValue: new Date("2026-12-21T10:00:00Z"),
    controlChar: "Normal text"
  }
];

export const xmlData2 = [{
  "customer@id": 1,
  "customer.id": 2,
  "customer id_2": 3,
  customer_id: 4,
  "customer///id": 5,
  "123name": 6,
  _123name: 7,
  "@123name": 8,
  "@": 9,
  "@@": 10,
  "@@anothername": 11,
  "@customer@id": 12,
  "@customer_id": 13
}];