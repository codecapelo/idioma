import { line, question, scene, type Scenes } from "../../write.ts";

export const mercadoScenes: Scenes = {
  "fin-bolsa": scene(
    "Um tio pede dica de ação no churrasco.",
    "pt",
    [
      line(
        "Tío",
        "Las acciones subieron un cinco por ciento. ¿Compro?",
        "As ações subiram cinco por cento. Compro?",
        "subieron|subí|subió",
      ),
      line("Ana", "¿Para cuándo necesitas el dinero?", "Para quando você precisa do dinheiro?"),
      line("Tío", "Para diciembre.", "Para dezembro."),
      line(
        "Ana",
        "Entonces no. En la bolsa se invierte a largo plazo.",
        "Então não. Na bolsa se investe a longo prazo.",
        "largo|largos|lento",
      ),
      line("Tío", "¿Y diciembre no es largo?", "E dezembro não é longo?"),
    ],
    [
      question(
        "Para quando o tio precisa do dinheiro?",
        "Dezembro",
        "Daqui a dez anos",
        "Não disse",
      ),
      question("O que Ana recomenda?", "Não comprar", "Comprar já", "Vender tudo"),
    ],
  ),
  "fin-renda-fixa": scene(
    "Um casal conservador compara opções.",
    "pt",
    [
      line(
        "Asesora",
        "Este bono vence en cinco años y paga intereses cada semestre.",
        "Este título vence em cinco anos e paga juros a cada semestre.",
        "vence|venzo|vencen",
      ),
      line("Pablo", "¿Es arriesgado?", "É arriscado?"),
      line(
        "Asesora",
        "Menos que las acciones, pero también gana menos.",
        "Menos que as ações, mas também rende menos.",
        "que|de|como",
      ),
      line("Lucía", "Me gusta. Yo quiero dormir tranquila.", "Gostei. Eu quero dormir tranquila."),
    ],
    [
      question("Quando o título paga juros?", "A cada semestre", "Todo mês", "Só no final"),
      question("Por que Lucía gosta?", "Tem menos risco", "Rende mais", "Vence logo"),
    ],
  ),
  "fin-risco": scene(
    "A carteira inteira numa empresa só.",
    "pt",
    [
      line(
        "Asesor",
        "Tiene todo su dinero en una sola empresa. Conviene diversificar.",
        "O senhor tem todo o dinheiro numa só empresa. Convém diversificar.",
        "diversificar|diversifica|diversos",
      ),
      line("Cliente", "Pero es la empresa de mi hermano.", "Mas é a empresa do meu irmão."),
      line(
        "Asesor",
        "Más razón. No invierta lo que no puede perder.",
        "Mais um motivo. Não invista o que não pode perder.",
        "invierta|invierte|invertir",
      ),
      line("Cliente", "¿El dinero o el hermano?", "O dinheiro ou o irmão?"),
    ],
    [
      question(
        "Qual é o problema da carteira?",
        "Está toda num só lugar",
        "É pequena demais",
        "Está em dólar",
      ),
      question("O que o cliente teme?", "Perder também o irmão", "Pagar imposto", "Ganhar pouco"),
    ],
  ),
  "fin-cliente": scene(
    "Primeira conversa com uma cliente nova.",
    "pt",
    [
      line(
        "Asesora",
        "¿Cuánto piensa invertir por mes?",
        "Quanto a senhora pensa em investir por mês?",
        "piensa|pienso|piensan",
      ),
      line("Cliente", "Quinientos. ¿Cuánto cobra el fondo?", "Quinhentos. Quanto o fundo cobra?"),
      line(
        "Asesora",
        "Una comisión anual del uno por ciento.",
        "Uma taxa anual de um por cento.",
        "comisión|misión|decisión",
      ),
      line("Cliente", "¿Gane o pierda?", "Ganhando ou perdendo?"),
      line(
        "Asesora",
        "Gane o pierda. Prefiero decírselo hoy.",
        "Ganhando ou perdendo. Prefiro lhe dizer isso hoje.",
      ),
    ],
    [
      question(
        "Quanto o fundo cobra?",
        "Um por cento ao ano",
        "Quinhentos por mês",
        "Nada se perder",
      ),
      question(
        "Como a assessora se comporta?",
        "Com transparência",
        "Escondendo a taxa",
        "Com pressa",
      ),
    ],
  ),
  "fin-noticias": scene(
    "O rádio dá as notícias antes da abertura.",
    "pt",
    [
      line(
        "Locutor",
        "El dólar alcanzó ayer un nuevo máximo.",
        "O dólar atingiu ontem uma nova máxima.",
        "alcanzó|alcancé|alcanza",
      ),
      line("Diego", "¡Y yo viajo mañana!", "E eu viajo amanhã!"),
      line(
        "Locutor",
        "El índice cayó tres puntos.",
        "O índice caiu três pontos.",
        "cayó|caí|calló",
      ),
      line("Ana", "¿No compraste dólares en enero?", "Você não comprou dólares em janeiro?"),
      line("Diego", "Pensé que iban a bajar.", "Achei que iam cair."),
    ],
    [
      question(
        "Por que a notícia é ruim para Diego?",
        "Vai viajar com o dólar caro",
        "Perdeu ações",
        "O voo foi cancelado",
      ),
      question(
        "O que ele esperava em janeiro?",
        "Que o dólar caísse",
        "Que o dólar subisse",
        "Que a bolsa subisse",
      ),
    ],
  ),
  "fin-inflacao": scene(
    "Avô e neta, no mercado, falam de juros.",
    "pt",
    [
      line(
        "Nieta",
        "Abuelo, ¿por qué subió la tasa el banco central?",
        "Vô, por que o banco central subiu a taxa?",
        "subió|subí|suba",
      ),
      line("Abuelo", "Para que los precios suban menos.", "Para que os preços subam menos."),
      line("Nieta", "¿Y funciona?", "E funciona?"),
      line(
        "Abuelo",
        "Poco a poco. La inflación ya está por debajo de la meta.",
        "Aos poucos. A inflação já está abaixo da meta.",
        "debajo|abajo|bajo",
      ),
      line("Nieta", "Pues el chocolate no se ha enterado.", "Pois o chocolate não ficou sabendo."),
    ],
    [
      question(
        "Para que serve subir a taxa?",
        "Conter os preços",
        "Baixar os salários",
        "Vender chocolate",
      ),
      question(
        "O que a neta observa?",
        "O chocolate continua caro",
        "O chocolate barateou",
        "A loja fechou",
      ),
    ],
  ),
  "fin-balanco": scene(
    "A diretora lê o balanço do trimestre.",
    "pt",
    [
      line(
        "Directora",
        "Los ingresos crecieron este trimestre.",
        "As receitas cresceram neste trimestre.",
        "crecieron|crecí|creció",
      ),
      line("Socio", "¿Y el beneficio neto?", "E o lucro líquido?"),
      line(
        "Directora",
        "Fue menor que el año pasado.",
        "Foi menor que no ano passado.",
        "menor|menos|mínimo",
      ),
      line("Socio", "¿Vendemos más y ganamos menos?", "Vendemos mais e ganhamos menos?"),
      line("Directora", "Los gastos crecieron más rápido.", "As despesas cresceram mais rápido."),
    ],
    [
      question("O que aconteceu com o lucro?", "Caiu", "Subiu", "Ficou igual"),
      question(
        "Por quê?",
        "Os gastos subiram mais que as vendas",
        "Venderam menos",
        "Perderam clientes",
      ),
    ],
  ),
  "fin-negociar": scene(
    "Falta uma cláusula para fechar o contrato.",
    "pt",
    [
      line(
        "Compradora",
        "Podemos cerrar el trato hoy.",
        "Podemos fechar o negócio hoje.",
        "trato|trata|plato",
      ),
      line(
        "Vendedor",
        "El precio no incluye impuestos.",
        "O preço não inclui impostos.",
        "incluye|incluyo|incluyen",
      ),
      line("Compradora", "¿Está dispuesto a negociar?", "O senhor está disposto a negociar?"),
      line(
        "Vendedor",
        "Un poco. Pero antes lea la última cláusula.",
        "Um pouco. Mas antes leia a última cláusula.",
      ),
      line(
        "Compradora",
        "¿Por qué está en letra tan pequeña?",
        "Por que está em letra tão pequena?",
      ),
    ],
    [
      question("O que falta no preço?", "Os impostos", "O transporte", "O desconto"),
      question(
        "Por que a compradora desconfia?",
        "A cláusula está em letra miúda",
        "O preço é baixo",
        "O vendedor sumiu",
      ),
    ],
  ),
  "fin-valor": scene(
    "Dois analistas avaliam uma padaria centenária.",
    "target",
    [
      line(
        "Marta",
        "Vale ocho veces su beneficio. Está barata.",
        "Vale oito vezes o lucro. Está barata.",
        "veces|vez|tiempos",
      ),
      line(
        "Hugo",
        "Está barata porque la mitad de las ventas depende de un solo hotel.",
        "Está barata porque metade das vendas depende de um único hotel.",
        "de|en|a",
      ),
      line(
        "Marta",
        "El flujo de caja sigue siendo positivo desde hace cien años.",
        "O fluxo de caixa continua sendo positivo há cem anos.",
      ),
      line(
        "Hugo",
        "Y el dueño tiene noventa. ¿Quién hace el pan mañana?",
        "E o dono tem noventa. Quem faz o pão amanhã?",
      ),
      line("Marta", "Eso no cabe en mi hoja de cálculo.", "Isso não cabe na minha planilha."),
    ],
    [
      question(
        "¿Qué riesgos señala Hugo?",
        "Un cliente dominante y la falta de relevo",
        "Las deudas y los impuestos",
        "La calidad del pan",
      ),
      question(
        "¿Qué límite reconoce Marta?",
        "Hay factores que los números no recogen",
        "La empresa pierde dinero",
        "El múltiplo está mal",
      ),
    ],
  ),
  "fin-fusoes": scene(
    "Uma cervejaria pequena recebe uma oferta grande.",
    "target",
    [
      line(
        "Director",
        "El grupo quiere hacerse con nosotros. Pagan una prima del treinta por ciento.",
        "O grupo quer assumir o nosso controle. Pagam um prêmio de trinta por cento.",
        "con|de|en",
      ),
      line("Accionista", "¿Y las sinergias?", "E as sinergias?"),
      line("Director", "Así llaman a los despidos.", "É assim que chamam as demissões."),
      line(
        "Accionista",
        "Falta que lo apruebe el regulador.",
        "Falta o regulador aprovar.",
        "apruebe|aprueba|aprobar",
      ),
      line(
        "Director",
        "Y mi madre, que fundó la empresa y tiene el veinte por ciento.",
        "E a minha mãe, que fundou a empresa e tem vinte por cento.",
      ),
    ],
    [
      question(
        "¿Qué significa aquí «sinergias»?",
        "Recortes de personal",
        "Nuevos productos",
        "Más sueldo",
      ),
      question(
        "¿Qué obstáculos quedan?",
        "El regulador y la fundadora",
        "El precio y el banco",
        "Los clientes",
      ),
    ],
  ),
  "fin-credito": scene(
    "O banco adora emprestar a quem não precisa.",
    "target",
    [
      line(
        "Empresaria",
        "Necesito refinanciar. La cuota se come mis ventas.",
        "Preciso refinanciar. A parcela engole as minhas vendas.",
        "cuota|copa|cuenta",
      ),
      line("Banquero", "¿Qué aval ofrece?", "Que garantia a senhora oferece?", "aval|avión|avance"),
      line(
        "Empresaria",
        "Si tuviera un buen aval, no necesitaría refinanciar.",
        "Se eu tivesse uma boa garantia, não precisaria refinanciar.",
      ),
      line(
        "Banquero",
        "Es que la mora ha subido por tercer mes consecutivo.",
        "É que a inadimplência subiu pelo terceiro mês consecutivo.",
      ),
      line(
        "Empresaria",
        "Déjeme adivinar: entre los que no pudieron refinanciar.",
        "Deixe eu adivinhar: entre os que não conseguiram refinanciar.",
      ),
    ],
    [
      question(
        "¿Qué paradoja señala la empresaria?",
        "El banco presta a quien no lo necesita",
        "El banco no tiene dinero",
        "La cuota es muy baja",
      ),
      question(
        "¿Qué le preocupa al banquero?",
        "Que aumenten los impagos",
        "Que ella cambie de banco",
        "Que baje el interés",
      ),
    ],
  ),
  "fin-cambio": scene(
    "Uma exportadora de flores e o câmbio que não dorme.",
    "target",
    [
      line(
        "Lucía",
        "Con el peso débil, vender fuera nos conviene.",
        "Com o peso fraco, vender para fora nos convém.",
        "conviene|convengo|convienen",
      ),
      line(
        "Hugo",
        "Hasta que suba. Hay que cubrirse frente al dólar.",
        "Até ele subir. É preciso se proteger do dólar.",
        "frente|fuera|delante",
      ),
      line("Lucía", "Cubrirse cuesta.", "Proteger-se custa."),
      line(
        "Hugo",
        "Un paraguas también, y nadie lo compra cuando hace sol.",
        "Um guarda-chuva também, e ninguém compra quando faz sol.",
      ),
      line(
        "Lucía",
        "Nosotros vendemos flores. Vivimos del sol.",
        "Nós vendemos flores. Vivemos do sol.",
      ),
    ],
    [
      question(
        "¿Qué defiende Hugo?",
        "Protegerse antes de que cambie el tipo",
        "Vender dólares hoy",
        "Dejar de exportar",
      ),
      question(
        "¿A quién beneficia un peso débil?",
        "A quien exporta",
        "A quien importa",
        "A nadie",
      ),
    ],
  ),
  "fin-cenarios": scene(
    "O economista tem três cenários e nenhuma certeza.",
    "target",
    [
      line("Periodista", "¿Habrá recesión?", "Vai haver recessão?"),
      line(
        "Economista",
        "De seguir así, sí. Pero prevemos un repunte hacia fin de año.",
        "Se continuar assim, sim. Mas prevemos uma retomada por volta do fim do ano.",
        "seguir|siguiendo|siga",
      ),
      line("Periodista", "¿Con qué probabilidad?", "Com que probabilidade?"),
      line(
        "Economista",
        "Con la suficiente para que me inviten otra vez, y no tanta como para que me lo recuerden.",
        "Com a suficiente para que me convidem de novo, e não tanta a ponto de me cobrarem.",
        "inviten|invitan|invitar",
      ),
    ],
    [
      question(
        "¿Qué pronostica?",
        "Caída si nada cambia y mejora a fin de año",
        "Crecimiento inmediato",
        "Nada en absoluto",
      ),
      question(
        "¿Qué ironiza sobre su oficio?",
        "Que conviene no comprometerse",
        "Que gana poco",
        "Que nadie lo escucha",
      ),
    ],
  ),
  "fin-derivativos": scene(
    "Um fazendeiro explica derivativos melhor que o banco.",
    "target",
    [
      line(
        "Agricultor",
        "Yo vendo hoy el trigo que recogeré en agosto.",
        "Eu vendo hoje o trigo que vou colher em agosto.",
        "recogeré|recogí|recojo",
      ),
      line("Estudiante", "¿Y si en agosto vale el doble?", "E se em agosto valer o dobro?"),
      line(
        "Agricultor",
        "Pierdo una fiesta. Y si vale la mitad, salvo la finca.",
        "Perco uma festa. E se valer a metade, salvo a fazenda.",
        "finca|firma|fina",
      ),
      line("Estudiante", "En clase lo llaman cobertura.", "Na aula chamam isso de proteção."),
      line(
        "Agricultor",
        "Yo lo llamo dormir. Lo otro, lo que hacen con lo que no tienen, es apalancarse.",
        "Eu chamo de dormir. O outro, o que fazem com o que não têm, é alavancar-se.",
      ),
    ],
    [
      question(
        "¿Para qué usa los futuros el agricultor?",
        "Para asegurar un precio",
        "Para especular",
        "Para pagar menos impuestos",
      ),
      question(
        "¿Qué critica?",
        "Apostar con dinero que no se tiene",
        "Vender trigo barato",
        "Estudiar economía",
      ),
    ],
  ),
  "fin-comite": scene(
    "Comitê: a tese é boa, o preço é que não ajuda.",
    "target",
    [
      line(
        "Gestora",
        "A mi juicio, está infravalorada.",
        "A meu ver, está subavaliada.",
        "juicio|juego|gusto",
      ),
      line("Presidente", "Lleva tres años infravalorada.", "Está subavaliada há três anos."),
      line(
        "Gestora",
        "La tesis se sostiene aun con tasas altas, con una salvedad: que no llegue antes la competencia china.",
        "A tese se sustenta mesmo com taxas altas, com uma ressalva: que a concorrência chinesa não chegue antes.",
        "salvedad|salud|salida",
      ),
      line("Presidente", "Ha llegado esta mañana.", "Chegou hoje de manhã."),
      line("Gestora", "Dicho lo cual, recomiendo esperar.", "Dito isso, recomendo esperar."),
    ],
    [
      question(
        "¿Qué invalida la tesis?",
        "La llegada de un competidor",
        "La subida de tasas",
        "El voto del comité",
      ),
      question(
        "¿Cómo reacciona la gestora?",
        "Rectifica con elegancia",
        "Insiste en comprar",
        "Abandona la sala",
      ),
    ],
  ),
  "fin-regulacao": scene(
    "O regulador visita o banco sem avisar.",
    "target",
    [
      line(
        "Inspectora",
        "Velamos por la transparencia. ¿Me enseña el registro de quejas?",
        "Zelamos pela transparência. Pode me mostrar o registro de reclamações?",
        "por|para|de",
      ),
      line(
        "Director",
        "Está impecable: ninguna en dos años.",
        "Está impecável: nenhuma em dois anos.",
      ),
      line(
        "Inspectora",
        "Eso es justamente lo que me trae. A nosotros nos llegaron cuatrocientas.",
        "É justamente isso que me traz aqui. Para nós chegaram quatrocentas.",
      ),
      line(
        "Director",
        "Quizás el buzón estuviera lleno.",
        "Talvez a caixa de sugestões estivesse cheia.",
        "estuviera|está|estará",
      ),
      line(
        "Inspectora",
        "Habrá que divulgarlo. Y sancionarlo.",
        "Vai ser preciso divulgar isso. E punir.",
      ),
    ],
    [
      question(
        "¿Por qué sospecha la inspectora?",
        "El registro vacío contradice las quejas recibidas",
        "El banco cerró",
        "Falta dinero",
      ),
      question("¿Qué consecuencia anuncia?", "Una sanción pública", "Un premio", "Una fusión"),
    ],
  ),
  "fin-giria": scene(
    "Mesa de operações, véspera de feriado.",
    "target",
    [
      line(
        "Operador",
        "Compra con el rumor y vende con la noticia.",
        "Compre no boato e venda na notícia.",
        "noticia|notaria|novela",
      ),
      line("Becaria", "¿Y si el rumor es un bulo?", "E se o boato for mentira?"),
      line(
        "Operador",
        "Corre como la pólvora igual. Lo malo es ser el último en salir.",
        "Ele se espalha como fogo do mesmo jeito. O ruim é ser o último a sair.",
        "en|a|de",
      ),
      line("Becaria", "¿Y quién es el último?", "E quem é o último?"),
      line(
        "Operador",
        "El que hace esa pregunta con las acciones en la mano.",
        "Quem faz essa pergunta com as ações na mão.",
      ),
      line("Becaria", "Las vendí ayer.", "Vendi ontem."),
    ],
    [
      question(
        "¿Qué demuestra la becaria?",
        "Que ya se había adelantado",
        "Que no entiende nada",
        "Que perdió dinero",
      ),
      question(
        "¿Qué visión del mercado da el operador?",
        "Importa más el momento que la verdad",
        "Los rumores no afectan",
        "Hay que esperar siempre",
      ),
    ],
  ),
  "fin-carta": scene(
    "O gestor escreve aos cotistas depois de um ano ruim.",
    "target",
    [
      line(
        "Carta",
        "Estimados partícipes: el año pasado pecamos de optimistas.",
        "Prezados cotistas: no ano passado pecamos por otimismo.",
        "de|por|en",
      ),
      line(
        "Carta",
        "Podríamos culpar a las tasas, a la guerra o al clima. Preferimos decirlo sin rodeos: nos equivocamos.",
        "Poderíamos culpar os juros, a guerra ou o clima. Preferimos dizer sem rodeios: erramos.",
        "rodeos|ruedas|rodeado",
      ),
      line(
        "Carta",
        "Ustedes nos confiaron su dinero, no su paciencia infinita.",
        "Os senhores nos confiaram seu dinheiro, não sua paciência infinita.",
      ),
      line(
        "Carta",
        "Este año no prometemos milagros, sino disciplina, y una carta más corta.",
        "Este ano não prometemos milagres, e sim disciplina, e uma carta mais curta.",
      ),
    ],
    [
      question(
        "¿Qué distingue esta carta?",
        "Asume el error sin excusas",
        "Culpa al mercado",
        "Anuncia ganancias",
      ),
      question(
        "¿Qué compromiso adquiere el gestor?",
        "Ser disciplinado",
        "Devolver el dinero",
        "Duplicar el beneficio",
      ),
    ],
  ),
  "fin-negociacao-dura": scene(
    "Dois advogados, uma empresa e um relógio na parede.",
    "target",
    [
      line(
        "Rivas",
        "O lo toman o lo dejan. Tenemos otra oferta.",
        "Ou pegam ou largam. Temos outra oferta.",
        "dejan|deja|dejen",
      ),
      line("Soler", "¿De quién?", "De quem?"),
      line("Rivas", "No puedo decirlo.", "Não posso dizer."),
      line(
        "Soler",
        "Se está tirando un farol. Nadie compra en agosto.",
        "O senhor está blefando. Ninguém compra em agosto.",
        "farol|faro|favor",
      ),
      line("Rivas", "¿Está segura?", "Tem certeza?"),
      line(
        "Soler",
        "Segurísima: la otra oferta también es nuestra.",
        "Certíssima: a outra oferta também é nossa.",
      ),
    ],
    [
      question(
        "¿Cómo sabe Soler que no hay competencia?",
        "La segunda oferta la hizo su propio equipo",
        "Se lo dijo un espía",
        "Miró el reloj",
      ),
      question("¿Quién guardaba la mejor baza?", "Soler", "Rivas", "Ninguno"),
    ],
  ),
  "fin-parecer": scene(
    'A advogada interna responde se "pode ou não pode".',
    "target",
    [
      line("Directivo", "¿Se puede hacer, sí o no?", "Pode fazer, sim ou não?"),
      line(
        "Letrada",
        "Sin perjuicio de lo que diga un juez, cabe interpretar que sí.",
        "Sem prejuízo do que disser um juiz, cabe interpretar que sim.",
        "perjuicio|prejuicio|precio",
      ),
      line("Directivo", "¿Eso es un sí?", "Isso é um sim?"),
      line(
        "Letrada",
        "Es un sí que no conviene enmarcar. No consta que nadie lo haya intentado.",
        "É um sim que não convém emoldurar. Não consta que alguém tenha tentado.",
        "consta|costa|conste",
      ),
      line("Directivo", "¿Porque es ilegal?", "Porque é ilegal?"),
      line(
        "Letrada",
        "Porque los que preguntaron antes entendieron la respuesta.",
        "Porque os que perguntaram antes entenderam a resposta.",
      ),
    ],
    [
      question(
        "¿Qué aconseja en realidad la letrada?",
        "No hacerlo",
        "Hacerlo cuanto antes",
        "Preguntar al juez",
      ),
      question(
        "¿Cómo lo comunica?",
        "De forma indirecta y calculada",
        "Con una negativa clara",
        "Con una amenaza",
      ),
    ],
  ),
};
