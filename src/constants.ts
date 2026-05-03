export interface CarSpec {
  id: string;
  make: string;
  model: string;
  year: number;
  price: string;
  engine: string;
  transmission: string;
  fuelType: string;
  mileage: string;
  safety: string;
  dimensions: string;
  features: string[];
  imageUrl: string;
  type: 'sedan' | 'hatchback' | 'suv' | 'crossover' | 'pickup';
  vin?: string;
}

export const PAKISTANI_CARS: CarSpec[] = [
  {
    id: '1',
    make: 'Toyota',
    model: 'Corolla Altis X',
    year: 2024,
    price: '7,500,000 - 8,200,000 PKR',
    engine: '1598cc - 1798cc',
    transmission: 'CVT',
    fuelType: 'Petrol',
    mileage: '12-14 km/l',
    safety: 'Dual Airbags, ABS, VSC',
    dimensions: '4620 x 1775 x 1475 mm',
    features: ['Cruise Control', 'Sunroof', 'Beige Interior', 'Climate Control'],
    imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800',
    type: 'sedan',
    vin: '1TGBK123456789012'
  },
  {
    id: '2',
    make: 'Suzuki',
    model: 'Alto',
    year: 2024,
    price: '2,331,000 - 3,045,000 PKR',
    engine: '658cc',
    transmission: 'Manual/AGS',
    fuelType: 'Petrol',
    mileage: '18-22 km/l',
    safety: 'Dual Airbags (VXL), ABS',
    dimensions: '3395 x 1475 x 1490 mm',
    features: ['Power Steering', 'Keyless Entry', 'AC'],
    imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800',
    type: 'hatchback',
    vin: 'JS3RS112233445566'
  },
  {
    id: '3',
    make: 'Honda',
    model: 'Civic RS',
    year: 2024,
    price: '9,800,000 PKR',
    engine: '1498cc Turbocharged',
    transmission: 'CVT',
    fuelType: 'Petrol',
    mileage: '10-12 km/l',
    safety: 'Honda Sensing, 6 Airbags, ABS',
    dimensions: '4674 x 1801 x 1415 mm',
    features: ['Remote Engine Start', 'Sunroof', 'Leather Seats', 'Android Auto'],
    imageUrl: 'https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?auto=format&fit=crop&q=80&w=800',
    type: 'sedan',
    vin: '1HGCP987654321098'
  },
  {
    id: '4',
    make: 'Kia',
    model: 'Sportage',
    year: 2024,
    price: '7,300,000 - 9,000,000 PKR',
    engine: '1999cc',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    mileage: '10-12 km/l',
    safety: '6 Airbags, Hill Assist, ABS',
    dimensions: '4485 x 1855 x 1635 mm',
    features: ['Panoramic Sunroof', 'AWD', 'Digital Cluster', 'Parking Sensors'],
    imageUrl: 'https://images.unsplash.com/photo-1631853460481-995f70a92f80?auto=format&fit=crop&q=80&w=800',
    type: 'suv',
    vin: 'KNAFX123456000111'
  },
  {
    id: '5',
    make: 'Changan',
    model: 'Alsvin',
    year: 2024,
    price: '4,150,000 - 4,999,000 PKR',
    engine: '1370cc - 1500cc',
    transmission: 'Manual/DCT',
    fuelType: 'Petrol',
    mileage: '13-15 km/l',
    safety: 'Dual Airbags, TPMS, ABS',
    dimensions: '4390 x 1725 x 1490 mm',
    features: ['Sunroof', 'Cruise Control', 'Touch Screen', 'Leather Seats'],
    imageUrl: 'https://images.unsplash.com/photo-1617469767053-d3b503a0b982?auto=format&fit=crop&q=80&w=800',
    type: 'sedan',
    vin: 'LSJBK998877665544'
  },
  {
    id: '6',
    make: 'MG',
    model: 'HS Essentials',
    year: 2024,
    price: '8,099,000 PKR',
    engine: '1500cc Turbo',
    transmission: 'DCT',
    fuelType: 'Petrol',
    mileage: '10-12 km/l',
    safety: 'MG Pilot, 6 Airbags, ABS',
    dimensions: '4574 x 1876 x 1664 mm',
    features: ['Panoramic Sunroof', 'Electric Seats', 'Adaptive Cruise'],
    imageUrl: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800',
    type: 'suv',
    vin: 'LSJBK887766554433'
  }
];

export const FUEL_PRICES = {
  petrol: 272.89,
  diesel: 281.05,
  cng: 220.00, // Approximate
  electric: 50.00, // Per kWh approx
};

export const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Quetta', 'Peshawar', 'Multan', 'Faisalabad'];
