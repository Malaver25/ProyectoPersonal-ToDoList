import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function ListaPage() {
    const router = useRouter();
    const { nombre } = router.query;

    const [tareas, setTareas] = useState([]);
    const [nuevaTarea, setNuevaTarea] = useState("");      

    useEffect(() => {
        if (!nombre) return;

        fetch(`/api/listas/${encodeURIComponent(nombre)}`)
            .then(res => res.json())
            .then(data => {
                if (data.tareas) {
                    setTareas(data.tareas);
                }
            });
    }, [nombre]);

    const agregarTarea = async () => {
        if (!nuevaTarea.trim()) return;

        const res = await fetch(`/api/listas/${encodeURIComponent(nombre)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ tarea: nuevaTarea })
        });

        if(res.ok){
            const data = await res.json();
            setTareas(data.tareas);
            setNuevaTarea("");
        }
    };

    const eliminarTarea = async (index) => {
        const res = await fetch(`/api/listas/${encodeURIComponent(nombre)}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ index })
        });
        if (res.ok) {
            const data = await res.json();
            setTareas(data.tareas);
        }
    };

    return (
        <div style={{ padding: "20px"}}>
            <h1>Lista: {nombre}</h1>

            <input
                type="text"
                value={nuevaTarea}
                onChange={(e) => setNuevaTarea(e.target.value)}
                placeholder="Nueva tarea"
            />
            <button onClick={agregarTarea}>Agregar</button>

            <ul>
                {tareas.map((tarea, index) => (
                    <li key={index}>
                        {tarea}
                        <button onClick={() => eliminarTarea(index)}>❌</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
