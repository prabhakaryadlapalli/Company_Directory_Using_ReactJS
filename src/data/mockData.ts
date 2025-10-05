// Mock data for companies
export interface Company {
  id: number;
  name: string;
  location: string;
  industry: string;
  employees: number;
  founded: number;
  description: string;
}

export const mockCompanies: Company[] = [
  {
    id: 1,
    name: "Tech Solutions Inc",
    location: "San Francisco, CA",
    industry: "Technology",
    employees: 250,
    founded: 2015,
    description: "Leading software development company specializing in web applications."
  },
  {
    id: 2,
    name: "Green Energy Corp",
    location: "Austin, TX",
    industry: "Energy",
    employees: 180,
    founded: 2018,
    description: "Renewable energy solutions provider focused on solar and wind power."
  },
  {
    id: 3,
    name: "Digital Marketing Pro",
    location: "New York, NY",
    industry: "Marketing",
    employees: 95,
    founded: 2019,
    description: "Full-service digital marketing agency helping businesses grow online."
  },
  {
    id: 4,
    name: "HealthTech Innovations",
    location: "Boston, MA",
    industry: "Healthcare",
    employees: 320,
    founded: 2016,
    description: "Medical technology company developing innovative healthcare solutions."
  },
  {
    id: 5,
    name: "Financial Services Plus",
    location: "Chicago, IL",
    industry: "Finance",
    employees: 450,
    founded: 2012,
    description: "Comprehensive financial services including banking and investment solutions."
  },
  {
    id: 6,
    name: "EduTech Solutions",
    location: "Seattle, WA",
    industry: "Education",
    employees: 120,
    founded: 2020,
    description: "Educational technology platform providing online learning solutions."
  },
  {
    id: 7,
    name: "Retail Innovations",
    location: "Los Angeles, CA",
    industry: "Retail",
    employees: 280,
    founded: 2014,
    description: "Modern retail solutions and e-commerce platform development."
  },
  {
    id: 8,
    name: "Manufacturing Excellence",
    location: "Detroit, MI",
    industry: "Manufacturing",
    employees: 680,
    founded: 2010,
    description: "Advanced manufacturing solutions with focus on automation and efficiency."
  },
  {
    id: 9,
    name: "Food & Beverage Co",
    location: "Portland, OR",
    industry: "Food & Beverage",
    employees: 150,
    founded: 2017,
    description: "Organic food and beverage manufacturer with sustainable practices."
  },
  {
    id: 10,
    name: "Transportation Tech",
    location: "Denver, CO",
    industry: "Transportation",
    employees: 200,
    founded: 2019,
    description: "Smart transportation solutions and logistics management systems."
  },
  {
    id: 11,
    name: "Media & Entertainment Hub",
    location: "Atlanta, GA",
    industry: "Media",
    employees: 95,
    founded: 2021,
    description: "Digital media production and entertainment content creation company."
  },
  {
    id: 12,
    name: "Construction Experts",
    location: "Phoenix, AZ",
    industry: "Construction",
    employees: 380,
    founded: 2013,
    description: "Commercial and residential construction with focus on sustainable building."
  }
];

export const industries = [
  "All Industries",
  "Technology",
  "Energy", 
  "Marketing",
  "Healthcare",
  "Finance",
  "Education",
  "Retail",
  "Manufacturing",
  "Food & Beverage",
  "Transportation",
  "Media",
  "Construction"
];

export const locations = [
  "All Locations",
  "San Francisco, CA",
  "Austin, TX",
  "New York, NY",
  "Boston, MA",
  "Chicago, IL",
  "Seattle, WA",
  "Los Angeles, CA",
  "Detroit, MI",
  "Portland, OR",
  "Denver, CO",
  "Atlanta, GA",
  "Phoenix, AZ"
];