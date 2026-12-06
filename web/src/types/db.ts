export interface Customer {
  client_id: string;
  email: string | null;
  name: string | null;
  phone: string | null;
  joined_date: string | null;
  password?: string;
}

export interface Company {
  company_id: string;
  client_id: string;
  email: string | null;
  website: string | null;
  industry: string | null;
  country: string | null;
  joined_date: string | null;
  role: string | null;
  company_name: string;
}

export interface Campaign {
  campaign_id: string;
  company_id: string;
  start_date: string | null;
  end_date: string | null;
  objective: string | null;
  expected_budget: number | null;
  total_budget: number | null;
  campaign_name: string | null;
  interest: string | null;
  duration_days: number | null;
}

export interface CampaignPlatform {
  platform_record_id: string;
  campaign_id: string;
  platform_name: string | null;
  budget_spent: number | null;
  impressions: number | null;
  clicks: number | null;
  conversions: number | null;
  revenue: number | null;
  location: string | null;
  start_date: string | null;
  end_date: string | null;
  gender: string | null;
  age_group: string | null;
  language: string | null;
  status: string | null;
  created_at: string | null;
}

export interface CalculatedKPI {
  kpi_id: string;
  platform_record_id: string;
  ctr: number | null;
  cpc: number | null;
  cpa: number | null;
  conversion_rate: number | null;
  roi: number | null;
  engagement_score: number | null;
}

export interface AnalysisReport {
  report_id: string;
  campaign_id: string;
  generated_date: string | null;
  insights_text: string | null;
  charts_json: any | null;
  kpis_avg: any | null;
}

export interface Recommendation {
  rec_id: string;
  campaign_id: string;
  based_on_report_id: string | null;
  recommendation_text: string | null;
  confidence_score: number | null;
  generated_date: string | null;
}

// Auth Types
export interface User extends Customer {
  // We'll treat client_id as the user id
}

export interface AuthResponse {
  status: 'success' | 'error';
  token?: string;
  user?: User;
  message?: string;
}
