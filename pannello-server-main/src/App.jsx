import './App.css'
import {sistema, servers, avvisi} from './dati' // Richesta 1
import {statoServer, contaPerStato} from './calcoli' // Richesta 2
import {cpuMedia, piuLento, trovaServer} from './calcoli' // Richesta 3
import Intestazione from "./Intestazione" // Richesta 4
import Riepilogo from "./Riepilogo" // Richesta 4
import SchedaServer from "./SchedaServer" // Richesta 5
import GrigliaServer from "./GrigliaServer" // Richesta 6
import ServerInEvidenza from "./ServerInEvidenza" // Richesta 7
import Avvisi from "./Avvisi" // Richesta 7

export default function App() {
  /*
  // Richesta 1
  console.log(servers.length, avvisi.length)
  // Richesta 2
  console.log(statoServer(servers[0]), statoServer(servers[1]), statoServer(servers[2]))
  console.log(statoServer(servers[3]), statoServer(servers[4]), statoServer(servers[5]))
  console.log(contaPerStato(servers, "ok"), contaPerStato(servers, "attenzione"))
  console.log(contaPerStato(servers, "critico"), contaPerStato(servers, "offline"))
  // Richesta 3
  console.log(cpuMedia(servers))
  console.log(piuLento(servers).nome, piuLento(servers).latenza)
  console.log(trovaServer(servers, "db-01").ip)
  console.log(trovaServer(servers, "web-09"))
  */
  // Richiesta 4
  const onlineCount = servers.filter((s) => s.online).length;
  const okCount = contaPerStato(servers, "ok");
  const attenzioneCount = contaPerStato(servers, "attenzione");
  const criticiCount = contaPerStato(servers, "critico");
  const offlineCount = contaPerStato(servers, "offline");
  const mediaCpu = cpuMedia(servers);
  const lento = piuLento(servers);

  // Richiesta 7
  const cercato = "db-01";
  const serverTrovato = trovaServer(servers, cercato);

  return (
    <div className="pannello">
    {/*Richiesta 1 
    <h1>{sistema.nome}</h1>
    */}

    {/*Richesta 4*/}
    <Intestazione
      nome={sistema.nome}
      aggiornato={sistema.aggiornato}
      online={onlineCount}
      totale={servers.length}
    />
    <Riepilogo
      ok={okCount}
      attenzione={attenzioneCount}
      critici={criticiCount}
      offline={offlineCount}
      mediaCpu={mediaCpu}
      lento={lento}
    />

    {/*Richiesta 5
    <SchedaServer server={servers[0]}/>
    <SchedaServer server={servers[1]}/>
    <SchedaServer server={servers[2]}/>
    <SchedaServer server={servers[3]}/>
    <SchedaServer server={servers[4]}/>
    <SchedaServer server={servers[5]}/>
    */}

    {/*Richiesta 6*/}
    <GrigliaServer servers={servers}/>

    {/*Richiesta 7*/}
    <ServerInEvidenza cercato={cercato} server={serverTrovato}/>
    <Avvisi elenco={avvisi}/>
    </div>
  )
}

/*
1. Se dati-blackout.js avesse sette server, cosa si vedrebbe nella griglia? E se ne avesse cinque?
  Visto che GrigliaServer ha 6 SchedaServer scritte a mano (servers[0] … servers[5]):
  - Con 5 server servers[5] sarebbe undefined e manderebbe in errore SchedaServer leggendo server.online;
  - Con 7 server il settimo elemento (servers[6]) non verrebbe mostrato nella griglia finché non si usa map().
2. Nella sfida hai cambiato una riga e sono cambiati sei componenti. Quale idea della settimana 7 spiega perché non hai dovuto toccarli?
  Cambiando una riga in App.jsx si aggiornano più componenti, perché React usa un flusso dati unidirezionale a cascata (dal componente padre verso i figli) e un approccio dichiarativo:   
  - I dati si trovano nel padre (App) e vengono passati ai componenti tramite props;
  - I componenti non tengono copie locali né modificano le props (sola lettura), limitandosi a disegnare l'interfaccia in base ai dati che ricevono;
  - Quando il dato in App cambia, React esegue il ciclo del Virtual DOM (rendering virtuale → diffing → reconciliation) e riaggiorna tutti i componenti che dipendono da quel dato, applicando al DOM reale solo le modifiche minime necessarie.   
*/