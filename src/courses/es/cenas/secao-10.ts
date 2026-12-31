import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes10: Scenes = {
  tese: scene(
    "Uma doutoranda defende a tese diante de três professores com fome.",
    "target",
    [
      line(
        "Presidente",
        "Resuma su hipótesis en una frase, por favor.",
        "Resuma sua hipótese em uma frase, por favor.",
      ),
      line(
        "Clara",
        "Parto de la idea de que los idiomas no se pierden: se prestan.",
        "Parto da ideia de que as línguas não se perdem: se emprestam.",
        "Parto|Parte|Partido",
      ),
      line(
        "Vocal",
        "Bonito, pero ¿qué sostiene esa metáfora?",
        "Bonito, mas o que sustenta essa metáfora?",
        "sostiene|sostenga|sostuvo",
      ),
      line(
        "Clara",
        "Seiscientas entrevistas y un capítulo entero sobre mi abuela, que mezclaba tres lenguas para regañarme.",
        "Seiscentas entrevistas e um capítulo inteiro sobre a minha avó, que misturava três línguas para me dar bronca.",
      ),
      line(
        "Presidente",
        "El enfoque deja fuera a los jóvenes, pero no a la abuela. Podemos ir a comer.",
        "A abordagem deixa os jovens de fora, mas não a avó. Podemos ir almoçar.",
      ),
    ],
    [
      question(
        "¿Qué defiende Clara?",
        "Que las lenguas pasan de unos a otros",
        "Que las lenguas mueren pronto",
        "Que los jóvenes hablan mal",
      ),
      question(
        "¿Qué límite señala el presidente?",
        "No estudió a los jóvenes",
        "Hizo pocas entrevistas",
        "Escribió demasiado",
      ),
    ],
  ),
  citar: scene(
    "O orientador encontra um parágrafo familiar demais.",
    "target",
    [
      line(
        "Profesor",
        "Este párrafo es excelente. Tal como señala usted, «la ciudad es un texto».",
        "Este parágrafo é excelente. Tal como você aponta, “a cidade é um texto”.",
        "señala|señale|señalan",
      ),
      line("Alumno", "Gracias.", "Obrigado."),
      line(
        "Profesor",
        "Lo escribí yo hace once años. Le faltan las comillas.",
        "Fui eu que escrevi há onze anos. Faltam as aspas.",
        "comillas|comas|comidas",
      ),
      line(
        "Alumno",
        "Lo leí tantas veces que creí que era mío.",
        "Li tantas vezes que achei que era meu.",
      ),
      line(
        "Profesor",
        "Es la excusa más halagadora que me han dado. Añada la cita.",
        "É a desculpa mais lisonjeira que já me deram. Acrescente a citação.",
      ),
    ],
    [
      question(
        "¿Qué había hecho el alumno?",
        "Copiar sin citar",
        "Inventar un autor",
        "Perder el trabajo",
      ),
      question(
        "¿Cómo reacciona el profesor?",
        "Con humor, pero exige corregirlo",
        "Lo expulsa",
        "No se da cuenta",
      ),
    ],
  ),
  dados: scene(
    "Uma jornalista e um estatístico leem a mesma pesquisa.",
    "target",
    [
      line(
        "Periodista",
        "Aquí dice que el consumo de helado y los ahogamientos aumentan a la vez. ¡El helado mata!",
        "Aqui diz que o consumo de sorvete e os afogamentos aumentam juntos. Sorvete mata!",
      ),
      line(
        "Estadístico",
        "Las dos cifras suben porque es verano. De ahí no se desprende nada más.",
        "Os dois números sobem porque é verão. Daí não se conclui mais nada.",
        "ahí|allí|aquí",
      ),
      line(
        "Periodista",
        "Dos de cada tres lectores harían clic en mi versión.",
        "Dois em cada três leitores clicariam na minha versão.",
        "harían|hacen|hicieran",
      ),
      line(
        "Estadístico",
        "Y uno de cada tres dejaría de comer helado. Piense en ese pobre.",
        "E um em cada três deixaria de tomar sorvete. Pense nesse coitado.",
      ),
    ],
    [
      question("¿Qué explica las dos subidas?", "El calor", "El azúcar", "Un error de la encuesta"),
      question(
        "¿Qué le interesa a la periodista?",
        "Atraer lectores",
        "Salvar vidas",
        "Vender helados",
      ),
    ],
  ),
  concluir: scene(
    "O último minuto de uma conferência longa.",
    "target",
    [
      line(
        "Ponente",
        "Queda mucho por investigar, pero me queda un minuto.",
        "Resta muito a pesquisar, mas só me resta um minuto.",
        "por|a|de",
      ),
      line(
        "Ponente",
        "En definitiva, pese a las diferencias de método, todos los estudios apuntan en la misma dirección.",
        "Em suma, apesar das diferenças de método, todos os estudos apontam na mesma direção.",
        "a|de|en",
      ),
      line("Público", "¿En cuál?", "Em qual?"),
      line("Ponente", "En la de pedir más fondos.", "Na de pedir mais verba."),
      line(
        "Moderadora",
        "Al fin y al cabo, es una conclusión honesta.",
        "Afinal de contas, é uma conclusão honesta.",
      ),
    ],
    [
      question("¿Qué tono tiene la conclusión?", "Humorístico y sincero", "Solemne", "Agresivo"),
      question(
        "¿En qué coinciden los estudios, según el ponente?",
        "En que hace falta más dinero",
        "En que el método es malo",
        "En que no hay nada que investigar",
      ),
    ],
  ),
  crise: scene(
    "Um dono de restaurante explica como sobreviveu.",
    "target",
    [
      line(
        "Dueño",
        "A raíz de la crisis cerraron nueve locales en esta calle.",
        "Por causa da crise fecharam nove estabelecimentos nesta rua.",
        "raíz|causa|razón",
      ),
      line("Cliente", "¿Y usted cómo aguantó?", "E o senhor, como aguentou?"),
      line(
        "Dueño",
        "Si no llega a ser por los vecinos, quiebro. Venían a cenar sin hambre.",
        "Se não fosse pelos vizinhos, eu falia. Vinham jantar sem fome.",
        "ser|estar|haber",
      ),
      line("Cliente", "¿Y las ayudas?", "E os auxílios?"),
      line(
        "Dueño",
        "Llegaron cuando ya no me hacían falta. Las invertí en agradecerles la cena.",
        "Chegaram quando eu já não precisava. Investi em agradecer o jantar a eles.",
      ),
    ],
    [
      question(
        "¿Qué salvó el negocio?",
        "La solidaridad del barrio",
        "Una ayuda del gobierno",
        "Bajar los precios",
      ),
      question(
        "¿Qué se critica de las ayudas?",
        "Que llegaron tarde",
        "Que eran préstamos",
        "Que eran para otros",
      ),
    ],
  ),
  acordos: scene(
    "Duas delegações negociam há nove horas a mesma vírgula.",
    "target",
    [
      line("Portavoz", "Hemos acercado posturas.", "Aproximamos as posições."),
      line("Periodista", "¿Eso significa que hay acuerdo?", "Isso significa que há acordo?"),
      line(
        "Portavoz",
        "Significa que nos sentamos más cerca. Ninguno quiso ceder, de ahí que se aplace la firma.",
        "Significa que nos sentamos mais perto. Ninguém quis ceder, por isso a assinatura foi adiada.",
        "aplace|aplaza|aplazó",
      ),
      line("Periodista", "¿Qué los separa?", "O que os separa?"),
      line(
        "Portavoz",
        "Una coma. Con ella pagan ellos; sin ella, nosotros.",
        "Uma vírgula. Com ela pagam eles; sem ela, nós.",
        "sin|con|y",
      ),
    ],
    [
      question(
        "¿Por qué importa tanto una coma?",
        "Cambia quién paga",
        "Es un error de imprenta",
        "Molesta a la prensa",
      ),
      question(
        "¿Qué quería decir «acercar posturas»?",
        "Casi nada en concreto",
        "Que ya firmaron",
        "Que rompieron la negociación",
      ),
    ],
  ),
  "poder-e-voto": scene(
    "Na noite da eleição, dois analistas fazem contas ao vivo.",
    "target",
    [
      line(
        "Analista",
        "El que gane tendrá que pactar: nadie llega a la mayoría.",
        "Quem ganhar terá que pactuar: ninguém chega à maioria.",
        "gane|gana|ganó",
      ),
      line("Presentadora", "¿Con quién?", "Com quem?"),
      line(
        "Analista",
        "Con el que hace una semana llamó traidor.",
        "Com quem ele chamou de traidor há uma semana.",
      ),
      line("Presentadora", "¿Y si no lo consigue?", "E se não conseguir?"),
      line(
        "Analista",
        "Entonces dimitirá, dirá que es por motivos personales y escribirá un libro.",
        "Então vai renunciar, dizer que é por motivos pessoais e escrever um livro.",
        "dimitirá|dimitió|dimitiera",
      ),
    ],
    [
      question(
        "¿Qué obliga a pactar?",
        "Que no hay mayoría",
        "Que lo exige la prensa",
        "Que hubo empate exacto",
      ),
      question(
        "¿Qué visión de la política transmite el analista?",
        "Cínica",
        "Entusiasta",
        "Neutral",
      ),
    ],
  ),
  "mundo-conectado": scene(
    "Uma camiseta conta o caminho que fez até a loja.",
    "target",
    [
      line("Ana", "Aquí pone que es de algodón local.", "Aqui diz que é de algodão local."),
      line(
        "Vendedor",
        "Local de donde sea. El algodón es de un país, el hilo de otro y la cosen en un tercero.",
        "Local de onde quer que seja. O algodão é de um país, o fio de outro, e costuram num terceiro.",
        "sea|es|está",
      ),
      line("Ana", "Ha viajado más que yo.", "Viajou mais do que eu."),
      line(
        "Vendedor",
        "Mientras haya quien la quiera por diez euros, seguirá viajando.",
        "Enquanto houver quem a queira por dez euros, vai continuar viajando.",
        "haya|hay|habrá",
      ),
      line("Ana", "¿Y quién paga la diferencia?", "E quem paga a diferença?"),
      line(
        "Vendedor",
        "Alguien a quien usted y yo no vemos.",
        "Alguém que a senhora e eu não vemos.",
      ),
    ],
    [
      question(
        "¿Qué denuncia el vendedor?",
        "El coste humano de lo barato",
        "La mala calidad",
        "Los impuestos",
      ),
      question(
        "¿Es verdad lo de «local»?",
        "Solo de forma engañosa",
        "Sí, completamente",
        "No se sabe",
      ),
    ],
  ),
  discurso: scene(
    "A diretora se despede da escola depois de trinta anos.",
    "target",
    [
      line(
        "Directora",
        "Permítanme empezar con una confesión: el primer día quise huir.",
        "Permitam-me começar com uma confissão: no primeiro dia eu quis fugir.",
      ),
      line(
        "Directora",
        "Quisiera agradecerles que hayan fingido no darse cuenta.",
        "Gostaria de agradecer por terem fingido não perceber.",
        "hayan|han|habían",
      ),
      line(
        "Directora",
        "Me llevo treinta años de tizas, dos mil nombres y un paraguas que no es mío.",
        "Levo comigo trinta anos de giz, dois mil nomes e um guarda-chuva que não é meu.",
      ),
      line("Conserje", "¡Es el mío!", "É o meu!"),
      line(
        "Narrador",
        "Se hizo un silencio, y después la risa más larga del curso.",
        "Fez-se um silêncio, e depois a risada mais longa do ano.",
        "hizo|hacía|hará",
      ),
    ],
    [
      question("¿Qué sintió ella al empezar?", "Ganas de escapar", "Orgullo", "Aburrimiento"),
      question("¿Qué rompe la solemnidad?", "El reclamo del paraguas", "Un aplauso", "La lluvia"),
    ],
  ),
  negociar: scene(
    "Pechincha num antiquário, com chá no meio.",
    "target",
    [
      line("Cliente", "Pongamos que le ofrezco la mitad.", "Digamos que eu ofereça a metade."),
      line(
        "Anticuario",
        "Pongamos que no lo he oído. Esta lámpara perteneció a un poeta.",
        "Digamos que eu não ouvi. Esta lâmpada pertenceu a um poeta.",
      ),
      line("Cliente", "¿A cuál?", "A qual?"),
      line(
        "Anticuario",
        "A uno que no regateaba. Acepto un diez por ciento menos, siempre y cuando se la lleve hoy.",
        "A um que não pechinchava. Aceito dez por cento menos, contanto que a leve hoje.",
        "cuando|como|donde",
      ),
      line("Cliente", "Trato hecho. ¿Funciona?", "Negócio fechado. Funciona?", "hecho|echo|dicho"),
      line(
        "Anticuario",
        "Tampoco el poeta funcionaba, y mire.",
        "O poeta também não funcionava, e veja só.",
      ),
    ],
    [
      question(
        "¿Con qué condición baja el precio?",
        "Que la compre ese mismo día",
        "Que pague en efectivo",
        "Que compre dos",
      ),
      question(
        "¿Qué sugiere la última respuesta?",
        "Que la lámpara está rota",
        "Que el poeta era rico",
        "Que la lámpara es nueva",
      ),
    ],
  ),
  objecoes: scene(
    "Ana defende o teletrabalho diante de um chefe cético.",
    "target",
    [
      line("Jefe", "En casa la gente se distrae.", "Em casa as pessoas se distraem."),
      line(
        "Ana",
        "Si bien es cierto en algunos casos, los plazos se cumplieron mejor que nunca.",
        "Embora seja verdade em alguns casos, os prazos foram cumpridos melhor do que nunca.",
        "es|sea|fuera",
      ),
      line(
        "Jefe",
        "Pasa usted por alto la creatividad del pasillo.",
        "A senhora ignora a criatividade do corredor.",
      ),
      line(
        "Ana",
        "Lejos de pasarla por alto, la medí: en el pasillo hablamos de fútbol.",
        "Longe de ignorá-la, eu a medi: no corredor falamos de futebol.",
        "Lejos|Cerca|Lugar",
      ),
      line(
        "Jefe",
        "Ahora bien, alguien tiene que regar las plantas.",
        "Agora, alguém tem que regar as plantas.",
      ),
    ],
    [
      question(
        "¿Cómo rebate Ana la primera objeción?",
        "Admite una parte y aporta resultados",
        "La ignora",
        "Cambia de tema",
      ),
      question(
        "¿Qué muestra la última frase del jefe?",
        "Que se le acabaron los argumentos",
        "Que ama la jardinería",
        "Que ha cambiado la ley",
      ),
    ],
  ),
  ceder: scene(
    "Dois vizinhos disputam há anos uma árvore entre as casas.",
    "target",
    [
      line(
        "Vecina",
        "Mi hermano no da su brazo a torcer: dice que el árbol es suyo.",
        "Meu irmão não dá o braço a torcer: diz que a árvore é dele.",
        "torcer|torcido|romper",
      ),
      line("Vecino", "Las raíces están en mi lado.", "As raízes estão do meu lado."),
      line(
        "Vecina",
        "Y la fruta cae en el nuestro. Busquemos un punto medio.",
        "E a fruta cai no nosso. Vamos buscar um meio-termo.",
      ),
      line("Vecino", "Podríamos cortarlo.", "Poderíamos cortá-la."),
      line(
        "Vecina",
        "O tragarnos el orgullo y hacer mermelada.",
        "Ou engolir o orgulho e fazer geleia.",
        "tragarnos|tragarse|tragando",
      ),
    ],
    [
      question(
        "¿Qué propone finalmente la vecina?",
        "Compartir la fruta",
        "Talar el árbol",
        "Ir a juicio",
      ),
      question(
        "¿Qué impedía el acuerdo?",
        "El orgullo de ambas partes",
        "La falta de fruta",
        "La edad del árbol",
      ),
    ],
  ),
  coloquial: scene(
    "Um madrilenho e uma caribenha comparam gírias num bar.",
    "target",
    [
      line(
        "Javi",
        "Mañana curro, así que me tomo la última. Estoy sin un duro.",
        "Amanhã eu trampo, então tomo a última. Estou sem um tostão.",
        "curro|corro|curra",
      ),
      line(
        "Yuli",
        "No me vengas con ese rollo, que ayer dijiste lo mismo.",
        "Não me venha com esse papo, que ontem você disse a mesma coisa.",
        "rollo|rolla|bollo",
      ),
      line(
        "Javi",
        "Es que tu tierra es muy guay, y me quedo hablando.",
        "É que a sua terra é muito legal, e eu fico conversando.",
      ),
      line(
        "Yuli",
        "Chévere, chico. En mi tierra se dice chévere.",
        "“Chévere”, cara. Na minha terra se diz “chévere”.",
      ),
      line("Javi", "Pues eso: chévere. ¿Pagas tú?", "Pois é isso: “chévere”. Você paga?"),
    ],
    [
      question("¿Qué le pasa a Javi?", "No tiene dinero", "No tiene trabajo", "Tiene sueño"),
      question("¿Qué corrige Yuli?", "La palabra para decir «genial»", "El precio", "La hora"),
    ],
  ),
  "muito-formal": scene(
    "O condomínio escreve a quem pratica trombone às sete.",
    "target",
    [
      line(
        "Carta",
        "Por la presente le comunicamos que hemos recibido once quejas.",
        "Pela presente comunicamos que recebemos onze reclamações.",
        "presente|presencia|presenta",
      ),
      line(
        "Carta",
        "Le rogamos que limite sus ensayos con el trombón al horario permitido.",
        "Solicitamos que limite seus ensaios com o trombone ao horário permitido.",
        "limite|limita|limitar",
      ),
      line(
        "Carta",
        "Asimismo, el vecino del tercero solicita, si es posible, otra canción.",
        "Além disso, o vizinho do terceiro solicita, se possível, outra música.",
      ),
      line(
        "Carta",
        "Sin otro particular, reciba un cordial saludo.",
        "Sem mais, receba uma saudação cordial.",
      ),
    ],
    [
      question("¿Cuál es el motivo de la carta?", "El ruido", "Una deuda", "Una reunión"),
      question(
        "¿Qué detalle rompe la formalidad?",
        "El vecino quiere otra melodía",
        "La firma falta",
        "El saludo final",
      ),
    ],
  ),
  juridico: scene(
    "No tribunal, julga-se o furto de uma receita.",
    "target",
    [
      line(
        "Jueza",
        "Se acusa a la demandada de copiar la receta del demandante.",
        "A ré é acusada de copiar a receita do autor da ação.",
      ),
      line(
        "Abogado",
        "Dicha receta, señoría, lleva sal, agua y harina.",
        "A referida receita, excelência, leva sal, água e farinha.",
        "Dicha|Dicho|Dice",
      ),
      line("Jueza", "¿Eso no es pan?", "Isso não é pão?"),
      line(
        "Abogado",
        "Salvo que se demuestre lo contrario, sí.",
        "Salvo se for provado o contrário, sim.",
        "demuestre|demuestra|demostrar",
      ),
      line(
        "Jueza",
        "Queda absuelta por falta de originalidad.",
        "Fica absolvida por falta de originalidade.",
      ),
    ],
    [
      question(
        "¿Por qué no hay delito?",
        "La receta es algo común",
        "Faltó el demandante",
        "La receta es secreta",
      ),
      question(
        "¿Qué decide la jueza?",
        "Absolver a la acusada",
        "Aplazar el juicio",
        "Imponer una multa",
      ),
    ],
  ),
  "de-jornal": scene(
    "O redator tenta publicar o que ainda não pode afirmar.",
    "target",
    [
      line(
        "Redactora",
        "El ministro habría renunciado anoche, según dos fuentes.",
        "O ministro teria renunciado ontem à noite, segundo duas fontes.",
        "habría|había|hubiera",
      ),
      line("Editor", "¿Fuentes fiables?", "Fontes confiáveis?"),
      line("Redactora", "Su chófer y su barbero.", "O motorista e o barbeiro dele."),
      line(
        "Editor",
        "Entonces pon «fuentes cercanas». ¿Y él qué dice?",
        "Então ponha “fontes próximas”. E ele, o que diz?",
      ),
      line(
        "Redactora",
        "Que no hará declaraciones hasta la rueda de prensa.",
        "Que não vai dar declarações até a coletiva.",
        "hará|haga|hizo",
      ),
      line("Editor", "O sea, que sí.", "Ou seja, que sim."),
    ],
    [
      question(
        "¿Por qué usa el condicional?",
        "La noticia no está confirmada",
        "El ministro es amable",
        "Es una orden",
      ),
      question(
        "¿Qué interpreta el editor del silencio?",
        "Una confirmación",
        "Un error",
        "Una amenaza",
      ),
    ],
  ),
};
