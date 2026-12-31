import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes8: Scenes = {
  salario: scene(
    "Pablo ensaiou no espelho o pedido de aumento.",
    "target",
    [
      line(
        "Pablo",
        "¿Sería posible que revisáramos mi sueldo? Llevo tres años con el mismo.",
        "Seria possível revermos meu salário? Estou há três anos com o mesmo.",
        "Sería|Será|Es",
      ),
      line(
        "Jefa",
        "Este trimestre está difícil. Podría ofrecerte un título nuevo: coordinador.",
        "Este trimestre está difícil. Eu poderia te oferecer um título novo: coordenador.",
      ),
      line("Pablo", "¿Y qué coordinaría?", "E o que eu coordenaria?"),
      line(
        "Jefa",
        "Lo mismo que ahora, pero con tarjeta.",
        "O mesmo que agora, mas com cartão de visita.",
      ),
      line(
        "Pablo",
        "Preferiría que la tarjeta fuera del banco.",
        "Eu preferiria que o cartão fosse do banco.",
        "fuera|es|sea",
      ),
    ],
    [
      question(
        "¿Qué le ofrecen en vez de dinero?",
        "Un cargo que no cambia nada",
        "Más vacaciones",
        "Un bono",
      ),
      question(
        "¿Qué quiere decir Pablo al final?",
        "Que prefiere cobrar más",
        "Que quiere cambiar de banco",
        "Que acepta encantado",
      ),
    ],
  ),
  "apresentacao-de-projeto": scene(
    "O projetor falha bem na hora dos números.",
    "target",
    [
      line(
        "Ana",
        "En cuanto a los costos, como se ve en el gráfico, vamos por debajo de lo previsto.",
        "Quanto aos custos, como se vê no gráfico, estamos abaixo do previsto.",
        "cuanto|cuando|tanto",
      ),
      line("Cliente", "No se ve ningún gráfico.", "Não se vê gráfico nenhum."),
      line(
        "Ana",
        "Perfecto, imagínenlo: una línea que baja.",
        "Perfeito, imaginem: uma linha que desce.",
      ),
      line("Cliente", "¿Y las ventas?", "E as vendas?"),
      line(
        "Ana",
        "Esa línea no conviene imaginarla todavía.",
        "Essa linha não convém imaginar ainda.",
        "conviene|convenga|convienen",
      ),
    ],
    [
      question(
        "¿Qué problema técnico hay?",
        "No funciona la pantalla",
        "Falta el informe",
        "El cliente llegó tarde",
      ),
      question(
        "¿Qué deja ver la última frase?",
        "Que las ventas van mal",
        "Que las ventas subieron",
        "Que el gráfico es falso",
      ),
    ],
  ),
  desacordo: scene(
    "Duas colegas discordam sem levantar a voz.",
    "target",
    [
      line(
        "Lucía",
        "Entiendo tu punto, pero no lo comparto. Cambiar el logo ahora sería un error.",
        "Entendo seu ponto, mas não concordo. Mudar o logo agora seria um erro.",
        "comparto|parto|comparte",
      ),
      line(
        "Marta",
        "No es que el actual esté mal, sino que nadie lo recuerda.",
        "Não é que o atual esteja ruim, é que ninguém se lembra dele.",
        "sino|pero|si",
      ),
      line(
        "Lucía",
        "Hagamos una prueba con veinte clientes antes de decidir.",
        "Vamos fazer um teste com vinte clientes antes de decidir.",
      ),
      line(
        "Marta",
        "De acuerdo. Y si lo recuerdan, te invito a comer.",
        "De acordo. E se eles lembrarem, te pago o almoço.",
      ),
    ],
    [
      question(
        "¿Cómo resuelven el desacuerdo?",
        "Con una prueba",
        "Votando",
        "Preguntando al jefe",
      ),
      question(
        "¿Qué critica Marta del logo?",
        "Que pasa desapercibido",
        "Que es feo",
        "Que es caro",
      ),
    ],
  ),
  prazos: scene(
    "Sexta à noite, o cliente antecipa a entrega.",
    "target",
    [
      line(
        "Diego",
        "Lo necesitan para el lunes. Decían el jueves.",
        "Precisam disso para segunda. Tinham dito quinta.",
        "para|por|en",
      ),
      line("Ana", "¿Y qué les dijiste?", "E o que você disse a eles?"),
      line(
        "Diego",
        "Que para cuando vuelvan del fin de semana, estaría listo.",
        "Que quando voltassem do fim de semana, estaria pronto.",
        "vuelvan|vuelven|volver",
      ),
      line("Ana", "¿Y nuestro fin de semana?", "E o nosso fim de semana?"),
      line("Diego", "Ese quedó como tarea pendiente.", "Esse ficou como tarefa pendente."),
    ],
    [
      question(
        "¿Qué cambió?",
        "La fecha de entrega se adelantó",
        "El cliente canceló",
        "Hay más dinero",
      ),
      question(
        "¿Qué hizo mal Diego?",
        "Aceptó sin consultar",
        "Olvidó el pedido",
        "Discutió con el cliente",
      ),
    ],
  ),
  contrato: scene(
    "A advogada lê em voz alta a cláusula que ninguém leu.",
    "target",
    [
      line(
        "Abogada",
        "Aquí hay una cláusula según la cual usted paga las reparaciones del edificio entero.",
        "Aqui há uma cláusula segundo a qual o senhor paga os reparos do prédio inteiro.",
        "cual|que|quien",
      ),
      line(
        "Pablo",
        "Yo alquilé un piso, no el edificio.",
        "Eu aluguei um apartamento, não o prédio.",
      ),
      line(
        "Abogada",
        "Por eso conviene leer el contrato antes de firmarlo. ¿Lo firmó?",
        "Por isso convém ler o contrato antes de assiná-lo. O senhor assinou?",
        "firmarlo|firmarla|firmando",
      ),
      line(
        "Pablo",
        "Con un corazón al lado. Estaba muy contento.",
        "Com um coração do lado. Eu estava muito contente.",
      ),
    ],
    [
      question("¿Cuál fue el error de Pablo?", "Firmar sin leer", "Romper el edificio", "No pagar"),
      question(
        "¿Qué dice la cláusula?",
        "Que él paga todos los arreglos",
        "Que debe mudarse",
        "Que puede pintar",
      ),
    ],
  ),
  leis: scene(
    "Um vizinho vai à delegacia por causa de um galo.",
    "target",
    [
      line(
        "Señor",
        "Vengo a poner una denuncia. El gallo del vecino canta a las cuatro.",
        "Vim fazer uma denúncia. O galo do vizinho canta às quatro.",
        "denuncia|renuncia|anuncio",
      ),
      line("Agente", "¿Y qué ley incumple el gallo?", "E que lei o galo descumpre?"),
      line(
        "Señor",
        "La que prohíbe que se haga ruido de noche.",
        "A que proíbe que se faça barulho à noite.",
        "haga|hace|hacer",
      ),
      line("Agente", "¿Ha hablado con el dueño?", "O senhor falou com o dono?"),
      line("Señor", "Sí. Me dio la razón y dos huevos.", "Falei. Ele me deu razão e dois ovos."),
    ],
    [
      question("¿Qué le molesta al señor?", "El ruido de madrugada", "El olor", "Los huevos rotos"),
      question(
        "¿Cómo reaccionó el dueño?",
        "Fue amable, pero no resolvió nada",
        "Se enfadó",
        "Vendió el gallo",
      ),
    ],
  ),
  eleicoes: scene(
    "No almoço de família, a regra é não falar de política.",
    "target",
    [
      line(
        "Tío",
        "Gane quien gane, nada va a cambiar.",
        "Ganhe quem ganhar, nada vai mudar.",
        "Gane|Gana|Ganará",
      ),
      line(
        "Lucía",
        "Eso dijiste hace cuatro años y subió el pan.",
        "Você disse isso há quatro anos e o pão subiu.",
      ),
      line(
        "Tío",
        "El pan sube siempre. Yo voto por el que hable menos.",
        "O pão sempre sobe. Eu voto em quem falar menos.",
        "por|en|con",
      ),
      line(
        "Abuela",
        "Entonces, por favor, sigue su ejemplo y pásame la sal.",
        "Então, por favor, siga o exemplo dele e me passe o sal.",
      ),
    ],
    [
      question(
        "¿Qué cree el tío?",
        "Que las elecciones no cambian nada",
        "Que hay que votar siempre",
        "Que bajará el pan",
      ),
      question("¿Qué le pide la abuela en realidad?", "Que se calle", "Que vote", "Que cocine"),
    ],
  ),
  impostos: scene(
    "O contador abre a pasta e fecha os olhos.",
    "target",
    [
      line("Contador", "¿Guardó las facturas del año?", "A senhora guardou as notas do ano?"),
      line(
        "Ana",
        "Todas. En esta caja, con las fotos y una receta de mi abuela.",
        "Todas. Nesta caixa, com as fotos e uma receita da minha avó.",
      ),
      line(
        "Contador",
        "La declaración ha de presentarse mañana.",
        "A declaração deve ser entregue amanhã.",
        "de|que|a",
      ),
      line("Ana", "¿Y me saldrá a pagar o a devolver?", "E vou ter que pagar ou vou receber?"),
      line(
        "Contador",
        "Con tal de no ver otra caja así, le hago un descuento.",
        "Contanto que eu não veja outra caixa assim, dou um desconto.",
        "tal|tan|tanto",
      ),
    ],
    [
      question(
        "¿Cuál es el problema con los papeles?",
        "Están desordenados",
        "Son falsos",
        "Faltan muchos",
      ),
      question(
        "¿Por qué tiene prisa el contador?",
        "El plazo vence al día siguiente",
        "Se va de viaje",
        "Ana no paga",
      ),
    ],
  ),
  sono: scene(
    "Três da manhã, dois insones se encontram na cozinha.",
    "target",
    [
      line(
        "Pablo",
        "Por mucho que lo intente, no me duermo.",
        "Por mais que eu tente, não durmo.",
        "intente|intento|intentar",
      ),
      line("Lucía", "¿Has apagado el celular?", "Você desligou o celular?"),
      line(
        "Pablo",
        "Lo uso para leer consejos sobre cómo dormir.",
        "Uso para ler conselhos sobre como dormir.",
      ),
      line(
        "Lucía",
        "Yo tuve una pesadilla: era lunes y no encontraba los zapatos.",
        "Eu tive um pesadelo: era segunda e eu não encontrava os sapatos.",
        "encontraba|encontré|encuentro",
      ),
      line("Pablo", "Es lunes.", "Hoje é segunda."),
    ],
    [
      question(
        "¿Qué contradicción hay en lo que hace Pablo?",
        "Usa la pantalla que no lo deja dormir",
        "Toma café para dormir",
        "Duerme de día",
      ),
      question(
        "¿Por qué asusta la última frase?",
        "El sueño es, en parte, real",
        "Perdieron el trabajo",
        "Es de día",
      ),
    ],
  ),
  ansiedade: scene(
    "Antes da palestra, um colega dá conselhos de respiração.",
    "target",
    [
      line(
        "Diego",
        "Me da miedo hablar en público. Me agobian las miradas.",
        "Tenho medo de falar em público. Os olhares me sufocam.",
        "da|dan|doy",
      ),
      line("Ana", "Respira hondo y cuenta hasta diez.", "Respire fundo e conte até dez."),
      line(
        "Diego",
        "Uno, dos… ¿y si me olvido de lo que sigue?",
        "Um, dois… e se eu esquecer o que vem depois?",
        "sigue|sigo|siguen",
      ),
      line("Ana", "Tres.", "Três."),
    ],
    [
      question("¿Qué teme Diego?", "Quedarse sin palabras", "Llegar tarde", "Que no vaya nadie"),
      question(
        "¿Por qué es graciosa la respuesta de Ana?",
        "Contesta a los números, no a su miedo",
        "Está enfadada",
        "Se equivoca al contar",
      ),
    ],
  ),
  vicios: scene(
    "No grupo de apoio de quem larga o celular.",
    "target",
    [
      line(
        "Marta",
        "Llevo doce días sin mirar las redes.",
        "Estou há doze dias sem olhar as redes.",
        "sin|con|no",
      ),
      line("Todos", "¡Muy bien, Marta!", "Muito bem, Marta!"),
      line(
        "Marta",
        "Cuesta más dejarlo que empezar. Ayer me sorprendí deslizando el dedo por un libro.",
        "Custa mais largar do que começar. Ontem me peguei deslizando o dedo num livro.",
        "empezar|empiezo|empezando",
      ),
      line("Coordinador", "Es normal. ¿Alguna recaída?", "É normal. Alguma recaída?"),
      line(
        "Marta",
        "Quise subir una foto de este momento.",
        "Eu quis postar uma foto deste momento.",
      ),
    ],
    [
      question("¿Qué intenta dejar Marta?", "El uso de las redes", "El tabaco", "Los libros"),
      question(
        "¿Qué demuestra el gesto con el libro?",
        "Lo fuerte que es el hábito",
        "Que no sabe leer",
        "Que el libro es digital",
      ),
    ],
  ),
  terapia: scene(
    "Primeira conversa depois da perda do pai.",
    "target",
    [
      line(
        "Terapeuta",
        "Aunque cueste, conviene ponerle palabras. ¿Cómo ha sido la semana?",
        "Mesmo que custe, convém pôr em palavras. Como foi a semana?",
        "cueste|cuesta|costar",
      ),
      line(
        "Lucía",
        "Rara. Marqué su número para contarle que había aprobado.",
        "Estranha. Disquei o número dele para contar que tinha passado.",
      ),
      line("Terapeuta", "¿Y qué hizo?", "E o que você fez?"),
      line(
        "Lucía",
        "Dejé un mensaje. Me quitó un peso de encima.",
        "Deixei um recado. Tirou um peso das minhas costas.",
        "encima|arriba|sobre",
      ),
      line(
        "Terapeuta",
        "Cada quien vive el duelo a su manera. La suya me parece buena.",
        "Cada um vive o luto à sua maneira. A sua me parece boa.",
      ),
    ],
    [
      question(
        "¿Por qué llamó Lucía?",
        "Quería compartir una buena noticia",
        "Buscaba dinero",
        "Se equivocó de número",
      ),
      question(
        "¿Qué opina el terapeuta?",
        "Que su forma de vivirlo es válida",
        "Que debe olvidarlo",
        "Que está enferma",
      ),
    ],
  ),
  energia: scene(
    "O prédio vota a instalação de painéis solares.",
    "target",
    [
      line(
        "Presidenta",
        "A medida que baje el precio, más edificios los pondrán. Seamos los primeros.",
        "À medida que o preço baixar, mais prédios vão instalar. Sejamos os primeiros.",
        "baje|baja|bajar",
      ),
      line("Vecino", "¿Y de noche qué?", "E de noite?"),
      line(
        "Presidenta",
        "De noche usamos lo que guardemos de día.",
        "De noite usamos o que guardarmos de dia.",
        "guardemos|guardamos|guardar",
      ),
      line("Vecino", "Yo de día duermo. Trabajo de noche.", "Eu durmo de dia. Trabalho à noite."),
      line(
        "Presidenta",
        "Entonces usted es la persona que menos gasta y más protesta.",
        "Então o senhor é a pessoa que menos gasta e mais protesta.",
      ),
    ],
    [
      question(
        "¿Qué propone la presidenta?",
        "Instalar energía solar",
        "Apagar las luces de noche",
        "Subir la cuota",
      ),
      question(
        "¿Qué le reprocha al vecino?",
        "Quejarse sin motivo",
        "Gastar demasiado",
        "Dormir poco",
      ),
    ],
  ),
  mobilidade: scene(
    "A nova ciclovia divide a rua e o bairro.",
    "target",
    [
      line(
        "Comerciante",
        "Desde que pusieron el carril, mis clientes tardan más en aparcar.",
        "Desde que puseram a ciclofaixa, meus clientes demoram mais para estacionar.",
        "en|para|a",
      ),
      line(
        "Ciclista",
        "Yo soy cliente suya, y antes no venía.",
        "Eu sou cliente sua, e antes não vinha.",
      ),
      line("Comerciante", "¿Y qué compra?", "E o que você compra?"),
      line(
        "Ciclista",
        "Agua. Cuantos menos coches hay, más me paro.",
        "Água. Quanto menos carros há, mais eu paro.",
        "Cuantos|Cuanto|Tantos",
      ),
      line("Comerciante", "Tendré que vender cascos.", "Vou ter que vender capacetes."),
    ],
    [
      question(
        "¿Qué argumento da la ciclista?",
        "El carril también trae clientes",
        "Las bicis son baratas",
        "Los coches son feos",
      ),
      question(
        "¿Qué piensa hacer la comerciante?",
        "Adaptar su negocio",
        "Cerrar la tienda",
        "Denunciar al ayuntamiento",
      ),
    ],
  ),
  agua: scene(
    "Sem chuva há meses, a cidadezinha se reúne na praça.",
    "target",
    [
      line(
        "Alcaldesa",
        "Como no llueva pronto, cortaremos el agua por las tardes.",
        "Se não chover logo, vamos cortar a água à tarde.",
        "llueva|llueve|lloverá",
      ),
      line("Vecino", "¿Y la piscina del hotel?", "E a piscina do hotel?"),
      line("Alcaldesa", "El hotel da trabajo a media plaza.", "O hotel dá trabalho a meia praça."),
      line(
        "Vecina",
        "Y a la otra media le deja el grifo seco.",
        "E para a outra metade deixa a torneira seca.",
        "seco|seca|secado",
      ),
    ],
    [
      question(
        "¿Cuál es el conflicto?",
        "El turismo y los vecinos compiten por el agua",
        "Nadie quiere trabajar en el hotel",
        "Llueve demasiado",
      ),
      question(
        "¿Qué pasará si no llueve?",
        "Habrá cortes de agua",
        "Cerrará la piscina",
        "Se irá la alcaldesa",
      ),
    ],
  ),
  turismo: scene(
    "Uma moradora antiga guia, sem querer, um turista.",
    "target",
    [
      line(
        "Turista",
        "Perdone, ¿dónde está el barrio auténtico?",
        "Desculpe, onde fica o bairro autêntico?",
      ),
      line(
        "Señora",
        "Está usted en él. O lo estaba, hasta que creció a costa de los vecinos.",
        "O senhor está nele. Ou estava, até crescer à custa dos vizinhos.",
        "creció|crece|crecía",
      ),
      line("Turista", "¿Y dónde come la gente de aquí?", "E onde come o pessoal daqui?"),
      line(
        "Señora",
        "Lejos. Yo ya no puedo pagar el café de mi propia calle.",
        "Longe. Eu já não posso pagar o café da minha própria rua.",
        "ya|aún|más",
      ),
      line("Turista", "La invito yo.", "Eu convido a senhora."),
      line("Señora", "Eso sí que es auténtico.", "Isso, sim, é autêntico."),
    ],
    [
      question(
        "¿Qué lamenta la señora?",
        "Que su barrio ya no sea para ella",
        "Que haya pocos turistas",
        "Que el café sea malo",
      ),
      question(
        "¿Qué le parece auténtico?",
        "El gesto del turista",
        "El café caro",
        "El hotel nuevo",
      ),
    ],
  ),
};
