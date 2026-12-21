// Richesta 2
export const SOGLIE = { attenzione: 70, critico: 90 }

export function statoServer(server) {
    if (!server.online) return "offline"
    if (server.cpu >= SOGLIE.critico) return "critico"
    if (server.cpu >= SOGLIE.attenzione) return "attenzione"
    return "ok"
}

export function contaPerStato(servers, stato) {
    return servers.filter(s => statoServer(s) === stato).length;
}

// Richesta 3
export function cpuMedia(servers) {
    const online = servers.filter(s => s.online);
    if (online.length === 0) return null;
    return online.reduce((sum, s) => sum + s.cpu, 0) / online.length;
}

export function piuLento(servers) {
    const online = servers.filter(s => s.online);
    if (online.length === 0) return null;
    return online.reduce((lento, s) => s.latenza > lento.latenza ? s : lento);
}

export function trovaServer(servers, nome) {
    return servers.find(s => s.nome === nome);
}