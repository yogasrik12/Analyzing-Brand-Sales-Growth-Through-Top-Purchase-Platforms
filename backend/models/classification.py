import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

def train_classification_model(df):
    """Train classification model to predict conversions"""
    
    # Prepare features
    feature_columns = ['Age', 'Income', 'AdSpend', 'ClickThroughRate', 
                      'WebsiteVisits', 'PagesPerVisit', 'TimeOnSite',
                      'SocialShares', 'EmailOpens', 'EmailClicks', 
                      'PreviousPurchases', 'LoyaltyPoints']
    
    X = df[feature_columns].copy()
    y = df['Conversion']
    
    # Handle missing values
    X = X.fillna(X.mean())
    
    # Encode categorical features if needed
    # (In this dataset, we're using numeric features only)
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.25, random_state=42, stratify=y
    )
    
    # Train Random Forest Classifier
    clf = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=10)
    clf.fit(X_train, y_train)
    
    # Make predictions
    y_pred = clf.predict(X_test)
    y_pred_proba = clf.predict_proba(X_test)[:, 1]
    
    # Calculate metrics
    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    
    # Confusion matrix
    cm = confusion_matrix(y_test, y_pred)
    
    # Feature importance
    feature_importance = []
    for feature, importance in zip(feature_columns, clf.feature_importances_):
        feature_importance.append({
            'feature': feature,
            'importance': round(float(importance), 4)
        })
    feature_importance = sorted(feature_importance, key=lambda x: x['importance'], reverse=True)[:5]
    
    # Channel-wise predictions
    channel_predictions = []
    for channel in df['CampaignChannel'].unique():
        channel_df = df[df['CampaignChannel'] == channel].copy()
        channel_df = channel_df[feature_columns].fillna(channel_df[feature_columns].mean())
        
        if len(channel_df) > 0:
            predictions = clf.predict(channel_df)
            actuals = df[df['CampaignChannel'] == channel]['Conversion'].values
            
            # Calculate accuracy
            channel_accuracy = accuracy_score(actuals, predictions) * 100
            
            # Average probability
            probabilities = clf.predict_proba(channel_df)[:, 1]
            avg_probability = probabilities.mean() * 100
            
            channel_predictions.append({
                'channel': channel,
                'accuracy': round(channel_accuracy, 1),
                'predicted': int(predictions.sum()),
                'actual': int(actuals.sum()),
                'probability': round(avg_probability, 1)
            })
    
    channel_predictions = sorted(channel_predictions, key=lambda x: x['accuracy'], reverse=True)
    
    return {
        'metrics': {
            'accuracy': round(accuracy * 100, 2),
            'precision': round(precision * 100, 2),
            'recall': round(recall * 100, 2),
            'f1Score': round(f1 * 100, 2)
        },
        'confusion_matrix': {
            'truePositive': int(cm[1][1]),
            'falsePositive': int(cm[0][1]),
            'falseNegative': int(cm[1][0]),
            'trueNegative': int(cm[0][0])
        },
        'feature_importance': feature_importance,
        'channel_predictions': channel_predictions,
        'model': clf
    }