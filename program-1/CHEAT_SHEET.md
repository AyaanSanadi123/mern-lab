// Launch the shell
mongosh

// Switch to the target database
use Student_data

// Create the transactions collection
db.createCollection("transactions")


cd  D:\mongo-DB\bin

# Import the initial 4 records
mongoimport --db Student_data --collection transactions --file Transactions.json --jsonArray


# Import and upsert the modified/new records
mongoimport --db Student_data --collection transactions --file Transactions_upsert.json --jsonArray --mode upsert


// View all records in the collection
db.transactions.find({})