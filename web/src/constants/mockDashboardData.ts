export const MOCK_ANALYSIS_DATA = {
    "success": true,
    "session_id": "mock_session_123",
    "metrics": {
        "total_revenue": {
            "value": 150000.0,
            "formatted": "$150k"
        },
        "total_profit": {
            "value": 25000.0,
            "formatted": "$25.0k"
        },
        "total_spent": {
            "value": 125000.0,
            "formatted": "$125k"
        },
        "total_conversions": {
            "value": 1250.0,
            "formatted": "1,250"
        },
        "avg_roi": {
            "value": 1.2,
            "formatted": "1.20x"
        },
        "avg_cpa": {
            "value": 100.0,
            "formatted": "$100.00"
        }
    },
    "charts": {
        "platform_comparison": {
            "title": "📊 Platform Performance Comparison",
            "x": ["Meta Ads", "Google Ads", "LinkedIn"],
            "datasets": [
                {
                    "name": "Revenue",
                    "data": [85000, 45000, 20000],
                    "formatted": ["$85.0k", "$45.0k", "$20.0k"],
                    "type": "bar",
                    "color": "#1e40af"
                },
                {
                    "name": "Budget Spent",
                    "data": [70000, 35000, 20000],
                    "formatted": ["$70.0k", "$35.0k", "$20.0k"],
                    "type": "bar",
                    "color": "#ec4899"
                },
                {
                    "name": "ROI",
                    "data": [1.21, 1.28, 1.0],
                    "formatted": ["1.21x", "1.28x", "1.00x"],
                    "type": "line",
                    "color": "#00ff88",
                    "yAxis": "y2"
                }
            ]
        },
        "platform_costs": {
            "title": "💵 Cost Metrics",
            "x": ["Meta Ads", "Google Ads", "LinkedIn"],
            "datasets": [
                {
                    "name": "CPA",
                    "data": [82.5, 95.0, 110.0],
                    "formatted": ["$82.50", "$95.00", "$110.00"],
                    "type": "bar",
                    "color": "#ef4444"
                }
            ]
        },
        "location_performance": {
            "title": "🌍 Location ROI",
            "x": ["Cairo", "Riyadh", "Dubai"],
            "data": [1.3, 1.1, 1.4]
        }
    },
    "table_data": {
        "columns": ["Campaign_Name", "Platform_Name", "Budget_Spent", "Revenue", "ROI"],
        "rows": [
            ["Summer Sale", "Meta Ads", 5000, 6500, 1.3],
            ["Brand Lift", "Google Ads", 3000, 3600, 1.2]
        ],
        "total_rows": 2
    },
    "insights": {
        "financial_summary": {
            "total_investment": "$125k",
            "total_return": "$150k",
            "overall_roi": "1.20x",
            "best_platform": "Google Ads",
            "best_platform_roi": "1.28x"
        },
        "demographic_insights": {
            "best_location": "Dubai",
            "best_age_group": "25-34",
            "best_gender": "Female"
        },
        "warnings": {
            "highest_cpa_platform": "LinkedIn",
            "highest_cpa": "$110.00",
            "lowest_roi_platform": "LinkedIn",
            "lowest_roi": "1.00x"
        }
    },
    "filter_options": {
        "campaigns": ["All", "Summer Sale", "Brand Lift"],
        "platforms": ["All", "Meta Ads", "Google Ads", "LinkedIn"],
        "locations": ["All", "Cairo", "Riyadh", "Dubai"],
        "age_groups": ["All", "18-24", "25-34", "35-44"],
        "genders": ["All", "Male", "Female"],
        "objectives": ["All", "Conversion", "Awareness"],
        "languages": ["All", "English", "Arabic"],
        "companies": ["All", "FlowEra"],
        "statuses": ["All", "Active", "Paused"]
    },
    "summary_stats": {
        "total_campaigns": 2,
        "success_rate": "100.0%",
        "total_profit": "$25.0k",
        "avg_cpa": "$100.00",
        "avg_roi": "1.20x"
    }
};
