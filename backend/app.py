from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from models.clustering import perform_clustering
from models.classification import train_classification_model
from models.association import perform_association_rules
from utils.data_processor import DataProcessor

app = Flask(__name__)
CORS(app)

# Load data
df = pd.read_csv('data/DWDM_dataset_cleaned_full_columns.csv')
processor = DataProcessor(df)

# Initialize models
clustering_results = perform_clustering(df)
classification_results = train_classification_model(df)
association_results = perform_association_rules(df)

@app.route('/api/overview', methods=['GET'])
def get_overview():
    """Overview page data"""
    data = {
        'kpis': {
            'totalCustomers': len(df),
            'totalAdSpend': int(df['AdSpend'].sum()),
            'avgConversionRate': round(df['ConversionRate'].mean() * 100, 1),
            'avgCTR': round(df['ClickThroughRate'].mean() * 100, 1)
        },
        'campaignPerformance': processor.get_campaign_performance(),
        'platformDistribution': processor.get_platform_distribution(),
        'keyMetrics': {
            'avgIncome': int(df['Income'].mean()),
            'avgWebsiteVisits': round(df['WebsiteVisits'].mean(), 1),
            'avgLoyaltyPoints': int(df['LoyaltyPoints'].mean())
        }
    }
    return jsonify(data)

@app.route('/api/performance', methods=['GET'])
def get_performance():
    """Performance analysis page data"""
    data = {
        'clusters': clustering_results['scatter_data'],
        'clusterSummary': clustering_results['summary'],
        'ctrConversion': processor.get_ctr_conversion_by_campaign(),
        'topPlatforms': processor.get_top_platforms()
    }
    return jsonify(data)

@app.route('/api/analytics', methods=['GET'])
def get_analytics():
    """Classification analytics page data"""
    data = {
        'classificationMetrics': classification_results['metrics'],
        'confusionMatrix': classification_results['confusion_matrix'],
        'featureImportance': classification_results['feature_importance'],
        'channelPredictions': classification_results['channel_predictions']
    }
    return jsonify(data)

@app.route('/api/roi', methods=['GET'])
def get_roi():
    """Campaign ROI page data"""
    data = {
        'roiTrend': processor.get_roi_trend(),
        'campaignROI': processor.get_campaign_roi(),
        'platformEffectiveness': processor.get_platform_effectiveness(),
        'adSpendConversion': processor.get_adspend_conversion_analysis()
    }
    return jsonify(data)

@app.route('/api/strategy', methods=['GET'])
def get_strategy():
    """Marketing strategy page data"""
    data = {
        'insights': processor.get_marketing_insights(),
        'associationRules': association_results['rules'],
        'frequentItemsets': association_results['itemsets']
    }
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True, port=5000)