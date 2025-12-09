export interface MedicalAsset {
  asset_id: string;
  asset_name: string;
  asset_type: 'MRI' | 'X-Ray' | 'Ventilator' | 'Ultrasound' | 'Surgical Robot';
  serial_number: string;
  acquisition_date: string;
  useful_life_years: number;
  current_location_id: string;
  status: 'Operational' | 'Maintenance Required' | 'Out of Order';
  book_value: number;
}

export interface PharmacyItem {
  id: string;
  name: string;
  category: 'Critical' | 'Standard' | 'Controlled';
  stock_level: number;
  reorder_point: number;
  risk_score: number; // 0-100, calculated by AI
}

export interface FinancialTransaction {
  id: string;
  description: string;
  amount: number;
  type: 'Revenue' | 'Expense';
  timestamp: string;
  category: string;
}

export interface RBACLog {
  id: string;
  user_id: string;
  role: string;
  action: string;
  resource: string;
  timestamp: string;
  anomaly_score: number; // 0-1 (High is bad)
  flagged: boolean;
}
