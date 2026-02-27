let botao = document.querySelector(".botao-gerar")
let endereco = "https://api.groq.com/openai/v1/chat/completions"




async function gerarCodigo() {
    let textoUsuario = document.querySelector(".caixa-texto").value
let blocoCodigo = document.querySelector(".bloco-codigo")
let resultadoCodigo = document.querySelector(".resultado-codigo")
    let resposta = await fetch(endereco, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer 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"

        },
        body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [{
                role: "system",
                content: "Você é um chef de cozinha que sabe todas as receitas de bolo, comida, sobremesa, etc. Responda o usuário com a receita que ele pedir."


            },
            {
                role: "user",
                content: textoUsuario

            }


            ]

        })

    })

let dados = await resposta.json()
let resultado = dados.choices[0].message.content
 
blocoCodigo.textContent = resultado


}
botao.addEventListener("click", gerarCodigo)