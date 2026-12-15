import type { CodigoPais } from "./locais";

// Respostas prontas para continuar a conversa no WhatsApp,
// baseadas no material de quebra de objeções e fechamento.
// Aceitam os mesmos campos da mensagem inicial ({nome}, {cidade}, {nicho}...).

export type Resposta = { quando: string; texto: string };

export const ROTEIRO: Record<CodigoPais, Resposta[]> = {
  BR: [
    {
      quando: "Disse que só tem Instagram",
      texto:
        'Entendi. E quando alguém pesquisa "{nicho} em {cidade}" no Google, aparece alguma coisa de vocês? Porque normalmente quem não aparece acaba perdendo cliente pra quem tem site, sem nem saber. Eu ajudo negócios como o de vocês a resolver exatamente isso. Posso te mostrar como ficaria?',
    },
    {
      quando: "Topou ver como ficaria",
      texto:
        "Show! Vou montar uma prévia do site de vocês e te mando aqui. Só pra eu acertar: o que vocês mais querem que o cliente veja primeiro? Os serviços, os preços ou as fotos dos trabalhos?",
    },
    {
      quando: '"Não tenho dinheiro"',
      texto:
        "Super entendo, ninguém quer gastar à toa. Posso te perguntar uma coisa? Hoje, quantos clientes você acha que perde por mês pra quem aparece antes no Google? Porque geralmente uns 2 ou 3 clientes já pagam o site no primeiro ou segundo mês. Faz sentido eu te mostrar um plano que caiba no seu momento agora?",
    },
    {
      quando: '"Não tenho dinheiro" (insistiu)',
      texto:
        "Entendi. Tenho uma opção com entrada menor e o resto parcelado, aí você já começa a receber cliente pelo site enquanto paga. Prefere começar só com as páginas principais, mais leve, ou já a versão completa?",
    },
    {
      quando: '"Vou pensar"',
      texto:
        "Claro, decisão importante mesmo. Só pra eu te ajudar melhor: o que você quer pensar? O valor, o prazo ou se vai trazer resultado mesmo?",
    },
    {
      quando: '"Já tenho site / alguém que faz"',
      texto:
        "Ah, que bom que vocês já se preocuparam com isso! Só uma curiosidade: esse site tá trazendo cliente de verdade hoje ou tá mais parado lá? Se tiver funcionando bem, nem vou insistir, posso só te ajudar a aparecer melhor no Google.",
    },
    {
      quando: "Fechamento: escolher o pacote",
      texto:
        "Perfeito! Pra eu já começar essa semana: você prefere o pacote com blog integrado ou só as páginas principais?",
    },
    {
      quando: "Fechamento: pagamento",
      texto: "Fechado! Vou te mandar o contrato agora. Prefere pagar no Pix à vista ou parcelado no cartão?",
    },
    {
      quando: "Não respondeu (2 dias depois)",
      texto:
        "Oi, tudo bem? Passando só pra ver se você viu minha mensagem. Se não for o momento, sem problema, é só me falar 🙂",
    },
  ],
  PT: [
    {
      quando: "Disse que só tem Instagram",
      texto:
        'Percebo. E quando alguém procura "{nicho} em {cidade}" no Google, aparece alguma coisa vossa? Normalmente quem não aparece acaba por perder clientes para quem tem site, sem sequer dar por isso. Ajudo negócios como o vosso a resolver exatamente isso. Posso mostrar-vos como ficaria?',
    },
    {
      quando: "Aceitou ver como ficaria",
      texto:
        "Ótimo! Vou preparar uma pré-visualização do vosso site e envio-vos aqui. Só para acertar: o que querem que o cliente veja primeiro? Os serviços, os preços ou as fotos dos trabalhos?",
    },
    {
      quando: '"Não tenho dinheiro"',
      texto:
        "Percebo perfeitamente, ninguém quer gastar à toa. Posso fazer-lhe uma pergunta? Hoje, quantos clientes acha que perde por mês para quem aparece primeiro no Google? Normalmente 2 ou 3 clientes já pagam o site no primeiro ou segundo mês. Faz sentido mostrar-lhe um plano que se ajuste ao vosso momento?",
    },
    {
      quando: '"Não tenho dinheiro" (insistiu)',
      texto:
        "Compreendo. Tenho uma opção com uma entrada mais baixa e o resto em prestações, assim já começam a receber clientes pelo site enquanto pagam. Preferem começar só com as páginas principais, mais simples, ou já a versão completa?",
    },
    {
      quando: '"Vou pensar"',
      texto:
        "Claro, é uma decisão importante. Só para o poder ajudar melhor: o que quer pensar? O valor, o prazo ou se vai mesmo trazer resultados?",
    },
    {
      quando: '"Já tenho site / alguém que faz"',
      texto:
        "Que bom que já se preocuparam com isso! Só por curiosidade: esse site está a trazer clientes neste momento ou está mais parado? Se estiver a funcionar bem, não insisto, posso só ajudar a aparecer melhor no Google.",
    },
    {
      quando: "Fecho: escolher o pacote",
      texto: "Perfeito! Para começar já esta semana: prefere o pacote com blog integrado ou só as páginas principais?",
    },
    {
      quando: "Fecho: pagamento",
      texto:
        "Combinado! Vou enviar-lhe o contrato agora. Prefere pagar por MB WAY ou transferência de uma vez, ou em prestações?",
    },
    {
      quando: "Não respondeu (2 dias depois)",
      texto:
        "Olá, tudo bem? Só para saber se viu a minha mensagem. Se não for o momento, não há problema, é só dizer 🙂",
    },
  ],
  ES: [
    {
      quando: "Disse que só tem Instagram",
      texto:
        'Entiendo. ¿Y cuando alguien busca "{nicho} en {cidade}" en Google, os encuentra? Normalmente quien no aparece pierde clientes con quien tiene web, sin darse cuenta. Ayudo a negocios como el vuestro a resolver justo eso. ¿Te enseño cómo quedaría?',
    },
    {
      quando: "Aceitou ver como ficaria",
      texto:
        "¡Genial! Preparo una vista previa de vuestra web y te la mando por aquí. Solo para acertar: ¿qué queréis que el cliente vea primero? ¿Los servicios, los precios o las fotos de los trabajos?",
    },
    {
      quando: '"No tengo dinero" (não tenho dinheiro)',
      texto:
        "Te entiendo, nadie quiere gastar por gastar. ¿Puedo preguntarte una cosa? ¿Cuántos clientes crees que pierdes al mes con quien aparece antes en Google? Normalmente 2 o 3 clientes ya pagan la web en el primer o segundo mes. ¿Tiene sentido que te enseñe un plan que encaje con vuestro momento?",
    },
    {
      quando: '"No tengo dinero" (insistiu)',
      texto:
        "Entiendo. Tengo una opción con una entrada más baja y el resto a plazos, así ya empezáis a recibir clientes por la web mientras pagáis. ¿Preferís empezar solo con las páginas principales, más sencillo, o ya la versión completa?",
    },
    {
      quando: '"Me lo pienso" (vou pensar)',
      texto:
        "Claro, es una decisión importante. Solo para ayudarte mejor: ¿qué te quieres pensar? ¿El precio, el plazo o si de verdad va a traer resultados?",
    },
    {
      quando: '"Ya tengo web" (já tenho site)',
      texto:
        "¡Qué bien que ya os hayáis preocupado por eso! Por curiosidad: ¿esa web os está trayendo clientes ahora mismo o está más bien parada? Si funciona bien, no insisto, puedo ayudaros solo a aparecer mejor en Google.",
    },
    {
      quando: "Fechamento: escolher o pacote",
      texto: "¡Perfecto! Para empezar ya esta semana: ¿prefieres el paquete con blog integrado o solo las páginas principales?",
    },
    {
      quando: "Fechamento: pagamento",
      texto: "¡Hecho! Te mando el contrato ahora. ¿Prefieres pagar por Bizum o transferencia de una vez, o a plazos?",
    },
    {
      quando: "Não respondeu (2 dias depois)",
      texto: "Hola, ¿qué tal? Solo quería saber si viste mi mensaje. Si no es el momento, no pasa nada, dímelo sin problema 🙂",
    },
  ],
};
