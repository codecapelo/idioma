import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes7: Scenes = {
  "ja-tinha": scene(
    "A testemunha conta à polícia o que viu na joalheria.",
    "target",
    [
      line("Policía", "¿Qué vio usted al llegar?", "O que o senhor viu ao chegar?"),
      line(
        "Testigo",
        "Cuando llegué, los ladrones ya se habían ido. Solo quedaba un guante.",
        "Quando cheguei, os ladrões já tinham ido embora. Só restava uma luva.",
        "habían|han|hubieran",
      ),
      line("Policía", "¿Y cómo sabe que eran dos?", "E como o senhor sabe que eram dois?"),
      line(
        "Testigo",
        "Porque el guante era de la mano izquierda, y el café de la mesa todavía estaba caliente. Había dejado dos tazas.",
        "Porque a luva era da mão esquerda, e o café da mesa ainda estava quente. Tinham deixado duas xícaras.",
        "dejado|dejando|dejar",
      ),
    ],
    [
      question(
        "¿Qué indica que hacía poco que se habían ido?",
        "El café aún estaba caliente",
        "La puerta estaba abierta",
        "El guante era nuevo",
      ),
      question(
        "¿En qué se basa para decir que eran dos?",
        "En el número de tazas",
        "En las huellas",
        "En lo que oyó",
      ),
    ],
  ),
  "comeco-e-fim": scene(
    "Uma escritora conta como nasceu o primeiro livro.",
    "target",
    [
      line("Periodista", "¿Cómo empezó todo?", "Como tudo começou?"),
      line(
        "Escritora",
        "Al principio escribía cartas a mi hermana. Luego ella dejó de contestar, y seguí escribiendo de todos modos.",
        "No princípio eu escrevia cartas para a minha irmã. Depois ela parou de responder, e continuei escrevendo mesmo assim.",
        "principio|primero|inicial",
      ),
      line("Periodista", "¿Y por fin se convirtió en novela?", "E por fim virou romance?"),
      line(
        "Escritora",
        "Sí. De pronto me di cuenta de que la protagonista ya no era ella, sino yo.",
        "Sim. De repente percebi que a protagonista já não era ela, e sim eu.",
        "pronto|tarde|nuevo",
      ),
    ],
    [
      question(
        "¿De qué nació la novela?",
        "De unas cartas sin respuesta",
        "De un diario de viaje",
        "De un encargo",
      ),
      question(
        "¿Qué descubrió al final?",
        "Que escribía sobre sí misma",
        "Que su hermana la leía",
        "Que odiaba escribir",
      ),
    ],
  ),
  "ele-disse": scene(
    "A fofoca dá a volta no escritório e chega diferente.",
    "target",
    [
      line(
        "Ana",
        "Marta me dijo que el jefe estaba buscando casa en Chile.",
        "A Marta me disse que o chefe estava procurando casa no Chile.",
        "estaba|está|esté",
      ),
      line(
        "Pablo",
        "A mí me contó que se iba en marzo y que cerraban la oficina.",
        "Para mim ela contou que ele ia embora em março e que fechariam o escritório.",
      ),
      line(
        "Ana",
        "Le pregunté a él. Me respondió que solo iba de vacaciones y que le guardáramos el secreto.",
        "Perguntei a ele. Me respondeu que só ia de férias e pediu que a gente guardasse segredo.",
        "guardáramos|guardamos|guardaremos",
      ),
      line("Pablo", "¿Y tú qué hiciste?", "E o que você fez?"),
      line(
        "Ana",
        "Decírtelo a ti, que no eres nadie.",
        "Contei para você, que não conta como ninguém.",
      ),
    ],
    [
      question(
        "¿Qué es cierto?",
        "El jefe se va de vacaciones",
        "La oficina cierra",
        "Marta se muda a Chile",
      ),
      question(
        "¿Guardó Ana el secreto?",
        "No, se lo contó a Pablo",
        "Sí, hasta marzo",
        "Sí, a todos menos a Marta",
      ),
    ],
  ),
  brincadeiras: scene(
    "Diego acredita em tudo, e Lucía sabe disso.",
    "target",
    [
      line(
        "Lucía",
        "Han cambiado el examen para mañana a las siete.",
        "Mudaram a prova para amanhã às sete.",
      ),
      line(
        "Diego",
        "¿Hablas en serio? ¡No he abierto el libro!",
        "Você está falando sério? Não abri o livro!",
        "serio|broma|veras",
      ),
      line(
        "Lucía",
        "Te estoy tomando el pelo. Es el viernes.",
        "Estou te zoando. É na sexta.",
        "tomando|tomado|tomar",
      ),
      line(
        "Diego",
        "Casi me da algo. Un día no te voy a creer y será verdad.",
        "Quase tive um troço. Um dia não vou acreditar em você e vai ser verdade.",
      ),
      line(
        "Lucía",
        "Ese día te mandaré un correo certificado.",
        "Nesse dia te mando uma carta registrada.",
      ),
    ],
    [
      question("¿Cuándo es el examen?", "El viernes", "Mañana a las siete", "Ya fue"),
      question(
        "¿Qué riesgo ve Diego?",
        "No creerle cuando diga la verdad",
        "Suspender por dormir",
        "Perder el libro",
      ),
    ],
  ),
  sonhar: scene(
    "Duas irmãs falam do negócio que ainda não existe.",
    "target",
    [
      line(
        "Ana",
        "Sueño con tener una librería con dos sillones y un gato.",
        "Sonho em ter uma livraria com duas poltronas e um gato.",
        "con|de|en",
      ),
      line(
        "Lucía",
        "Nadie compra libros. Pero todo el mundo quiere sentarse con un gato.",
        "Ninguém compra livros. Mas todo mundo quer se sentar com um gato.",
      ),
      line(
        "Ana",
        "¿Crees que valdría la pena intentarlo?",
        "Você acha que valeria a pena tentar?",
        "intentarlo|intentarla|intento",
      ),
      line(
        "Lucía",
        "Nunca es tarde. Empieza por el gato, que es lo más barato.",
        "Nunca é tarde. Comece pelo gato, que é o mais barato.",
      ),
      line("Ana", "No has tenido gato, ¿verdad?", "Você nunca teve gato, né?"),
    ],
    [
      question(
        "¿Qué opina Lucía del negocio?",
        "Que el gato atraería más que los libros",
        "Que es imposible",
        "Que hay que vender el gato",
      ),
      question(
        "¿Qué sugiere la última pregunta?",
        "Que un gato no sale barato",
        "Que Lucía odia los gatos",
        "Que Ana ya tiene uno",
      ),
    ],
  ),
  "livros-e-filmes": scene(
    "Na saída do cinema, um leu o livro e o outro não.",
    "target",
    [
      line(
        "Pablo",
        "La película que vimos no tiene nada que ver con el libro.",
        "O filme que vimos não tem nada a ver com o livro.",
        "que|quien|cual",
      ),
      line("Diego", "¿Cambiaron el final?", "Mudaram o final?"),
      line(
        "Pablo",
        "Cambiaron el final, la ciudad y al perro lo hicieron gato.",
        "Mudaram o final, a cidade e transformaram o cachorro em gato.",
      ),
      line(
        "Diego",
        "Pues lo mejor de la película era el gato.",
        "Pois o melhor do filme era o gato.",
        "lo|el|la",
      ),
      line("Pablo", "Ese es exactamente el problema.", "Esse é exatamente o problema."),
    ],
    [
      question(
        "¿Qué le molesta a Pablo?",
        "Que no respetaran el libro",
        "Que fuera larga",
        "Que Diego no leyera el libro",
      ),
      question(
        "¿Qué le gustó a Diego?",
        "Algo que no estaba en el libro",
        "El final original",
        "La ciudad",
      ),
    ],
  ),
  estudos: scene(
    "Uma bolsa no exterior chega com letra pequena.",
    "target",
    [
      line(
        "Lucía",
        "¡Conseguí la beca! Me voy a estudiar afuera.",
        "Consegui a bolsa! Vou estudar no exterior.",
      ),
      line(
        "Padre",
        "Sabía que lo lograrías. Si yo hubiera tenido esa oportunidad, no la habría dejado pasar.",
        "Eu sabia que você conseguiria. Se eu tivesse tido essa oportunidade, não a teria deixado passar.",
        "hubiera|había|habría",
      ),
      line(
        "Lucía",
        "Hay un detalle: las clases son en alemán.",
        "Tem um detalhe: as aulas são em alemão.",
      ),
      line("Padre", "¿Y hablas alemán?", "E você fala alemão?"),
      line(
        "Lucía",
        "Me falta un poco. Todo, más o menos.",
        "Falta um pouco. Tudo, mais ou menos.",
        "falta|faltan|falto",
      ),
    ],
    [
      question(
        "¿Cuál es la dificultad?",
        "No sabe el idioma de las clases",
        "La beca es muy pequeña",
        "Su padre no quiere",
      ),
      question("¿Cómo reacciona el padre a la noticia?", "Con orgullo", "Con envidia", "Con miedo"),
    ],
  ),
  projetos: scene(
    "O sócio só aparece quando há foto.",
    "target",
    [
      line(
        "Ana",
        "Necesitamos que el socio firme antes del jueves.",
        "Precisamos que o sócio assine antes de quinta.",
        "firme|firma|firmar",
      ),
      line(
        "Diego",
        "Dice que el presupuesto le parece bajo.",
        "Ele diz que acha o orçamento baixo.",
      ),
      line(
        "Ana",
        "Es bajo porque él todavía no ha puesto su parte.",
        "É baixo porque ele ainda não pôs a parte dele.",
      ),
      line("Diego", "Pero vendrá a la foto con el equipo.", "Mas vem para a foto com a equipe."),
      line(
        "Ana",
        "Entonces que firme allí, delante de todos. Hay que pensar a largo plazo, pero cobrar a corto.",
        "Então que assine lá, na frente de todos. É preciso pensar a longo prazo, mas cobrar a curto.",
        "a|en|de",
      ),
    ],
    [
      question(
        "¿Por qué es bajo el presupuesto?",
        "Falta el dinero del socio",
        "El proyecto es pequeño",
        "Diego se equivocó",
      ),
      question(
        "¿Cuál es el plan de Ana?",
        "Hacerlo firmar en público",
        "Buscar otro socio",
        "Cancelar la foto",
      ),
    ],
  ),
  supor: scene(
    "As luzes da casa em frente estão acesas há três dias.",
    "target",
    [
      line(
        "Lucía",
        "¿Quién vivirá ahí? Nunca veo a nadie.",
        "Quem será que mora ali? Nunca vejo ninguém.",
        "vivirá|vive|vivió",
      ),
      line(
        "Pablo",
        "Se habrán ido de viaje y olvidaron apagar la luz.",
        "Devem ter ido viajar e esqueceram de apagar a luz.",
        "habrán|han|habían",
      ),
      line(
        "Lucía",
        "¿Con la tele encendida? Debe de haber alguien.",
        "Com a televisão ligada? Deve ter alguém.",
      ),
      line(
        "Pablo",
        "O serán ellos los que se preguntan por qué los miramos cada noche.",
        "Ou vai ver são eles que se perguntam por que os observamos toda noite.",
      ),
    ],
    [
      question(
        "¿Qué hacen los dos?",
        "Imaginan explicaciones",
        "Llaman a la policía",
        "Visitan al vecino",
      ),
      question(
        "¿Qué giro da la última frase?",
        "Los observados podrían ser ellos",
        "La casa está vacía",
        "La tele no funciona",
      ),
    ],
  ),
  crime: scene(
    "A detetive reúne os suspeitos na biblioteca.",
    "target",
    [
      line(
        "Detective",
        "El collar fue robado entre las nueve y las diez.",
        "O colar foi roubado entre as nove e as dez.",
        "robado|robada|robando",
      ),
      line(
        "Mayordomo",
        "Yo estaba en la cocina. Me vio la cocinera.",
        "Eu estava na cozinha. A cozinheira me viu.",
      ),
      line(
        "Cocinera",
        "Niego haberlo visto. Yo a esa hora estaba en el jardín.",
        "Nego tê-lo visto. Eu, a essa hora, estava no jardim.",
        "visto|ver|viendo",
      ),
      line(
        "Detective",
        "¿Con esta lluvia y los zapatos secos?",
        "Com esta chuva e os sapatos secos?",
      ),
    ],
    [
      question("¿Quién mintió sobre el jardín?", "La cocinera", "El mayordomo", "La detective"),
      question(
        "¿Cuál es la prueba?",
        "Sus zapatos no están mojados",
        "Encontraron el collar",
        "La vio un vecino",
      ),
    ],
  ),
  boatos: scene(
    "O bairro inteiro comenta a loja que vai fechar.",
    "target",
    [
      line(
        "Vecina",
        "Por lo visto, la panadería cierra en junio.",
        "Pelo visto, a padaria fecha em junho.",
        "visto|ver|vista",
      ),
      line("Vecino", "¿Quién lo ha dicho?", "Quem disse isso?"),
      line(
        "Vecina",
        "Me enteré en la peluquería. Dicen que se arruinaron.",
        "Fiquei sabendo no cabeleireiro. Dizem que faliram.",
        "enteré|enteró|entero",
      ),
      line(
        "Panadero",
        "Buenas. Cerramos una semana, por vacaciones.",
        "Boa tarde. Fechamos por uma semana, de férias.",
      ),
      line(
        "Vecina",
        "Eso es lo que dicen todos los arruinados.",
        "É isso que dizem todos os falidos.",
      ),
    ],
    [
      question("¿Por qué cierra la panadería?", "Por vacaciones", "Por deudas", "Por obras"),
      question(
        "¿Qué demuestra la vecina?",
        "Que prefiere el rumor a la verdad",
        "Que quiere comprar la tienda",
        "Que conoce las cuentas",
      ),
    ],
  ),
  arrependimento: scene(
    "Num banco de praça, um homem fala do trem que não pegou.",
    "target",
    [
      line(
        "Señor",
        "Ojalá hubiera subido a aquel tren. Ella me esperaba en la otra estación.",
        "Quem dera eu tivesse subido naquele trem. Ela me esperava na outra estação.",
        "hubiera|había|haya",
      ),
      line("Joven", "¿Y por qué no subió?", "E por que não subiu?"),
      line(
        "Señor",
        "Me dio miedo equivocarme. Debería haberme equivocado.",
        "Tive medo de errar. Deveria ter errado.",
        "haberme|tenerme|haber",
      ),
      line("Joven", "¿Nunca la buscó?", "O senhor nunca a procurou?"),
      line(
        "Señor",
        "Sí. Está casada, tiene tres nietos y sigue sin contestar mis cartas.",
        "Procurei. Está casada, tem três netos e continua sem responder às minhas cartas.",
      ),
    ],
    [
      question(
        "¿De qué se arrepiente?",
        "De no haberse arriesgado",
        "De haber viajado",
        "De haber escrito cartas",
      ),
      question(
        "¿Qué significa «debería haberme equivocado»?",
        "Que prefería fallar a no intentarlo",
        "Que tomó el tren equivocado",
        "Que ella mentía",
      ),
    ],
  ),
  manchetes: scene(
    "Na redação, a manchete é maior que a notícia.",
    "target",
    [
      line(
        "Editor",
        "Necesito un titular fuerte: «Detienen a un hombre por robar un avión».",
        "Preciso de uma manchete forte: “Prendem um homem por roubar um avião”.",
        "Detienen|Detiene|Detenido",
      ),
      line("Periodista", "Era de juguete.", "Era de brinquedo."),
      line("Editor", "Eso va en el tercer párrafo.", "Isso vai no terceiro parágrafo."),
      line(
        "Periodista",
        "Más de la mitad de los lectores no llega al segundo.",
        "Mais da metade dos leitores não chega ao segundo.",
        "de|que|del",
      ),
      line("Editor", "Precisamente.", "Precisamente."),
    ],
    [
      question(
        "¿Qué oculta el titular?",
        "Que el avión era un juguete",
        "Que hubo dos ladrones",
        "Que el hombre era piloto",
      ),
      question(
        "¿Por qué va eso en el tercer párrafo?",
        "Para que pocos lo lean",
        "Porque es lo principal",
        "Por falta de espacio",
      ),
    ],
  ),
  entrevistar: scene(
    "A atleta responde pela centésima vez à mesma pergunta.",
    "target",
    [
      line("Periodista", "¿A qué se debe su éxito?", "A que se deve o seu sucesso?"),
      line(
        "Atleta",
        "Me lo han preguntado mil veces, y siempre digo que al trabajo.",
        "Já me perguntaram isso mil vezes, e sempre digo que ao trabalho.",
        "preguntado|preguntando|pedido",
      ),
      line("Periodista", "¿Y no es verdad?", "E não é verdade?"),
      line(
        "Atleta",
        "A medias. Lo que más me ayudó fue perder tres finales seguidas. Después de eso, ya no me asusta nada.",
        "Em parte. O que mais me ajudou foi perder três finais seguidas. Depois disso, nada mais me assusta.",
        "Lo|El|La",
      ),
    ],
    [
      question(
        "Según ella, ¿qué fue decisivo?",
        "Haber perdido varias veces",
        "Entrenar más que nadie",
        "La suerte",
      ),
      question(
        "¿Qué piensa de su respuesta habitual?",
        "Que solo es verdad en parte",
        "Que es una mentira",
        "Que es la mejor",
      ),
    ],
  ),
  "noticia-falsa": scene(
    "A tia manda no grupo da família uma cura milagrosa.",
    "target",
    [
      line(
        "Tía",
        "Un médico dice que el limón cura todo. ¡Compartan!",
        "Um médico diz que limão cura tudo. Compartilhem!",
      ),
      line(
        "Sobrina",
        "Tía, no está claro que ese médico exista. ¿Cuál es la fuente?",
        "Tia, não está claro que esse médico exista. Qual é a fonte?",
        "exista|existe|existir",
      ),
      line(
        "Tía",
        "Me lo mandó Carmen, que es muy seria.",
        "Quem me mandou foi a Carmen, que é muito séria.",
      ),
      line(
        "Sobrina",
        "Comprueba la foto: es un actor de una serie.",
        "Verifique a foto: é um ator de uma série.",
      ),
      line(
        "Tía",
        "Pues hacía muy bien de médico.",
        "Pois ele fazia muito bem o papel de médico.",
        "de|por|en",
      ),
    ],
    [
      question(
        "¿En qué confía la tía?",
        "En quien le envió el mensaje",
        "En un estudio científico",
        "En su propio médico",
      ),
      question("¿Quién era el «médico»?", "Un actor", "Un amigo de Carmen", "Un vendedor"),
    ],
  ),
  publicidade: scene(
    "A agência apresenta a campanha de um iogurte.",
    "target",
    [
      line(
        "Creativa",
        "El anuncio promete que el yogur cambia la vida.",
        "O anúncio promete que o iogurte muda a vida.",
      ),
      line(
        "Cliente",
        "¿No es prometer más de lo que da?",
        "Não é prometer mais do que dá?",
        "lo|el|la",
      ),
      line("Creativa", "Nadie dice cuánto la cambia.", "Ninguém diz quanto muda."),
      line(
        "Cliente",
        "Por más que lo anunciemos, el yogur sabe igual que el de al lado.",
        "Por mais que a gente anuncie, o iogurte tem o mesmo gosto do concorrente.",
        "anunciemos|anunciamos|anunciar",
      ),
      line("Creativa", "Exacto. Por eso existimos.", "Exato. É por isso que existimos."),
    ],
    [
      question(
        "¿Qué admite el cliente?",
        "Que su producto no es distinto",
        "Que el anuncio es caro",
        "Que nadie come yogur",
      ),
      question(
        "¿Qué defiende la creativa?",
        "Que la publicidad crea la diferencia",
        "Que hay que mejorar el yogur",
        "Que mentir es ilegal",
      ),
    ],
  ),
};
