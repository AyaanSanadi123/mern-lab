const { MongoClient } = require('mongodb');

// Connection URL
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

// Database and Collection Name
const dbName = 'college';
const collectionName = 'student';

async function run() {
  try {
    // 1. Establish DB Connection
    await client.connect();
    console.log("Connected successfully to MongoDB server");

    const db = client.db(dbName);
    const students = db.collection(collectionName);

    // --- Experiment 4a: Insert a Student Record ---
    console.log("\n--- Experiment 4a: Inserting Record ---");
    const newStudent = {
      usn: "1MS21CS001",
      name: "Rashmi",
      sem_year_of_admission: "4th Sem / 2024",
      course: "MERN Stack"
    };
    
    const insertResult = await students.insertOne(newStudent);
    console.log(`Student record inserted with _id: ${insertResult.insertedId}`);

    // --- Experiment 4b: Search using Regex (Partial Name) ---
    console.log("\n--- Experiment 4b: Searching by Partial Name ---");
    const partialName = "Rash";
    console.log(`Searching for names matching: "${partialName}"`);

    const query = { name: { $regex: partialName, $options: 'i' } };
    const cursor = students.find(query);
    const results = await cursor.toArray();

    if (results.length > 0) {
      console.log("Search Results found:");
      results.forEach(student => {
        console.log(`- Name: ${student.name}, USN: ${student.usn}`);
      });
    } else {
      console.log("No matching student records found.");
    }

  } catch (err) {
    console.error("An error occurred:", err);
  } finally {
    // 5. Close Connection
    await client.close();
    console.log("\nConnection closed.");
  }
}

// Execute the function
run().catch(console.dir);
