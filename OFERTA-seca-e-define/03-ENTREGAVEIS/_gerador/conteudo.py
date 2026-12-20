"""Conteúdo do Seca & Define. Tudo que é texto do produto mora aqui."""

# ------------------------------------------------------------------ EXERCÍCIOS
# chave: (nome, onde, [dicas], versão mais fácil, versão mais difícil)
EX = {
    # ---- casa: pernas e glúteos
    "agacha": ("Agachamento", "casa", [
        "Pés na largura dos ombros, pontas levemente para fora.",
        "Desça como se fosse sentar numa cadeira atrás de você, peito aberto.",
        "Joelhos acompanham a direção dos pés. Suba empurrando o chão com o pé inteiro."],
        "Sente e levante de uma cadeira.", "Segure uma mochila com peso no peito."),
    "sumo": ("Agachamento sumô", "casa", [
        "Pés bem afastados, pontas viradas para fora.",
        "Desça reto, mantendo o tronco em pé.",
        "Aperte o glúteo ao subir."],
        "Desça só até a metade.", "Segure uma mochila ou galão entre as pernas."),
    "afundo": ("Afundo para trás", "casa", [
        "Dê um passo grande para trás e desça o joelho de trás em direção ao chão.",
        "O peso fica no calcanhar da perna da frente.",
        "Volte e troque de perna. Conte as repetições de cada lado."],
        "Apoie a mão numa parede.", "Segure garrafas ou mochila."),
    "bulgaro": ("Agachamento búlgaro", "casa", [
        "Apoie o peito do pé de trás num sofá ou cadeira.",
        "Desça reto com a perna da frente, sem deixar o joelho cair para dentro.",
        "Faça todas as repetições de um lado e depois troque."],
        "Faça afundo comum, sem apoiar o pé.", "Segure mochila ou garrafas."),
    "ponte": ("Elevação de quadril (ponte)", "casa", [
        "Deitado de costas, joelhos dobrados, pés no chão.",
        "Suba o quadril apertando o glúteo, até alinhar joelho, quadril e ombro.",
        "Segure 2 segundos em cima e desça devagar."],
        "Suba menos e sem pausa.", "Faça com uma perna só ou com peso no quadril."),
    "ponte1": ("Ponte com uma perna", "casa", [
        "Igual à ponte, com uma perna esticada no ar.",
        "Empurre o chão com o calcanhar da perna apoiada.",
        "Não deixe o quadril girar para o lado."],
        "Ponte comum.", "Apoie as costas no sofá (hip thrust)."),
    "coice": ("Coice de glúteo em 4 apoios", "casa", [
        "Mãos e joelhos no chão, costas retas.",
        "Leve um pé para cima, joelho dobrado, como se empurrasse o teto.",
        "Não arqueie a lombar. Movimento curto e controlado."],
        "Movimento menor.", "Use caneleira ou elástico."),
    "abdu": ("Abdução deitada de lado", "casa", [
        "Deitada de lado, pernas esticadas, corpo em linha.",
        "Suba a perna de cima sem girar o pé para cima.",
        "Desça devagar. Faça um lado e depois o outro."],
        "Joelhos dobrados (ostra).", "Use elástico acima dos joelhos."),
    "stiff_c": ("Stiff com mochila", "casa", [
        "Pés na largura do quadril, joelhos levemente dobrados.",
        "Leve o quadril para trás, descendo a mochila rente às pernas.",
        "Costas sempre retas. Desça até sentir alongar atrás da coxa e suba."],
        "Sem peso, mãos na cintura.", "Faça com uma perna só."),
    "pantu": ("Panturrilha em pé", "casa", [
        "Na ponta de um degrau, segurando na parede.",
        "Suba na ponta dos pés o mais alto que conseguir.",
        "Desça devagar até alongar."],
        "No chão plano.", "Com uma perna só."),
    # ---- casa: parte de cima
    "flexao": ("Flexão de braço", "casa", [
        "Mãos um pouco mais abertas que os ombros, corpo reto como uma tábua.",
        "Desça o peito em direção ao chão, cotovelos a uns 45 graus do corpo.",
        "Empurre o chão para subir. Não deixe o quadril cair."],
        "Mãos na parede, na mesa ou joelhos no chão.", "Pés apoiados numa cadeira."),
    "pike": ("Flexão pike (ombro)", "casa", [
        "Corpo em V invertido, quadril alto.",
        "Dobre os cotovelos levando a cabeça em direção ao chão, entre as mãos.",
        "Empurre de volta. Trabalha muito o ombro."],
        "Mãos num sofá ou cadeira.", "Pés numa cadeira."),
    "triceps_c": ("Tríceps no banco", "casa", [
        "Mãos na beirada de uma cadeira firme, dedos para a frente.",
        "Dobre os cotovelos para trás, descendo o corpo rente à cadeira.",
        "Suba esticando os braços. Ombros longe das orelhas."],
        "Joelhos dobrados e pés perto.", "Pernas esticadas."),
    "remada_c": ("Remada com mochila", "casa", [
        "Incline o tronco à frente, costas retas, joelhos levemente dobrados.",
        "Puxe a mochila em direção ao umbigo, aproximando as escápulas.",
        "Desça devagar."],
        "Mochila mais leve.", "Mais peso ou com um braço só (galão de água)."),
    "remada1": ("Remada unilateral com galão", "casa", [
        "Uma mão e um joelho apoiados na cadeira.",
        "Puxe o galão em direção ao quadril, cotovelo rente ao corpo.",
        "Faça um lado e depois o outro."],
        "Garrafa de 2 litros.", "Galão de 5 litros ou mochila pesada."),
    "desenv_c": ("Desenvolvimento com garrafas", "casa", [
        "Em pé ou sentado, garrafas na altura das orelhas.",
        "Empurre para cima até quase esticar os braços.",
        "Não arqueie a lombar: aperte o abdômen."],
        "Garrafas de 500 ml.", "Mochila segurada pelas alças."),
    "lateral_c": ("Elevação lateral com garrafas", "casa", [
        "Braços ao lado do corpo, cotovelos levemente dobrados.",
        "Suba os braços para os lados até a altura dos ombros.",
        "Desça devagar, sem balançar o corpo."],
        "Sem peso.", "Garrafas mais pesadas, descida em 3 segundos."),
    "rosca_c": ("Rosca com mochila", "casa", [
        "Segure a mochila pelas alças, cotovelos colados no corpo.",
        "Dobre os cotovelos trazendo a mochila até o peito.",
        "Desça devagar, sem balançar."],
        "Menos peso.", "Mais peso, descida em 3 segundos."),
    "superman": ("Super-homem", "casa", [
        "Deitado de barriga para baixo, braços esticados à frente.",
        "Tire braços e pernas do chão ao mesmo tempo.",
        "Segure 2 segundos e desça."],
        "Suba só os braços ou só as pernas.", "Segure 5 segundos em cima."),
    # ---- casa: abdômen e cardio
    "prancha": ("Prancha", "casa", [
        "Antebraços no chão, cotovelos embaixo dos ombros.",
        "Corpo reto da cabeça ao calcanhar. Aperte glúteo e abdômen.",
        "Respire normal. Pare quando o quadril começar a cair."],
        "Joelhos no chão.", "Tire um pé do chão."),
    "prancha_l": ("Prancha lateral", "casa", [
        "De lado, apoiado no antebraço, pés um sobre o outro.",
        "Suba o quadril até o corpo ficar em linha reta.",
        "Segure o tempo e troque de lado."],
        "Joelhos dobrados no chão.", "Suba a perna de cima."),
    "deadbug": ("Inseto morto (dead bug)", "casa", [
        "Deitado de costas, braços para o teto, joelhos dobrados no ar.",
        "Estique um braço para trás e a perna oposta para frente, sem tirar a lombar do chão.",
        "Volte e troque o lado."],
        "Mexa só as pernas.", "Movimento mais lento, 3 segundos para ir."),
    "infra": ("Elevação de pernas", "casa", [
        "Deitado de costas, mãos embaixo do quadril.",
        "Suba as pernas juntas até 90 graus.",
        "Desça devagar sem encostar os pés no chão."],
        "Joelhos dobrados.", "Desça em 4 segundos."),
    "escalador": ("Escalador", "casa", [
        "Posição de flexão, braços esticados.",
        "Traga um joelho em direção ao peito e troque rápido.",
        "Quadril baixo e firme."],
        "Devagar, um joelho de cada vez.", "Mais rápido."),
    "polichinelo": ("Polichinelo", "casa", [
        "Pule abrindo pernas e braços ao mesmo tempo.",
        "Volte fechando.",
        "Aterrisse com os joelhos levemente dobrados."],
        "Sem pular: abra uma perna de cada vez.", "Mais rápido."),
    "burpee": ("Burpee adaptado", "casa", [
        "Agache e apoie as mãos no chão.",
        "Leve os pés para trás (um de cada vez ou pulando), volte e fique em pé.",
        "Ritmo constante, sem perder a postura."],
        "Sem pulo, pés um de cada vez.", "Com flexão e salto no final."),
    # ---- academia
    "agacha_a": ("Agachamento livre ou no Smith", "academia", [
        "Barra apoiada na parte de cima das costas, não no pescoço.",
        "Desça controlando até a coxa ficar paralela ao chão ou onde conseguir com a coluna reta.",
        "Suba empurrando o chão. Comece leve e aprenda o movimento."],
        "Agachamento com halter no peito (goblet).", "Mais carga, mantendo a técnica."),
    "leg": ("Leg press", "academia", [
        "Costas e quadril bem apoiados no banco.",
        "Desça até os joelhos formarem cerca de 90 graus.",
        "Não estique totalmente os joelhos no topo."],
        "Amplitude menor.", "Pés mais altos na plataforma para mais glúteo."),
    "extensora": ("Cadeira extensora", "academia", [
        "Ajuste o encosto para o joelho ficar alinhado ao eixo da máquina.",
        "Estique as pernas e segure 1 segundo.",
        "Desça devagar."],
        "Menos carga.", "Descida em 3 segundos."),
    "flexora": ("Mesa ou cadeira flexora", "academia", [
        "Joelho alinhado ao eixo da máquina.",
        "Dobre as pernas trazendo o rolo em direção ao glúteo.",
        "Volte devagar, sem deixar a carga bater."],
        "Menos carga.", "Descida em 3 segundos."),
    "stiff_a": ("Stiff com halteres", "academia", [
        "Halteres na frente das coxas, joelhos levemente dobrados.",
        "Quadril para trás, halteres descendo rente às pernas.",
        "Costas retas o tempo todo. Suba apertando o glúteo."],
        "Halteres leves.", "Barra com mais carga."),
    "hip": ("Elevação pélvica com barra", "academia", [
        "Costas apoiadas no banco, barra com proteção sobre o quadril.",
        "Suba até o tronco ficar reto, queixo para baixo.",
        "Segure 1 segundo em cima e desça controlando."],
        "Sem barra, só o corpo.", "Mais carga."),
    "abdutora": ("Cadeira abdutora", "academia", [
        "Sente com as costas apoiadas.",
        "Abra as pernas contra a resistência.",
        "Volte devagar, sem deixar o peso bater."],
        "Menos carga.", "Tronco inclinado à frente para mais glúteo."),
    "afundo_a": ("Afundo com halteres", "academia", [
        "Um halter em cada mão, passo grande à frente ou para trás.",
        "Desça o joelho de trás em direção ao chão.",
        "Peso no calcanhar da frente."],
        "Sem peso.", "Halteres mais pesados."),
    "pulldown": ("Puxada na frente", "academia", [
        "Pegada um pouco mais aberta que os ombros.",
        "Puxe a barra até a parte de cima do peito, peito aberto.",
        "Volte esticando os braços com controle."],
        "Menos carga.", "Barra fixa com ajuda (gravitron) ou livre."),
    "remada_a": ("Remada baixa", "academia", [
        "Coluna reta, joelhos levemente dobrados.",
        "Puxe o pegador até o umbigo, aproximando as escápulas.",
        "Não balance o tronco para trás."],
        "Menos carga.", "Pausa de 1 segundo com o pegador no corpo."),
    "serrote": ("Remada unilateral com halter", "academia", [
        "Joelho e mão apoiados no banco.",
        "Puxe o halter em direção ao quadril.",
        "Desça devagar. Faça um lado e depois o outro."],
        "Halter leve.", "Halter pesado."),
    "supino": ("Supino com halteres", "academia", [
        "Deitado no banco, pés firmes no chão.",
        "Desça os halteres até a linha do peito, cotovelos a uns 45 graus.",
        "Empurre para cima sem bater um no outro."],
        "Halteres leves ou máquina.", "Barra com mais carga."),
    "inclinado": ("Supino inclinado com halteres", "academia", [
        "Banco inclinado em cerca de 30 graus.",
        "Mesmo movimento do supino, levando os halteres à parte alta do peito.",
        "Controle a descida."],
        "Máquina.", "Mais carga."),
    "crucifixo": ("Crucifixo na máquina (peck deck)", "academia", [
        "Cotovelos levemente dobrados.",
        "Feche os braços à frente do peito.",
        "Volte devagar até sentir alongar."],
        "Menos carga.", "Pausa de 1 segundo no meio."),
    "desenv_a": ("Desenvolvimento com halteres", "academia", [
        "Sentado com encosto, halteres na altura das orelhas.",
        "Empurre para cima até quase esticar.",
        "Abdômen firme, sem arquear a lombar."],
        "Máquina.", "Em pé."),
    "lateral_a": ("Elevação lateral", "academia", [
        "Halteres ao lado do corpo, cotovelos levemente dobrados.",
        "Suba até a altura dos ombros.",
        "Desça em 2 a 3 segundos."],
        "Halteres de 1 a 2 kg.", "No cabo, um braço de cada vez."),
    "rosca_a": ("Rosca direta", "academia", [
        "Cotovelos colados ao corpo.",
        "Suba a barra ou os halteres sem balançar o tronco.",
        "Desça devagar."],
        "Halteres leves.", "Barra W com mais carga."),
    "triceps_a": ("Tríceps na polia com corda", "academia", [
        "Cotovelos fixos ao lado do corpo.",
        "Estique os braços abrindo a corda no final.",
        "Volte até 90 graus, sem levantar os cotovelos."],
        "Menos carga.", "Pausa de 1 segundo embaixo."),
    "pantu_a": ("Panturrilha no leg press ou em pé", "academia", [
        "Só a ponta dos pés na plataforma.",
        "Empurre até subir o máximo.",
        "Desça até alongar."],
        "Menos carga.", "Pausa de 2 segundos embaixo."),
    "abdo_a": ("Abdominal na polia ou máquina", "academia", [
        "Enrole o tronco trazendo as costelas em direção ao quadril.",
        "Não puxe com os braços.",
        "Volte devagar."],
        "Abdominal no solo.", "Mais carga."),
    "esteira": ("Esteira inclinada ou bicicleta", "academia", [
        "Caminhada rápida com inclinação, ou bicicleta em ritmo moderado.",
        "Ritmo em que você consegue falar, mas não cantar.",
        "Faça depois da musculação, nunca antes."],
        "Sem inclinação.", "Mais inclinação."),
}

