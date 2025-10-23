import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

def perform_clustering(df):
    """Perform K-Means clustering on customer data"""
    
    # Prepare features for clustering
    features = df[['Income', 'AdSpend', 'WebsiteVisits', 'PagesPerVisit', 
                   'TimeOnSite', 'SocialShares', 'EmailOpens', 'PreviousPurchases']].copy()
    
    # Handle missing values
    features = features.fillna(features.mean())
    
    # Standardize features
    scaler = StandardScaler()
    features_scaled = scaler.fit_transform(features)
    
    # Perform K-Means clustering (3 clusters: Low, Medium, High engagement)
    kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
    df['Cluster'] = kmeans.fit_predict(features_scaled)
    
    # Calculate engagement scores
    df['EngagementScore'] = (
        df['WebsiteVisits'] * 0.2 +
        df['PagesPerVisit'] * 0.15 +
        df['TimeOnSite'] * 0.15 +
        df['SocialShares'] * 0.2 +
        df['EmailOpens'] * 0.15 +
        df['PreviousPurchases'] * 0.15
    )
    
    # Label clusters based on average engagement score
    cluster_engagement = df.groupby('Cluster')['EngagementScore'].mean().sort_values()
    cluster_labels = {
        cluster_engagement.index[0]: 'Low',
        cluster_engagement.index[1]: 'Medium',
        cluster_engagement.index[2]: 'High'
    }
    df['EngagementLevel'] = df['Cluster'].map(cluster_labels)
    
    # Prepare scatter plot data (sample for visualization)
    scatter_data = []
    sample_size = min(100, len(df))
    sample_df = df.sample(n=sample_size, random_state=42)
    
    for _, row in sample_df.iterrows():
        scatter_data.append({
            'income': int(row['Income']),
            'adSpend': round(row['AdSpend'], 2),
            'engagement': row['EngagementLevel'],
            'color': '#60a5fa' if row['EngagementLevel'] == 'Low' else 
                     '#fbbf24' if row['EngagementLevel'] == 'Medium' else '#1e3a8a'
        })
    
    # Cluster summary
    summary = []
    for level in ['High', 'Medium', 'Low']:
        cluster_df = df[df['EngagementLevel'] == level]
        summary.append({
            'name': f'{level} Engagement',
            'customers': len(cluster_df),
            'avgIncome': int(cluster_df['Income'].mean()),
            'avgSpend': int(cluster_df['AdSpend'].mean())
        })
    
    return {
        'scatter_data': scatter_data,
        'summary': summary,
        'cluster_centers': kmeans.cluster_centers_.tolist()
    }