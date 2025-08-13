import fs from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "db.json");

export default function handler(req, res){
    const { nombre} = req.query;

    const data = JSON.parse(fs.readFileSync(dbPath, "utf8"));

    if(!data[nombre]) {
        return res.status(404).json({ error: "La lista no fue encontrada"});
    }
    
    if (req.method === "GET"){
        return res.status(200).json({ tareas: data[nombre] });
    }

    if (req.method === "POST"){
    const  { tarea } = req.body;

    if (!tarea || !tarea.trim()) {
        return res.status(400).json({ error: "La tarea no puede estar vacia"});
    }
    
    data[nombre].push(tarea);
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

    return res.status(201).json({ message: "Tarea agregada exitosamente!", tareas: data[nombre] });
    }

    if (req.method === "DELETE") {
    const { index } = req.body;
    if (index === undefined) {
        return res.status(400).json({ error: "Debes indicar el índice de la tarea" });
    }

    data[nombre].splice(index, 1);
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

    return res.status(200).json({ message: "Tarea eliminada", tareas: data[nombre] });
    }


    return res.status(405).json({ error: "Metodo no permitido" });
}