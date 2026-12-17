# BDMA Assignment 1 — Retail Sales and Customer Management System

## Contents
- `BDMA_Assignment1_Report.docx` / `.pdf`: academic report.
- `customers.csv`, `products.csv`, `orders.csv`, `payments.csv`: cleaned synthetic collection exports.
- `customers.json`, `products.json`, `orders.json`, `payments.json`: same data in JSON.
- `retail_dataset.json`: consolidated clean dataset.
- `*_raw.json` and `retail_dataset_raw_quality_examples.json`: intentionally dirty staging examples for cleaning demonstrations.
- `01_setup_seed.js`: creates and seeds `retail_sales_db`.
- `02_queries_and_insights.js`: runnable CRUD, query, aggregation and `$lookup` examples.
- `03_cleaning_demo.js`: isolated staging-data cleaning demonstration.
- `calculated_insights.json`: reproducible calculated metrics for the synthetic clean dataset.
- `relationship_diagram.svg` and `.png`: collection relationship diagram.

## Data disclosure and scope
All records are synthetic, generated deterministically for this assignment, and cover a fictional retailer during 2025. No real customer information is used. Currency is INR. In orders CSV, the nested `items` array is serialized as JSON text.

## Requirements
MongoDB Server 8.x and `mongosh`. The scripts use standard MongoDB shell JavaScript.

## Execution order
Run from this folder:

```bash
mongosh < 01_setup_seed.js
mongosh < 02_queries_and_insights.js
mongosh < 03_cleaning_demo.js
```

`01_setup_seed.js` drops and recreates the database `retail_sales_db` to ensure a reproducible reset. Do not run it against a database containing information you need. `03_cleaning_demo.js` drops and recreates a separate database called `retail_sales_raw`.

Verify:
```javascript
use retail_sales_db
show collections
db.customers.countDocuments()
db.products.countDocuments()
db.orders.countDocuments()
db.payments.countDocuments()
```

## Atlas connection
For Atlas, connect using your own URI, for example:
```bash
mongosh "$MONGODB_URI" < 01_setup_seed.js
```
Keep credentials in `.env` or environment variables. Never commit connection strings. Suggested `.gitignore`:
```gitignore
.env
node_modules/
```

## Expected dataset counts
- Customers: 40
- Products: 20
- Orders: 150
- Payments: {len(payments)}

The report's calculated insight totals are derived from `retail_dataset.json` using local deterministic calculations. They are not represented as live MongoDB execution logs. Run the query script on your own MongoDB 8.x instance and retain genuine terminal output/screenshots as execution evidence.

## AI-use disclosure
OpenAI ChatGPT was used to assist with assignment structuring, synthetic dataset generation, drafting explanations and reviewing query patterns. The student must independently execute, verify and understand every query and reported result.

## Limitations
The data is synthetic and small. It does not support causal claims, actual market generalization, gross-margin analysis or customer lifetime value. See the report for the complete limitations discussion.