# ------------------------------------------------------------------ PLANOS
# Cada treino: (letra, título, [(chave, reps)]) — reps pode ser "x" (usa a fase) ou texto fixo.
FASES = [
    ("Semanas 1 e 2", "Aprender", "2 séries", "15 repetições", "Peso leve. O foco é fazer o movimento certo."),
    ("Semanas 3 a 5", "Construir", "3 séries", "12 repetições", "Aumente o peso quando as 12 ficarem fáceis."),
    ("Semanas 6 a 8", "Definir", "3 a 4 séries", "10 repetições", "Mais peso e o finalizador no fim do treino."),
]

PLANOS = {
    "ela_casa": ("Ela · Em casa", "#FF5A5F", "Ênfase em glúteos, pernas e cintura. Material: cadeira, mochila com livros ou garrafas, toalha.", [
        ("A", "Glúteos e posterior", [("ponte", "x"), ("bulgaro", "x"), ("stiff_c", "x"), ("coice", "x"), ("abdu", "x"), ("prancha", "30 a 45 s")]),
        ("B", "Parte de cima e abdômen", [("flexao", "x"), ("remada_c", "x"), ("desenv_c", "x"), ("triceps_c", "x"), ("superman", "x"), ("deadbug", "10 de cada lado")]),
        ("C", "Pernas e glúteos", [("agacha", "x"), ("afundo", "x"), ("sumo", "x"), ("ponte1", "x"), ("pantu", "x"), ("prancha_l", "20 a 30 s cada lado")]),
        ("D", "Corpo todo + cardio", [("agacha", "x"), ("flexao", "x"), ("remada1", "x"), ("ponte", "x"), ("escalador", "30 s"), ("polichinelo", "40 s")]),
    ]),
    "ela_acad": ("Ela · Academia", "#FF5A5F", "Ênfase em glúteos, pernas e cintura, usando máquinas e halteres.", [
        ("A", "Glúteos e posterior", [("hip", "x"), ("stiff_a", "x"), ("flexora", "x"), ("afundo_a", "x"), ("abdutora", "x"), ("esteira", "15 min")]),
        ("B", "Parte de cima e abdômen", [("pulldown", "x"), ("supino", "x"), ("remada_a", "x"), ("desenv_a", "x"), ("triceps_a", "x"), ("prancha", "30 a 45 s")]),
        ("C", "Pernas e glúteos", [("agacha_a", "x"), ("leg", "x"), ("extensora", "x"), ("hip", "x"), ("pantu_a", "x"), ("esteira", "15 min")]),
        ("D", "Corpo todo", [("leg", "x"), ("serrote", "x"), ("supino", "x"), ("abdutora", "x"), ("lateral_a", "x"), ("abdo_a", "x")]),
    ]),
    "ele_casa": ("Ele · Em casa", "#2F6BFF", "Ênfase em peito, costas, ombros e braços, sem esquecer as pernas. Material: cadeira, mochila com peso, galão de água.", [
        ("A", "Peito, ombro e tríceps", [("flexao", "x"), ("pike", "x"), ("desenv_c", "x"), ("lateral_c", "x"), ("triceps_c", "x"), ("prancha", "40 a 60 s")]),
        ("B", "Pernas", [("agacha", "x"), ("bulgaro", "x"), ("stiff_c", "x"), ("ponte1", "x"), ("pantu", "x"), ("infra", "x")]),
        ("C", "Costas e bíceps", [("remada_c", "x"), ("remada1", "x"), ("superman", "x"), ("rosca_c", "x"), ("lateral_c", "x"), ("prancha_l", "30 s cada lado")]),
        ("D", "Corpo todo + cardio", [("burpee", "10"), ("flexao", "x"), ("afundo", "x"), ("remada_c", "x"), ("escalador", "40 s"), ("deadbug", "10 de cada lado")]),
    ]),
    "ele_acad": ("Ele · Academia", "#2F6BFF", "Ênfase em peito, costas, ombros e braços, sem esquecer as pernas.", [
        ("A", "Peito, ombro e tríceps", [("supino", "x"), ("inclinado", "x"), ("crucifixo", "x"), ("desenv_a", "x"), ("lateral_a", "x"), ("triceps_a", "x")]),
        ("B", "Pernas", [("agacha_a", "x"), ("leg", "x"), ("stiff_a", "x"), ("flexora", "x"), ("extensora", "x"), ("pantu_a", "x")]),
        ("C", "Costas e bíceps", [("pulldown", "x"), ("remada_a", "x"), ("serrote", "x"), ("lateral_a", "x"), ("rosca_a", "x"), ("abdo_a", "x")]),
        ("D", "Corpo todo + cardio", [("leg", "x"), ("supino", "x"), ("remada_a", "x"), ("desenv_a", "x"), ("prancha", "45 a 60 s"), ("esteira", "15 min")]),
    ]),
}

