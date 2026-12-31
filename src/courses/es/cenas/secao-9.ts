import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes9: Scenes = {
  argumentar: scene(
    "Num debate da universidade, o tema é proibir carros no centro.",
    "target",
    [
      line(
        "Moderadora",
        "Tiene la palabra quien está en contra de la medida.",
        "Tem a palavra quem é contra a medida.",
        "contra|frente|lado",
      ),
      line(
        "Diego",
        "El hecho de que funcione en otra ciudad no prueba que vaya a funcionar aquí. Nuestro centro no tiene metro.",
        "O fato de funcionar em outra cidade não prova que vá funcionar aqui. Nosso centro não tem metrô.",
      ),
      line(
        "Ana",
        "Los datos demuestran lo contrario: donde se quitaron los coches, las tiendas vendieron más.",
        "Os dados demonstram o contrário: onde tiraram os carros, as lojas venderam mais.",
        "lo|el|la",
      ),
      line(
        "Diego",
        "Dicho de otra manera, primero cerramos la calle y luego rezamos para que alguien ponga un autobús.",
        "Dito de outra maneira, primeiro fechamos a rua e depois rezamos para que alguém ponha um ônibus.",
      ),
    ],
    [
      question(
        "¿Cuál es el argumento central de Diego?",
        "Que falta transporte público",
        "Que los coches son necesarios para vender",
        "Que la medida es cara",
      ),
      question("¿Qué recurso usa Diego al final?", "La ironía", "Una cifra", "Una cita"),
    ],
  ),
  "medir-palavras": scene(
    "Uma editora comenta o manuscrito sem ferir o autor.",
    "target",
    [
      line(
        "Editora",
        "Quizás el primer capítulo sea, hasta cierto punto, un poco largo.",
        "Talvez o primeiro capítulo seja, até certo ponto, um pouco longo.",
        "hasta|hacia|desde",
      ),
      line("Autor", "¿Cuánto sobra?", "Quanto está sobrando?"),
      line(
        "Editora",
        "No es que sobre, sino que la historia empieza en la página noventa.",
        "Não é que sobre, é que a história começa na página noventa.",
        "sino|pero|si",
      ),
      line("Autor", "O sea, el capítulo entero.", "Ou seja, o capítulo inteiro."),
      line(
        "Editora",
        "Más bien los tres primeros. Pero por lo menos el título me parece perfecto.",
        "Na verdade, os três primeiros. Mas pelo menos o título me parece perfeito.",
      ),
    ],
    [
      question(
        "¿Qué quiere decir realmente la editora?",
        "Que hay que cortar mucho",
        "Que el libro está terminado",
        "Que falta un capítulo",
      ),
      question(
        "¿Cómo transmite la crítica?",
        "Suavizándola poco a poco",
        "Con un insulto",
        "Por escrito",
      ),
    ],
  ),
  sociedade: scene(
    "Uma vereadora e um jovem discutem moradia numa assembleia.",
    "target",
    [
      line(
        "Joven",
        "Cualquiera tiene derecho a una vivienda, pero mi sueldo entero no paga una habitación.",
        "Qualquer um tem direito a uma moradia, mas meu salário inteiro não paga um quarto.",
        "tiene|tenga|tienen",
      ),
      line(
        "Concejala",
        "Estamos construyendo dos mil viviendas con apoyo público.",
        "Estamos construindo duas mil moradias com apoio público.",
      ),
      line(
        "Joven",
        "Para cuando estén listas, seré jubilado.",
        "Quando estiverem prontas, vou ser aposentado.",
      ),
      line("Concejala", "El desarrollo lleva tiempo.", "O desenvolvimento leva tempo."),
      line(
        "Joven",
        "El alquiler, en cambio, se paga cada mes.",
        "O aluguel, por outro lado, se paga todo mês.",
        "paga|pagan|pague",
      ),
    ],
    [
      question(
        "¿Qué contrasta el joven?",
        "La lentitud de las obras con la urgencia del alquiler",
        "Su sueldo con el de la concejala",
        "La ciudad con el campo",
      ),
      question(
        "¿Qué promete la concejala?",
        "Viviendas nuevas",
        "Subir los sueldos",
        "Bajar los impuestos",
      ),
    ],
  ),
  ciencia: scene(
    "No laboratório, um erro de limpeza vira descoberta.",
    "target",
    [
      line(
        "Científica",
        "Alguien dejó esta placa sin lavar durante las vacaciones.",
        "Alguém deixou esta placa sem lavar durante as férias.",
      ),
      line("Ayudante", "Fui yo. La tiro ahora mismo.", "Fui eu. Jogo fora agora mesmo."),
      line(
        "Científica",
        "¡Ni se te ocurra! Mira: las bacterias no crecen alrededor del hongo. Es posible que hayamos encontrado algo por casualidad.",
        "Nem pense nisso! Olhe: as bactérias não crescem em volta do fungo. É possível que tenhamos encontrado algo por acaso.",
        "hayamos|hemos|habíamos",
      ),
      line(
        "Ayudante",
        "Entonces, cuanto menos limpio, más descubrimos.",
        "Então, quanto menos eu limpo, mais descobrimos.",
        "menos|más|tanto",
      ),
      line("Científica", "Eso no lo pongas en el informe.", "Isso não ponha no relatório."),
    ],
    [
      question(
        "¿Cómo se produjo el hallazgo?",
        "Gracias a un descuido",
        "Tras diez años de trabajo",
        "Copiando otro experimento",
      ),
      question(
        "¿Qué conclusión saca el ayudante en broma?",
        "Que ser descuidado ayuda",
        "Que debe limpiar más",
        "Que quiere dejar el trabajo",
      ),
    ],
  ),
  expressoes: scene(
    "Duas amigas falam de uma viagem e de quem ficou.",
    "target",
    [
      line(
        "Lucía",
        "Te eché de menos en la boda. Sin ti nadie bailaba.",
        "Senti sua falta no casamento. Sem você ninguém dançava.",
        "eché|hice|dejé",
      ),
      line(
        "Ana",
        "Yo también te extrañé. ¿Y qué tal el novio?",
        "Eu também senti saudade. E o noivo?",
      ),
      line(
        "Lucía",
        "Me cae bien, pero metió la pata en el discurso: dio las gracias a la ex.",
        "Gosto dele, mas deu uma mancada no discurso: agradeceu à ex.",
        "pata|mano|pierna",
      ),
      line("Ana", "¡No me digas! ¿Y la novia?", "Não me diga! E a noiva?"),
      line(
        "Lucía",
        "Tenía tantas ganas de comer que ni lo escuchó.",
        "Estava com tanta vontade de comer que nem ouviu.",
      ),
    ],
    [
      question(
        "¿Qué hizo mal el novio?",
        "Mencionar a su antigua pareja",
        "Llegar tarde",
        "No bailar",
      ),
      question(
        "¿Por qué no hubo pelea?",
        "La novia no prestaba atención",
        "La novia lo perdonó",
        "La ex no estaba invitada",
      ),
    ],
  ),
  sotaques: scene(
    "Uma argentina, um mexicano e uma espanhola dividem um táxi.",
    "target",
    [
      line(
        "Argentina",
        "¿Vos sos de Madrid? Se te nota.",
        "Você é de Madri? Dá para notar.",
        "sos|eres|es",
      ),
      line(
        "Española",
        "Sí. ¿Y vosotros? ¿Habéis cogido este autobús antes?",
        "Sou. E vocês? Já pegaram este ônibus antes?",
        "cogido|cogida|coger",
      ),
      line(
        "Mexicano",
        "Eso aquí mejor no lo diga, señora.",
        "Isso aqui é melhor a senhora não dizer.",
      ),
      line("Argentina", "En mi país tampoco. Decí tomar.", "No meu país também não. Diga “tomar”."),
      line(
        "Española",
        "Media hora de clase y todavía no hemos salido.",
        "Meia hora de aula e ainda nem saímos.",
      ),
    ],
    [
      question(
        "¿Por qué la corrigen?",
        "Un verbo tiene otro sentido en América",
        "Habla demasiado rápido",
        "Se equivocó de país",
      ),
      question("¿Qué verbo le recomiendan?", "Tomar", "Llevar", "Subir"),
    ],
  ),
  formal: scene(
    "Um candidato responde a uma empresa que demorou meses.",
    "target",
    [
      line("Carta", "Estimada señora Ruiz:", "Prezada senhora Ruiz:"),
      line(
        "Carta",
        "Le agradezco su respuesta, que recibí siete meses después de mi solicitud.",
        "Agradeço a sua resposta, que recebi sete meses depois da minha candidatura.",
        "agradezco|agradece|agradecer",
      ),
      line(
        "Carta",
        "Lamento comunicarle que en este tiempo he aceptado otro puesto, me he casado y he aprendido a tocar el piano.",
        "Lamento comunicar que nesse tempo aceitei outro cargo, me casei e aprendi a tocar piano.",
      ),
      line(
        "Carta",
        "Quedo a su disposición para la próxima década. Atentamente, Pablo Soto.",
        "Fico à sua disposição para a próxima década. Atenciosamente, Pablo Soto.",
        "Quedo|Quieto|Queda",
      ),
    ],
    [
      question(
        "¿Cuál es el tono real de la carta?",
        "Cortés en la forma, burlón en el fondo",
        "Desesperado",
        "Muy agradecido",
      ),
      question(
        "¿Qué rechaza Pablo?",
        "El puesto que le ofrecen",
        "Una invitación de boda",
        "Unas clases de piano",
      ),
    ],
  ),
  "falta-a-palavra": scene(
    "Numa loja de ferragens, falta o nome da peça.",
    "target",
    [
      line(
        "Ana",
        "Busco… ¿cómo se dice?, la cosa esa que gira y sujeta la otra cosa.",
        "Procuro… como se diz?, aquela coisa que gira e prende a outra coisa.",
        "dice|dicen|digo",
      ),
      line("Vendedor", "¿Un tornillo?", "Um parafuso?"),
      line(
        "Ana",
        "No, o sea, lo que va con el tornillo. Digamos, su pareja.",
        "Não, ou seja, o que vai com o parafuso. Digamos, o par dele.",
      ),
      line("Vendedor", "¡Una tuerca!", "Uma porca!"),
      line(
        "Ana",
        "Eso. No me salía la palabra.",
        "Isso. Não me vinha a palavra.",
        "salía|salgo|salí",
      ),
      line(
        "Vendedor",
        "Pues la explicó mejor que mis empleados.",
        "Pois a senhora explicou melhor que os meus funcionários.",
      ),
    ],
    [
      question(
        "¿Cómo logra Ana que la entiendan?",
        "Describiendo para qué sirve",
        "Dibujándola",
        "Buscándola en el celular",
      ),
      question("¿Qué buscaba?", "Una tuerca", "Un tornillo", "Un martillo"),
    ],
  ),
  ironia: scene(
    "Depois da mudança, o amigo aparece quando tudo já subiu.",
    "target",
    [
      line("Diego", "¡Ya estoy aquí! ¿En qué ayudo?", "Cheguei! Em que posso ajudar?"),
      line(
        "Lucía",
        "Qué oportuno. Acabamos de subir el sofá por la escalera.",
        "Que oportuno. Acabamos de subir o sofá pela escada.",
        "oportuno|temprano|difícil",
      ),
      line(
        "Diego",
        "Hablas como si lo hubiera hecho a propósito.",
        "Você fala como se eu tivesse feito de propósito.",
        "hubiera|haya|había",
      ),
      line(
        "Lucía",
        "Para nada. Siempre tienes ese don: llegar con la primera cerveza y la última caja.",
        "De jeito nenhum. Você sempre tem esse dom: chegar com a primeira cerveja e a última caixa.",
      ),
      line("Diego", "Por cierto, ¿hay hielo?", "Aliás, tem gelo?"),
    ],
    [
      question(
        "¿Qué piensa Lucía de la llegada de Diego?",
        "Que ha evitado el trabajo",
        "Que llega justo a tiempo",
        "Que ha sido muy útil",
      ),
      question(
        "¿Qué confirma la última frase?",
        "Que Diego no se da por enterado",
        "Que hace mucho calor",
        "Que Lucía bebe mucho",
      ),
    ],
  ),
  eufemismos: scene(
    "O chefe comunica uma demissão sem usar a palavra.",
    "target",
    [
      line(
        "Jefe",
        "Hemos decidido abrir una nueva etapa. En tu caso, fuera de la empresa.",
        "Decidimos abrir uma nova etapa. No seu caso, fora da empresa.",
      ),
      line(
        "Ana",
        "¿Me está despidiendo?",
        "O senhor está me demitindo?",
        "despidiendo|despedido|despedir",
      ),
      line(
        "Jefe",
        "No es precisamente un despido. Digamos que liberamos tu talento.",
        "Não é exatamente uma demissão. Digamos que liberamos o seu talento.",
        "liberamos|liberados|liberar",
      ),
      line(
        "Ana",
        "Pues, para serle franca, mi talento quiere tres meses de sueldo.",
        "Pois, para ser franca com o senhor, meu talento quer três meses de salário.",
      ),
    ],
    [
      question("¿Qué palabra evita el jefe?", "Despido", "Ascenso", "Vacaciones"),
      question(
        "¿Cómo responde Ana?",
        "Usa el eufemismo en su favor",
        "Se echa a llorar",
        "Acepta sin condiciones",
      ),
    ],
  ),
  "mudar-de-opiniao": scene(
    "Um crítico reencontra o filme que destruiu há vinte anos.",
    "target",
    [
      line(
        "Entrevistadora",
        "En su día escribió que la película era un insulto.",
        "Na época o senhor escreveu que o filme era um insulto.",
      ),
      line(
        "Crítico",
        "Lo escribí, mejor dicho, lo escribió un joven que quería llamar la atención.",
        "Eu escrevi, ou melhor, quem escreveu foi um jovem que queria chamar a atenção.",
        "mejor|peor|más",
      ),
      line("Entrevistadora", "¿Y qué piensa hoy?", "E o que pensa hoje?"),
      line(
        "Crítico",
        "Reconozco que me equivoqué. Es más, la veo cada invierno. Rectificar es de sabios, y yo voy con dos décadas de retraso.",
        "Reconheço que errei. E digo mais: vejo todo inverno. Corrigir-se é coisa de sábios, e eu estou duas décadas atrasado.",
        "sabios|sabidos|saberes",
      ),
    ],
    [
      question(
        "¿Por qué fue tan duro entonces?",
        "Buscaba notoriedad",
        "No vio la película",
        "Conocía al director",
      ),
      question(
        "¿Qué añade con «es más»?",
        "Que ahora la admira de verdad",
        "Que sigue odiándola",
        "Que era muy larga",
      ),
    ],
  ),
  enfase: scene(
    "Dois irmãos disputam quem salvou o jantar.",
    "target",
    [
      line("Pablo", "Fui yo quien apagó el fuego.", "Fui eu quem apagou o fogo.", "quien|que|cual"),
      line("Lucía", "Y fuiste tú quien lo encendió.", "E foi você quem acendeu."),
      line(
        "Pablo",
        "Eso es lo de menos. Lo importante es la reacción.",
        "Isso é o de menos. O importante é a reação.",
      ),
      line(
        "Lucía",
        "Es ahí donde te equivocas: lo importante era el pollo.",
        "É aí que você se engana: o importante era o frango.",
        "donde|que|cuando",
      ),
      line("Pablo", "Hago hincapié en que nadie resultó herido.", "Enfatizo que ninguém se feriu."),
    ],
    [
      question(
        "¿Qué pasó en realidad?",
        "Pablo provocó y apagó un incendio",
        "Lucía quemó la cena",
        "Llegaron los bomberos",
      ),
      question(
        "¿Qué hace Pablo al discutir?",
        "Destaca solo lo que lo favorece",
        "Pide perdón",
        "Acusa a un vecino",
      ),
    ],
  ),
  livros: scene(
    "Um clube de leitura discute o romance do mês.",
    "target",
    [
      line(
        "Marta",
        "Es una autora cuyas novelas parecen escritas en voz baja.",
        "É uma autora cujos romances parecem escritos em voz baixa.",
        "cuyas|cuyos|cuya",
      ),
      line("Diego", "Tan baja que me dormí.", "Tão baixa que eu dormi."),
      line("Marta", "¿En qué página?", "Em que página?"),
      line(
        "Diego",
        "En la que muere el padre. ¿O era el perro?",
        "Na que o pai morre. Ou era o cachorro?",
      ),
      line(
        "Marta",
        "No muere nadie. El libro narra la vida de un jardín.",
        "Ninguém morre. O livro narra a vida de um jardim.",
        "narra|narran|narré",
      ),
    ],
    [
      question(
        "¿Qué se descubre sobre Diego?",
        "Que no leyó el libro",
        "Que leyó dos veces el final",
        "Que es escritor",
      ),
      question(
        "¿Qué valora Marta de la autora?",
        "Su estilo discreto",
        "Sus finales trágicos",
        "Su humor",
      ),
    ],
  ),
  historia: scene(
    "A avó conta por que o país dela tem outro nome no passaporte.",
    "target",
    [
      line(
        "Abuela",
        "Nací en un país, me casé en otro y nunca salí de mi calle.",
        "Nasci num país, me casei em outro e nunca saí da minha rua.",
        "salí|salía|sale",
      ),
      line("Nieto", "¿Cómo es posible?", "Como é possível?"),
      line(
        "Abuela",
        "Tras la guerra movieron la frontera. Un martes amanecimos extranjeros.",
        "Depois da guerra moveram a fronteira. Numa terça amanhecemos estrangeiros.",
        "movieron|mueven|moverán",
      ),
      line("Nieto", "¿Y qué hicieron?", "E o que vocês fizeram?"),
      line(
        "Abuela",
        "Lo mismo que el lunes: ordeñar la vaca. La vaca nunca aprendió el idioma nuevo.",
        "O mesmo que na segunda: ordenhar a vaca. A vaca nunca aprendeu a língua nova.",
      ),
    ],
    [
      question(
        "¿Qué cambió para la abuela?",
        "Su nacionalidad, no su casa",
        "Su casa, no su país",
        "Su trabajo",
      ),
      question(
        "¿Qué subraya el detalle de la vaca?",
        "Que la vida diaria siguió igual",
        "Que eran ricos",
        "Que hubo hambre",
      ),
    ],
  ),
  cozinhas: scene(
    "Uma peruana e um chileno disputam a origem do ceviche.",
    "target",
    [
      line(
        "Peruana",
        "El pescado se marina crudo, con limón y ají. Lo demás es ensalada.",
        "O peixe é marinado cru, com limão e pimenta. O resto é salada.",
        "crudo|crudas|cruel",
      ),
      line(
        "Chileno",
        "En mi casa se hace con cilantro y se come con pan.",
        "Na minha casa se faz com coentro e se come com pão.",
      ),
      line(
        "Peruana",
        "¿Con pan? Eso no es una receta, es un accidente.",
        "Com pão? Isso não é uma receita, é um acidente.",
      ),
      line("Chileno", "Pruébalo.", "Prove."),
      line(
        "Peruana",
        "Sabe a mar. No está mal, para ser un accidente.",
        "Tem gosto de mar. Não está ruim, para um acidente.",
        "a|de|con",
      ),
    ],
    [
      question(
        "¿Cómo evoluciona la opinión de la peruana?",
        "Del rechazo a una aprobación a medias",
        "Del elogio al asco",
        "No cambia nada",
      ),
      question(
        "¿Qué defiende ella al principio?",
        "Que solo hay una forma correcta",
        "Que el pan es esencial",
        "Que el plato es chileno",
      ),
    ],
  ),
  cinema: scene(
    "Depois da pré-estreia, o diretor espera o veredito da mãe.",
    "target",
    [
      line("Director", "¿Y bien, mamá?", "E então, mãe?"),
      line(
        "Madre",
        "Por muy buena que sea la fotografía, no entendí por qué nadie habla.",
        "Por melhor que seja a fotografia, não entendi por que ninguém fala.",
        "muy|más|tanto",
      ),
      line("Director", "El silencio lo dice todo.", "O silêncio diz tudo."),
      line(
        "Madre",
        "A mí no me dijo nada en dos horas. Eso sí, la banda sonora me encantó.",
        "Para mim não disse nada em duas horas. Mas, isso sim, a trilha sonora eu adorei.",
        "encantó|encanté|encantaba",
      ),
      line(
        "Director",
        "No había banda sonora. Eran los ronquidos del señor de al lado.",
        "Não tinha trilha sonora. Eram os roncos do senhor do lado.",
      ),
    ],
    [
      question(
        "¿Qué confundió la madre?",
        "Unos ronquidos con la música",
        "El principio con el final",
        "Al actor con su hijo",
      ),
      question("¿Qué reprocha a la película?", "La falta de diálogo", "La duración", "El precio"),
    ],
  ),
};
