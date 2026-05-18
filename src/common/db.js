import { MongoClient } from "mongodb";

const uri = "mongodb://admin:admin123@ac-jvsc3xg-shard-00-00.mldvrc1.mongodb.net:27017,ac-jvsc3xg-shard-00-01.mldvrc1.mongodb.net:27017,ac-jvsc3xg-shard-00-02.mldvrc1.mongodb.net:27017/?ssl=true&replicaSet=atlas-pzeyjh-shard-0&authSource=admin&appName=Cluster0";

const client = new MongoClient(uri);

export const connectDB = async () => {
  try {
    await client.connect();
    console.log(" Conexión a MongoDB Atlas establecida");
  } catch (error) {
    console.error("✗ Error al conectar a MongoDB:", error.message);
    process.exit(1);
  }
};

export default client;