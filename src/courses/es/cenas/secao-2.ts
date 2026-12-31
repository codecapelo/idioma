import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes2: Scenes = {
  horas: scene(
    "Pablo confia demais no relógio da cozinha.",
    "pt",
    [
      line(
        "Lucía",
        "¡Pablo! ¿A qué hora empieza tu clase?",
        "Pablo! A que horas começa a sua aula?",
        "hora|horas|tiempo",
      ),
      line(
        "Pablo",
        "A las cuatro. Todavía son las tres y media.",
        "Às quatro. Ainda são três e meia.",
        "son|es|está",
      ),
      line(
        "Lucía",
        "Ese reloj no funciona. ¡Son las cuatro y diez!",
        "Esse relógio não funciona. São quatro e dez!",
      ),
      line("Pablo", "¡Llego tarde!", "Estou atrasado!"),
    ],
    [
      question("Que horas são de verdade?", "Quatro e dez", "Três e meia", "Quatro em ponto"),
      question(
        "Qual é o problema?",
        "O relógio está parado",
        "A aula foi cancelada",
        "Pablo dormiu demais",
      ),
    ],
  ),
  clima: scene(
    "Antes de sair, Ana olha pela janela.",
    "pt",
    [
      line("Ana", "¿Qué tiempo hace hoy?", "Como está o tempo hoje?", "hace|está|es"),
      line("Diego", "Hace frío y está lloviendo.", "Está frio e chovendo."),
      line(
        "Ana",
        "En Brasil ahora es verano y hace calor.",
        "No Brasil agora é verão e faz calor.",
        "calor|caliente|sol",
      ),
      line(
        "Diego",
        "Pues aquí lleva un paraguas, por favor.",
        "Pois aqui leve um guarda-chuva, por favor.",
      ),
    ],
    [
      question("O que Diego aconselha?", "Levar guarda-chuva", "Ficar em casa", "Ir para o Brasil"),
      question("Como está o tempo no Brasil?", "Quente", "Frio", "Chuvoso"),
    ],
  ),
  roupa: scene(
    "Diego tem uma entrevista e a camisa não ajuda.",
    "pt",
    [
      line(
        "Diego",
        "¿Cómo me queda esta camisa?",
        "Como esta camisa fica em mim?",
        "queda|quedan|quedo",
      ),
      line("Lucía", "Te queda grande. ¿No tienes otra?", "Fica grande. Você não tem outra?"),
      line("Diego", "Sí, una azul, pero está sucia.", "Tenho uma azul, mas está suja."),
      line(
        "Lucía",
        "Entonces ponte el abrigo y no te lo quites.",
        "Então ponha o casaco e não tire.",
        "ponte|pones|poner",
      ),
    ],
    [
      question("Qual é o problema da camisa?", "Fica grande", "Está suja", "É azul"),
      question(
        "Qual é a solução de Lucía?",
        "Usar o casaco por cima",
        "Comprar outra",
        "Lavar a azul",
      ),
    ],
  ),
  encontro: scene(
    "Pablo tenta marcar um encontro há uma semana.",
    "pt",
    [
      line(
        "Pablo",
        "¿Quieres ir al cine conmigo el viernes?",
        "Quer ir ao cinema comigo na sexta?",
        "Quieres|Quiero|Quiere",
      ),
      line("Ana", "Lo siento, el viernes estoy ocupada.", "Sinto muito, na sexta estou ocupada."),
      line("Pablo", "¿Y el sábado?", "E no sábado?"),
      line(
        "Ana",
        "El sábado estoy libre. ¿Nos vemos a las ocho?",
        "No sábado estou livre. A gente se vê às oito?",
        "libre|ocupada|tarde",
      ),
    ],
    [
      question("Quando eles vão se ver?", "No sábado às oito", "Na sexta às oito", "No domingo"),
      question("Por que não na sexta?", "Ana está ocupada", "O cinema fecha", "Pablo trabalha"),
    ],
  ),
  aeroporto: scene(
    "Lucía chega, mas a mala não.",
    "pt",
    [
      line(
        "Lucía",
        "Perdón, perdí mi maleta. Es roja y pequeña.",
        "Com licença, perdi minha mala. É vermelha e pequena.",
        "maleta|puerta|vuelo",
      ),
      line("Empleado", "¿De dónde viene usted?", "De onde a senhora vem?", "viene|vengo|vienen"),
      line("Lucía", "De Lima. Mi vuelo llegó a las seis.", "De Lima. Meu voo chegou às seis."),
      line("Empleado", "Aquí está. Pero esta maleta es azul.", "Aqui está. Mas esta mala é azul."),
    ],
    [
      question(
        "Como é a mala de Lucía?",
        "Vermelha e pequena",
        "Azul e grande",
        "Vermelha e grande",
      ),
      question(
        "O funcionário achou a mala certa?",
        "Não, a cor é outra",
        "Sim, é essa",
        "Não se sabe de onde ela vem",
      ),
    ],
  ),
  hotel: scene(
    "Ana chega ao hotel depois de doze horas de viagem.",
    "pt",
    [
      line(
        "Ana",
        "Buenas noches. Tengo una reserva a nombre de Ana Silva.",
        "Boa noite. Tenho uma reserva em nome de Ana Silva.",
        "Tengo|Hay|Soy",
      ),
      line("Recepcionista", "Bienvenida. Es la habitación veinte.", "Bem-vinda. É o quarto vinte."),
      line(
        "Ana",
        "Perdón, la ducha no funciona.",
        "Com licença, o chuveiro não funciona.",
        "funciona|funciono|funcionan",
      ),
      line(
        "Recepcionista",
        "Lo siento mucho. Le doy otra habitación, con vista al mar.",
        "Sinto muito. Dou à senhora outro quarto, com vista para o mar.",
      ),
    ],
    [
      question(
        "Qual é o problema do quarto?",
        "O chuveiro não funciona",
        "Não tem cama",
        "É muito barulhento",
      ),
      question(
        "Ana saiu perdendo?",
        "Não, ganhou vista para o mar",
        "Sim, ficou sem quarto",
        "Sim, pagou mais",
      ),
    ],
  ),
  passeio: scene(
    "Dois turistas atravessam a parte antiga da cidade.",
    "pt",
    [
      line(
        "Pablo",
        "¡Mira! El puente es muy antiguo.",
        "Olha! A ponte é muito antiga.",
        "antiguo|nuevo|antigua",
      ),
      line("Ana", "¿Nos sacas una foto, por favor?", "Você tira uma foto nossa, por favor?"),
      line(
        "Turista",
        "Claro. ¿Con el puente o con los árboles?",
        "Claro. Com a ponte ou com as árvores?",
        "los|las|el",
      ),
      line(
        "Ana",
        "Con el puente. ¡Y con los pies, por favor!",
        "Com a ponte. E com os pés, por favor!",
      ),
    ],
    [
      question("O que Ana quer na foto?", "A ponte e os pés", "Só as árvores", "Só o rosto"),
      question("Quem tira a foto?", "Um turista", "Pablo", "Ana"),
    ],
  ),
  imprevistos: scene(
    "Diego liga para a emergência no meio da rua.",
    "pt",
    [
      line(
        "Diego",
        "¡Necesito ayuda! Me robaron la mochila.",
        "Preciso de ajuda! Roubaram minha mochila.",
        "robaron|robé|roban",
      ),
      line("Policía", "Tranquilo. ¿Dónde está usted?", "Calma. Onde o senhor está?"),
      line(
        "Diego",
        "No lo sé, estoy perdido. Veo un puente y un hotel.",
        "Não sei, estou perdido. Vejo uma ponte e um hotel.",
        "estoy|soy|está",
      ),
      line("Policía", "Quédese ahí. Vamos ahora mismo.", "Fique aí. Vamos agora mesmo."),
    ],
    [
      question("O que levaram de Diego?", "A mochila", "O celular", "A mala"),
      question("O que ele deve fazer?", "Ficar onde está", "Entrar no hotel", "Correr"),
    ],
  ),
  comodos: scene(
    "Pablo visita o apartamento que quer alugar.",
    "pt",
    [
      line(
        "Señora",
        "La casa tiene dos pisos. Aquí está el salón.",
        "A casa tem dois andares. Aqui fica a sala.",
        "está|hay|es",
      ),
      line("Pablo", "¿Y las habitaciones?", "E os quartos?"),
      line(
        "Señora",
        "Están arriba. Y detrás hay un jardín.",
        "Ficam em cima. E atrás tem um jardim.",
        "hay|está|tiene",
      ),
      line("Pablo", "¿Y el baño? No lo veo.", "E o banheiro? Não estou vendo."),
    ],
    [
      question("Onde ficam os quartos?", "No andar de cima", "Ao lado da sala", "No jardim"),
      question("O que Pablo não encontra?", "O banheiro", "A escada", "O jardim"),
    ],
  ),
  "tarefas-de-casa": scene(
    "Sábado de manhã, dois irmãos negociam.",
    "pt",
    [
      line(
        "Lucía",
        "Hoy tenemos que limpiar la casa.",
        "Hoje temos que limpar a casa.",
        "que|de|a",
      ),
      line("Diego", "Yo saco la basura.", "Eu levo o lixo."),
      line(
        "Lucía",
        "¿Solo eso? ¿Y quién lava los platos?",
        "Só isso? E quem lava a louça?",
        "lava|lavo|lavan",
      ),
      line("Diego", "Los platos los lavé el sábado pasado.", "A louça eu lavei no sábado passado."),
    ],
    [
      question(
        "O que Diego se oferece para fazer?",
        "Levar o lixo",
        "Lavar a louça",
        "Varrer a sala",
      ),
      question("Lucía achou suficiente?", "Não", "Sim, ficou contente", "Ela nem ouviu"),
    ],
  ),
  vizinhanca: scene(
    "Ana acabou de se mudar e pergunta ao vizinho.",
    "pt",
    [
      line(
        "Ana",
        "Buenos días. ¿Hay una farmacia cerca de aquí?",
        "Bom dia. Tem uma farmácia perto daqui?",
        "Hay|Está|Tiene",
      ),
      line("Vecino", "Sí, al lado de la panadería.", "Tem, ao lado da padaria."),
      line("Ana", "¿Y el centro está lejos?", "E o centro fica longe?", "lejos|largo|cerca"),
      line(
        "Vecino",
        "Un poco, pero el autobús pasa por esta calle.",
        "Um pouco, mas o ônibus passa por esta rua.",
      ),
    ],
    [
      question("Onde fica a farmácia?", "Ao lado da padaria", "No centro", "Na esquina do ônibus"),
      question("Como Ana pode ir ao centro?", "De ônibus", "Só a pé", "De bicicleta"),
    ],
  ),
  animais: scene(
    "Pablo cuida do cachorro e do gato da vizinha.",
    "pt",
    [
      line(
        "Vecina",
        "El perro come dos veces al día.",
        "O cachorro come duas vezes por dia.",
        "dos|segundo|doble",
      ),
      line("Pablo", "¿Y el gato?", "E o gato?"),
      line(
        "Vecina",
        "El gato duerme en el sofá. No te preocupes por él.",
        "O gato dorme no sofá. Não se preocupe com ele.",
        "duerme|duermo|duermen",
      ),
      line("Pablo", "¿Y si quiere comer?", "E se ele quiser comer?"),
      line(
        "Vecina",
        "Tranquilo, te lo va a decir muy claro.",
        "Calma, ele vai te dizer bem claramente.",
      ),
    ],
    [
      question("Quantas vezes o cachorro come?", "Duas por dia", "Uma por dia", "Quando pede"),
      question("O que o gato faz quando tem fome?", "Avisa", "Dorme", "Sai de casa"),
    ],
  ),
  datas: scene(
    "Lucía organiza uma festa surpresa.",
    "pt",
    [
      line(
        "Lucía",
        "¿Qué día es el cumpleaños de Ana?",
        "Que dia é o aniversário da Ana?",
        "es|está|hace",
      ),
      line("Diego", "Es el cinco de mayo.", "É no dia cinco de maio.", "el|en|al"),
      line(
        "Lucía",
        "Este año es martes. Mejor hacemos la fiesta el sábado.",
        "Este ano cai na terça. É melhor fazermos a festa no sábado.",
      ),
      line(
        "Diego",
        "Perfecto, pero es una sorpresa. ¡No digas nada!",
        "Perfeito, mas é surpresa. Não diga nada!",
      ),
    ],
    [
      question("Quando vai ser a festa?", "No sábado", "Na terça", "No dia cinco"),
      question("Ana sabe da festa?", "Não, é surpresa", "Sim, ela organiza", "Diego já contou"),
    ],
  ),
  esportes: scene(
    "Pablo convida a colega para o time do bairro.",
    "pt",
    [
      line(
        "Pablo",
        "¿Juegas al fútbol? Nos falta una persona.",
        "Você joga futebol? Falta uma pessoa para nós.",
        "al|el|a",
      ),
      line("Ana", "No muy bien, pero sé correr.", "Não muito bem, mas sei correr."),
      line(
        "Pablo",
        "¡Perfecto! El partido es el domingo.",
        "Perfeito! A partida é no domingo.",
        "partido|equipo|billete",
      ),
      line("Ana", "¿Y el equipo es bueno?", "E o time é bom?"),
      line("Pablo", "Corremos mucho y ganamos poco.", "A gente corre muito e ganha pouco."),
    ],
    [
      question(
        "Por que Pablo convida Ana?",
        "Falta uma pessoa",
        "Ela joga muito bem",
        "Ela é do time",
      ),
      question("O time costuma ganhar?", "Não muito", "Sempre", "Nunca jogou"),
    ],
  ),
  transporte: scene(
    "Duas amigas combinam como chegar ao concerto.",
    "pt",
    [
      line("Lucía", "¿Vamos en metro o en autobús?", "Vamos de metrô ou de ônibus?", "en|de|a"),
      line("Ana", "En metro. El autobús tarda mucho.", "De metrô. O ônibus demora muito."),
      line(
        "Lucía",
        "Bien. Bajamos en la tercera parada.",
        "Certo. Descemos na terceira parada.",
        "Bajamos|Bajo|Subimos",
      ),
      line("Ana", "¿Y para volver? A la una no hay metro.", "E para voltar? À uma não tem metrô."),
      line("Lucía", "Volvemos a pie, es una noche bonita.", "Voltamos a pé, é uma noite bonita."),
    ],
    [
      question("Por que não vão de ônibus?", "Demora muito", "É caro", "Não passa ali"),
      question("Como vão voltar?", "A pé", "De metrô", "De ônibus"),
    ],
  ),
  feira: scene(
    "Diego compra na feira para um jantar de seis pessoas.",
    "pt",
    [
      line(
        "Diego",
        "¿A cuánto están las fresas?",
        "Quanto estão os morangos?",
        "cuánto|cuántos|cuál",
      ),
      line(
        "Vendedora",
        "A cuarenta pesos el kilo. Están muy dulces.",
        "Quarenta pesos o quilo. Estão muito doces.",
      ),
      line(
        "Diego",
        "Deme medio kilo, y un kilo de tomates.",
        "Me dê meio quilo, e um quilo de tomates.",
        "medio|media|mitad",
      ),
      line(
        "Vendedora",
        "Los tomates son para salsa, ¿verdad? Están muy maduros.",
        "Os tomates são para molho, não é? Estão bem maduros.",
      ),
    ],
    [
      question(
        "Quanto Diego vai pagar pelos morangos?",
        "Vinte pesos",
        "Quarenta pesos",
        "Oitenta pesos",
      ),
      question("Para que servem esses tomates?", "Para molho", "Para salada", "Para suco"),
    ],
  ),
};
