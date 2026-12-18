import type { CodigoPais } from "./locais";

// Respostas prontas para continuar a conversa no WhatsApp,
// baseadas no material de quebra de objeções e fechamento.
// Aceitam os mesmos campos da mensagem inicial ({nome}, {cidade}, {nicho}...).

export type Resposta = { quando: string; texto: string };

export const ROTEIRO: Record<CodigoPais, Resposta[]> = {
  BR: [
    {
      quando: "Disse que é o dono / que é ele(a) quem decide",
      texto:
        'Que ótimo, obrigado por responder! Eu trabalho com criação de sites para negócios como o de vocês. Hoje, quando alguém pesquisa "{nicho} em {cidade}" no Google, quem tem um site profissional é quem recebe as ligações e os orçamentos. Posso te mostrar como ficaria o site de vocês, sem compromisso nenhum?',
    },
    {
      quando: "Passou o contato de outra pessoa",
      texto: "Muito obrigado, ajudou bastante! Vou falar com ele(a) então. Tenha um ótimo dia!",
    },
    {
      quando: "Perguntou do que se trata / quem é você",
      texto:
        "Claro! Eu sou o {meunome} e crio sites para pequenos negócios. Vi que vocês ainda não têm site, e isso costuma fazer perder clientes que pesquisam no Google antes de chamar alguém. Posso preparar uma prévia de como ficaria o de vocês, sem compromisso. Quer ver?",
    },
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
      quando: "Disse que é o dono / que é ele(a) quem decide",
      texto:
        '¡Genial, gracias por responder! Me dedico a crear páginas web para negocios como el vuestro. Hoy, cuando alguien busca "{nicho} en {cidade}" en Google, los que tienen una web profesional son los que se llevan las llamadas. Me encantaría enseñarte cómo quedaría la vuestra, sin ningún compromiso. ¿Te parece bien?',
    },
    {
      quando: "Passou o contato de outra pessoa",
      texto: "¡Muchas gracias, te lo agradezco! Le escribo entonces. ¡Que tengas un buen día!",
    },
    {
      quando: "Perguntou do que se trata / quem é você",
      texto:
        "¡Claro! Diseño páginas web para pequeños negocios. He visto que todavía no tenéis web, y eso suele hacer que se pierdan clientes que buscan en Google antes de llamar a nadie. Puedo prepararte una vista previa de cómo quedaría la vuestra, sin compromiso. ¿Te gustaría verla?",
    },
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
  ],  GB: [
    {
      quando: "Disse que é o dono / que é ele(a) quem decide",
      texto:
        "Great, thanks for getting back to me! I build websites for local businesses like yours. Right now, when people search for \"{nicho} in {cidade}\" on Google, the businesses with a proper website are the ones getting the calls. I'd love to show you what a site for your business could look like. No cost to see it. Would that be okay?",
    },
    {
      quando: "Passou o contato de outra pessoa",
      texto:
        "Thank you so much, I really appreciate it! I'll reach out to them. Have a lovely day.",
    },
    {
      quando: "Perguntou do que se trata / quem é você",
      texto:
        "Of course! I design websites for small businesses. I noticed yours doesn't have a website yet, and that usually means missing out on customers who search on Google before they call anyone. I can put together a quick preview of what yours could look like, with no obligation. Would you like to see it?",
    },
    {
      quando: "Topou ver como ficaria",
      texto:
        "Brilliant! I'll put a preview together and send it over here. Just so I get it right: what would you like customers to see first? Your services, your prices or photos of your work?",
    },
    {
      quando: '"How much is it?" (quanto custa?)',
      texto:
        "It depends on what you need, but most of my clients start with a simple, professional site with everything a customer needs to get in touch. Once you've seen the preview, I'll give you a clear price with no hidden fees. Usually just one or two new customers pay for the whole website.",
    },
    {
      quando: '"It\'s too expensive" (está caro)',
      texto:
        "I completely understand. Can I ask you something? How many customers do you think you lose each month to businesses that show up first on Google? Usually one or two new customers cover the cost. I can also split the payment so it's easier on your cash flow. Would that help?",
    },
    {
      quando: '"I\'ll think about it" (vou pensar)',
      texto:
        "Of course, it's an important decision. Just so I can help: is it the price, the timing, or whether it will actually bring you customers?",
    },
    {
      quando: '"We don\'t need a website" / "Facebook is enough"',
      texto:
        "That's fair, a lot of businesses do well with Facebook. The thing is, many people check Google before they call, and a website makes you look more trustworthy than a social page. It also works for you 24/7. Happy to show you a quick example, no pressure at all.",
    },
    {
      quando: "Fechamento: pagamento",
      texto:
        "Perfect! I'll send you the details now. I take 50% upfront to get started and the rest when the site is live. You can pay by bank transfer, I'll send you my UK account details.",
    },
    {
      quando: "Não respondeu (2 dias depois)",
      texto: "Hi, just checking you saw my message. If now isn't a good time, no worries at all 🙂",
    },
  ],
};
