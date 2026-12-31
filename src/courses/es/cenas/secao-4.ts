import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes4: Scenes = {
  profissoes: scene(
    "Numa festa, alguém pergunta o que Ana faz.",
    "pt",
    [
      line(
        "Invitado",
        "¿Y tú a qué te dedicas?",
        "E você, trabalha com quê?",
        "dedicas|dedico|dedica",
      ),
      line(
        "Ana",
        "Soy ingeniera. Trabajo en una oficina muy tranquila.",
        "Sou engenheira. Trabalho num escritório muito tranquilo.",
        "en|de|a",
      ),
      line("Invitado", "¿Tranquila? ¿Y tu jefa?", "Tranquilo? E a sua chefe?"),
      line(
        "Ana",
        "Mi jefa es muy exigente. Está justo detrás de ti.",
        "Minha chefe é muito exigente. Ela está bem atrás de você.",
      ),
    ],
    [
      question("Qual é a profissão de Ana?", "Engenheira", "Advogada", "Chefe"),
      question(
        "Por que a última frase é um susto?",
        "A chefe está ouvindo",
        "A chefe foi embora",
        "O convidado é o chefe",
      ),
    ],
  ),
  escritorio: scene(
    "O relatório some dez minutos antes do prazo.",
    "pt",
    [
      line(
        "Diego",
        "Borré el informe sin querer.",
        "Apaguei o relatório sem querer.",
        "Borré|Borró|Borro",
      ),
      line("Lucía", "¿No tienes una copia?", "Você não tem uma cópia?"),
      line("Diego", "Te lo envié ayer por correo.", "Eu te mandei ontem por e-mail."),
      line(
        "Lucía",
        "Aquí está. Me debes un café.",
        "Está aqui. Você me deve um café.",
        "debes|debo|debe",
      ),
    ],
    [
      question(
        "Como o relatório foi salvo?",
        "Estava no e-mail de Lucía",
        "Diego imprimiu",
        "A chefe tinha",
      ),
      question("Como Diego vai agradecer?", "Com um café", "Com um relatório", "Com dinheiro"),
    ],
  ),
  entrevista: scene(
    "Pablo está na entrevista do emprego que quer.",
    "pt",
    [
      line(
        "Jefa",
        "¿Desde cuándo trabaja usted en ventas?",
        "Desde quando o senhor trabalha com vendas?",
        "trabaja|trabajó|trabajas",
      ),
      line(
        "Pablo",
        "Desde hace cinco años. Tengo experiencia con clientes difíciles.",
        "Há cinco anos. Tenho experiência com clientes difíceis.",
        "hace|hay|ha",
      ),
      line("Jefa", "¿Y por qué quiere cambiar?", "E por que quer mudar?"),
      line(
        "Pablo",
        "Porque ahora el cliente más difícil es mi jefe.",
        "Porque agora o cliente mais difícil é o meu chefe.",
      ),
    ],
    [
      question("Há quanto tempo ele vende?", "Cinco anos", "Um ano", "Está começando"),
      question("Por que quer sair?", "Não se dá com o chefe", "Ganha pouco", "Mora longe"),
    ],
  ),
  reuniao: scene(
    "Terceira reunião da semana sobre o mesmo assunto.",
    "pt",
    [
      line(
        "Jefa",
        "Tenemos que cumplir el plazo. ¿Están de acuerdo?",
        "Temos que cumprir o prazo. Estão de acordo?",
        "que|de|a",
      ),
      line(
        "Lucía",
        "Estoy de acuerdo, pero necesitamos más gente.",
        "Estou de acordo, mas precisamos de mais gente.",
      ),
      line(
        "Jefa",
        "Hablamos de eso el lunes. Quedamos a las nueve.",
        "Falamos disso na segunda. Fica marcado para as nove.",
        "Quedamos|Quedé|Quedan",
      ),
      line(
        "Diego",
        "Perfecto: otra reunión para hablar de las reuniones.",
        "Perfeito: mais uma reunião para falar das reuniões.",
      ),
    ],
    [
      question("O que Lucía pede?", "Mais gente", "Mais prazo", "Menos reuniões"),
      question("O que Diego está fazendo?", "Ironizando", "Concordando a sério", "Pedindo folga"),
    ],
  ),
  personalidade: scene(
    "Ana descreve o irmão para uma amiga.",
    "pt",
    [
      line("Lucía", "¿Cómo es tu hermano?", "Como é o seu irmão?", "es|está|son"),
      line("Ana", "Es muy gracioso, pero terco.", "É muito engraçado, mas teimoso."),
      line("Lucía", "¿Terco como tú?", "Teimoso como você?"),
      line(
        "Ana",
        "Yo no soy terca. Yo tengo razón.",
        "Eu não sou teimosa. Eu tenho razão.",
        "soy|estoy|es",
      ),
    ],
    [
      question("Como é o irmão?", "Engraçado e teimoso", "Tímido e calmo", "Sério"),
      question(
        "O que a última resposta mostra?",
        "Que Ana também é teimosa",
        "Que o irmão tem razão",
        "Que ela é tímida",
      ),
    ],
  ),
  convites: scene(
    "Diego recebe um convite em cima da hora.",
    "pt",
    [
      line(
        "Lucía",
        "Te invito a mi cumpleaños. Es esta noche.",
        "Te convido para o meu aniversário. É hoje à noite.",
        "invito|invita|invitas",
      ),
      line("Diego", "¿Esta noche? ¡No tengo regalo!", "Hoje à noite? Não tenho presente!"),
      line("Lucía", "No importa. Trae hielo.", "Não faz mal. Traga gelo."),
      line(
        "Diego",
        "Gracias por invitarme. Llevo hielo y una guitarra.",
        "Obrigado por me convidar. Levo gelo e um violão.",
        "por|para|de",
      ),
      line("Lucía", "Mejor solo el hielo.", "Melhor só o gelo."),
    ],
    [
      question("O que Lucía quer que ele leve?", "Só gelo", "Um presente", "Um violão"),
      question(
        "O que se imagina sobre Diego?",
        "Que ele toca mal",
        "Que ele não vai",
        "Que ele é rico",
      ),
    ],
  ),
  sentimentos: scene(
    "Antes do voo, Pablo não para de andar.",
    "pt",
    [
      line("Ana", "¿Por qué estás tan nervioso?", "Por que você está tão nervoso?"),
      line(
        "Pablo",
        "Me pongo nervioso antes de viajar.",
        "Fico nervoso antes de viajar.",
        "pongo|pone|pones",
      ),
      line("Ana", "Pero si el vuelo es de una hora.", "Mas o voo é de uma hora."),
      line(
        "Pablo",
        "Y yo estoy aquí desde hace cuatro.",
        "E eu estou aqui há quatro.",
        "estoy|soy|está",
      ),
    ],
    [
      question("Quanto dura o voo?", "Uma hora", "Quatro horas", "O dia todo"),
      question(
        "Há quanto tempo ele está no aeroporto?",
        "Quatro horas",
        "Uma hora",
        "Acabou de chegar",
      ),
    ],
  ),
  telefone: scene(
    "Alguém liga para o número errado.",
    "pt",
    [
      line("Señor", "¿Aló? ¿Está Marta?", "Alô? A Marta está?", "Está|Es|Hay"),
      line("Ana", "No, se equivocó de número.", "Não, o senhor ligou para o número errado."),
      line(
        "Señor",
        "¿Seguro? ¿Le puede dejar un mensaje?",
        "Tem certeza? A senhora pode deixar um recado para ela?",
        "dejar|deja|dejo",
      ),
      line("Ana", "Señor, aquí no vive ninguna Marta.", "Senhor, aqui não mora nenhuma Marta."),
      line("Señor", "Entonces dígale que llamé.", "Então diga a ela que eu liguei."),
    ],
    [
      question("Quem é Marta?", "Alguém que Ana não conhece", "A irmã de Ana", "A dona da casa"),
      question("O senhor entendeu o engano?", "Não", "Sim, pediu desculpas", "Sim, desligou"),
    ],
  ),
  celular: scene(
    "O celular acaba bem na hora do mapa.",
    "pt",
    [
      line(
        "Lucía",
        "Se me acabó la batería. ¿Y ahora?",
        "Minha bateria acabou. E agora?",
        "acabó|acabé|acaba",
      ),
      line(
        "Diego",
        "Yo tengo el cargador, pero olvidé el celular en casa.",
        "Eu tenho o carregador, mas esqueci o celular em casa.",
      ),
      line(
        "Lucía",
        "¿Trajiste el cargador sin el celular?",
        "Você trouxe o carregador sem o celular?",
      ),
      line(
        "Diego",
        "Lo estoy diciendo y no lo creo.",
        "Estou dizendo isso e não acredito.",
        "estoy|soy|está",
      ),
    ],
    [
      question(
        "O que cada um tem?",
        "Ela o celular sem bateria, ele o carregador",
        "Ele o celular, ela o carregador",
        "Os dois têm celular",
      ),
      question(
        "Dá para resolver?",
        "Sim, com o carregador dele",
        "Não, falta tudo",
        "Só voltando para casa",
      ),
    ],
  ),
  "redes-sociais": scene(
    "Ana aparece numa foto que não escolheu.",
    "pt",
    [
      line(
        "Ana",
        "¿Tú subiste esa foto mía de anoche?",
        "Você postou aquela foto minha de ontem à noite?",
        "subiste|subí|subes",
      ),
      line("Pablo", "Sí, sales muy bien.", "Postei, você ficou ótima."),
      line(
        "Ana",
        "Salgo con la boca abierta. Bórrala, por favor.",
        "Saí de boca aberta. Apague, por favor.",
      ),
      line(
        "Pablo",
        "Ya tiene cien comentarios. Tu madre la compartió.",
        "Já tem cem comentários. Sua mãe compartilhou.",
        "compartió|compartí|comparto",
      ),
    ],
    [
      question(
        "Por que Ana não gosta da foto?",
        "Está de boca aberta",
        "Está escura",
        "Aparece com a mãe",
      ),
      question(
        "Por que apagar já não resolve?",
        "A mãe compartilhou",
        "Pablo não quer",
        "A foto é velha",
      ),
    ],
  ),
  computador: scene(
    "O computador de Diego está mais lento que ele.",
    "pt",
    [
      line(
        "Diego",
        "No puedo abrir el archivo.",
        "Não consigo abrir o arquivo.",
        "abrir|abro|abre",
      ),
      line("Lucía", "¿Lo guardaste antes de salir?", "Você salvou antes de sair?"),
      line(
        "Diego",
        "Lo guardé en una carpeta que se llama Nueva carpeta.",
        "Salvei numa pasta que se chama Nova pasta.",
      ),
      line(
        "Lucía",
        "Tienes doce carpetas con ese nombre.",
        "Você tem doze pastas com esse nome.",
        "ese|esa|eso",
      ),
    ],
    [
      question(
        "Por que não acham o arquivo?",
        "Há doze pastas iguais",
        "Ele não salvou",
        "O computador quebrou",
      ),
      question(
        "O que Diego devia ter feito?",
        "Dar um nome à pasta",
        "Comprar outro computador",
        "Apagar tudo",
      ),
    ],
  ),
  "mensagens-rapidas": scene(
    "Troca de mensagens antes do jantar.",
    "pt",
    [
      line(
        "Pablo",
        "¿Dónde estás? Ya estoy en el restaurante.",
        "Onde você está? Já estou no restaurante.",
        "estoy|soy|está",
      ),
      line("Ana", "Estoy llegando, espérame.", "Estou chegando, me espere."),
      line("Pablo", "Eso me dijiste hace media hora.", "Você me disse isso há meia hora."),
      line(
        "Ana",
        "Avísame cuando traigan el pan.",
        "Me avise quando trouxerem o pão.",
        "traigan|traen|traer",
      ),
      line("Pablo", "Ya me lo comí.", "Já comi."),
    ],
    [
      question(
        "Há quanto tempo Pablo espera?",
        "Mais de meia hora",
        "Cinco minutos",
        "Acabou de chegar",
      ),
      question("O que aconteceu com o pão?", "Pablo comeu", "Não veio", "Ana levou"),
    ],
  ),
  natal: scene(
    "A família decide quem cozinha na véspera de Natal.",
    "pt",
    [
      line(
        "Madre",
        "Este año la Nochebuena es en casa de tu tía.",
        "Este ano a véspera de Natal é na casa da sua tia.",
        "Nochebuena|medianoche|Navidad",
      ),
      line("Hijo", "¿Cocina ella?", "É ela que cozinha?"),
      line(
        "Madre",
        "Sí. No pongas esa cara y come lo que te sirva.",
        "É. Não faça essa cara e coma o que ela servir.",
        "come|comes|comer",
      ),
      line("Hijo", "¿Puedo cenar antes?", "Posso jantar antes?"),
      line("Madre", "Yo ya preparé algo para los dos.", "Já preparei alguma coisa para nós dois."),
    ],
    [
      question("O que os dois acham da comida da tia?", "Não gostam", "Adoram", "Nunca provaram"),
      question("Qual é o plano secreto?", "Jantar antes", "Faltar à festa", "Levar a comida"),
    ],
  ),
  presentes: scene(
    "Lucía reconhece o presente que ganhou.",
    "pt",
    [
      line("Diego", "Toma, es para ti.", "Toma, é para você."),
      line(
        "Lucía",
        "Gracias, pero este libro te lo regalé yo el año pasado.",
        "Obrigada, mas este livro fui eu que te dei no ano passado.",
        "regalé|regaló|regalo",
      ),
      line("Diego", "¿En serio? ¿Y te gustó?", "Sério? E você gostou?"),
      line(
        "Lucía",
        "Me encantó. Se lo recomiendo a todos.",
        "Adorei. Recomendo para todos.",
        "Se|Le|Lo",
      ),
      line("Diego", "¿Ves? Elegí muy bien.", "Viu? Escolhi muito bem."),
    ],
    [
      question(
        "Qual foi a gafe de Diego?",
        "Devolveu um presente dela",
        "Esqueceu a data",
        "Comprou o livro errado",
      ),
      question(
        "Lucía ficou brava?",
        "Não, levou na brincadeira",
        "Sim, foi embora",
        "Sim, jogou fora",
      ),
    ],
  ),
  "musica-e-danca": scene(
    "Ana leva um amigo que não dança à aula de salsa.",
    "pt",
    [
      line(
        "Ana",
        "Los viernes suelo venir a bailar. Es fácil.",
        "Às sextas costumo vir dançar. É fácil.",
        "suelo|suele|solo",
      ),
      line(
        "Pablo",
        "No sé bailar. En las bodas cuido los abrigos.",
        "Não sei dançar. Nos casamentos eu cuido dos casacos.",
      ),
      line("Ana", "Escucha el ritmo: un, dos, tres.", "Escuta o ritmo: um, dois, três."),
      line("Pablo", "Ese era tu pie, ¿verdad?", "Esse era o seu pé, não era?", "tu|te|tuyo"),
    ],
    [
      question("O que Pablo faz nos casamentos?", "Cuida dos casacos", "Dança salsa", "Canta"),
      question(
        "O que aconteceu na dança?",
        "Ele pisou no pé dela",
        "Ele aprendeu na hora",
        "A música parou",
      ),
    ],
  ),
  lendas: scene(
    "Numa fogueira, o tio começa uma história.",
    "pt",
    [
      line(
        "Tío",
        "Había una vez un fantasma que vivía en este bosque.",
        "Era uma vez um fantasma que vivia nesta floresta.",
        "Había|Hubo|Era",
      ),
      line("Niña", "¿Y qué quería?", "E o que ele queria?"),
      line(
        "Tío",
        "Se cuenta que buscaba su otro zapato.",
        "Conta-se que ele procurava o outro sapato.",
        "buscaba|busca|buscó",
      ),
      line("Niña", "Tío, ¿y ese zapato que está ahí?", "Tio, e aquele sapato que está ali?"),
      line("Tío", "Ese es mío. Creo.", "Esse é meu. Acho."),
    ],
    [
      question("O que o fantasma procurava?", "Um sapato", "Uma vela", "A menina"),
      question(
        "Como termina a cena?",
        "Com o tio inseguro",
        "Com o fantasma na fogueira",
        "Com todos dormindo",
      ),
    ],
  ),
};
