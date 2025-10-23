import pandas as pd
import numpy as np
from mlxtend.frequent_patterns import apriori, association_rules
from mlxtend.preprocessing import TransactionEncoder

def perform_association_rules(df):
    """Perform association rule mining using Apriori algorithm"""
    
    # Create transactions (combinations of platform, tool, campaign type)
    transactions = []
    for _, row in df.iterrows():
        transaction = [
            row['AdvertisingPlatform'],
            row['AdvertisingTool'],
            row['CampaignType']
        ]
        # Add high engagement indicators
        if row['Conversion'] == 1:
            transaction.append('High_Conversion')
        if row['ClickThroughRate'] > df['ClickThroughRate'].median():
            transaction.append('High_CTR')
        if row['Income'] > df['Income'].median():
            transaction.append('High_Income')
        
        transactions.append(transaction)
    
    # Encode transactions
    te = TransactionEncoder()
    te_ary = te.fit(transactions).transform(transactions)
    df_encoded = pd.DataFrame(te_ary, columns=te.columns_)
    
    # Apply Apriori algorithm
    frequent_itemsets = apriori(df_encoded, min_support=0.15, use_colnames=True)
    
    # Generate association rules
    rules = association_rules(frequent_itemsets, metric="lift", min_threshold=1.2)
    rules = rules.sort_values('lift', ascending=False).head(10)
    
    # Format association rules
    formatted_rules = []
    for _, rule in rules.iterrows():
        antecedents = list(rule['antecedents'])
        consequents = list(rule['consequents'])
        
        # Filter out generic rules
        if len(antecedents) > 0 and len(consequents) > 0:
            formatted_rules.append({
                'antecedent': ' + '.join(antecedents),
                'consequent': ' + '.join(consequents),
                'support': round(rule['support'] * 100, 1),
                'confidence': round(rule['confidence'] * 100, 1),
                'lift': round(rule['lift'], 2)
            })
    
    # Format frequent itemsets
    formatted_itemsets = []
    itemset_counts = frequent_itemsets.sort_values('support', ascending=False).head(5)
    
    for _, itemset in itemset_counts.iterrows():
        items = list(itemset['itemsets'])
        if len(items) >= 2:
            formatted_itemsets.append({
                'combination': ' + '.join(items),
                'occurrences': int(itemset['support'] * len(df)),
                'percentage': round(itemset['support'] * 100, 1)
            })
    
    return {
        'rules': formatted_rules[:5],  # Top 5 rules
        'itemsets': formatted_itemsets
    }