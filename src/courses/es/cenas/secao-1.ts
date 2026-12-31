import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes1: Scenes = {
  cumprimentos: scene(
    "Ana entra num café de Madri pela primeira vez.",
    "pt",
    [
      line("Camarero", "Hola, buenos días.", "Oi, bom dia."),
      line(
        "Ana",
        "Buenos días. Un café, por favor.",
        "Bom dia. Um café, por favor.",
        "días|noches|tardes",
      ),
      line("Camarero", "Aquí tiene, señora.", "Aqui está, senhora."),
      line("Ana", "Muchas gracias, adiós.", "Muito obrigada, tchau.", "gracias|adiós|hola"),
    ],
    [
      question("O que Ana pede?", "Um café", "A conta", "Um copo de água"),
      question("Que horas devem ser?", "É de manhã", "É de noite", "É meia-noite"),
    ],
  ),
  apresentacao: scene(
    "No primeiro dia do curso, dois alunos se conhecem.",
    "pt",
    [
      line("Pablo", "Hola, ¿cómo te llamas?", "Oi, como você se chama?", "llamas|llamo|llama"),
      line("Ana", "Me llamo Ana. ¿Y tú?", "Eu me chamo Ana. E você?", "llamo|llamas|llama"),
      line("Pablo", "Mucho gusto, soy Pablo.", "Muito prazer, sou o Pablo."),
      line("Ana", "Mi apellido es Silva, soy brasileña.", "Meu sobrenome é Silva, sou brasileira."),
    ],
    [
      question("Qual é o sobrenome de Ana?", "Silva", "Pablo", "Ela não diz"),
      question("Quem faz a primeira pergunta?", "Pablo", "Ana", "O professor"),
    ],
  ),
  origem: scene(
    "Pablo quer saber de onde vem a colega nova.",
    "pt",
    [
      line("Pablo", "¿De dónde eres, Ana?", "De onde você é, Ana?", "dónde|cómo|quién"),
      line(
        "Ana",
        "Soy de Brasil. Vivo cerca de la playa.",
        "Sou do Brasil. Moro perto da praia.",
        "de|en|a",
      ),
      line(
        "Pablo",
        "¡Qué suerte! Yo vivo en Madrid, y aquí no hay playa.",
        "Que sorte! Eu moro em Madri, e aqui não tem praia.",
      ),
      line("Ana", "Pero hay buen café.", "Mas tem café bom."),
    ],
    [
      question("Onde Ana mora?", "Perto da praia", "No centro de Madri", "Numa cidade sem praia"),
      question("O que falta em Madri, segundo Pablo?", "Praia", "Café bom", "Trabalho"),
    ],
  ),
  "como-esta": scene(
    "Lucía liga para um amigo que faltou à aula.",
    "pt",
    [
      line("Lucía", "Hola, Diego. ¿Cómo estás?", "Oi, Diego. Como você está?", "estás|eres|está"),
      line("Diego", "Hoy estoy enfermo. ¿Y tú?", "Hoje estou doente. E você?", "estoy|soy|está"),
      line(
        "Lucía",
        "Estoy muy bien, gracias. ¿Necesitas algo?",
        "Estou muito bem, obrigada. Precisa de alguma coisa?",
      ),
      line("Diego", "Sí, una sopa caliente, por favor.", "Sim, uma sopa quente, por favor."),
    ],
    [
      question("Por que Diego faltou?", "Está doente", "Está viajando", "Está cansado de estudar"),
      question("O que ele pede?", "Uma sopa", "Um remédio", "Um livro"),
    ],
  ),
  restaurante: scene(
    "Ana e Pablo almoçam juntos, e nem tudo chega à mesa.",
    "pt",
    [
      line(
        "Pablo",
        "Perdón, necesito un tenedor para comer la pasta.",
        "Com licença, preciso de um garfo para comer a massa.",
        "tenedor|plato|vaso",
      ),
      line("Camarero", "Ahora mismo. ¿Y para la señora?", "Agora mesmo. E para a senhora?"),
      line("Ana", "Quiero un vaso de agua.", "Quero um copo de água.", "vaso|tenedor|cuchillo"),
      line(
        "Pablo",
        "Y la cuenta, por favor. Tenemos clase a las tres.",
        "E a conta, por favor. Temos aula às três.",
      ),
    ],
    [
      question("O que falta para Pablo comer?", "Um garfo", "Um copo", "A conta"),
      question(
        "Por que eles têm pressa?",
        "Têm aula às três",
        "O restaurante vai fechar",
        "A comida esfriou",
      ),
    ],
  ),
  comidas: scene(
    "Lucía pergunta o que o amigo come no café da manhã.",
    "pt",
    [
      line("Lucía", "¿Qué comes por la mañana?", "O que você come de manhã?", "comes|como|comen"),
      line("Diego", "Como pan con queso y bebo leche.", "Como pão com queijo e bebo leite."),
      line("Lucía", "¿Y huevos?", "E ovos?"),
      line(
        "Diego",
        "No, no como huevos. La leche me gusta fría.",
        "Não, não como ovos. Gosto do leite gelado.",
        "leche|pan|queso",
      ),
    ],
    [
      question("O que Diego não come?", "Ovos", "Pão", "Queijo"),
      question("Como ele gosta do leite?", "Gelado", "Quente", "Com café"),
    ],
  ),
  gostos: scene(
    "Pablo quer comprar a sobremesa certa para a visita.",
    "pt",
    [
      line("Pablo", "¿Te gusta el helado?", "Você gosta de sorvete?", "gusta|gustan|gusto"),
      line(
        "Ana",
        "Sí, pero me gustan más las manzanas.",
        "Sim, mas gosto mais de maçã.",
        "gustan|gusta|gusto",
      ),
      line("Pablo", "¿Manzanas de postre? ¡Qué sana!", "Maçã de sobremesa? Que saudável!"),
      line(
        "Ana",
        "El helado de aquí es muy dulce para mí.",
        "O sorvete daqui é doce demais para mim.",
      ),
    ],
    [
      question("O que Ana prefere?", "Maçãs", "Sorvete", "Bolo"),
      question("Por que ela não quer o sorvete?", "É doce demais", "É caro", "Está quente"),
    ],
  ),
  numeros: scene(
    "Na padaria, Lucía faz as contas antes de pagar.",
    "pt",
    [
      line("Lucía", "¿Cuánto cuesta el pan?", "Quanto custa o pão?", "cuesta|cuestan|cuesto"),
      line("Panadero", "Tres pesos.", "Três pesos."),
      line(
        "Lucía",
        "Quiero dos panes y un café, por favor.",
        "Quero dois pães e um café, por favor.",
        "un|una|uno",
      ),
      line("Panadero", "Son diez pesos en total.", "São dez pesos no total."),
    ],
    [
      question("Quantos pães Lucía compra?", "Dois", "Três", "Dez"),
      question("Quanto custa só o café?", "Quatro pesos", "Três pesos", "Dez pesos"),
    ],
  ),
  familia: scene(
    "Ana mostra uma foto da família no celular.",
    "pt",
    [
      line("Pablo", "¿Quién es ella?", "Quem é ela?", "ella|él|ellos"),
      line("Ana", "Es mi abuela. Cocina muy bien.", "É a minha avó. Ela cozinha muito bem."),
      line("Pablo", "¿Y este chico es tu novio?", "E este rapaz é seu namorado?"),
      line(
        "Ana",
        "¡No! Es mi hermano, vive en Madrid.",
        "Não! É meu irmão, ele mora em Madri.",
        "mi|mía|yo",
      ),
    ],
    [
      question("Quem cozinha bem?", "A avó", "O irmão", "Ana"),
      question("Quem é o rapaz da foto?", "O irmão de Ana", "O namorado de Ana", "O pai de Ana"),
    ],
  ),
  "em-casa": scene(
    "Diego chega atrasado porque algo sumiu.",
    "pt",
    [
      line(
        "Diego",
        "Lucía, no encuentro mis llaves.",
        "Lucía, não encontro minhas chaves.",
        "llaves|sillas|ventanas",
      ),
      line(
        "Lucía",
        "¿No están en la cocina, sobre la mesa?",
        "Não estão na cozinha, em cima da mesa?",
      ),
      line("Diego", "No, ahí solo hay un vaso.", "Não, ali só tem um copo.", "hay|está|tiene"),
      line("Lucía", "¡Están en la puerta, por fuera!", "Estão na porta, do lado de fora!"),
    ],
    [
      question("O que Diego procura?", "As chaves", "Um copo", "A cozinha"),
      question("Onde estavam?", "Na porta, por fora", "Em cima da mesa", "No banheiro"),
    ],
  ),
  rotina: scene(
    "Duas colegas descobrem que vivem em horários opostos.",
    "pt",
    [
      line(
        "Lucía",
        "Yo me levanto temprano, a las seis.",
        "Eu me levanto cedo, às seis.",
        "levanto|levanta|levantas",
      ),
      line("Ana", "¿A las seis? A esa hora yo duermo.", "Às seis? A essa hora eu durmo."),
      line("Lucía", "¿Y cuándo estudias?", "E quando você estuda?"),
      line(
        "Ana",
        "Estudio español por la noche, después de cenar.",
        "Estudo espanhol à noite, depois do jantar.",
        "por|en|a",
      ),
    ],
    [
      question("O que Ana faz às seis da manhã?", "Dorme", "Estuda", "Toma café"),
      question("Quando Ana estuda?", "Depois do jantar", "Antes do trabalho", "De manhã cedo"),
    ],
  ),
  aparencia: scene(
    "Pablo vai buscar no aeroporto alguém que nunca viu.",
    "pt",
    [
      line("Pablo", "¿Cómo es tu hermana?", "Como é a sua irmã?"),
      line(
        "Ana",
        "Es alta y tiene el pelo largo.",
        "É alta e tem o cabelo comprido.",
        "pelo|ojo|pie",
      ),
      line("Pablo", "¿Es rubia?", "É loira?"),
      line(
        "Ana",
        "No, es morena y tiene los ojos verdes.",
        "Não, é morena e tem os olhos verdes.",
        "tiene|es|está",
      ),
    ],
    [
      question(
        "Como é o cabelo da irmã?",
        "Comprido e escuro",
        "Curto e loiro",
        "Comprido e loiro",
      ),
      question(
        "Por que Pablo pergunta?",
        "Precisa reconhecê-la",
        "Quer desenhá-la",
        "Perdeu uma foto",
      ),
    ],
  ),
  direcoes: scene(
    "Ana se perde a caminho da estação.",
    "pt",
    [
      line(
        "Ana",
        "Perdón, ¿dónde está la estación?",
        "Com licença, onde fica a estação?",
        "está|es|hay",
      ),
      line("Señor", "Siga recto y gire a la izquierda.", "Siga reto e vire à esquerda."),
      line("Ana", "¿Está lejos?", "Fica longe?", "lejos|largo|alto"),
      line(
        "Señor",
        "No, a cinco minutos. Está al lado del hotel.",
        "Não, a cinco minutos. Fica ao lado do hotel.",
      ),
    ],
    [
      question(
        "Para onde Ana tem que virar?",
        "Para a esquerda",
        "Para a direita",
        "Não precisa virar",
      ),
      question("O que fica ao lado da estação?", "O hotel", "O cinema", "A praia"),
    ],
  ),
  compras: scene(
    "Diego deixou o presente para a última hora.",
    "pt",
    [
      line("Vendedora", "Buenas tardes, ¿qué busca?", "Boa tarde, o que o senhor procura?"),
      line(
        "Diego",
        "Busco un regalo para mi madre.",
        "Procuro um presente para a minha mãe.",
        "un|una|el",
      ),
      line(
        "Vendedora",
        "Este reloj es muy bonito. Cuesta doscientos pesos.",
        "Este relógio é muito bonito. Custa duzentos pesos.",
      ),
      line(
        "Diego",
        "Uf, es demasiado caro. ¿Tiene flores?",
        "Nossa, é caro demais. Tem flores?",
        "caro|barato|grande",
      ),
    ],
    [
      question("Para quem é o presente?", "Para a mãe", "Para a vendedora", "Para a namorada"),
      question("Por que Diego não leva o relógio?", "É caro demais", "É feio", "É grande demais"),
    ],
  ),
  planos: scene(
    "Sexta à tarde, no trabalho, ninguém pensa em trabalho.",
    "pt",
    [
      line(
        "Lucía",
        "¿Qué vas a hacer el fin de semana?",
        "O que você vai fazer no fim de semana?",
        "vas|voy|van",
      ),
      line(
        "Pablo",
        "Mañana voy a viajar. Voy a la playa.",
        "Amanhã vou viajar. Vou à praia.",
        "viajar|viajo|viaja",
      ),
      line(
        "Lucía",
        "¡Qué bien! Yo voy a dormir y a comer pizza.",
        "Que bom! Eu vou dormir e comer pizza.",
      ),
      line("Pablo", "Ese plan también es muy bueno.", "Esse plano também é muito bom."),
    ],
    [
      question("Quem vai viajar?", "Pablo", "Lucía", "Os dois"),
      question(
        "Qual é o plano de Lucía?",
        "Dormir e comer pizza",
        "Ir à praia",
        "Trabalhar no sábado",
      ),
    ],
  ),
  passado: scene(
    "Na segunda-feira, dois amigos contam o domingo.",
    "pt",
    [
      line("Ana", "¿Qué hiciste el domingo?", "O que você fez no domingo?", "hiciste|haces|hizo"),
      line("Diego", "Fui al cine con mi hermano. ¿Y tú?", "Fui ao cinema com meu irmão. E você?"),
      line(
        "Ana",
        "Yo tuve mucho trabajo y me quedé en casa.",
        "Eu tive muito trabalho e fiquei em casa.",
        "tuve|tengo|tuvo",
      ),
      line(
        "Diego",
        "Pobre. El próximo domingo vienes con nosotros.",
        "Coitada. No próximo domingo você vem com a gente.",
      ),
    ],
    [
      question("Aonde Diego foi?", "Ao cinema", "À casa de Ana", "Ao trabalho"),
      question(
        "Por que Ana ficou em casa?",
        "Tinha muito trabalho",
        "Estava doente",
        "Não gosta de cinema",
      ),
    ],
  ),
};