SEMANA_TREINO = [("Segunda", "A"), ("Terça", "B"), ("Quarta", "Descanso ativo: caminhada"), ("Quinta", "C"),
                 ("Sexta", "D"), ("Sábado", "Caminhada ou atividade que você gosta"), ("Domingo", "Descanso")]

FINALIZADOR = {
    "casa": "Finalizador (semanas 6 a 8): 3 voltas de 30 s de polichinelo + 30 s de escalador + 30 s de descanso.",
    "academia": "Finalizador (semanas 6 a 8): 8 tiros de 20 s mais rápido na bicicleta, com 40 s leve entre eles.",
}

# ------------------------------------------------------------------ ALIMENTAÇÃO
PORCOES = [
    ("Proteína", "a palma da mão", "1 palma", "2 palmas", "frango, carne, peixe, ovos, iogurte, queijo branco"),
    ("Carboidrato", "a mão em concha", "1 concha", "2 conchas", "arroz, feijão, batata, mandioca, macarrão, pão, fruta"),
    ("Legumes e verduras", "o punho fechado", "2 punhos", "2 punhos", "salada, brócolis, abobrinha, cenoura, couve"),
    ("Gordura boa", "o polegar", "1 polegar", "2 polegares", "azeite, castanhas, amendoim, abacate"),
]

