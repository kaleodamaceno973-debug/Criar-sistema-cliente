"""50 brincadeiras sem tela e sem impressora. (categoria, nome, idade, material, como brincar)"""

BRINCADEIRAS = [
    # Dentro de casa
    ("Dentro de casa", "Cabana de lençol", "3+", "lençol, cadeiras, almofadas", "Estenda um lençol sobre duas cadeiras e prenda com livros. Dentro, vale ler, fazer piquenique ou contar história com lanterna."),
    ("Dentro de casa", "Caça ao tesouro com pistas", "5+", "papel e um 'tesouro' (fruta, brinquedo)", "Esconda o tesouro e deixe pistas desenhadas pela casa: um desenho da geladeira leva até a próxima pista lá. Para os menores, use só desenhos."),
    ("Dentro de casa", "Boliche de garrafas", "3+", "6 garrafas PET, uma bola", "Encha um pouquinho as garrafas com água ou areia, arrume em triângulo e jogue a bola. Conte quantas caíram a cada rodada."),
    ("Dentro de casa", "Estátua musical", "3+", "música", "Toque uma música e todos dançam. Quando a música para, todo mundo vira estátua. Quem se mexer ajuda a escolher a próxima música."),
    ("Dentro de casa", "Circuito de almofadas", "3+", "almofadas, fita no chão, cadeiras", "Monte um percurso: pular almofadas, passar por baixo da mesa, andar na linha de fita. Cronometre e tente bater o próprio tempo."),
    ("Dentro de casa", "Teatro de meias", "4+", "meias velhas, canetinha, uma caixa", "Desenhe rostinhos em meias e use uma caixa ou o sofá como palco. A criança inventa a história e apresenta para a família."),
    ("Dentro de casa", "Mímica de animais", "3+", "nada", "Um faz a mímica de um animal e os outros adivinham. Para os maiores, vale profissões, filmes e objetos."),
    ("Dentro de casa", "O chão é lava", "4+", "almofadas, tapetes", "Espalhe almofadas pelo chão. Quando alguém gritar 'o chão é lava!', todos sobem em algo e só andam pelas almofadas."),
    ("Dentro de casa", "Desfile de fantasias", "3+", "roupas velhas, acessórios", "Separe roupas, chapéus e lenços. Cada um monta uma fantasia e desfila numa passarela de fita no chão."),
    ("Dentro de casa", "Quem sou eu?", "6+", "papel, fita", "Cole um papel com o nome de um personagem na testa de cada um. Fazendo perguntas de sim ou não, tente descobrir quem você é."),
    ("Dentro de casa", "Corrida da colher", "4+", "colheres, bolinhas de papel ou ovos cozidos", "Equilibre a bolinha na colher e vá de um lado ao outro da sala sem deixar cair. Quem derrubar volta para o começo."),
    ("Dentro de casa", "Cidade de caixas", "4+", "caixas de papelão, canetinha, fita", "Transforme caixas em casas, garagens e lojas. Desenhe ruas numa folha grande ou no chão com fita e brinque com os carrinhos."),
    # Quintal ou área aberta
    ("Quintal ou área aberta", "Amarelinha", "4+", "giz ou fita", "Desenhe a amarelinha no chão. Jogue uma pedrinha e pule as casas num pé só, sem pisar na casa da pedrinha."),
    ("Quintal ou área aberta", "Pega-pega congela", "4+", "nada", "Quem é pego fica congelado e só volta ao jogo quando um amigo passar por baixo das suas pernas."),
    ("Quintal ou área aberta", "Caça às cores", "3+", "uma sacola", "Diga uma cor e a criança procura na natureza algo daquela cor: uma folha verde, uma flor amarela, uma pedra cinza."),
    ("Quintal ou área aberta", "Corrida do saco", "5+", "sacos grandes ou fronhas velhas", "Cada um entra no saco e pula até a linha de chegada. Faça em lugar com grama ou chão macio."),
    ("Quintal ou área aberta", "Bolhas gigantes", "3+", "água, detergente, açúcar, arame ou canudo", "Misture 1 copo de água, 3 colheres de detergente e 1 de açúcar. Faça um aro com arame ou junte canudos e sopre bolhas enormes."),
    ("Quintal ou área aberta", "Arte com giz no chão", "3+", "giz de calçada", "Desenhe no chão da garagem ou do quintal. Vale contornar o corpo da criança deitada e depois preencher com roupas e cabelo."),
    ("Quintal ou área aberta", "Esconde-esconde", "4+", "nada", "Um conta até 20 de olhos fechados e os outros se escondem. Combine antes quais lugares valem."),
    ("Quintal ou área aberta", "Piquenique no quintal", "3+", "toalha, lanche simples", "Estenda uma toalha, levem o lanche e brinquem de olhar as nuvens: que formato cada uma tem?"),
    ("Quintal ou área aberta", "Cabo de guerra", "5+", "uma corda", "Faça uma linha no chão e dois times puxam a corda. Ganha quem trouxer o outro time para o seu lado da linha."),
    ("Quintal ou área aberta", "Telefone sem fio", "5+", "nada", "Em roda, um fala uma frase baixinho no ouvido do próximo, até o último. Ele fala em voz alta, e todos riem de como a frase mudou."),
    # Água no calor (sempre com um adulto por perto)
    ("Água no calor", "Lavar os brinquedos", "3+", "bacia, água, esponja", "Dê uma bacia com água e um pouco de sabão para a criança dar 'banho' nos brinquedos de plástico. Distrai por muito tempo."),
    ("Água no calor", "Pintura com água", "3+", "pincel ou rolinho, copo de água", "Pintar o muro, a calçada ou o chão só com água. O desenho some ao secar, e dá para começar de novo."),
    ("Água no calor", "Gelo com surpresa", "3+", "potinhos, água, brinquedos pequenos, congelador", "Congele brinquedinhos dentro de potes com água. No dia seguinte, a criança tenta libertar os brinquedos com água morna e colheres."),
    ("Água no calor", "Corrida da esponja", "4+", "2 baldes, esponja", "Molhe a esponja num balde, corra e esprema no outro. Quem encher o balde primeiro ganha."),
    ("Água no calor", "Barquinhos que flutuam", "4+", "bacia com água, rolhas, tampinhas, papel", "Monte barquinhos com o que tiver em casa e teste quais flutuam e quais afundam. Depois, sopre para fazer corrida."),
    # Cozinha (com supervisão)
    ("Cozinha (com um adulto)", "Pizza de pão de forma", "4+", "pão de forma, molho, queijo, recheios", "A criança monta a própria 'pizza' no pão e um adulto leva ao forno ou à frigideira. Vale fazer carinhas com os recheios."),
    ("Cozinha (com um adulto)", "Picolé caseiro de fruta", "3+", "suco ou fruta batida, copinhos, palitos", "Coloque suco natural em copinhos, encaixe um palito e congele. A criança ajuda a escolher a fruta e a encher os copos."),
    ("Cozinha (com um adulto)", "Espetinho de frutas", "4+", "frutas picadas, palitos sem ponta", "Um adulto pica as frutas e a criança monta os espetinhos fazendo padrões de cores: banana, morango, banana, morango."),
    ("Cozinha (com um adulto)", "Massinha caseira", "3+", "2 xícaras de farinha, 1/2 de sal, 1 colher de óleo, água, corante", "Misture a farinha, o sal e o óleo e vá colocando água até dar o ponto. Divida e pingue corante alimentício. Guarde em pote fechado."),
    ("Cozinha (com um adulto)", "Restaurante de mentirinha", "4+", "papel, panelinhas, comidinhas de verdade ou de brinquedo", "A criança cria o cardápio, anota o pedido e serve a família. Vale fazer o 'dinheirinho' de papel."),
    # Criatividade
    ("Criatividade", "Desenho a quatro mãos", "4+", "papel e lápis", "Um começa o desenho e o outro continua. Vão trocando até virar uma cena maluca. Depois, deem um nome para a obra."),
    ("Criatividade", "Colagem de revista", "4+", "revistas velhas, tesoura sem ponta, cola", "Recorte figuras e monte um cartaz: 'minha casa dos sonhos', 'meu lanche favorito', 'minhas férias'."),
    ("Criatividade", "Banda de panelas", "3+", "panelas, colheres de pau, potes com arroz", "Monte uma bateria com panelas e chocalhos com potes de arroz. Toquem juntos uma música conhecida."),
    ("Criatividade", "Histórias com dado", "5+", "um dado, papel", "Faça uma lista de 6 personagens e 6 lugares. Joguem o dado para sortear e inventem uma história juntos."),
    ("Criatividade", "Escultura de massinha", "3+", "massinha", "Proponha um tema: o zoológico, a praia, o fundo do mar. Cada um faz uma peça e no final monta-se a cena."),
    ("Criatividade", "Carimbo de legumes", "3+", "batata ou cenoura cortada, tinta guache, papel", "Um adulto corta formas simples nos legumes. A criança passa na tinta e carimba no papel."),
    ("Criatividade", "Brinquedo de sucata", "5+", "rolos de papel, caixas, tampinhas, cola, fita", "Transforme sucata num robô, num carro ou num castelo. Dê um nome e uma 'história' para a criação."),
    ("Criatividade", "Museu da casa", "5+", "objetos da casa, papel para as plaquinhas", "A criança escolhe 10 objetos, arruma numa mesa e escreve ou desenha uma plaquinha para cada um. Depois, guia a família numa visita ao 'museu'."),
    # Calma e hora de descansar
    ("Hora de acalmar", "Respiração do balão", "3+", "nada", "Inspire pelo nariz enchendo a barriga como um balão e solte o ar devagar pela boca. Repita 5 vezes antes de dormir ou depois da bagunça."),
    ("Hora de acalmar", "Leitura na cabana", "3+", "livros, lanterna", "Escolham juntos 2 livros e leiam dentro da cabana ou debaixo da mesa com a lanterna."),
    ("Hora de acalmar", "Quebra-cabeça caseiro", "4+", "um desenho ou foto de revista, papelão, tesoura", "Cole a figura no papelão, um adulto corta em 6 a 12 pedaços, e a criança monta."),
    ("Hora de acalmar", "Eu vejo uma coisa...", "4+", "nada", "Um diz 'eu vejo uma coisa... azul' e os outros adivinham o que é. Ótimo para esperar comida ou ficar no carro."),
    ("Hora de acalmar", "Massagem de pizza", "3+", "nada", "A criança deita de bruços e o adulto 'faz uma pizza' nas costas dela: abre a massa, espalha o molho, coloca o queijo. Depois inverte."),
    ("Hora de acalmar", "Ouvir os sons", "4+", "nada", "Fiquem 1 minuto em silêncio de olhos fechados e depois contem quantos sons diferentes cada um ouviu."),
    ("Hora de acalmar", "Dobradura simples", "5+", "folhas de papel", "Façam um barquinho, um chapéu de jornal ou um copo de papel. Depois, use o barquinho na bacia de água."),
    ("Hora de acalmar", "Ordem no quarto com música", "3+", "música", "Toque 3 músicas animadas: a missão é arrumar os brinquedos antes que a última acabe."),
    ("Hora de acalmar", "Diário da gratidão", "5+", "caderno", "Antes de dormir, cada um conta ou desenha uma coisa boa que aconteceu no dia."),
    ("Hora de acalmar", "Acampamento na sala", "3+", "lençóis, almofadas, lanterna, pipoca", "Monte uma barraca na sala, apague as luzes e façam sombras com as mãos na parede usando a lanterna. Vale comer pipoca e contar histórias."),
]

assert len(BRINCADEIRAS) == 50, len(BRINCADEIRAS)
