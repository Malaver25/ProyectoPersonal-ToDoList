import fs from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "db.json");

export default function handler(req, res){
    if (req.method === "GET") {
        const data = JSON.parse(fs.readFileSync(dbPath, "utf8"));
        res.status(200).json(data);
    }

    else if (req.method === "POST"){
        const { nombreLista} = req.body;
        if (!nombreLista) {
            return res.status(400).json({ error: "El nombre de la lista no puede estar vacio"});
        }

        const data = JSON.parse(fs.readFileSync(dbPath,  "utf8"));

        if (data[nombreLista]){
            return res.status(400).json({ error: "La lista ya fue creada"});
        }

        data[nombreLista] = [];
        fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
        
        res.status(201).json({ message: "Lista creada", data});
    } 

    else {
        res.status(405).json({ error: "Metodo no permitido" });
    }
}