PROTEINAS_BARATAS = [
    ("Ovo", "2 ovos", "12 g"), ("Frango (peito ou sobrecoxa sem pele)", "100 g cozido", "25 a 30 g"),
    ("Carne moída magra (patinho)", "100 g cozida", "26 g"), ("Sardinha em lata", "1 lata escorrida", "20 a 25 g"),
    ("Atum em lata", "1 lata escorrida", "20 a 25 g"), ("Iogurte natural", "1 pote (170 g)", "6 a 7 g"),
    ("Queijo cottage ou minas frescal", "2 fatias / 3 colheres", "8 a 10 g"), ("Feijão, lentilha ou grão-de-bico", "1 concha", "6 a 8 g"),
    ("Leite", "1 copo (200 ml)", "6 g"), ("Tilápia", "100 g cozida", "24 g"),
]

DIA_ELA = [
    ("Café da manhã", "2 ovos mexidos + 1 pão francês ou 2 fatias de pão integral + café sem açúcar ou com pouco"),
    ("Almoço", "1 palma de frango + 1 concha de arroz + 1 concha de feijão + 2 punhos de salada e legumes + 1 fio de azeite"),
    ("Lanche", "1 iogurte natural + 1 fruta"),
    ("Jantar", "1 palma de carne moída com abobrinha + 1 concha de batata ou mandioca + salada à vontade"),
]
DIA_ELE = [
    ("Café da manhã", "3 ovos mexidos + 2 pães franceses ou 4 fatias de pão integral + 1 fruta + café"),
    ("Almoço", "2 palmas de frango + 2 conchas de arroz + 1 concha de feijão + 2 punhos de salada e legumes + 1 fio de azeite"),
    ("Lanche", "1 iogurte natural + 1 banana + 1 colher de aveia, ou 1 sanduíche de frango desfiado"),
    ("Jantar", "2 palmas de carne moída com abobrinha + 2 conchas de batata ou arroz + salada à vontade"),
]

