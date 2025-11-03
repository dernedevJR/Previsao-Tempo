
const key = "15f8d6b628e8c21a51b7821f865aa443"

function colocarDados(dados) {
    document.querySelector(".cidade").innerHTML = 'Tempo em ' + dados.name;
    document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "°C";
    document.querySelector(".estado-tempo").innerHTML = dados.weather[0].description
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%"
    document.querySelector(".img-previsao").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`


}

async function buscarCidade(cidade) {
    const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&units=metric&lang=pt_br
`).then(resposta => resposta.json())
    console.log(dados)
    colocarDados(dados)
}

function buscar() {
    const cidade = document.querySelector(".nome-cidade").value
    buscarCidade(cidade)
}