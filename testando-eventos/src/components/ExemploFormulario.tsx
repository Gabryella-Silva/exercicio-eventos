import { useState } from "react";

export default function ExemploFormulario(){
    const [email, setEmail] = useState("");
    const [erro, setErro] = useState("")


    function handleSubmit(event:React.FormEvent<HTMLFormElement>){
        
        ///evita o carregamento quando o formulario for enviado
        event.preventDefault()

        //validação
        if(!email.includes("@")){
            setErro("E-mail invalido! coloque um endereço de e-mail correto!");
            return;
        }

        //limpar a mensagem e mandar uma notificação de envio feito com sucesso
        setErro("")
        alert("Formuário enviado com sucesso")

    }

    return(
        //vai chamar a função handleSubmit quando o usuario clicar em enviar
        <form onSubmit={handleSubmit}>
        <label> E-mail: </label>
    
        <input type="e-mail"
        placeholder="Digite seu email"
        value={email} 
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
         setEmail(e.target.value)
        }
        />

        {/* mensagem de erro */}
        {erro && <p style={{color:"red"}}> {erro} </p> }

        <button type="submit"> Enviar </button>

        </form>

    )
}