REGRAS = [
    ("Coma um pouco menos do que gasta", "Sem passar fome. Pratos montados com as porções da mão já ajudam a acertar isso sem contar caloria."),
    ("Proteína em toda refeição", "É ela que segura a fome e ajuda a manter o músculo enquanto você perde gordura."),
    ("Treino de força 4 vezes por semana", "É o treino de força que dá o formato. Cardio sozinho emagrece, mas não define."),
    ("Ande todo dia", "Uma meta de 7 a 8 mil passos por dia gasta mais energia do que muita gente imagina. Comece de onde você está."),
    ("Durma 7 horas", "Dormir pouco aumenta a fome no dia seguinte e atrapalha a recuperação do treino."),
]

ERROS = [
    ("Cortar tudo de uma vez", "Dieta muito restrita dura pouco. Ajuste aos poucos e mantenha a comida que você gosta, na porção certa."),
    ("Só fazer cardio", "Sem treino de força, você perde gordura e também músculo. O resultado é um corpo menor, mas sem definição."),
    ("Mudar de treino toda semana", "O corpo responde à repetição com progresso. Siga o mesmo plano por 8 semanas, aumentando o peso aos poucos."),
    ("Se pesar todo dia", "O peso varia com água, sal e intestino. Use a fita métrica a cada 2 semanas e veja como a roupa veste."),
    ("Compensar no fim de semana", "Dois dias de exagero apagam o que você fez de segunda a sexta. Fim de semana pode ter uma refeição livre, não dois dias livres."),
    ("Desistir na primeira semana ruim", "Perdeu um treino? Faça o próximo. Comeu demais? A próxima refeição volta ao normal. Constância vence perfeição."),
]

