const BASE_URL = "https://futurofit-web.vercel.app"; // sua URL real

export async function fetchLearningPaths() {
    const res = await fetch(`${BASE_URL}/api/learning-paths`);
    if (!res.ok) throw new Error("Erro ao carregar trilhas");
    return res.json();
}

export async function toggleTask(id: string) {
    const res = await fetch(`${BASE_URL}/api/tasks/${id}/toggle`, {
        method: "POST",
    });
    if (!res.ok) throw new Error("Erro ao atualizar tarefa");
    return res.json();
}
