import client from "../common/db.js";
import { ObjectId } from "mongodb";
import { Player } from "./playerSchema.js";

const dbName = "premierleague";
const collectionName = "best_players";

/* 
   Insertar jugador */
export const insertPlayer = async (req, res) => {

  try {

    await client.connect();

    const db = client.db(dbName);

    const collection = db.collection(collectionName);

    const { _id, ...body } = req.body;

    const newPlayer = {
      ...Player,
      ...body
    };

    const result = await collection.insertOne(newPlayer);

    res.status(201).json(result);

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

};

/* todos los juagdores  */
export const findPlayers = async (req, res) => {

  try {

    await client.connect();

    const db = client.db(dbName);

    const collection = db.collection(collectionName);

    const players = await collection.find().toArray();

    res.status(200).json(players);

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

};

/*   jugador por id
 */
export const findPlayerById = async (req, res) => {

  let id;

  try {

    id = new ObjectId(req.params.id);

  } catch (error) {

    return res.status(404).json({
      message: "ID inválido"
    });

  }

  try {

    await client.connect();

    const db = client.db(dbName);

    const collection = db.collection(collectionName);

    const player = await collection.findOne({
      _id: id
    });

    if (!player) {

      return res.status(404).json({
        message: "Jugador no encontrado"
      });

    }

    res.status(200).json(player);

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

};

/* 
   actualizar jugador
 */
export const updatePlayerById = async (req, res) => {

  let id;

  try {

    id = new ObjectId(req.params.id);

  } catch (error) {

    return res.status(404).json({
      message: "ID inválido"
    });

  }

  try {

    await client.connect();

    const db = client.db(dbName);

    const collection = db.collection(collectionName);

    const query = {
      $set: {
        name: req.body.name,
        country: req.body.country,
        age: req.body.age,
        position: req.body.position,
        lastEnglishTeam: req.body.lastEnglishTeam,
        isRetired: req.body.isRetired,
        isFACupWinner: req.body.isFACupWinner,
        weightInKilos: req.body.weightInKilos,
        heightInCentimeters: req.body.heightInCentimeters
      }
    };

    const result = await collection.updateOne(
      { _id: id },
      query
    );

    if (result.matchedCount === 0) {

      return res.status(404).json({
        message: "Jugador no encontrado"
      });

    }

    res.status(200).json({
      message: "Jugador actualizado correctamente"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

};

/*eliminar jugador */
export const deletePlayerById = async (req, res) => {

  let id;

  try {

    id = new ObjectId(req.params.id);

  } catch (error) {

    return res.status(404).json({
      message: "ID inválido"
    });

  }

  try {

    await client.connect();

    const db = client.db(dbName);

    const collection = db.collection(collectionName);

    const result = await collection.deleteOne({
      _id: id
    });

    if (result.deletedCount === 0) {

      return res.status(404).json({
        message: "Jugador no encontrado"
      });

    }

    res.status(200).json({
      message: "Jugador eliminado correctamente"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

};