async function ejecutarGeneracion(eleccion, torpDef, autoNav, radio) {
 //   const listaMisiones = [misionAleatoria, misionHX65, misionHX72, misionSC7, misionHX79, misionHX97, misionOG69];
     const listaMisiones = [misionAleatoria];
     const misionElegida = extraerAleatorios(listaMisiones, 1)[0];
    const datosMision = await misionElegida();

    if (eleccion === "Escaramuza") {
        datosMision.dificultad = {
            enableAutomaticRadio: radio,
            enableFaultyTorpedoes: torpDef,
            enableAutomaticNavigation: autoNav,
        };

    } else if (eleccion === "Mision Especial") {
        datosMision.dificultad = {
            enableAutomaticRadio: false,
            enableFaultyTorpedoes: torpDef,
            enableAutomaticNavigation: false,
        };
    }

    const textoMision = await escribeMision(
        datosMision.textoMision,
        datosMision.ordenesMision,
        datosMision.fecha,
        datosMision.oceano,
        datosMision.clima,
        datosMision.conv,
        datosMision.sub,
        datosMision.dificultad
    );

    return textoMision;

    async function escribeMision(texto, ordenes, fecha, oceano, clima, conv, sub, dificultad) {

        const missionObject = {
            readme: "Mission file for the game Wolfpack. https://store.steampowered.com/app/490920/Wolfpack/, for instructions on how to use this file or develop your own mission, see the wolfpack manual on Steam.",
            metaData: {
                author: "Delivery de Pb",
                version: "WPC 4.1.0",
                missionTitle: texto.titulo,
                missionDescription: texto.misionDescripcion,
                workshopDescription: texto.workshopDescripcion,
                victoryMessage: texto.victoria,
                defeatMessage: texto.derrota,
                abortMessage: texto.aborto,
                objectiveVisibility: texto.objectivoVisibilidad,
                seed: Math.floor(Math.random() * 100000000),
                languages: [23],
                forceManualNavigation: false,
                forceRealMorse: false
            },
            location: {
                day: parseInt(fecha.diaNumero, 10),
                time: parseInt(fecha.hora, 10) + (parseInt(fecha.minuto, 10) / 60),
                location: oceano.numero,
                aob: [
                    sub.u96AOB,
                    sub.u552AOB,
                    sub.u564AOB,
                    sub.u307AOB
                ]
            },
            weather: {
                windSpeed: clima.vientoVelocidad,
                windDirection: clima.vientoDireccion,
                fog: clima.niebla
            },

            difficulty: {
                enableBots: false,
                enableQuickEncounter: false,
                enableAutomaticRadio: dificultad.enableAutomaticRadio,
                enableRealisticAttenuation: true,
                enableFriendlyFire: true,
                enableRealisticTorpedoReload: true,
                enableFaultyTorpedoes: dificultad.enableFaultyTorpedoes,
                enableLimitedTorpedoAccuracy: true,
                enableTorpedoTriggerDependsOnAngle: true,
                enableAutomaticNavigation: dificultad.enableAutomaticNavigation,
                enableConvoyChangesDirection: conv.cambRmb,
                enableEscortsAlwaysPing: conv.sonar,
                enableAutomaticEngineGovernment: false,
                chaseTime: 1,
                objectiveDisplayMode: 0,
                lockedOptions: -1
            },

            objectives: {
                tonnageGoal: 0.0,
                timeLimit: 0.0,
                beingDiscoveredFailsMission: false
            },

            targets: {
                targets: [],
                antiTargets: [],
                merchants: conv.mercantes,
                convoyCourse: conv.curso,
                convoySpeed: conv.vel,
                convoySpawnDistance: conv.dist,
                destroyerCount: conv.destro,
                corvetteCount: conv.corvet,
                sloopCount: conv.sloop
            },
            orders: {
                orders: ordenes
            },
            equipment: {
                type1TorpedoCount: sub.tI,
                type2TorpedoCount: sub.tII
            }
        };

        return JSON.stringify(missionObject, null, 4);
    }

}