PARQ = [
    "Algum médico já disse que você tem problema no coração ou pressão alta?",
    "Você sente dor no peito quando faz esforço físico?",
    "Você já perdeu o equilíbrio por tontura ou desmaiou?",
    "Você tem problema nos ossos ou nas articulações que pode piorar com exercício?",
    "Você toma remédio para pressão, coração, diabetes ou para emagrecer?",
    "Você está grávida ou teve bebê nos últimos 6 meses?",
    "Existe algum outro motivo para você não fazer atividade física?",
]

# ------------------------------------------------------------------ BÔNUS
LANCHES = [
    ("Iogurte com aveia e fruta", "1 iogurte natural + 2 colheres de aveia + 1 fruta picada."),
    ("Sanduíche de frango", "Pão integral + frango desfiado + tomate + folhas."),
    ("Ovos cozidos", "2 ovos cozidos com sal e orégano. Dá para deixar 6 prontos na geladeira."),
    ("Crepioca", "1 ovo + 2 colheres de goma de tapioca. Recheie com queijo branco."),
    ("Atum no pão", "Meia lata de atum + 1 colher de requeijão light + pão."),
    ("Panqueca de banana", "1 banana amassada + 1 ovo + 2 colheres de aveia, na frigideira."),
    ("Vitamina proteica", "1 copo de leite + 1 banana + 1 colher de aveia + 1 colher de pasta de amendoim."),
    ("Queijo com fruta", "2 fatias de queijo minas + 1 maçã ou pera."),
    ("Omelete de micro-ondas", "2 ovos batidos com tomate e cebola, 2 minutos no micro-ondas."),
    ("Wrap de ovo", "1 ovo batido feito como panqueca fina, recheado com frango e salada."),
    ("Cottage com tomate", "3 colheres de cottage + tomate picado + pão torrado."),
    ("Amendoim e fruta", "1 punhado pequeno de amendoim + 1 fruta."),
    ("Iogurte batido com cacau", "1 iogurte natural + 1 colher de cacau em pó + 1 banana congelada, no liquidificador."),
    ("Ovo mexido com feijão", "2 ovos mexidos + 1 concha de feijão. Ótimo pós-treino."),
    ("Sardinha na torrada", "Meia lata de sardinha amassada com limão sobre 2 torradas."),
]

