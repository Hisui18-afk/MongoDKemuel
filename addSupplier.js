import { MongoClient, ObjectId } from "mongodb";

const uri = "mongodb+srv://shinorohisuinomi1718_db_user:ElYM5KyOhDRT0E6w@cluster0.4wfalrf.mongodb.net/";
const client = new MongoClient(uri);

async function addSupplier() {
  try {
    await client.connect();
    const db = client.db("inventory_db");
    const suppliers = db.collection("suppliers");

    await suppliers.insertOne({
      _id: new ObjectId("690d5a8014146930dd2ca1b3"),
      name: "ABC Supply Co.",
      email: "contact@abcsupply.com",
      phone: "+1 234 567 890",
      address: "123 Market Street, City Center",
      createdAt: new Date("2024-01-15T10:00:00Z")
    });

    console.log("✅ Supplier added!");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

addSupplier();
