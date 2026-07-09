# Program 2: Query MongoDB with Conditions

This guide contains the commands to perform various queries and aggregations on the `transactions` collection as per the lab manual.

> **Note:** This program assumes that you have already completed **Program 1** and populated the `transactions` collection in the `Student_data` database.

## 0. Switch to Database
```javascript
use Student_data
```

## 1. Find record where Name is 'Somu'
```javascript
db.transactions.find({ Name: "Somu" });
```

## 2. Find record where 'Payment.Total' is exactly 600
```javascript
db.transactions.find({ "Payment.Total": 600 });
```

## 3. Find record where 'Transaction.Price' is between 300 and 500 (inclusive)
```javascript
db.transactions.find({ "Transaction.Price": { $gte: 300, $lte: 500 } });
```

## 4. Calculate total transaction amount (Sum of 'Payment.Total')
```javascript
db.transactions.aggregate([
  {
    $group: {
      _id: null,
      TotalAmount: { $sum: "$Payment.Total" }
    }
  }
]);
```
