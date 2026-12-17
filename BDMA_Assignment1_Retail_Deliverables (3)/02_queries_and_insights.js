// Run after 01_setup_seed.js: mongosh < 02_queries_and_insights.js
const dbx = db.getSiblingDB("retail_sales_db");
print("\n1. All customers"); printjson(dbx.customers.find().limit(3).toArray());
print("\n2. Delhi customers"); printjson(dbx.customers.find({city:"Delhi"}).toArray());
print("\n3. Products priced above INR 1000"); printjson(dbx.products.find({unitPrice:{$gt:1000}},{name:1,category:1,unitPrice:1,_id:0}).toArray());
print("\n4. Paid orders over INR 3000"); printjson(dbx.orders.find({$and:[{status:"PAID"},{totalAmount:{$gt:3000}}]}).toArray());
print("\n5. Projection"); printjson(dbx.customers.find({}, {name:1,city:1,_id:0}).limit(5).toArray());
print("\n6. Sort and limit"); printjson(dbx.products.find().sort({unitPrice:-1}).limit(5).toArray());
print("\n7. Counts"); printjson({customers:dbx.customers.countDocuments(),products:dbx.products.countDocuments(),orders:dbx.orders.countDocuments(),payments:dbx.payments.countDocuments()});
print("\n8. Update example"); printjson(dbx.customers.updateOne({_id:"C001"},{$set:{segment:"Premium"}}));
print("\n9. Delete example on disposable test document"); dbx.customers.insertOne({_id:"TEMP001",name:"Temporary Test",email:"temp@example.com",city:"Delhi",segment:"New",createdAt:"2025-12-31"}); printjson(dbx.customers.deleteOne({_id:"TEMP001"}));
print("\n10. Category revenue (paid orders only)");
printjson(dbx.orders.aggregate([
 {$match:{status:"PAID"}},
 {$unwind:"$items"},
 {$lookup:{from:"products",localField:"items.productId",foreignField:"_id",as:"product"}},
 {$unwind:"$product"},
 {$group:{_id:"$product.category",revenue:{$sum:"$items.lineTotal"},units:{$sum:"$items.quantity"}}},
 {$sort:{revenue:-1}}
]).toArray());
print("\n11. Customer-order relationship via lookup");
printjson(dbx.customers.aggregate([
 {$match:{_id:"C001"}},
 {$lookup:{from:"orders",localField:"_id",foreignField:"customerId",as:"orders"}},
 {$project:{name:1,orderCount:{$size:"$orders"},orders:{$slice:["$orders",3]}}}
]).toArray());
print("\n12. Monthly sales");
printjson(dbx.orders.aggregate([
 {$match:{status:"PAID"}},
 {$group:{_id:{$substrBytes:["$orderDate",0,7]},revenue:{$sum:"$totalAmount"},orders:{$sum:1}}},
 {$sort:{_id:1}}
]).toArray());
