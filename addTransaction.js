import { MongoClient, ObjectId } from "mongodb";

const uri = "mongodb+srv://shinorohisuinomi1718_db_user:ElYM5KyOhDRT0E6w@cluster0.4wfalrf.mongodb.net/";
const client = new MongoClient(uri);

async function addTransaction() {
  try {
    await client.connect();
    const db = client.db("inventory_db");
    const transactions = db.collection("transactions");

    await transactions.insertOne({
      _id: new ObjectId("690d5aad14146930dd2ca1b4"),
      productId: new ObjectId("690d5b1014146930dd2ca1b6"),
      type: "in",
      quantity: 10,
      date: new Date("2024-01-18T10:00:00Z"),
      notes: "Restocked from supplier ABC",
      createdAt: new Date("2024-01-18T10:00:00Z")
    });

    console.log("Transaction added!");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

addTransaction();
