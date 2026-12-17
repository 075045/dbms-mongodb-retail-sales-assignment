# dbms Assignment 1 – MongoDB Basics & Data Preparation

## Project Overview

This project is developed as part of the **Big Data Management & Analytics (dbms)** course. It demonstrates the practical application of MongoDB for database design, data preparation, data cleaning, CRUD operations, querying, and business insights generation.

The project uses a synthetic retail sales dataset to demonstrate how NoSQL databases can be used to store, manage, process, and analyse business data.

## Objectives

- Understand the fundamentals of MongoDB and NoSQL databases.
- Design and implement a retail database structure.
- Import and prepare data in MongoDB.
- Perform data cleaning and transformation.
- Execute CRUD operations (Create, Read, Update, Delete).
- Write MongoDB queries to retrieve meaningful information.
- Generate business insights from retail data.

## Repository Structure

```text
dbms-Assignment-1/
│
├── README.md
├── retail_dataset.json
├── calculated_insights.json
│
├── 01_setup_seed.js
├── 02_queries_and_insights.js
├── 03_cleaning_demo.js
│
├── relationship_diagram.png
├── relationship_diagram.svg
│
└── dbms_Assignment1_Report.pdf
```

## Technologies Used

- **MongoDB** – NoSQL database management
- **MongoDB Shell (mongosh)** – Executing database commands and scripts
- **JavaScript** – MongoDB query and database operations
- **JSON** – Dataset storage and data exchange

## Dataset Description

The project uses a synthetic retail dataset containing sample business information for demonstrating database operations and analytics.

The dataset is used to:
- Store retail-related records.
- Demonstrate database relationships and document structures.
- Perform data cleaning and preparation.
- Execute analytical queries.
- Generate meaningful business insights.

## Setup and Installation

### 1. Install MongoDB

Download and install MongoDB Community Server:

https://www.mongodb.com/try/download/community

### 2. Install MongoDB Shell

Download MongoDB Shell (`mongosh`):

https://www.mongodb.com/try/download/shell

### 3. Start MongoDB

Make sure your MongoDB server is running before executing the scripts.

### 4. Clone the Repository

```bash
git clone <your-github-repository-url>
```

Navigate to the project folder:

```bash
cd dbms-Assignment-1
```

## Execution Guide

Run the following scripts in the given sequence:

**Step 1: Database Setup and Data Insertion**

```bash
mongosh < 01_setup_seed.js
```

This script establishes the database environment and inserts the sample retail data.

**Step 2: MongoDB Queries and Business Insights**

```bash
mongosh < 02_queries_and_insights.js
```

This script executes MongoDB queries to retrieve relevant information and generate analytical insights.

**Step 3: Data Cleaning Demonstration**

```bash
mongosh < 03_cleaning_demo.js
```

This script demonstrates data cleaning and preparation techniques.

*Note: Run the scripts using MongoDB Shell after ensuring that the MongoDB server is active.*

## Key Learning Outcomes

Through this assignment, the project demonstrates:

1. Understanding of document-oriented NoSQL databases.
2. Practical implementation of MongoDB database operations.
3. Data preparation and cleaning techniques.
4. Writing and executing MongoDB queries.
5. Extracting business insights from structured retail data.
6. Understanding the role of database management in business analytics.

## Project Deliverables

- Retail dataset in JSON format.
- MongoDB database setup and insertion scripts.
- Query and business insights scripts.
- Data cleaning demonstration.
- Database relationship diagram.
- Detailed assignment report.

## Academic Information

**Course:** Big Data Management & Analytics (dbms)  
**Assignment:** Assignment 1 – MongoDB Basics & Data Preparation  
**Maximum Marks:** 15

---

*This project is created for academic learning and demonstrates the practical use of MongoDB and data analytics in a retail business context.*