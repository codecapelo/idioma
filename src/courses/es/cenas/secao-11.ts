import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes11: Scenes = {
  proverbios: scene(
    "Um pai madrugador e uma filha que responde à altura.",
    "target",
    [
      line(
        "Padre",
        "A quien madruga, Dios lo ayuda.",
        "Deus ajuda quem cedo madruga.",
        "madruga|madrugar|madrugó",
      ),
      line(
        "Hija",
        "No por mucho madrugar amanece más temprano.",
        "Não é porque se madruga muito que amanhece mais cedo.",
      ),
      line("Padre", "¿Quién te enseñó a contestar así?", "Quem te ensinou a responder assim?"),
      line(
        "Hija",
        "El diablo, que sabe más por viejo que por diablo.",
        "O diabo, que sabe mais por ser velho do que por ser diabo.",
        "por|para|de",
      ),
      line("Padre", "En boca cerrada…", "Em boca fechada…"),
      line("Hija", "No entra el desayuno. ¿Hay café?", "Não entra o café da manhã. Tem café?"),
    ],
    [
      question(
        "¿Cómo discuten padre e hija?",
        "Oponiendo un refrán a otro",
        "Levantando la voz",
        "En silencio",
      ),
      question(
        "¿Qué hace la hija con el último refrán?",
        "Lo termina a su manera",
        "Lo explica",
        "Lo olvida",
      ),
    ],
  ),
  "com-o-corpo": scene(
    "O tio que fala demais é encarregado do brinde.",
    "target",
    [
      line(
        "Prima",
        "Que brinde el tío, que habla por los codos.",
        "Que o tio faça o brinde, que ele fala pelos cotovelos.",
        "codos|dedos|hombros",
      ),
      line(
        "Tío",
        "Seré breve. Nací un jueves de lluvia…",
        "Vou ser breve. Nasci numa quinta-feira de chuva…",
      ),
      line(
        "Prima",
        "Esto no tiene ni pies ni cabeza. ¿Cómo se llamaba la novia?",
        "Isto não tem pé nem cabeça. Como se chamava a noiva?",
        "cabeza|cara|manos",
      ),
      line("Tío", "Lo tengo en la punta de la lengua.", "Está na ponta da minha língua."),
      line(
        "Novia",
        "Llevamos seis años, tío. Arrima el hombro y levanta la copa.",
        "Estamos juntos há seis anos, tio. Dê uma força e levante a taça.",
      ),
    ],
    [
      question(
        "¿Qué ha olvidado el tío?",
        "El nombre de la novia",
        "Su discurso escrito",
        "La copa",
      ),
      question(
        "¿Por qué lo eligieron para brindar?",
        "Porque habla muchísimo",
        "Porque es el mayor",
        "Porque pagó la boda",
      ),
    ],
  ),
  bichos: scene(
    'Um "Picasso autêntico" por cinquenta euros.',
    "target",
    [
      line(
        "Vendedor",
        "Es un original. El dueño necesita dinero rápido.",
        "É um original. O dono precisa de dinheiro rápido.",
      ),
      line(
        "Marta",
        "Aquí hay gato encerrado. La firma está en la parte de atrás, en rotulador.",
        "Aqui tem coisa. A assinatura está na parte de trás, de caneta hidrográfica.",
        "gato|perro|lobo",
      ),
      line("Vendedor", "Detalles.", "Detalhes."),
      line(
        "Marta",
        "No se ande por las ramas: ¿me quiere dar gato por liebre?",
        "Não fique dando voltas: quer me vender gato por lebre?",
        "ramas|hojas|flores",
      ),
      line(
        "Vendedor",
        "Señora, por cincuenta euros el gato ya es un regalo.",
        "Senhora, por cinquenta euros o gato já é um presente.",
      ),
    ],
    [
      question(
        "¿Qué sospecha Marta?",
        "Que el cuadro es falso",
        "Que el cuadro es robado",
        "Que el gato es suyo",
      ),
      question(
        "¿Qué admite el vendedor sin decirlo?",
        "Que la está engañando",
        "Que rebajará el precio",
        "Que él lo pintó hoy",
      ),
    ],
  ),
  "a-mesa": scene(
    "Um estagiário salva a reunião e ganha o cargo.",
    "target",
    [
      line("Jefa", "¿Fue difícil convencer al cliente?", "Foi difícil convencer o cliente?"),
      line(
        "Nico",
        "Pan comido. Le dejé hablar una hora.",
        "Moleza. Deixei ele falar por uma hora.",
        "comido|comida|comer",
      ),
      line(
        "Jefa",
        "Y la guinda del pastel: firmó por el doble.",
        "E a cereja do bolo: assinou pelo dobro.",
        "pastel|pan|plato",
      ),
      line("Nico", "Creyó que la idea era suya.", "Ele achou que a ideia era dele."),
      line(
        "Jefa",
        "Desde hoy tienes la sartén por el mango. Procura no quemarte.",
        "A partir de hoje a faca e o queijo estão na sua mão. Procure não se cortar.",
      ),
    ],
    [
      question(
        "¿Cuál fue la táctica de Nico?",
        "Hacer creer al cliente que decidía él",
        "Bajar el precio",
        "Hablar sin parar",
      ),
      question(
        "¿Qué advertencia hay al final?",
        "El poder también tiene riesgos",
        "La cocina es peligrosa",
        "El cliente volverá",
      ),
    ],
  ),
  "ficar-e-virar": scene(
    "Reencontro de turma, vinte e cinco anos depois.",
    "target",
    [
      line(
        "Clara",
        "¿Ese es Rubén? Se ha quedado calvo.",
        "Aquele é o Rubén? Ficou careca.",
        "quedado|puesto|hecho",
      ),
      line("Luis", "Y se hizo cura.", "E virou padre."),
      line("Clara", "¡Si era el más golfo de la clase!", "Mas ele era o mais malandro da turma!"),
      line(
        "Luis",
        "La gente cambia. Tú, por ejemplo, te has vuelto prudente.",
        "As pessoas mudam. Você, por exemplo, ficou prudente.",
        "vuelto|puesto|quedado",
      ),
      line(
        "Clara",
        "Me he vuelto miope. Preséntamelo, que me estoy poniendo nerviosa.",
        "Eu fiquei míope. Me apresente a ele, que estou ficando nervosa.",
      ),
    ],
    [
      question(
        "¿Qué cambio fue una decisión propia?",
        "Hacerse cura",
        "Quedarse calvo",
        "Volverse miope",
      ),
      question(
        "¿Qué estado es pasajero?",
        "Los nervios de Clara",
        "La calvicie de Rubén",
        "La miopía de Clara",
      ),
    ],
  ),
  aspecto: scene(
    "Um escritor liga para a editora de madrugada.",
    "target",
    [
      line("Autor", "Acabo de terminar la novela.", "Acabo de terminar o romance.", "de|por|en"),
      line("Editora", "Eso dijiste en marzo.", "Você disse isso em março."),
      line(
        "Autor",
        "En marzo estuve a punto de terminarla, pero acabé por borrarla.",
        "Em março estive a ponto de terminá-lo, mas acabei apagando.",
        "por|de|a",
      ),
      line(
        "Editora",
        "No acabo de entenderte. ¿Existe o no?",
        "Não consigo entender você direito. Existe ou não?",
      ),
      line(
        "Autor",
        "Existe el título. Y el título me ha hecho romper a llorar.",
        "Existe o título. E o título me fez desatar a chorar.",
      ),
    ],
    [
      question(
        "¿Qué hay escrito de la novela?",
        "Solo el título",
        "Todo menos el final",
        "Un capítulo",
      ),
      question(
        "¿Qué pasó en marzo?",
        "Destruyó lo que había escrito",
        "La entregó",
        "Se la robaron",
      ),
    ],
  ),
  "subjuntivo-fino": scene(
    "Um recado mal transmitido muda a tarde inteira.",
    "target",
    [
      line(
        "Ana",
        "Dice que venga a las cinco.",
        "Ele disse para você vir às cinco.",
        "venga|viene|venía",
      ),
      line("Pablo", "¿Que viene él o que vaya yo?", "Que ele vem ou que eu vá?"),
      line(
        "Ana",
        "Ay. Me dijo: «que venga a las cinco».",
        "Ai. Ele me disse: “que venha às cinco”.",
      ),
      line(
        "Pablo",
        "Entonces voy yo. Siento que hayas perdido la tarde esperándolo.",
        "Então quem vai sou eu. Lamento que você tenha perdido a tarde esperando por ele.",
        "hayas|has|habrás",
      ),
      line(
        "Ana",
        "No es que lo esperara. Es que hice pastel.",
        "Não é que eu o esperasse. É que fiz bolo.",
      ),
    ],
    [
      question("¿Qué diferencia crea el malentendido?", "Un modo verbal", "Una hora", "Un nombre"),
      question(
        "¿Qué revela lo del pastel?",
        "Que sí lo esperaba con ilusión",
        "Que no sabe cocinar",
        "Que era su cumpleaños",
      ),
    ],
  ),
  palavrinhas: scene(
    "Flagrado à meia-noite diante da geladeira.",
    "target",
    [
      line("Marta", "Conque a dieta, ¿eh?", "Então de dieta, hein?", "Conque|Aunque|Porque"),
      line("Luis", "¡Si solo estaba mirando!", "Mas eu só estava olhando!"),
      line(
        "Marta",
        "Mirando con la boca llena. Y encima te comes mi parte.",
        "Olhando de boca cheia. E ainda por cima come a minha parte.",
        "encima|arriba|abajo",
      ),
      line("Luis", "¿Acaso llevaba tu nombre?", "Por acaso tinha o seu nome?"),
      line("Marta", "Lo llevaba. En letras de chocolate.", "Tinha. Em letras de chocolate."),
      line(
        "Luis",
        "Vaya. Pues estaba riquísimo tu nombre.",
        "Puxa. Pois estava uma delícia o seu nome.",
      ),
    ],
    [
      question(
        "¿Qué se comió Luis?",
        "Un pastel dedicado a Marta",
        "Una carta",
        "La cena de un vecino",
      ),
      question(
        "¿Qué expresa el «conque» del principio?",
        "Ironía ante lo evidente",
        "Una duda sincera",
        "Alegría",
      ),
    ],
  ),
  poesia: scene(
    "Um professor lê um verso, e a turma acorda aos poucos.",
    "target",
    [
      line(
        "Profesor",
        "«Callada cae la tarde sobre el río». ¿Qué oyen?",
        "“Calada cai a tarde sobre o rio”. O que vocês ouvem?",
        "cae|caer|cayendo",
      ),
      line("Alumno", "Nada, si está callada.", "Nada, se ela está calada."),
      line(
        "Profesor",
        "Exacto. El verso no dice que haya silencio: lo hace.",
        "Exato. O verso não diz que há silêncio: ele o faz.",
      ),
      line(
        "Alumna",
        "¿Y por qué no «la tarde cae callada»?",
        "E por que não “a tarde cai calada”?",
      ),
      line(
        "Profesor",
        "Pruebe a decirlo en voz alta. ¿Lo ve? Ya se ha roto.",
        "Experimente dizer em voz alta. Viu? Já se quebrou.",
        "decirlo|diciendo|dígalo",
      ),
    ],
    [
      question(
        "¿Qué defiende el profesor?",
        "Que el orden produce el efecto",
        "Que el poema es confuso",
        "Que la rima es obligatoria",
      ),
      question(
        "¿Qué ocurre al cambiar el orden?",
        "Se pierde la magia del verso",
        "Se entiende mejor",
        "Nada",
      ),
    ],
  ),
  narradores: scene(
    "Um romance em que nem o narrador merece confiança.",
    "target",
    [
      line(
        "Narrador",
        "Llovía a cántaros cuando sonó el disparo. O quizás no llovía.",
        "Chovia a cântaros quando soou o tiro. Ou talvez não chovesse.",
        "sonó|sonaba|sonará",
      ),
      line(
        "Narrador",
        "Yo dormía, como declaré a la policía.",
        "Eu dormia, como declarei à polícia.",
      ),
      line(
        "Narrador",
        "Apenas cerré los ojos, vi caer al conde.",
        "Mal fechei os olhos, vi o conde cair.",
        "Apenas|Aunque|Siempre",
      ),
      line("Lectora", "¿Cómo lo vio si dormía?", "Como ele viu, se dormia?"),
      line(
        "Lector",
        "Por eso me gusta. Miente hasta en las comas.",
        "É por isso que eu gosto. Ele mente até nas vírgulas.",
      ),
    ],
    [
      question(
        "¿Qué delata al narrador?",
        "Una contradicción en su relato",
        "Un testigo",
        "La lluvia",
      ),
      question(
        "¿Qué aprecia el lector?",
        "Que el narrador no sea fiable",
        "Que el final sea feliz",
        "Que sea corto",
      ),
    ],
  ),
  ensaio: scene(
    "Trecho de um ensaio sobre a pressa.",
    "target",
    [
      line(
        "Texto",
        "Cabe preguntarse si corremos hacia algo o solo huimos de la quietud.",
        "Cabe perguntar se corremos em direção a algo ou se só fugimos da quietude.",
        "preguntarse|preguntarnos|preguntado",
      ),
      line(
        "Texto",
        "Bajo la prisa subyace un miedo viejo: que, al parar, nos alcance la pregunta de siempre.",
        "Por trás da pressa há um medo antigo: que, ao parar, a pergunta de sempre nos alcance.",
        "alcance|alcanza|alcanzó",
      ),
      line(
        "Texto",
        "Sirva un ejemplo: nadie recuerda el correo que contestó a las dos de la mañana.",
        "Um exemplo: ninguém se lembra do e-mail que respondeu às duas da manhã.",
      ),
      line(
        "Texto",
        "No está de más recordarlo ahora, que son las dos.",
        "Não custa lembrar disso agora, que são duas.",
      ),
    ],
    [
      question(
        "¿Qué tesis plantea el texto?",
        "La prisa esconde un temor",
        "Hay que trabajar de noche",
        "El correo es útil",
      ),
      question(
        "¿Qué giro hace la última frase?",
        "El autor se incluye en lo que critica",
        "Cambia de tema",
        "Da un dato científico",
      ),
    ],
  ),
  teatro: scene(
    "Na estreia, o ator principal esquece tudo.",
    "target",
    [
      line("Actor", "¡Quién pudiera volver!", "Quem me dera voltar!", "pudiera|puede|podría"),
      line("Actriz", "Eso es del tercer acto.", "Isso é do terceiro ato."),
      line(
        "Actor",
        "Lo sé. ¡Quién pudiera volver… al primero!",
        "Eu sei. Quem me dera voltar… ao primeiro!",
      ),
      line(
        "Narrador",
        "Cayó el telón. Nadie se movió: creían que era parte de la obra.",
        "Caiu a cortina. Ninguém se mexeu: achavam que era parte da peça.",
      ),
      line(
        "Crítica",
        "El protagonista, que hacía de rey, bordó el papel de hombre perdido.",
        "O protagonista, que fazia papel de rei, arrasou no papel de homem perdido.",
        "de|por|como",
      ),
    ],
    [
      question("¿Qué le pasó al actor?", "Se quedó sin texto", "Se cayó", "Llegó tarde"),
      question(
        "¿Por qué fue un éxito?",
        "Interpretaron el error como arte",
        "Terminó pronto",
        "Cantó muy bien",
      ),
    ],
  ),
  "duplo-sentido": scene(
    "Um cardápio com duas leituras.",
    "target",
    [
      line("Cliente", "¿Qué tal es la sopa de la casa?", "Como é a sopa da casa?"),
      line(
        "Camarero",
        "Está muy rica. La dueña también, pero esa es rica de dinero.",
        "Está muito gostosa. A dona também é “rica”, mas de dinheiro.",
        "es|está|fue",
      ),
      line("Cliente", "Es usted muy listo.", "O senhor é muito esperto."),
      line(
        "Camarero",
        "Y la cena está lista. ¿Ve? En español conviene elegir bien el verbo.",
        "E o jantar está pronto. Viu? Em espanhol convém escolher bem o verbo.",
        "lista|listo|lisa",
      ),
      line(
        "Cliente",
        "Entonces soy vivo, porque estoy vivo de milagro: hace dos horas que espero.",
        "Então sou esperto, porque estou vivo por milagre: faz duas horas que espero.",
      ),
    ],
    [
      question(
        "¿En qué se basa el juego de palabras?",
        "En ser y estar con el mismo adjetivo",
        "En nombres de comidas",
        "En la pronunciación",
      ),
      question("¿De qué se queja el cliente?", "De la espera", "Del precio", "Del sabor"),
    ],
  ),
  exagero: scene(
    "Mãe e filho fazem a mala para três dias fora.",
    "target",
    [
      line(
        "Hijo",
        "Son tres días, mamá. ¡Ni que me fuera a la guerra!",
        "São três dias, mãe. Até parece que eu vou para a guerra!",
        "fuera|voy|iría",
      ),
      line("Madre", "¿Y si refresca?", "E se esfriar?"),
      line(
        "Hijo",
        "Llevas ahí jerséis para parar un tren.",
        "Você pôs aí casacos para um batalhão.",
        "tren|coche|reloj",
      ),
      line("Madre", "Me muero si te resfrías.", "Eu morro se você pegar um resfriado."),
      line("Hijo", "Es agosto, y voy al desierto.", "É agosto, e eu vou para o deserto."),
      line("Madre", "Por la noche hace fresquito.", "À noite faz um friozinho."),
    ],
    [
      question("¿Qué exagera el hijo?", "La cantidad de ropa", "El calor", "La distancia"),
      question(
        "¿Por qué es cómica la insistencia de la madre?",
        "El destino es muy caluroso",
        "El hijo ya se fue",
        "No hay maleta",
      ),
    ],
  ),
  sarcasmo: scene(
    "Condomínio: o vizinho mais barulhento pede silêncio.",
    "target",
    [
      line("Vecino", "Exijo silencio después de las diez.", "Exijo silêncio depois das dez."),
      line(
        "Marta",
        "Mira quién fue a hablar. El de la batería.",
        "Olha quem fala. O da bateria.",
        "quién|que|cuál",
      ),
      line("Vecino", "Es una indirecta de muy mal gusto.", "É uma indireta de muito mau gosto."),
      line(
        "Marta",
        "No te lo tomes a mal. Con lo que nos has enseñado de ritmo…",
        "Não leve a mal. Com tudo o que você nos ensinou de ritmo…",
        "tomes|tomas|tomar",
      ),
      line(
        "Presidente",
        "Lo que nos faltaba: que ahora se piquen. Votemos.",
        "Era só o que faltava: agora se ofenderem. Vamos votar.",
      ),
    ],
    [
      question(
        "¿Por qué se burla Marta?",
        "El que se queja es el más ruidoso",
        "El vecino es nuevo",
        "Ella toca la batería",
      ),
      question(
        "¿Qué quiere el presidente?",
        "Acabar la discusión",
        "Aprender ritmo",
        "Echar a Marta",
      ),
    ],
  ),
  indiretas: scene(
    "Jantar às dez; são duas da manhã e ninguém vai embora.",
    "target",
    [
      line(
        "Anfitriona",
        "Qué tarde se ha hecho, ¿no?",
        "Como ficou tarde, não?",
        "hecho|puesto|vuelto",
      ),
      line("Invitado", "Para nosotros es temprano.", "Para nós é cedo."),
      line(
        "Anfitriona",
        "Mañana madrugo. A las cinco. Muchísimo.",
        "Amanhã acordo cedo. Às cinco. Muito cedo.",
      ),
      line("Invitado", "Pobre. ¿Queda vino?", "Coitada. Sobrou vinho?"),
      line(
        "Narrador",
        "Soltó tres indirectas más, y nadie se dio por aludido. A buen entendedor pocas palabras bastan; a este hubo que traerle el abrigo.",
        "Soltou mais três indiretas, e ninguém vestiu a carapuça. Para bom entendedor, meia palavra basta; para este foi preciso trazer o casaco.",
        "aludido|avisada|oído",
      ),
    ],
    [
      question(
        "¿Qué quiere la anfitriona?",
        "Que se vayan",
        "Que abran otra botella",
        "Que duerman allí",
      ),
      question(
        "¿Cómo lo consigue al final?",
        "Con un gesto evidente",
        "Con una indirecta más",
        "Enfadándose",
      ),
    ],
  ),
};
