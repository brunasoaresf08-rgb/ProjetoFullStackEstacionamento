function log(etapa) {
    return console.log(etapa + new Date().toLocaleTimeString())
}

function requisicaoSimulada(nome, tempoMs = 1500, deveFalhar = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (deveFalhar) {
                reject(new Error(`Falha em ${nome}`))
            } else {
                resolve(`${nome} concluída em ${tempoMs}ms`)
            }
        }, tempoMs)
    })
}

function exemploThenCatch() {
    log("1. Início (sem await)");

    requisicaoSimulada("Buscar Usuario", 2000) //demora 2s
        .then((resultado) => {
            log(`3. Then ${resultado}`)
        })
        .catch((erro) => {
            console.log("Erro capturado com .catch" + erro.mensage)
        })

    log("2. Continuou o fluxo sem esperar a promise")
}

//exemploThenCatch()

async function exemploThenCatch() {
    log("1. Etapa com Async Await");
    try {
        const resultado = await requisicaoSimulada("Buscar Usuario", 2000);
        log("2. Resultado obtido com await" + resultado)
    } catch (error) {
        console.error(error.mensage)
    }
    log("3. Só roda depois do Await")
}

exemploThenCatch()
