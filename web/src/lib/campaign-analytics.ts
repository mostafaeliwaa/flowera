/**
 * Campaign Analytics Engine
 * 
 * Replicates the complex aggregation and processing logic from the 
 * Streamlit "Social Media Campaign Analysis" app in TypeScript.
 */

export interface CampaignData {
    campaign_ID: string;
    Campaign_Name: string;
    Platform_Name: string;
    Start_Date: string;
    End_Date: string;
    interest: string;
    Total_Budget: number;
    Budget_Spent: number;
    Expected_Budget: number;
    Impressions: number;
    Clicks: number;
    Conversions: number;
    Revenue: number;
    CTR: number;
    CPC: number;
    CPA: number;
    Conversion_Rate: number;
    engagement_score: number;
    ROI: number;
    Location: string;
    Age_Group: string;
    duration_days: number;
    Gender: string;
    Objective: string;
    Language: string;
    Company_ID: string;
    Company_Name: string;
    status: string;
}

export const CampaignAnalytics = {
    /**
     * Normalizes data keys to handle both database (lowercase) and CSV (PascalCase) formats.
     */
    normalize: (data: any[]): CampaignData[] => {
        return data.map(item => {
            const getVal = (keys: string[], defaultVal: any = 0) => {
                for (const key of keys) {
                    if (item[key] !== undefined && item[key] !== null) {
                        return typeof defaultVal === 'number' ? parseFloat(item[key]) : item[key];
                    }
                }
                return defaultVal;
            };

            const budget = getVal(['Budget_Spent', 'budget_spent', 'spend', 'Spend']);
            const revenue = getVal(['Revenue', 'revenue']);
            const conversions = getVal(['Conversions', 'conversions']);
            const clicks = getVal(['Clicks', 'clicks']);
            const impressions = getVal(['Impressions', 'impressions']);

            return {
                ...item,
                Platform_Name: getVal(['Platform_Name', 'platform_name', 'Platform'], 'Social'),
                Revenue: revenue,
                Budget_Spent: budget,
                Conversions: conversions,
                Clicks: clicks,
                Impressions: impressions,
                ROI: getVal(['ROI', 'roi'], budget > 0 ? revenue / budget : 0),
                CPA: getVal(['CPA', 'cpa'], conversions > 0 ? budget / conversions : 0),
                CPC: getVal(['CPC', 'cpc'], clicks > 0 ? budget / clicks : 0),
                CTR: getVal(['CTR', 'ctr'], impressions > 0 ? (clicks / impressions) * 100 : 0),
                Conversion_Rate: getVal(['Conversion_Rate', 'conversion_rate'], clicks > 0 ? (conversions / clicks) * 100 : 0),
                Location: getVal(['Location', 'location'], 'Global'),
                Age_Group: getVal(['Age_Group', 'age_group', 'Age'], 'Unknown'),
                Gender: getVal(['Gender', 'gender'], 'All'),
                Objective: getVal(['Objective', 'objective'], 'General'),
                interest: getVal(['interest', 'Interest', 'Interests'], 'General'),
                status: getVal(['status', 'Status'], 'Active')
            } as CampaignData;
        });
    },

    /**
     * Executive Summary KPIs
     */
    computeKPIs: (rawData: any[]) => {
        const data = CampaignAnalytics.normalize(rawData);
        const totalRevenue = data.reduce((sum, item) => sum + (item.Revenue || 0), 0);
        const totalBudget = data.reduce((sum, item) => sum + (item.Budget_Spent || 0), 0);
        const totalProfit = totalRevenue - totalBudget;
        const totalConversions = data.reduce((sum, item) => sum + (item.Conversions || 0), 0);
        const avgConvRate = data.length > 0 ? (data.reduce((sum, item) => sum + (item.Conversion_Rate || 0), 0) / data.length) : 0;
        const avgROI = totalBudget > 0 ? totalRevenue / totalBudget : 0;
        const avgCPA = totalConversions > 0 ? totalBudget / totalConversions : 0;
        const totalClicks = data.reduce((sum, item) => sum + (item.Clicks || 0), 0);
        const avgCPC = totalClicks > 0 ? totalBudget / totalClicks : 0;
        const totalImpressions = data.reduce((sum, item) => sum + (item.Impressions || 0), 0);
        const avgCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;

        return {
            totalRevenue,
            totalBudget,
            totalProfit,
            totalConversions,
            avgConvRate,
            avgROI,
            avgCPA,
            avgCPC,
            avgCTR,
            totalClicks,
            totalImpressions
        };
    },

    /**
     * Platform Performance Aggregation
     */
    aggregateByPlatform: (rawData: any[]) => {
        const data = CampaignAnalytics.normalize(rawData);
        const platforms: Record<string, any> = {};
        
        data.forEach(item => {
            const name = item.Platform_Name;
            if (!platforms[name]) {
                platforms[name] = { 
                    name, 
                    revenue: 0, 
                    budget: 0, 
                    conversions: 0, 
                    clicks: 0, 
                    impressions: 0 
                };
            }
            platforms[name].revenue += item.Revenue || 0;
            platforms[name].budget += item.Budget_Spent || 0;
            platforms[name].conversions += item.Conversions || 0;
            platforms[name].clicks += item.Clicks || 0;
            platforms[name].impressions += item.Impressions || 0;
        });

        return Object.values(platforms).map(p => ({
            ...p,
            roi: p.budget > 0 ? p.revenue / p.budget : 0,
            cpa: p.conversions > 0 ? p.budget / p.conversions : 0,
            cpc: p.clicks > 0 ? p.budget / p.clicks : 0,
            ctr: p.impressions > 0 ? (p.clicks / p.impressions) * 100 : 0
        })).sort((a, b) => b.revenue - a.revenue);
    },

    /**
     * Geographic Aggregation
     */
    aggregateByLocation: (rawData: any[]) => {
        const data = CampaignAnalytics.normalize(rawData);
        const locations: Record<string, any> = {};
        data.forEach(item => {
            const loc = item.Location;
            if (!locations[loc]) locations[loc] = { location: loc, revenue: 0, budget: 0 };
            locations[loc].revenue += item.Revenue || 0;
            locations[loc].budget += item.Budget_Spent || 0;
        });
        return Object.values(locations).map(l => ({
            ...l,
            roi: l.budget > 0 ? l.revenue / l.budget : 0
        })).sort((a, b) => b.revenue - a.revenue);
    },

    /**
     * Demographic Breakdowns
     */
    aggregateByDemographic: (rawData: any[], field: 'Age_Group' | 'Gender' | 'interest') => {
        const data = CampaignAnalytics.normalize(rawData);
        const groups: Record<string, any> = {};
        data.forEach(item => {
            const val = item[field] || 'Unknown';
            if (!groups[val]) groups[val] = { label: val, revenue: 0, budget: 0 };
            groups[val].revenue += item.Revenue || 0;
            groups[val].budget += item.Budget_Spent || 0;
        });
        return Object.values(groups).map(g => ({
            ...g,
            roi: g.budget > 0 ? g.revenue / g.budget : 0
        })).sort((a, b) => b.revenue - a.revenue);
    },

    /**
     * Objective Performance
     */
    aggregateByObjective: (rawData: any[]) => {
        const data = CampaignAnalytics.normalize(rawData);
        const objectives: Record<string, any> = {};
        data.forEach(item => {
            const obj = item.Objective;
            if (!objectives[obj]) objectives[obj] = { objective: obj, revenue: 0, budget: 0, roi_sum: 0, count: 0 };
            objectives[obj].revenue += item.Revenue || 0;
            objectives[obj].budget += item.Budget_Spent || 0;
            objectives[obj].roi_sum += item.ROI || 0;
            objectives[obj].count += 1;
        });
        return Object.values(objectives).map(o => ({
            ...o,
            avg_roi: o.budget > 0 ? o.revenue / o.budget : 0,
            profit: o.revenue - o.budget
        }));
    },

    /**
     * Generate Insights and Recommendations
     */
    computeInsights: (rawData: any[]) => {
        const data = CampaignAnalytics.normalize(rawData);
        const platformStats = CampaignAnalytics.aggregateByPlatform(data);
        const bestPlatform = platformStats[0];
        const worstPlatform = [...platformStats].sort((a, b) => a.roi - b.roi)[0];
        
        const locStats = CampaignAnalytics.aggregateByLocation(data);
        const topLocation = locStats[0];
        
        const ageStats = CampaignAnalytics.aggregateByDemographic(data, 'Age_Group');
        const topAge = ageStats[0];

        const totalRevenue = data.reduce((sum, i) => sum + (i.Revenue || 0), 0);
        const totalBudget = data.reduce((sum, i) => sum + (i.Budget_Spent || 0), 0);
        const avgROI = totalBudget > 0 ? totalRevenue / totalBudget : 0;

        return {
            financial: `Total Profit is $${(totalRevenue - totalBudget).toLocaleString()}. Average ROI across all campaigns is ${avgROI.toFixed(2)}x.`,
            topSegments: `${topAge?.label || 'N/A'} is your most profitable age group. ${topLocation?.location || 'N/A'} leads in geographic revenue.`,
            warnings: worstPlatform ? `The ${worstPlatform.name} platform is underperforming with an ROI of ${worstPlatform.roi.toFixed(2)}x. Consider reallocating budget to ${bestPlatform?.name || 'higher performing channels'}.` : "No immediate warnings."
        };
    }
};
