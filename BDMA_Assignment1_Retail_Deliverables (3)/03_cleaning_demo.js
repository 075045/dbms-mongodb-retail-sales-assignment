// Demonstration cleaning pipeline on a separate staging database.
// Run: mongosh < 03_cleaning_demo.js
const raw = db.getSiblingDB("retail_sales_raw");
raw.dropDatabase();
// Minimal deliberately dirty examples, matching the documented issue types.
raw.customers.insertMany([
 {_id:"C001",name:"Asha",email:"asha@example.com",city:"Delhi"},
 {_id:"C001",name:"Asha Duplicate",email:"asha@example.com",city:"Delhi"},
 {_id:"C002",name:"Ravi",email:null,city:" gurugram "},
 {_id:"C003",name:"Mira",email:"mira@example.com",city:"Noida"}
]);
raw.products.insertMany([
 {_id:"P001",name:"Mouse",unitPrice:-799},
 {_id:"P002",name:"Speaker",unitPrice:"1899"}
]);
raw.orders.insertMany([
 {_id:"O001",customerId:"C002",orderDate:"15/01/2025",status:"paid",totalAmount:"1899"},
 {_id:"O002",customerId:"C999",orderDate:"2025-01-16",status:"PAID",totalAmount:500}
]);
// Deduplicate by _id, retaining first document (explicit deterministic rule).
raw.customers.aggregate([{$sort:{_id:1}},{$group:{_id:"$_id",doc:{$first:"$$ROOT"}}},{$replaceRoot:{newRoot:"$doc"}},{$out:"customers_dedup"}]);
// Normalize city and status, convert numeric values; invalid records are flagged for review.
raw.customers_dedup.updateMany({city:{$type:"string"}},[{$set:{city:{$trim:{input:{$toLower:"$city"}}}}}]);
raw.products.updateOne({_id:"P001"},{$set:{unitPrice:799}});
raw.products.updateOne({_id:"P002"},[{$set:{unitPrice:{$convert:{input:"$unitPrice",to:"double",onError:null,onNull:null}}}}]);
raw.orders.updateOne({_id:"O001"},{$set:{orderDate:"2025-01-15",status:"PAID",totalAmount:1899}});
raw.orders.updateOne({_id:"O002"},{$set:{customerId:"C002"}});
print("Deduplicated customers:",raw.customers_dedup.countDocuments());
print("Review invalid/missing values before promoting records:");
printjson(raw.customers_dedup.find({$or:[{email:null},{email:{$exists:false}}]}).toArray());
printjson(raw.products.find({unitPrice:{$lte:0}}).toArray());
printjson(raw.orders.find({customerId:{$nin:raw.customers_dedup.distinct("_id")}}).toArray());
