import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes5: Scenes = {
  "acho-que": scene(
    "Dois sócios discutem se abrem o restaurante aos domingos.",
    "target",
    [
      line(
        "Lucía",
        "Creo que deberíamos abrir los domingos. Es cuando la gente sale a comer.",
        "Acho que deveríamos abrir aos domingos. É quando as pessoas saem para comer.",
      ),
      line(
        "Pablo",
        "No creo que sea tan buena idea. Ya trabajamos seis días.",
        "Não acho que seja uma ideia tão boa. Já trabalhamos seis dias.",
        "sea|es|está",
      ),
      line(
        "Lucía",
        "Podríamos cerrar los lunes. Los lunes no viene nadie.",
        "Poderíamos fechar às segundas. Às segundas não vem ninguém.",
      ),
      line(
        "Pablo",
        "En eso tienes razón. El lunes pasado cené yo solo.",
        "Nisso você tem razão. Na segunda passada eu jantei sozinho.",
        "tienes|estás|eres",
      ),
    ],
    [
      question(
        "¿Qué propone Lucía?",
        "Cambiar el día de descanso",
        "Trabajar los siete días",
        "Cerrar el restaurante",
      ),
      question(
        "¿Qué demuestra la última frase?",
        "Que los lunes hay pocos clientes",
        "Que Pablo cocina mal",
        "Que Lucía no fue a trabajar",
      ),
    ],
  ),
  "ligar-ideias": scene(
    "Ana conta por que quase não aceitou o apartamento.",
    "target",
    [
      line(
        "Ana",
        "El piso me encantó. Sin embargo, había un problema: era un quinto sin ascensor.",
        "Adorei o apartamento. No entanto, havia um problema: era um quinto andar sem elevador.",
        "embargo|duda|falta",
      ),
      line("Diego", "¿Y por eso no lo alquilaste?", "E por isso você não alugou?"),
      line(
        "Ana",
        "Al contrario. Aunque me canso, hago ejercicio gratis y nadie viene a pedirme azúcar.",
        "Pelo contrário. Embora eu me canse, faço exercício de graça e ninguém vem me pedir açúcar.",
        "Aunque|Porque|Si",
      ),
      line(
        "Diego",
        "A mí tampoco me verás mucho por allí.",
        "A mim você também não vai ver muito por lá.",
      ),
    ],
    [
      question(
        "¿Qué decidió Ana?",
        "Alquilar el piso",
        "Buscar otro más barato",
        "Pedir un ascensor",
      ),
      question(
        "¿Qué quiere decir Diego?",
        "Que no piensa subir cinco pisos",
        "Que vive muy lejos",
        "Que está enfadado con ella",
      ),
    ],
  ),
  noticias: scene(
    "Na cozinha do escritório, o assunto é a greve.",
    "target",
    [
      line(
        "Lucía",
        "Según el periódico, mañana hay huelga de metro.",
        "Segundo o jornal, amanhã tem greve de metrô.",
        "huelga|hueco|fiesta",
      ),
      line(
        "Pablo",
        "¿Otra vez? La semana pasada tardé dos horas en llegar.",
        "De novo? Na semana passada levei duas horas para chegar.",
      ),
      line(
        "Lucía",
        "Dicen que piden mejores horarios. Se habla de eso desde el verano.",
        "Dizem que pedem horários melhores. Fala-se disso desde o verão.",
        "habla|hablan|hablo",
      ),
      line(
        "Pablo",
        "Los entiendo. Pero mañana yo también voy a pedir algo: trabajar desde casa.",
        "Eu entendo. Mas amanhã eu também vou pedir uma coisa: trabalhar de casa.",
      ),
    ],
    [
      question(
        "¿Qué piden los trabajadores del metro?",
        "Mejores horarios",
        "Más trenes",
        "Trabajar desde casa",
      ),
      question(
        "¿Qué opina Pablo de la huelga?",
        "La comprende, aunque le molesta",
        "Está totalmente en contra",
        "No le afecta",
      ),
    ],
  ),
  ambiente: scene(
    "O prédio começa a separar o lixo, e nem todos entendem.",
    "target",
    [
      line(
        "Vecina",
        "Desde hoy hay que separar la basura: papel, plástico y comida.",
        "A partir de hoje é preciso separar o lixo: papel, plástico e comida.",
        "separar|separa|separando",
      ),
      line(
        "Vecino",
        "¿Y una caja de pizza qué es? ¿Papel o comida?",
        "E uma caixa de pizza é o quê? Papel ou comida?",
      ),
      line("Vecina", "Papel, si está limpia.", "Papel, se estiver limpa."),
      line(
        "Vecino",
        "¿Usted ha visto alguna vez una caja de pizza limpia?",
        "A senhora já viu alguma vez uma caixa de pizza limpa?",
      ),
      line(
        "Vecina",
        "Entonces deberíamos comer menos pizza.",
        "Então deveríamos comer menos pizza.",
        "deberíamos|debemos|deberían",
      ),
    ],
    [
      question(
        "¿Cuál es la duda del vecino?",
        "Dónde tirar algo que mezcla dos cosas",
        "Qué día pasa el camión",
        "Quién limpia la escalera",
      ),
      question("¿Cuándo va al papel la caja?", "Si no está sucia", "Siempre", "Nunca"),
    ],
  ),
  "quero-que": scene(
    "Um casal tenta escolher onde passar o fim de ano.",
    "target",
    [
      line(
        "Ana",
        "Quiero que este año vengas conmigo a Brasil.",
        "Quero que este ano você venha comigo para o Brasil.",
        "vengas|vienes|venir",
      ),
      line(
        "Diego",
        "Me encantaría, pero mi madre espera que cenemos con ella.",
        "Eu adoraria, mas minha mãe espera que a gente jante com ela.",
      ),
      line(
        "Ana",
        "Pues dile que venga también. Ojalá le guste el calor.",
        "Então diga para ela vir também. Tomara que ela goste do calor.",
        "guste|gusta|gustar",
      ),
      line(
        "Diego",
        "Le gusta más que a nosotros. El problema será que quiera volver.",
        "Ela gosta mais do que nós. O problema vai ser ela querer voltar.",
      ),
    ],
    [
      question(
        "¿Qué solución propone Ana?",
        "Invitar a la madre al viaje",
        "Cancelar el viaje",
        "Cenar dos veces",
      ),
      question(
        "¿Qué teme Diego en broma?",
        "Que su madre no quiera regresar",
        "Que su madre odie el calor",
        "Que Ana se enfade",
      ),
    ],
  ),
  dores: scene(
    "Pablo vai ao médico depois de um fim de semana de mudança.",
    "target",
    [
      line("Médica", "¿Qué le duele?", "O que está doendo?", "duele|duelen|dolor"),
      line(
        "Pablo",
        "La espalda, sobre todo cuando me levanto. El sábado cargué un piano.",
        "As costas, principalmente quando me levanto. No sábado carreguei um piano.",
      ),
      line(
        "Médica",
        "Le recomiendo que descanse y que no cargue peso esta semana.",
        "Recomendo que o senhor descanse e não carregue peso esta semana.",
        "descanse|descansa|descansar",
      ),
      line("Pablo", "¿Y tocar el piano sí puedo?", "E tocar piano, posso?"),
      line("Médica", "Claro. ¿Sabe tocar?", "Claro. O senhor sabe tocar?"),
      line(
        "Pablo",
        "No, pero después de subirlo cinco pisos voy a aprender.",
        "Não, mas depois de subi-lo cinco andares, vou aprender.",
      ),
    ],
    [
      question(
        "¿Cómo se hizo daño Pablo?",
        "Subiendo un piano",
        "Tocando mucho tiempo",
        "Haciendo deporte",
      ),
      question(
        "¿Qué le prohíbe la médica?",
        "Cargar cosas pesadas",
        "Tocar el piano",
        "Levantarse",
      ),
    ],
  ),
  "faca-isso": scene(
    "Lucía ensina Diego a dirigir, e a paciência acaba rápido.",
    "target",
    [
      line(
        "Lucía",
        "No te preocupes. Mira al frente y suelta el freno despacio.",
        "Não se preocupe. Olhe para a frente e solte o freio devagar.",
        "preocupes|preocupas|preocupar",
      ),
      line("Diego", "¿Así?", "Assim?"),
      line(
        "Lucía",
        "¡Despacio! No mires el pedal, mira la calle.",
        "Devagar! Não olhe para o pedal, olhe para a rua.",
        "mira|miras|mires",
      ),
      line("Diego", "Dime la verdad: ¿lo hago muy mal?", "Diga a verdade: estou indo muito mal?"),
      line(
        "Lucía",
        "Inténtalo otra vez. Pero primero déjame bajar.",
        "Tente outra vez. Mas primeiro me deixe descer.",
      ),
    ],
    [
      question(
        "¿Qué está aprendiendo Diego?",
        "A conducir",
        "A montar en bicicleta",
        "A cruzar la calle",
      ),
      question(
        "¿Por qué quiere bajar Lucía?",
        "Porque no se siente segura",
        "Porque ha llegado a casa",
        "Porque va a comprar algo",
      ),
    ],
  ),
  habitos: scene(
    "Uma amiga tenta convencer a outra a correr de manhã.",
    "target",
    [
      line(
        "Ana",
        "Dejé de fumar hace un año y volví a correr. Me siento otra.",
        "Parei de fumar há um ano e voltei a correr. Me sinto outra.",
        "Dejé|Dejo|Dejaba",
      ),
      line(
        "Lucía",
        "Yo también debería empezar. ¿A qué hora sales?",
        "Eu também deveria começar. A que horas você sai?",
      ),
      line("Ana", "A las seis, antes de que haga calor.", "Às seis, antes que faça calor."),
      line(
        "Lucía",
        "Entonces mejor empiezo por dormir más. Acabo de leer que también es sano.",
        "Então é melhor eu começar por dormir mais. Acabei de ler que também é saudável.",
        "Acabo|Acaba|Termino",
      ),
    ],
    [
      question(
        "¿Qué cambió Ana en su vida?",
        "Ya no fuma y hace deporte",
        "Se acuesta más tarde",
        "Trabaja menos",
      ),
      question(
        "¿Qué hace Lucía?",
        "Busca una excusa para no madrugar",
        "Acepta salir a las seis",
        "Critica a su amiga",
      ),
    ],
  ),
  series: scene(
    "Pablo está três episódios à frente e não sabe guardar segredo.",
    "target",
    [
      line(
        "Pablo",
        "¿Ya viste el capítulo cinco? Te va a encantar lo que hace la hermana.",
        "Você já viu o episódio cinco? Vai adorar o que a irmã faz.",
        "encantar|encanta|encantas",
      ),
      line(
        "Ana",
        "No me cuentes nada. Voy por el dos.",
        "Não me conte nada. Estou no dois.",
        "cuentes|cuentas|cuenta",
      ),
      line(
        "Pablo",
        "Solo te digo que no confíes en el médico.",
        "Só te digo para não confiar no médico.",
      ),
      line(
        "Ana",
        "¿Qué médico? Todavía no ha salido ningún médico.",
        "Que médico? Ainda não apareceu nenhum médico.",
      ),
      line(
        "Pablo",
        "Olvídalo. Me molesta que la gente cuente los finales.",
        "Esquece. Me incomoda que as pessoas contem os finais.",
      ),
    ],
    [
      question(
        "¿Qué hizo mal Pablo?",
        "Adelantó algo de la historia",
        "Perdió el control remoto",
        "Vio la serie sin ella",
      ),
      question(
        "¿Por qué es graciosa la última frase?",
        "Porque él acaba de hacer lo mismo",
        "Porque a Ana le gusta el médico",
        "Porque la serie no tiene final",
      ),
    ],
  ),
  concerto: scene(
    "Duas amigas saem do show sem voz.",
    "target",
    [
      line(
        "Lucía",
        "Había tanta gente que solo vi el sombrero del cantante.",
        "Tinha tanta gente que só vi o chapéu do cantor.",
        "tanta|tan|tanto",
      ),
      line(
        "Ana",
        "Yo ni eso. Pero fue tan bonito que lloré con la última canción.",
        "Eu nem isso. Mas foi tão bonito que chorei com a última música.",
        "tan|tanto|muy",
      ),
      line(
        "Lucía",
        "¿La que cantaste a gritos en mi oído?",
        "A que você cantou aos berros no meu ouvido?",
      ),
      line("Ana", "Esa misma. Me la sé de memoria.", "Essa mesma. Sei de cor."),
      line("Lucía", "Yo ahora también.", "Agora eu também."),
    ],
    [
      question(
        "¿Qué vio Lucía del concierto?",
        "Casi nada",
        "Todo, desde la primera fila",
        "Solo la última canción",
      ),
      question(
        "¿Cómo aprendió Lucía la canción?",
        "Ana se la cantó al oído",
        "La estudió en casa",
        "La escuchó en la radio",
      ),
    ],
  ),
  museu: scene(
    "Diante de um quadro todo branco, dois visitantes pensam.",
    "target",
    [
      line(
        "Diego",
        "Me llama la atención que no haya nada pintado.",
        "Me chama a atenção que não tenha nada pintado.",
        "llama|llaman|llamo",
      ),
      line(
        "Ana",
        "El cartel dice que representa el silencio.",
        "A placa diz que representa o silêncio.",
      ),
      line(
        "Diego",
        "Pues a mí me representa la pared de mi cocina.",
        "Pois para mim representa a parede da minha cozinha.",
      ),
      line(
        "Guardia",
        "Disculpen, el cuadro está en la otra sala. Eso es la pared.",
        "Desculpem, o quadro fica na outra sala. Isso é a parede.",
        "es|está|son",
      ),
    ],
    [
      question("¿Qué estaban mirando en realidad?", "Una pared", "Una obra famosa", "Una ventana"),
      question(
        "¿Quién aclara la confusión?",
        "El guardia del museo",
        "El pintor",
        "Ana, leyendo el cartel",
      ),
    ],
  ),
  recomendar: scene(
    "Um livreiro tenta acertar o gosto de uma cliente difícil.",
    "target",
    [
      line(
        "Cliente",
        "Busco una novela entretenida, pero que no sea triste.",
        "Procuro um romance divertido, mas que não seja triste.",
        "sea|es|está",
      ),
      line(
        "Librero",
        "Le recomiendo esta. La trama es lenta al principio, pero engancha.",
        "Recomendo este. O enredo é lento no começo, mas prende.",
      ),
      line("Cliente", "¿Y acaba bien?", "E termina bem?"),
      line(
        "Librero",
        "Depende. ¿Le cae bien el protagonista?",
        "Depende. A senhora simpatiza com o protagonista?",
        "cae|caen|gusta",
      ),
      line("Cliente", "Todavía no lo conozco.", "Ainda não o conheço."),
      line("Librero", "Entonces acaba bien.", "Então termina bem."),
    ],
    [
      question(
        "¿Qué pide la cliente?",
        "Un libro que no la haga llorar",
        "Un libro corto",
        "Un regalo para un niño",
      ),
      question(
        "¿Qué se puede sospechar del final?",
        "Que al protagonista le va mal",
        "Que es una comedia",
        "Que no tiene final",
      ),
    ],
  ),
  "dividir-a-casa": scene(
    "Reunião de emergência entre três colegas de apartamento.",
    "target",
    [
      line(
        "Lucía",
        "Cada uno lava lo que ensucia. Ese era el trato.",
        "Cada um lava o que suja. Era esse o combinado.",
      ),
      line(
        "Diego",
        "Pero ayer le tocaba a Pablo limpiar la cocina.",
        "Mas ontem era a vez do Pablo limpar a cozinha.",
        "tocaba|toca|tocó",
      ),
      line(
        "Pablo",
        "Yo limpié la mía. Ese plato lleva ahí desde el martes, y yo el martes no cené en casa.",
        "Eu limpei a minha parte. Esse prato está aí desde terça, e na terça eu não jantei em casa.",
      ),
      line("Lucía", "Entonces, ¿de quién es?", "Então, de quem é?"),
      line(
        "Diego",
        "¿Les molesta que abra la ventana? De repente hace calor.",
        "Vocês se incomodam se eu abrir a janela? De repente ficou quente.",
        "abra|abro|abrir",
      ),
    ],
    [
      question("¿Quién ensució el plato, probablemente?", "Diego", "Pablo", "Lucía"),
      question(
        "¿Cómo lo sabemos?",
        "Porque cambia de tema",
        "Porque lo confiesa",
        "Porque lo lava",
      ),
    ],
  ),
  brigas: scene(
    "No dia seguinte à briga, Ana bate à porta com pão doce.",
    "target",
    [
      line(
        "Ana",
        "Vengo a pedirte perdón por gritarte anoche.",
        "Venho te pedir desculpas por gritar com você ontem à noite.",
        "por|para|de",
      ),
      line(
        "Lucía",
        "Yo también dije tonterías. No fue solo culpa tuya.",
        "Eu também disse bobagens. Não foi só culpa sua.",
        "tuya|tu|tuyo",
      ),
      line("Ana", "¿Te acuerdas de por qué discutimos?", "Você se lembra por que brigamos?"),
      line(
        "Lucía",
        "La verdad, no. Algo de una taza.",
        "Na verdade, não. Alguma coisa de uma xícara.",
      ),
      line(
        "Ana",
        "Pues saca dos, que traje el desayuno.",
        "Então pegue duas, que eu trouxe o café da manhã.",
      ),
    ],
    [
      question(
        "¿Cómo termina la discusión?",
        "Desayunando juntas",
        "Rompiendo una taza",
        "Sin hablarse",
      ),
      question(
        "¿Era grave el motivo?",
        "No, ni lo recuerdan bien",
        "Sí, era por dinero",
        "Sí, por un trabajo",
      ),
    ],
  ),
  filhos: scene(
    "Na festa infantil, dois pais observam de longe.",
    "target",
    [
      line(
        "Padre",
        "No dejes que suba al árbol, por favor.",
        "Não deixe ele subir na árvore, por favor.",
        "suba|sube|subir",
      ),
      line(
        "Madre",
        "Déjalo, tiene cuidado. A su edad tú te caías cada semana.",
        "Deixa, ele toma cuidado. Na idade dele você caía toda semana.",
      ),
      line(
        "Padre",
        "Por eso mismo. Hay que tenerle paciencia a él y miedo al árbol.",
        "Por isso mesmo. É preciso ter paciência com ele e medo da árvore.",
        "tenerle|tenerlo|tenerla",
      ),
      line("Niño", "¡Papá, no puedo bajar!", "Pai, não consigo descer!"),
      line("Madre", "Ve tú. Yo te miro desde aquí.", "Vá você. Eu te olho daqui."),
    ],
    [
      question(
        "¿Por qué se preocupa el padre?",
        "Porque él mismo se caía mucho",
        "Porque el árbol está enfermo",
        "Porque llueve",
      ),
      question("¿Quién va a subir ahora?", "El padre", "La madre", "Otro niño"),
    ],
  ),
  regras: scene(
    "Um cartaz novo aparece no elevador do prédio.",
    "target",
    [
      line(
        "Vecino",
        "Aquí dice que no se permiten perros en el ascensor.",
        "Aqui diz que não se permitem cachorros no elevador.",
        "permiten|permite|permitir",
      ),
      line(
        "Vecina",
        "Mi perro tiene catorce años y vivimos en el sexto.",
        "Meu cachorro tem catorze anos e moramos no sexto.",
      ),
      line("Vecino", "Las normas son para todos.", "As regras são para todos."),
      line(
        "Vecina",
        "También está prohibido fumar en la escalera, y usted baja a tirar la basura con un cigarro.",
        "Também é proibido fumar na escada, e o senhor desce para jogar o lixo com um cigarro.",
        "fumar|fumando|fuma",
      ),
      line(
        "Vecino",
        "Pase, pase. El perro y usted caben perfectamente.",
        "Entre, entre. O cachorro e a senhora cabem perfeitamente.",
      ),
    ],
    [
      question(
        "¿Por qué cambia de opinión el vecino?",
        "Porque él tampoco cumple las normas",
        "Porque le gustan los perros",
        "Porque el cartel es falso",
      ),
      question(
        "¿Por qué necesita el ascensor la vecina?",
        "Su perro es viejo y viven muy arriba",
        "Lleva mucha basura",
        "Le duele la pierna",
      ),
    ],
  ),
};