COMPRAS = {
    "Proteínas": ["Ovos (2 a 3 dúzias)", "Frango: peito ou sobrecoxa (1,5 kg)", "Carne moída magra (1 kg)", "Atum ou sardinha em lata (4 latas)", "Iogurte natural (6 potes)", "Queijo minas frescal ou cottage", "Leite"],
    "Carboidratos": ["Arroz", "Feijão", "Batata ou batata-doce (1 kg)", "Mandioca (1 kg)", "Aveia em flocos", "Pão francês ou integral", "Goma de tapioca"],
    "Hortifrúti": ["Banana (1 penca)", "Maçã ou laranja (6)", "Tomate", "Alface ou couve", "Cenoura", "Abobrinha", "Brócolis", "Cebola e alho", "Limão"],
    "Outros": ["Azeite", "Pasta de amendoim (sem açúcar)", "Amendoim torrado", "Cacau em pó", "Temperos: sal, orégano, páprica, cheiro-verde"],
}

EXPRESSO = {
    "Ela": ["Agachamento", "Ponte com uma perna (troque na metade)", "Flexão de braço (pode ser na parede ou de joelhos)", "Afundo para trás", "Escalador"],
    "Ele": ["Flexão de braço", "Agachamento", "Remada com mochila", "Afundo para trás", "Burpee adaptado"],
}
