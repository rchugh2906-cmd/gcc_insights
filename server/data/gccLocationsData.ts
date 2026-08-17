import { GccLocation } from '../../src/types/gcc';
import { ALL_2117_GCCS } from './gcc2117Dataset';

// City base coordinates with sub-cluster distribution offsets for realistic mapping
const CITY_COORDINATES: Record<string, { lat: number; lng: number; state: string; tier: 'Tier-1' | 'Tier-2' }> = {
  'Bengaluru': { lat: 12.9716, lng: 77.5946, state: 'Karnataka', tier: 'Tier-1' },
  'Hyderabad': { lat: 17.3850, lng: 78.4867, state: 'Telangana', tier: 'Tier-1' },
  'Pune': { lat: 18.5204, lng: 73.8567, state: 'Maharashtra', tier: 'Tier-1' },
  'Delhi NCR': { lat: 28.4595, lng: 77.0266, state: 'Haryana / UP', tier: 'Tier-1' },
  'Delhi NCR (Gurugram)': { lat: 28.4595, lng: 77.0266, state: 'Haryana', tier: 'Tier-1' },
  'Delhi NCR (Noida)': { lat: 28.5355, lng: 77.3910, state: 'Uttar Pradesh', tier: 'Tier-1' },
  'Chennai': { lat: 13.0827, lng: 80.2707, state: 'Tamil Nadu', tier: 'Tier-1' },
  'Mumbai': { lat: 19.0760, lng: 72.8777, state: 'Maharashtra', tier: 'Tier-1' },
  'Navi Mumbai': { lat: 19.0330, lng: 73.0297, state: 'Maharashtra', tier: 'Tier-1' },
  'Coimbatore': { lat: 11.0168, lng: 76.9558, state: 'Tamil Nadu', tier: 'Tier-2' },
  'Vadodara': { lat: 22.3072, lng: 73.1812, state: 'Gujarat', tier: 'Tier-2' },
  'Ahmedabad': { lat: 23.0225, lng: 72.5714, state: 'Gujarat', tier: 'Tier-2' },
  'Kochi': { lat: 9.9312, lng: 76.2673, state: 'Kerala', tier: 'Tier-2' },
  'Thiruvananthapuram': { lat: 8.5241, lng: 76.9366, state: 'Kerala', tier: 'Tier-2' },
  'Jaipur': { lat: 26.9124, lng: 75.7873, state: 'Rajasthan', tier: 'Tier-2' },
  'Kolkata': { lat: 22.5726, lng: 88.3639, state: 'West Bengal', tier: 'Tier-1' },
  'Bhubaneswar': { lat: 20.2961, lng: 85.8245, state: 'Odisha', tier: 'Tier-2' },
  'Chandigarh / Mohali': { lat: 30.7333, lng: 76.7794, state: 'Punjab', tier: 'Tier-2' },
  'Indore': { lat: 22.7196, lng: 75.8577, state: 'Madhya Pradesh', tier: 'Tier-2' },
  'Visakhapatnam': { lat: 17.6868, lng: 83.2185, state: 'Andhra Pradesh', tier: 'Tier-2' },
  'Mysuru': { lat: 12.2958, lng: 76.6394, state: 'Karnataka', tier: 'Tier-2' },
  'Nagpur': { lat: 21.1458, lng: 79.0882, state: 'Maharashtra', tier: 'Tier-2' },
};

// Generate comprehensive location pins for all GCCs
export const GCC_LOCATIONS_DATA: GccLocation[] = ALL_2117_GCCS.map((gcc, idx) => {
  const cityKey = Object.keys(CITY_COORDINATES).find(
    (c) => gcc.city.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(gcc.city.toLowerCase())
  ) || 'Bengaluru';

  const base = CITY_COORDINATES[cityKey] || { lat: 12.9716, lng: 77.5946, state: gcc.state, tier: gcc.tier };
  
  // Deterministic micro-jitter so multiple companies in same city don't stack on exact same pixel
  const jitterLat = ((Math.sin(idx * 12.9898) * 43758.5453) % 1) * 0.04 - 0.02;
  const jitterLng = ((Math.cos(idx * 78.233) * 43758.5453) % 1) * 0.04 - 0.02;

  // Derive associated company profile id
  const nameNorm = gcc.companyName.toLowerCase().trim();
  let companyId = 'microsoft';
  if (nameNorm.includes('google') || nameNorm.includes('alphabet')) companyId = 'google';
  else if (nameNorm.includes('amazon') || nameNorm.includes('aws')) companyId = 'amazon';
  else if (nameNorm.includes('jpmorgan') || nameNorm.includes('chase')) companyId = 'jpmorgan';
  else if (nameNorm.includes('walmart')) companyId = 'walmart';
  else if (nameNorm.includes('deloitte')) companyId = 'deloitte';
  else if (nameNorm.includes('goldman')) companyId = 'goldman-sachs';
  else if (nameNorm.includes('cisco')) companyId = 'cisco';
  else if (nameNorm.includes('target')) companyId = 'target';
  else if (nameNorm.includes('intel')) companyId = 'intel';
  else if (nameNorm.includes('qualcomm')) companyId = 'qualcomm';
  else if (nameNorm.includes('boeing')) companyId = 'boeing';
  else if (nameNorm.includes('chevron')) companyId = 'chevron';
  else if (nameNorm.includes('mercedes') || nameNorm.includes('daimler')) companyId = 'mercedes-benz';
  else if (nameNorm.includes('bosch')) companyId = 'bosch';
  else if (nameNorm.includes('novartis')) companyId = 'novartis';
  else if (nameNorm.includes('barclays')) companyId = 'barclays';
  else if (nameNorm.includes('hsbc')) companyId = 'hsbc';
  else if (nameNorm.includes('wells fargo')) companyId = 'wells-fargo';
  else companyId = gcc.id;

  return {
    id: gcc.id,
    company: gcc.companyName,
    gccName: gcc.gccCenterName,
    city: gcc.city,
    state: gcc.state,
    latitude: Number((base.lat + jitterLat).toFixed(5)),
    longitude: Number((base.lng + jitterLng).toFixed(5)),
    employees: gcc.exactOrEstimatedEmployees,
    gccCount: 1,
    industry: gcc.industry,
    tier: gcc.tier,
    functions: gcc.primaryFunctions,
    aiTalent: Math.round(gcc.exactOrEstimatedEmployees * 0.22),
    lastVerified: gcc.lastVerified,
    confidence: gcc.aiMaturityScore >= 90 ? 98 : 95,
    companyId: companyId,
  };
});
