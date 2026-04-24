let clienteweb = null;
const clienteId = "Esp32LMB_" + Math.random().toString(16).substr(2, 8);

// Criando cliente MQTT
clienteweb = new Paho.MQTT.Client(
    "broker.hivemq.com",
    8884,
    "/mqtt",
    clienteId
);

clienteweb.onConnectionLost = (resp) => console.log("Conexão perdida");
clienteweb.onMessageArrived = (msg) => console.log("Recebido:", msg.payloadString);

clienteweb.connect({
    useSSL: true,
    onSuccess: () => {
        console.log("Conectado!");
        const toast = document.getElementById("status-toast");
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 3000);
    }
});

function enviarMensagem(topico) {
    if (clienteweb && clienteweb.isConnected()) {
        const msg = new Paho.MQTT.Message("1");
        msg.destinationName = topico;
        clienteweb.send(msg);
    }
}

// Funções para atualizar o VISUAL (Lâmpada acesa/apagada no site)
function atualizarVisual(id, acender) {
    const lp = document.getElementById(id);
    if (acender) {
        lp.classList.add("acesa");
    } else {
        lp.classList.remove("acesa");
    }
}

// Comandos Individuais
function ligarLampadaSala() { 
    atualizarVisual("lp-sala", true); 
    enviarMensagem("senai510/lampada/sala/ligar"); 
}
function desligarLampadaSala() { 
    atualizarVisual("lp-sala", false); 
    enviarMensagem("senai510/lampada/sala/desligar"); 
}

function ligarLampadaCozinha() { 
    atualizarVisual("lp-cozinha", true); 
    enviarMensagem("senai510/lampada/cozinha/ligar"); 
}
function desligarLampadaCozinha() { 
    atualizarVisual("lp-cozinha", false); 
    enviarMensagem("senai510/lampada/cozinha/desligar"); 
}

function ligarLampadaQuarto1() { 
    atualizarVisual("lp-quarto1", true); 
    enviarMensagem("senai510/lampada/quarto1/ligar"); 
}
function desligarLampadaQuarto1() { 
    atualizarVisual("lp-quarto1", false); 
    enviarMensagem("senai510/lampada/quarto1/desligar"); 
}

function ligarLampadaQuarto2() { 
    atualizarVisual("lp-quarto2", true); 
    enviarMensagem("senai510/lampada/quarto2/ligar"); 
}
function desligarLampadaQuarto2() { 
    atualizarVisual("lp-quarto2", false); 
    enviarMensagem("senai510/lampada/quarto2/desligar"); 
}

// Comandos Gerais
function ligarTodasLampadas() {
    ligarLampadaSala(); ligarLampadaCozinha(); ligarLampadaQuarto1(); ligarLampadaQuarto2();
}

function desligarTodasLampadas() {
    desligarLampadaSala(); desligarLampadaCozinha(); desligarLampadaQuarto1(); desligarLampadaQuarto2();
}

// Função Alarme / Piscar
let intervaloPisca = null;
let estadoPisca = false;

function piscarTodasLampadas() {
    const som = document.getElementById("sirene");
    if(som) { som.loop = true; som.play(); }

    if (intervaloPisca) return;
    intervaloPisca = setInterval(() => {
        if (!estadoPisca) {
            ligarLampadaSala(); ligarLampadaQuarto1();
            desligarLampadaCozinha(); desligarLampadaQuarto2();
        } else {
            desligarLampadaSala(); desligarLampadaQuarto1();
            ligarLampadaCozinha(); ligarLampadaQuarto2();
        }
        estadoPisca = !estadoPisca;
    }, 500);
}

function pararPiscarLampadas() {
    const som = document.getElementById("sirene");
    if(som) { som.pause(); som.currentTime = 0; }
    
    clearInterval(intervaloPisca);
    intervaloPisca = null;
    desligarTodasLampadas();
}