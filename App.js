// Import MongoDB client
const { MongoClient } = require('mongodb');

// MongoDB connection URL
const uri = "mongodb://127.0.0.1:27017"; // Localhost address
const client = new MongoClient(uri);

// Database name
const dbName = "university";

async function run() {
  try {
    // 1. Connect to MongoDB
    await client.connect();
    console.log("Connected to MongoDB successfully");

    // 2. Select database and collection
    const db = client.db(dbName);
    const students = db.collection("students");

    // 3. INSERT MANY (Create)
    const insertResult = await students.insertMany([
      { name: "Ilyaas", age: 23, department: "Computer Science" },
      { name: "Abdukadir", age: 21, department: "Information Technology" },
      { name: "Mohamuud Omar", age: 24, department: "Software Engineering" },
      { name: "MaanDeek", age: 20, department: "Data Science" }
    ]);
    console.log("Inserted students:", insertResult.insertedCount);

    // READ all after insert
    let allStudents = await students.find().toArray();
    console.log("\nAll Students After Insert:");
    console.table(allStudents);

    // 4. UPDATE TWO STUDENTS
    const updateResult1 = await students.updateOne(
      { name: "Abdukadir" },
      { $set: { age: 22, department: "AI Engineering" } }
    );
    const updateResult2 = await students.updateOne(
      { name: "Ilyaas" },
      { $set: { age: 24, department: "Cyber Security" } }
    );
    console.log("Updated students:", updateResult1.modifiedCount + updateResult2.modifiedCount);

    // READ all after update
    allStudents = await students.find().toArray();
    console.log("\nAll Students After Update:");
    console.table(allStudents);

    // 5. DELETE ONE STUDENT (Keep MaanDeek)
    const deleteResult = await students.deleteOne({ name: "Mohamuud Omar" });
    console.log("Deleted students:", deleteResult.deletedCount);

    // READ all after delete
    allStudents = await students.find().toArray();
    console.log("\nAll Students After Delete:");
    console.table(allStudents);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    // 6. Close the MongoDB connection
    await client.close();
    console.log("Connection closed.");
  }
}

// Run the function
run();