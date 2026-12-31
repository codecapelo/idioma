import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes12: Scenes = {
  "rio-da-prata": scene(
    "Mate, chuva e futebol numa cozinha de Montevidéu.",
    "target",
    [
      line(
        "Nacho",
        "Che, vení, que se enfría el mate.",
        "Ei, vem, que o mate esfria.",
        "vení|venid|vienes",
      ),
      line("Clara", "¿Vos lo tomás sin azúcar?", "Você toma sem açúcar?", "tomás|tomáis|toman"),
      line(
        "Nacho",
        "Con azúcar es otra cosa. Es té con culpa.",
        "Com açúcar é outra coisa. É chá com culpa.",
      ),
      line(
        "Clara",
        "Me da bronca que tengas razón. ¿Y tu viejo?",
        "Me dá raiva que você tenha razão. E o seu pai?",
      ),
      line(
        "Nacho",
        "Laburando. Dijo que si pierde el partido no vuelve.",
        "Trabalhando. Disse que se perder o jogo não volta.",
      ),
    ],
    [
      question(
        "¿Qué opina Nacho del mate dulce?",
        "Que no es mate de verdad",
        "Que es mejor",
        "Que engorda",
      ),
      question("¿Qué significa aquí «tu viejo»?", "Tu padre", "Tu mate", "Tu vecino"),
    ],
  ),
  mexico: scene(
    'O taxista promete chegar "ahorita".',
    "target",
    [
      line("Pasajera", "¿Falta mucho?", "Falta muito?"),
      line("Taxista", "Ahorita llegamos, güerita.", "Já já chegamos, moça."),
      line(
        "Pasajera",
        "Me lo dijo hace cuarenta minutos.",
        "O senhor me disse isso há quarenta minutos.",
        "hace|hay|ahí",
      ),
      line(
        "Taxista",
        "Es que ahorita puede ser luego, y luego puede ser nunca.",
        "É que “ahorita” pode ser depois, e “depois” pode ser nunca.",
      ),
      line("Pasajera", "¿Mande?", "Como?", "Mande|Manda|Mandar"),
      line(
        "Taxista",
        "¡Órale! Ya habla usted como de aquí.",
        "Opa! A senhora já fala como gente daqui.",
      ),
    ],
    [
      question(
        "¿Qué aprende la pasajera?",
        "Que «ahorita» no es una hora exacta",
        "Que el taxi es caro",
        "Que hay tráfico",
      ),
      question(
        "¿Por qué celebra el taxista?",
        "Ella usó una expresión local",
        "Llegaron",
        "Le dio propina",
      ),
    ],
  ),
  "andes-e-caribe": scene(
    'Uma mãe colombiana trata o filho por "usted".',
    "target",
    [
      line("Madre", "¿Usted ya comió, mi amor?", "Você já comeu, meu amor?", "comió|comiste|come"),
      line(
        "Amigo",
        "¿Por qué te habla de usted? ¿Está brava?",
        "Por que ela te chama de “usted”? Está zangada?",
      ),
      line(
        "Hijo",
        "No, es cariño. Preocúpate cuando me diga el nombre completo.",
        "Não, é carinho. Preocupe-se quando ela disser meu nome completo.",
        "diga|dice|decir",
      ),
      line("Madre", "¿Les provoca un tinto?", "Vocês aceitam um cafezinho?"),
      line("Amigo", "¿Vino, a las nueve de la mañana?", "Vinho, às nove da manhã?"),
      line(
        "Hijo",
        "Café. Tómate esa vaina y no preguntes más.",
        "Café. Toma esse negócio e não pergunte mais nada.",
      ),
    ],
    [
      question("¿Qué indica el «usted» de la madre?", "Afecto", "Distancia", "Enfado"),
      question(
        "¿Qué entendió mal el amigo?",
        "La palabra «tinto»",
        "El nombre completo",
        "La hora",
      ),
    ],
  ),
  espanha: scene(
    "Num bar de Sevilha, a mesa é pequena e o grupo, grande.",
    "target",
    [
      line(
        "Camarero",
        "Sentaos donde queráis, que ya os atiendo.",
        "Sentem-se onde quiserem, que já atendo vocês.",
        "Sentaos|Sentarse|Sentáis",
      ),
      line(
        "Bea",
        "¿Nos pones unas cañas y algo de picar?",
        "Traz uns chopes e alguma coisa para beliscar?",
        "cañas|canas|cenas",
      ),
      line(
        "Camarero",
        "Marchando. ¿Quedáis para ver el partido?",
        "É para já. Vocês marcaram de ver o jogo?",
      ),
      line("Bea", "Hemos quedado con doce más.", "Marcamos com mais doze."),
      line(
        "Camarero",
        "Vale. Callad un momento, que lloro y vuelvo.",
        "Tá bom. Calem um momento, que eu choro e volto.",
      ),
    ],
    [
      question(
        "¿Por qué se agobia el camarero?",
        "Vienen doce personas más",
        "No hay cerveza",
        "Empieza el partido",
      ),
      question("¿Qué piden primero?", "Cerveza y algo ligero", "Una cena completa", "La cuenta"),
    ],
  ),
  filosofia: scene(
    "Dois porteiros noturnos discutem o destino.",
    "target",
    [
      line(
        "Ramón",
        "¿Tú crees en el destino o en el azar?",
        "Você acredita no destino ou no acaso?",
        "el|lo|la",
      ),
      line(
        "Tomás",
        "Creo en el turno de noche. Lo demás son teorías.",
        "Acredito no turno da noite. O resto são teorias.",
        "Lo|El|La",
      ),
      line(
        "Ramón",
        "Piensa: si no hubieras perdido aquel tren, no estarías aquí.",
        "Pense: se você não tivesse perdido aquele trem, não estaria aqui.",
      ),
      line(
        "Tomás",
        "Todo cuanto soy se lo debo a un despertador roto.",
        "Tudo quanto sou devo a um despertador quebrado.",
      ),
      line("Ramón", "Eso es filosofía.", "Isso é filosofia."),
      line("Tomás", "Eso es mala relojería.", "Isso é má relojoaria."),
    ],
    [
      question(
        "¿Cómo responde Tomás a las grandes preguntas?",
        "Llevándolas a lo cotidiano",
        "Con citas de filósofos",
        "Negándose a hablar",
      ),
      question("¿Qué cambió su vida?", "Un reloj que no sonó", "Un viaje en tren", "Una clase"),
    ],
  ),
  etica: scene(
    "Um carro autônomo e uma pergunta sem resposta.",
    "target",
    [
      line(
        "Ingeniera",
        "Si el coche no puede frenar, ¿a quién protege: al que va dentro o al que cruza?",
        "Se o carro não consegue frear, quem ele protege: quem está dentro ou quem atravessa?",
        "cruza|cruce|cruzar",
      ),
      line(
        "Abogado",
        "No todo lo legal es justo, y aquí ni siquiera hay ley.",
        "Nem tudo o que é legal é justo, e aqui nem sequer há lei.",
      ),
      line(
        "Ingeniera",
        "Alguien tiene que decidirlo, y firmarlo a sabiendas de lo que firma.",
        "Alguém tem que decidir isso, e assinar sabendo o que assina.",
        "sabiendas|sabiendo|sabidas",
      ),
      line("Abogado", "¿Tú lo firmarías?", "Você assinaria?"),
      line("Ingeniera", "Yo voy en bicicleta.", "Eu ando de bicicleta."),
    ],
    [
      question(
        "¿Cuál es el dilema?",
        "A quién salvar en un accidente inevitable",
        "Cuánto cuesta el coche",
        "Quién conduce",
      ),
      question(
        "¿Qué hace la ingeniera al final?",
        "Esquivar la respuesta",
        "Firmar",
        "Culpar al abogado",
      ),
    ],
  ),
  "ciencia-a-fundo": scene(
    "O resultado era bom demais, e o colega desconfia.",
    "target",
    [
      line(
        "Irene",
        "El fármaco funciona en el cien por cien de los casos.",
        "O fármaco funciona em cem por cento dos casos.",
      ),
      line(
        "Hugo",
        "Ni siquiera la aspirina hace eso. ¿Cuántos casos son?",
        "Nem sequer a aspirina faz isso. São quantos casos?",
        "siquiera|quiera|aunque",
      ),
      line("Irene", "Cuatro.", "Quatro."),
      line(
        "Hugo",
        "No cabe descartar que sea suerte. ¿Eran todos jóvenes y sanos?",
        "Não se pode descartar que seja sorte. Eram todos jovens e saudáveis?",
        "descartar|descarta|descartado",
      ),
      line("Irene", "Eran mis primos.", "Eram meus primos."),
      line(
        "Hugo",
        "Ahí tienes el sesgo, y va a venir a cenar en Navidad.",
        "Aí está o viés, e ele vem jantar no Natal.",
      ),
    ],
    [
      question(
        "¿Qué falla en el estudio?",
        "La muestra es pequeña y sesgada",
        "El fármaco es caro",
        "Faltan los datos",
      ),
      question(
        "¿Quién es «el sesgo» de la última frase?",
        "Los propios familiares",
        "El fármaco",
        "Hugo",
      ),
    ],
  ),
  direitos: scene(
    "Uma aldeia processa a empresa que comprou o rio.",
    "target",
    [
      line(
        "Abogada",
        "Se amparan en un vacío legal: la ley protege el agua, pero no dice de quién es el cauce.",
        "Eles se apoiam numa brecha da lei: a lei protege a água, mas não diz de quem é o leito.",
        "vacío|vaso|vicio",
      ),
      line("Alcalde", "¿Y qué podemos hacer?", "E o que podemos fazer?"),
      line(
        "Abogada",
        "Demostrar que la medida vulnera un derecho básico: beber.",
        "Demonstrar que a medida viola um direito básico: beber.",
        "vulnera|vulnerar|vulneran",
      ),
      line("Alcalde", "¿Y mientras tanto?", "E enquanto isso?"),
      line(
        "Abogada",
        "Mientras tanto, llene usted los cubos, so pena de ganar el juicio con sed.",
        "Enquanto isso, encha os baldes, sob pena de ganhar o processo com sede.",
      ),
    ],
    [
      question(
        "¿En qué se apoya la empresa?",
        "En algo que la ley no aclara",
        "En una sentencia",
        "En el alcalde",
      ),
      question(
        "¿Qué teme la abogada?",
        "Que la justicia llegue tarde",
        "Que pierdan los cubos",
        "Que llueva",
      ),
    ],
  ),
  "resumir-fontes": scene(
    "Dois jornais contam a mesma manifestação.",
    "target",
    [
      line(
        "Clara",
        "Un periódico habla de cien mil personas, mientras que el otro cuenta doce mil.",
        "Um jornal fala em cem mil pessoas, enquanto o outro conta doze mil.",
        "mientras|durante|cuando",
      ),
      line("Hugo", "¿En qué coinciden?", "Em que coincidem?"),
      line(
        "Clara",
        "En que llovía. Y ambos citan al mismo señor con paraguas.",
        "Em que chovia. E ambos citam o mesmo senhor de guarda-chuva.",
        "ambos|entrambas|dos",
      ),
      line(
        "Hugo",
        "Entonces escribe: «Bajo la lluvia, una multitud cuyo tamaño depende de quién la mire».",
        "Então escreva: “Sob a chuva, uma multidão cujo tamanho depende de quem olha”.",
      ),
      line(
        "Clara",
        "Eso no es un resumen, es una venganza.",
        "Isso não é um resumo, é uma vingança.",
      ),
    ],
    [
      question(
        "¿En qué difieren las fuentes?",
        "En el número de asistentes",
        "En el clima",
        "En el lugar",
      ),
      question(
        "¿Qué critica la frase de Hugo?",
        "La parcialidad de los periódicos",
        "La lluvia",
        "Al señor del paraguas",
      ),
    ],
  ),
  reformular: scene(
    "Um médico explica duas vezes a mesma coisa.",
    "target",
    [
      line(
        "Médico",
        "Presenta usted una cefalea tensional de etiología multifactorial.",
        "O senhor apresenta uma cefaleia tensional de etiologia multifatorial.",
      ),
      line("Paciente", "Dicho en cristiano…", "Falando claro…", "cristiano|español|breve"),
      line(
        "Médico",
        "Le duele la cabeza, y no hay una sola causa.",
        "O senhor está com dor de cabeça, e não há uma causa só.",
      ),
      line("Paciente", "Eso ya lo sabía al entrar.", "Isso eu já sabia quando entrei."),
      line(
        "Médico",
        "Lo que vengo a decir es que descanse.",
        "O que quero dizer, no fundo, é que descanse.",
        "descanse|descansa|descansar",
      ),
      line(
        "Paciente",
        "Ve, eso mi mujer me lo dice gratis.",
        "Está vendo, isso a minha mulher me diz de graça.",
      ),
    ],
    [
      question(
        "¿Qué problema de comunicación hay?",
        "El lenguaje técnico no aclara nada",
        "El paciente no oye",
        "Hablan idiomas distintos",
      ),
      question(
        "¿Qué quiere decir el paciente al final?",
        "Que la consulta aportó poco",
        "Que su mujer es médica",
        "Que no pagará",
      ),
    ],
  ),
  interprete: scene(
    "A intérprete suaviza o que dois empresários gritam.",
    "target",
    [
      line(
        "Empresario",
        "¡Dígale que su oferta es ridícula!",
        "Diga a ele que a oferta dele é ridícula!",
      ),
      line(
        "Intérprete",
        "Dice que la oferta admite mejoras.",
        "Ele diz que a oferta admite melhorias.",
        "admite|admita|admitir",
      ),
      line("Socio", "¡Pues que se vaya al infierno!", "Pois que vá para o inferno!"),
      line(
        "Intérprete",
        "Pregunta que si le vendría bien una pausa.",
        "Ele pergunta se uma pausa lhe cairia bem.",
        "vendría|viene|vino",
      ),
      line("Empresario", "Qué hombre tan educado. Acepto.", "Que homem educado. Aceito."),
    ],
    [
      question(
        "¿Qué hace la intérprete?",
        "Traduce la intención conveniente, no las palabras",
        "Traduce literalmente",
        "Se niega a traducir",
      ),
      question(
        "¿Qué consigue?",
        "Que la negociación siga",
        "Que la despidan",
        "Que se insulten más",
      ),
    ],
  ),
  editar: scene(
    "Uma revisora devolve a carta de amor cheia de riscos vermelhos.",
    "target",
    [
      line("Autor", "¿Qué tal la carta?", "O que achou da carta?"),
      line(
        "Editora",
        "Sobran catorce adjetivos y falta el nombre de ella.",
        "Sobram catorze adjetivos e falta o nome dela.",
        "Sobran|Sobra|Faltaban",
      ),
      line("Autor", "Se me coló la emoción.", "A emoção me escapou.", "coló|cola|colé"),
      line(
        "Editora",
        "Tacha «inconmensurable». Y aquí pones «te quiero» tres veces.",
        "Risque “incomensurável”. E aqui você põe “te amo” três vezes.",
      ),
      line("Autor", "¿Es redundante?", "É redundante?"),
      line("Editora", "No. Eso déjalo.", "Não. Isso deixe."),
    ],
    [
      question(
        "¿Qué error grave tenía la carta?",
        "No decía a quién iba",
        "Era muy corta",
        "Estaba en verso",
      ),
      question(
        "¿Qué decide conservar la editora?",
        "La repetición de «te quiero»",
        "Los adjetivos",
        "La palabra «inconmensurable»",
      ),
    ],
  ),
  estilo: scene(
    "Uma jovem escritora pede conselho ao mestre.",
    "target",
    [
      line("Joven", "¿Cómo encuentro mi estilo?", "Como encontro meu estilo?"),
      line(
        "Maestro",
        "Quitando. Lo bueno, si breve…",
        "Tirando. O que é bom, se breve…",
        "breve|largo|bueno",
      ),
      line(
        "Joven",
        "Dos veces bueno. ¿Y si me quedo sin nada?",
        "Duas vezes bom. E se eu ficar sem nada?",
      ),
      line(
        "Maestro",
        "Entonces no había nada. Lea en voz alta, para que fluya, y corte donde se aburra usted misma.",
        "Então não havia nada. Leia em voz alta, para que flua, e corte onde você mesma se entediar.",
        "fluya|fluye|fluir",
      ),
      line("Joven", "¿Algo más?", "Mais alguma coisa?"),
      line("Maestro", "No.", "Não."),
    ],
    [
      question(
        "¿Qué consejo da el maestro?",
        "Eliminar lo que sobra",
        "Escribir más cada día",
        "Imitar a otros",
      ),
      question(
        "¿Por qué es significativa la última palabra?",
        "Aplica su propio consejo",
        "Está enfadado",
        "No la escuchó",
      ),
    ],
  ),
  improviso: scene(
    "Chamado ao palco sem aviso, Diego fala.",
    "target",
    [
      line("Presentadora", "¡Y ahora, unas palabras de Diego!", "E agora, umas palavras do Diego!"),
      line(
        "Diego",
        "Eh… bueno… a ver… a bote pronto, diría que estoy muy sorprendido.",
        "É… bom… vamos ver… assim de cara, eu diria que estou muito surpreso.",
        "pronto|tarde|lento",
      ),
      line("Público", "¡Más alto!", "Mais alto!"),
      line(
        "Diego",
        "Me he quedado en blanco, y resulta que se está muy bien aquí. Hacía años que no pensaba en nada.",
        "Me deu um branco, e acontece que é muito bom aqui. Fazia anos que eu não pensava em nada.",
        "blanco|negro|nada",
      ),
      line(
        "Narrador",
        "Fue el discurso más aplaudido de la noche.",
        "Foi o discurso mais aplaudido da noite.",
      ),
    ],
    [
      question(
        "¿Cómo sale Diego del apuro?",
        "Convierte el vacío en tema",
        "Lee un papel",
        "Se marcha",
      ),
      question("¿Por qué gustó?", "Por su sinceridad", "Por ser largo", "Por sus datos"),
    ],
  ),
  carta: scene(
    "Uma carta encontrada dentro de um livro usado.",
    "target",
    [
      line(
        "Carta",
        "Querida Inés: no sabes cuánto me alegro de que el libro te encuentre.",
        "Querida Inés: você não sabe como fico feliz que o livro te encontre.",
        "cuánto|cuándo|tanto",
      ),
      line(
        "Carta",
        "Ojalá estuvieras aquí para reírte de mis notas en los márgenes.",
        "Quem dera você estivesse aqui para rir das minhas notas nas margens.",
        "estuvieras|estás|estabas",
      ),
      line(
        "Carta",
        "Hay ausencias que lo llenan todo. La tuya, además, desordena la cocina.",
        "Há ausências que preenchem tudo. A sua, além disso, bagunça a cozinha.",
      ),
      line(
        "Carta",
        "Te añoro más de lo que confieso, y ya ves que confieso bastante.",
        "Sinto mais saudade de você do que confesso, e veja que confesso bastante.",
      ),
    ],
    [
      question(
        "¿Qué mezcla el tono de la carta?",
        "Nostalgia y humor",
        "Rabia y celos",
        "Frialdad y prisa",
      ),
      question(
        "¿Qué sabemos de Inés?",
        "Que está lejos",
        "Que escribió la carta",
        "Que vendió el libro",
      ),
    ],
  ),
  despedida: scene(
    "Última aula, última página, e ninguém se levanta.",
    "target",
    [
      line(
        "Profesora",
        "Esto no es un adiós, es un hasta luego.",
        "Isto não é um adeus, é um até logo.",
        "hasta|hacia|desde",
      ),
      line("Alumno", "Eso lo dicen todos los adioses.", "Isso todos os adeuses dizem."),
      line(
        "Profesora",
        "Cierto. Entonces, que les vaya bonito y que se equivoquen mucho.",
        "É verdade. Então, que tudo corra bem com vocês e que errem muito.",
        "vaya|va|fuera",
      ),
      line("Alumna", "¿Que nos equivoquemos?", "Que a gente erre?"),
      line(
        "Profesora",
        "Quien no se equivoca en otra lengua es que no ha dicho nada interesante.",
        "Quem não erra em outra língua é porque não disse nada interessante.",
      ),
    ],
    [
      question(
        "¿Qué desea la profesora?",
        "Que se atrevan a hablar",
        "Que estudien gramática",
        "Que no vuelvan",
      ),
      question(
        "¿Qué valor da al error?",
        "Es señal de que uno se arriesga",
        "Es un fracaso",
        "Es una falta de respeto",
      ),
    ],
  ),
};
