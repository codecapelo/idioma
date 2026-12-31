import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes3: Scenes = {
  "o-que-fiz": scene(
    "Pablo explica por que está com os pés doendo.",
    "pt",
    [
      line("Ana", "¿Por qué caminas así?", "Por que você está andando assim?"),
      line(
        "Pablo",
        "Ayer caminé por el centro toda la tarde.",
        "Ontem andei pelo centro a tarde toda.",
        "caminé|caminó|camino",
      ),
      line("Ana", "¿Y no tomaste el autobús?", "E você não pegou o ônibus?"),
      line(
        "Pablo",
        "Sí, pero me dormí y llegué al final de la línea.",
        "Peguei, mas dormi e fui parar no fim da linha.",
        "llegué|llegó|llego",
      ),
      line("Ana", "O sea, caminaste para volver.", "Ou seja, você andou para voltar."),
    ],
    [
      question(
        "Por que Pablo andou tanto?",
        "Passou do ponto dormindo",
        "Não havia ônibus",
        "Queria fazer exercício",
      ),
      question("Como ele está agora?", "Com os pés doendo", "Descansado", "Com sono"),
    ],
  ),
  "fui-e-tive": scene(
    "Lucía volta da montanha com as mãos cheias.",
    "pt",
    [
      line(
        "Diego",
        "¿Adónde fuiste el fin de semana?",
        "Aonde você foi no fim de semana?",
        "fuiste|fui|eras",
      ),
      line(
        "Lucía",
        "Fuimos a la montaña. Traje un regalo para ti.",
        "Fomos à montanha. Trouxe um presente para você.",
      ),
      line("Diego", "¡Gracias! ¿Y qué tal el hotel?", "Obrigado! E como foi o hotel?"),
      line(
        "Lucía",
        "Horrible. No pude dormir: había una boda.",
        "Horrível. Não consegui dormir: tinha um casamento.",
        "pude|puedo|pudo",
      ),
    ],
    [
      question("O que Lucía trouxe?", "Um presente", "Uma foto", "Nada"),
      question("Por que não dormiu?", "Tinha festa no hotel", "Fazia frio", "O quarto era pequeno"),
    ],
  ),
  ferias: scene(
    "Dois colegas comparam as férias.",
    "pt",
    [
      line(
        "Ana",
        "Pasé las vacaciones en Perú. ¡Qué comida!",
        "Passei as férias no Peru. Que comida!",
        "Pasé|Paso|Pasó",
      ),
      line("Pablo", "Yo me quedé aquí y pinté la casa.", "Eu fiquei aqui e pintei a casa."),
      line("Ana", "¿Dos semanas pintando?", "Duas semanas pintando?"),
      line(
        "Pablo",
        "No, dos días. Los otros doce los pasé en el sofá.",
        "Não, dois dias. Os outros doze passei no sofá.",
        "pasé|gané|perdí",
      ),
    ],
    [
      question(
        "O que Pablo fez na maior parte das férias?",
        "Descansou no sofá",
        "Pintou a casa",
        "Viajou",
      ),
      question("De que Ana mais gostou?", "Da comida", "Do hotel", "Do mar"),
    ],
  ),
  sustos: scene(
    "De madrugada, um barulho acorda a casa inteira.",
    "pt",
    [
      line("Lucía", "Diego, escuché un ruido en la cocina.", "Diego, ouvi um barulho na cozinha."),
      line("Diego", "Fui yo. Se me cayó un vaso.", "Fui eu. Deixei cair um copo.", "cayó|caí|cae"),
      line(
        "Lucía",
        "¿Y qué hacías en la cocina a las tres?",
        "E o que você fazia na cozinha às três?",
      ),
      line(
        "Diego",
        "Buscaba el pastel. Por suerte el pastel no se rompió.",
        "Eu procurava o bolo. Por sorte o bolo não se quebrou.",
        "rompió|rompe|rompí",
      ),
    ],
    [
      question("O que caiu?", "Um copo", "O bolo", "Um prato"),
      question(
        "Por que Diego estava acordado?",
        "Queria comer bolo",
        "Ouviu um ladrão",
        "Não conseguia dormir",
      ),
    ],
  ),
  infancia: scene(
    "Uma avó conta à neta como brincava.",
    "pt",
    [
      line(
        "Nieta",
        "Abuela, ¿a qué jugabas de niña?",
        "Vó, de que você brincava quando era criança?",
        "jugabas|jugaste|juegas",
      ),
      line(
        "Abuela",
        "Jugaba en la calle con todos los vecinos. No había coches.",
        "Eu brincava na rua com todos os vizinhos. Não havia carros.",
        "había|hay|hubo",
      ),
      line("Nieta", "¿Y no tenías celular?", "E você não tinha celular?"),
      line(
        "Abuela",
        "No. Mi madre abría la ventana y gritaba mi nombre.",
        "Não. Minha mãe abria a janela e gritava meu nome.",
      ),
      line("Nieta", "Mamá todavía hace eso.", "A mamãe ainda faz isso."),
    ],
    [
      question(
        "Por que dava para brincar na rua?",
        "Não havia carros",
        "A rua era fechada",
        "Era tudo praça",
      ),
      question(
        "O que não mudou na família?",
        "Chamar pelo grito",
        "Brincar na rua",
        "Viver sem celular",
      ),
    ],
  ),
  costumes: scene(
    "Dois primos lembram os domingos na casa dos avós.",
    "pt",
    [
      line(
        "Pablo",
        "Los domingos siempre comíamos juntos.",
        "Aos domingos sempre almoçávamos juntos.",
        "comíamos|comimos|comemos",
      ),
      line(
        "Ana",
        "Sí, y el abuelo contaba las mismas historias.",
        "É, e o vovô contava as mesmas histórias.",
      ),
      line(
        "Pablo",
        "Una vez dijo que vio un oso.",
        "Uma vez ele disse que viu um urso.",
        "dijo|decía|dice",
      ),
      line("Ana", "Cada año el oso era más grande.", "A cada ano o urso era maior."),
    ],
    [
      question(
        "O que se repetia todo domingo?",
        "As histórias do avô",
        "A visita do urso",
        "Uma viagem",
      ),
      question(
        "O que Ana insinua?",
        "Que o avô exagerava",
        "Que o avô tinha medo",
        "Que ela viu o urso",
      ),
    ],
  ),
  comparar: scene(
    "Na hora de escolher o café, os gostos aparecem.",
    "pt",
    [
      line(
        "Lucía",
        "Este café es mejor que el de la oficina.",
        "Este café é melhor que o do escritório.",
        "mejor|buen|bien",
      ),
      line(
        "Diego",
        "Cualquier café es mejor que el de la oficina.",
        "Qualquer café é melhor que o do escritório.",
      ),
      line(
        "Lucía",
        "Y no es tan caro como parece.",
        "E não é tão caro quanto parece.",
        "tan|tanto|más",
      ),
      line(
        "Diego",
        "Eso lo dices porque hoy pago yo.",
        "Você diz isso porque hoje quem paga sou eu.",
      ),
    ],
    [
      question("O que Diego acha do café do escritório?", "É muito ruim", "É caro", "É o melhor"),
      question("Quem paga hoje?", "Diego", "Lucía", "Cada um o seu"),
    ],
  ),
  "cidade-mudou": scene(
    "Um morador antigo passeia com a filha.",
    "pt",
    [
      line(
        "Padre",
        "Aquí había un cine. Aquí conocí a tu madre.",
        "Aqui havia um cinema. Aqui conheci a sua mãe.",
        "había|hay|hubo",
      ),
      line("Hija", "¿Y qué pasó con el cine?", "E o que aconteceu com o cinema?"),
      line(
        "Padre",
        "Lo cerraron y construyeron ese edificio.",
        "Fecharam e construíram aquele prédio.",
        "construyeron|construían|construyen",
      ),
      line("Hija", "¿Y no estás triste?", "E você não fica triste?"),
      line(
        "Padre",
        "Un poco. Pero la película era malísima.",
        "Um pouco. Mas o filme era péssimo.",
      ),
    ],
    [
      question("O que havia no lugar do prédio?", "Um cinema", "Uma escola", "Um parque"),
      question("Como o pai lembra do filme?", "Era muito ruim", "Era lindo", "Ele não viu"),
    ],
  ),
  biografia: scene(
    "Uma jornalista entrevista um cozinheiro famoso.",
    "pt",
    [
      line("Periodista", "¿Dónde nació usted?", "Onde o senhor nasceu?", "nació|nace|nacía"),
      line(
        "Chef",
        "Nací en un pueblo pequeño, sin restaurantes.",
        "Nasci numa cidade pequena, sem restaurantes.",
      ),
      line("Periodista", "¿Y quién le enseñó a cocinar?", "E quem ensinou o senhor a cozinhar?"),
      line(
        "Chef",
        "Mi abuela. Crecí en su cocina, y todavía me corrige.",
        "Minha avó. Cresci na cozinha dela, e ela ainda me corrige.",
        "Crecí|Creció|Crezco",
      ),
    ],
    [
      question("Quem ensinou o cozinheiro?", "A avó", "Um restaurante", "A jornalista"),
      question(
        "A avó ainda opina?",
        "Sim, corrige o neto",
        "Não, já não cozinha",
        "Ela nunca gostou",
      ),
    ],
  ),
  escola: scene(
    "Duas amigas acham um boletim antigo.",
    "pt",
    [
      line(
        "Ana",
        "Mira, suspendí matemáticas a los once años.",
        "Olha, fui reprovada em matemática aos onze anos.",
        "suspendí|aprobé|suspendió",
      ),
      line("Lucía", "¡Y ahora eres ingeniera!", "E agora você é engenheira!"),
      line(
        "Ana",
        "Mi tía me enseñó a estudiar todo un verano.",
        "Minha tia me ensinou a estudar um verão inteiro.",
        "a|de|en",
      ),
      line("Lucía", "¿Y qué nota sacaste después?", "E que nota você tirou depois?"),
      line(
        "Ana",
        "Un diez. La tía era peor que el maestro.",
        "Um dez. Minha tia era pior que o professor.",
      ),
    ],
    [
      question("O que mudou a nota de Ana?", "As aulas da tia", "Outro professor", "Um curso caro"),
      question("Como era a tia?", "Muito exigente", "Distraída", "Divertida"),
    ],
  ),
  "ja-fiz": scene(
    "Diego descobre que a amiga nunca provou mate.",
    "pt",
    [
      line("Diego", "¿Has probado el mate?", "Você já provou mate?", "probado|probar|provado"),
      line("Lucía", "No, nunca. ¿Es dulce?", "Não, nunca. É doce?"),
      line("Diego", "No, es amargo. Toma, prueba.", "Não, é amargo. Toma, prova."),
      line(
        "Lucía",
        "Uf. Ya lo he probado. No necesito más.",
        "Nossa. Já provei. Não preciso de mais.",
        "he|has|tengo",
      ),
    ],
    [
      question("Lucía gostou do mate?", "Não", "Sim, pediu mais", "Ela não provou"),
      question("Qual é o gosto?", "Amargo", "Doce", "Salgado"),
    ],
  ),
  mudanca: scene(
    "Um colega conta que largou o escritório.",
    "pt",
    [
      line(
        "Ana",
        "Oí que dejaste el trabajo. ¿Es verdad?",
        "Ouvi dizer que você largou o emprego. É verdade?",
        "dejaste|dejé|dejas",
      ),
      line("Pablo", "Sí. Decidí abrir una panadería.", "É. Decidi abrir uma padaria."),
      line("Ana", "¿Y el sueldo?", "E o salário?"),
      line(
        "Pablo",
        "Gano menos y me levanto a las cuatro, pero dejé de mirar el reloj.",
        "Ganho menos e me levanto às quatro, mas parei de olhar o relógio.",
        "dejé|dejo|dejó",
      ),
    ],
    [
      question(
        "O que Pablo faz agora?",
        "Tem uma padaria",
        "Trabalha num escritório",
        "Conserta relógios",
      ),
      question(
        "O que ele quer dizer no fim?",
        "Que está mais feliz",
        "Que perdeu o relógio",
        "Que quer voltar",
      ),
    ],
  ),
  receita: scene(
    "Pai e filha fazem a primeira tortilha.",
    "pt",
    [
      line(
        "Hija",
        "¿Cómo se cortan las papas?",
        "Como se cortam as batatas?",
        "cortan|corta|cortar",
      ),
      line(
        "Padre",
        "En trozos pequeños. Después se mezclan con los huevos.",
        "Em pedaços pequenos. Depois se misturam com os ovos.",
      ),
      line("Hija", "¿Y la sal?", "E o sal?"),
      line("Padre", "Un poco. ¡Eso es azúcar!", "Um pouco. Isso é açúcar!", "es|está|son"),
      line("Hija", "Entonces hoy hay postre.", "Então hoje tem sobremesa."),
    ],
    [
      question(
        "O que deu errado?",
        "Trocaram o sal por açúcar",
        "As batatas queimaram",
        "Faltaram ovos",
      ),
      question("Como a filha reage?", "Com humor", "Com choro", "Com raiva"),
    ],
  ),
  "comer-fora": scene(
    "O prato que chega não é o que foi pedido.",
    "pt",
    [
      line(
        "Lucía",
        "Perdón, yo pedí pescado, y esto es pollo.",
        "Com licença, eu pedi peixe, e isto é frango.",
        "pedí|pregunté|pidió",
      ),
      line(
        "Camarero",
        "Disculpe, ese plato es de la otra mesa.",
        "Desculpe, esse prato é da outra mesa.",
      ),
      line("Diego", "No importa, el pollo me lo como yo.", "Não faz mal, o frango eu como."),
      line(
        "Lucía",
        "Diego, tú ya pediste una sopa y una pizza.",
        "Diego, você já pediu uma sopa e uma pizza.",
        "pediste|pedí|pides",
      ),
    ],
    [
      question("O que Lucía pediu?", "Peixe", "Frango", "Sopa"),
      question(
        "O que se percebe sobre Diego?",
        "Está com muita fome",
        "Não gosta de frango",
        "Está de dieta",
      ),
    ],
  ),
  "provar-roupa": scene(
    "Pablo pede opinião no provador.",
    "pt",
    [
      line(
        "Pablo",
        "¿Qué tal? ¿Me quedan bien los pantalones?",
        "E aí? A calça fica bem em mim?",
        "quedan|queda|quedo",
      ),
      line(
        "Ana",
        "Te quedan largos. ¿No hay una talla más pequeña?",
        "Fica comprida. Não tem um tamanho menor?",
        "talla|tela|cuenta",
      ),
      line("Pablo", "Esta es la más pequeña.", "Esta é a menor."),
      line("Ana", "Entonces no es la tienda. Eres tú.", "Então não é a loja. É você."),
    ],
    [
      question("Qual é o problema da calça?", "É comprida", "É apertada", "É cara"),
      question("O que Ana brinca?", "Que Pablo é baixo", "Que a loja é ruim", "Que ele engordou"),
    ],
  ),
  trocas: scene(
    "Diego volta à loja com uma cafeteira.",
    "pt",
    [
      line(
        "Diego",
        "Compré esta cafetera ayer y quiero cambiarla.",
        "Comprei esta cafeteira ontem e quero trocá-la.",
        "cambiarla|cambiarlo|cambiarle",
      ),
      line("Vendedora", "¿Tiene el recibo?", "O senhor tem o recibo?"),
      line(
        "Diego",
        "Sí. La cafetera funciona, pero hace un ruido horrible.",
        "Tenho. A cafeteira funciona, mas faz um barulho horrível.",
      ),
      line("Vendedora", "Es el modelo silencioso.", "É o modelo silencioso."),
      line(
        "Diego",
        "Entonces devuélvame el dinero.",
        "Então me devolva o dinheiro.",
        "devuélvame|devuelvo|devolverme",
      ),
    ],
    [
      question("Por que Diego quer trocar?", "Faz muito barulho", "Está quebrada", "É feia"),
      question(
        "Por que ele muda de ideia e pede o dinheiro?",
        "As outras fariam ainda mais barulho",
        "Perdeu o recibo",
        "Achou mais barata",
      ),
    ],
  ),
};
