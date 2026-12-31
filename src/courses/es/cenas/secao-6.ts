import { line, question, scene, type Scenes } from "../../write.ts";

export const scenes6: Scenes = {
  "vai-acontecer": scene(
    "Dois amigos fazem previsões na virada do ano.",
    "target",
    [
      line(
        "Ana",
        "El año que viene aprenderé a nadar y dormiré ocho horas.",
        "No ano que vem vou aprender a nadar e dormir oito horas.",
        "aprenderé|aprendí|aprendo",
      ),
      line("Diego", "El año pasado dijiste lo mismo.", "No ano passado você disse a mesma coisa."),
      line("Ana", "Sí, pero este año lo he escrito.", "Sim, mas este ano eu escrevi."),
      line(
        "Diego",
        "Yo no prometo nada. Así, en diciembre, estaré orgulloso de todo lo que haga.",
        "Eu não prometo nada. Assim, em dezembro, vou estar orgulhoso de tudo o que fizer.",
        "estaré|estuve|estar",
      ),
    ],
    [
      question(
        "¿Qué diferencia hay este año para Ana?",
        "Anotó sus planes",
        "Tiene más tiempo",
        "Cambió de planes",
      ),
      question(
        "¿Cuál es la estrategia de Diego?",
        "No tener metas para no fallar",
        "Copiar las metas de Ana",
        "Empezar antes",
      ),
    ],
  ),
  gostaria: scene(
    "Numa agência, Pablo descreve a viagem dos sonhos.",
    "target",
    [
      line(
        "Pablo",
        "Me gustaría ir a un lugar sin turistas, con playa y muy barato.",
        "Eu gostaria de ir a um lugar sem turistas, com praia e muito barato.",
        "gustaría|gusta|gustó",
      ),
      line("Agente", "¿Y con buen hotel?", "E com bom hotel?"),
      line(
        "Pablo",
        "Con el mejor. ¿Qué me recomendaría usted?",
        "Com o melhor. O que a senhora me recomendaria?",
      ),
      line(
        "Agente",
        "Yo, en su lugar, cerraría los ojos y seguiría soñando.",
        "Eu, no seu lugar, fecharia os olhos e continuaria sonhando.",
        "cerraría|cierro|cerré",
      ),
    ],
    [
      question(
        "¿Qué piensa la agente del viaje?",
        "Que ese lugar no existe",
        "Que será muy caro",
        "Que es fácil de organizar",
      ),
      question(
        "¿Qué quiere Pablo?",
        "Todo a la vez y por poco dinero",
        "Una ciudad con museos",
        "Un viaje corto",
      ),
    ],
  ),
  "se-eu-tivesse": scene(
    "No intervalo, dois colegas gastam um prêmio que não ganharam.",
    "target",
    [
      line(
        "Lucía",
        "¿Qué harías si ganaras la lotería?",
        "O que você faria se ganhasse na loteria?",
        "ganaras|ganas|ganarías",
      ),
      line(
        "Diego",
        "Dejaría el trabajo y viajaría un año entero.",
        "Largaria o emprego e viajaria um ano inteiro.",
      ),
      line(
        "Lucía",
        "Yo seguiría trabajando, pero llegaría tarde todos los días.",
        "Eu continuaria trabalhando, mas chegaria atrasada todos os dias.",
      ),
      line("Diego", "Eso ya lo haces.", "Isso você já faz."),
      line(
        "Lucía",
        "Sí, pero si fuera rica, no pediría perdón.",
        "É, mas se eu fosse rica, não pediria desculpas.",
        "fuera|soy|sería",
      ),
    ],
    [
      question(
        "¿Qué cambiaría Lucía si fuera rica?",
        "Dejaría de disculparse",
        "Dejaría su trabajo",
        "Viajaría un año",
      ),
      question(
        "¿Qué sabemos de Lucía?",
        "Que suele llegar tarde",
        "Que ya es rica",
        "Que odia viajar",
      ),
    ],
  ),
  promessas: scene(
    "Diego tinha prometido regar as plantas da vizinha.",
    "target",
    [
      line(
        "Vecina",
        "Diego, ¿te acordaste de regar mis plantas?",
        "Diego, você se lembrou de regar as minhas plantas?",
        "acordaste|acuerdas|acordó",
      ),
      line(
        "Diego",
        "Sí. Bueno, casi siempre. Se me olvidó el fin de semana.",
        "Sim. Bom, quase sempre. Esqueci no fim de semana.",
        "olvidó|olvidé|olvida",
      ),
      line("Vecina", "¿Y qué es esto de plástico?", "E o que é isto de plástico?"),
      line(
        "Diego",
        "Le prometí que volvería a ver plantas verdes en su ventana. Y las está viendo.",
        "Eu prometi que a senhora voltaria a ver plantas verdes na sua janela. E está vendo.",
      ),
    ],
    [
      question(
        "¿Qué les pasó a las plantas de verdad?",
        "Se murieron",
        "Crecieron mucho",
        "Se las llevó Diego a casa",
      ),
      question(
        "¿Qué hizo Diego?",
        "Las cambió por otras falsas",
        "Las regó cada día",
        "Las vendió",
      ),
    ],
  ),
  banco: scene(
    "Ana tenta abrir uma conta e encontra um círculo sem fim.",
    "target",
    [
      line(
        "Ana",
        "Buenos días, quiero abrir una cuenta.",
        "Bom dia, quero abrir uma conta.",
        "abrir|abro|abriendo",
      ),
      line(
        "Empleado",
        "Necesito un recibo de su casa a su nombre.",
        "Preciso de um comprovante da sua casa em seu nome.",
      ),
      line(
        "Ana",
        "Para alquilar la casa me piden una cuenta de banco.",
        "Para alugar a casa me pedem uma conta de banco.",
        "piden|pido|pide",
      ),
      line(
        "Empleado",
        "Claro. Y para la cuenta, el recibo de la casa.",
        "Claro. E para a conta, o comprovante da casa.",
      ),
      line(
        "Ana",
        "¿Y usted dónde duerme mientras resuelve esto?",
        "E o senhor dorme onde enquanto resolve isso?",
      ),
    ],
    [
      question(
        "¿Cuál es el problema?",
        "Cada papel exige el otro",
        "Ana no tiene dinero",
        "El banco está cerrado",
      ),
      question("¿Cómo suena la última frase?", "Irónica", "Agradecida", "Asustada"),
    ],
  ),
  reclamacao: scene(
    "A televisão chega em pedaços e a garantia também.",
    "target",
    [
      line(
        "Pablo",
        "Quiero hacer una queja: el televisor llegó roto.",
        "Quero fazer uma reclamação: a televisão chegou quebrada.",
        "llegó|llegué|llegaba",
      ),
      line("Empleada", "Lo siento mucho. ¿Lo abrió usted?", "Sinto muito. Foi o senhor que abriu?"),
      line(
        "Pablo",
        "Claro que lo abrí. ¿Cómo iba a saber que estaba roto?",
        "Claro que abri. Como eu ia saber que estava quebrada?",
      ),
      line("Empleada", "Si lo abre, pierde la garantía.", "Se abrir, perde a garantia."),
      line(
        "Pablo",
        "Exijo que me devuelvan el dinero o que me presten unas gafas mágicas.",
        "Exijo que me devolvam o dinheiro ou que me emprestem uns óculos mágicos.",
        "devuelvan|devuelven|devolver",
      ),
    ],
    [
      question(
        "¿Por qué es absurda la norma?",
        "Sin abrirlo no se puede ver el daño",
        "La tienda no vende televisores",
        "La garantía dura un día",
      ),
      question(
        "¿Para qué serían las gafas mágicas?",
        "Para ver dentro de la caja",
        "Para ver mejor la tele",
        "Para leer la garantía",
      ),
    ],
  ),
  conserto: scene(
    "O encanador chega, olha a pia e suspira.",
    "target",
    [
      line(
        "Plomero",
        "¿Quién arregló esto antes?",
        "Quem consertou isto antes?",
        "arregló|arreglé|arregla",
      ),
      line("Diego", "Yo. Vi un video de cinco minutos.", "Eu. Vi um vídeo de cinco minutos."),
      line(
        "Plomero",
        "Se nota. Hay que cambiar todo el tubo.",
        "Dá para notar. É preciso trocar o cano inteiro.",
        "que|de|a",
      ),
      line("Diego", "¿Y cuánto me va a costar?", "E quanto vai me custar?"),
      line(
        "Plomero",
        "Una hora de trabajo. Y otra más por lo que hizo el video.",
        "Uma hora de trabalho. E mais uma pelo que o vídeo fez.",
      ),
    ],
    [
      question(
        "¿Por qué costará más?",
        "Porque Diego empeoró el problema",
        "Porque es domingo",
        "Porque el tubo es caro",
      ),
      question("¿Dónde aprendió Diego?", "En internet", "En un curso", "Con su padre"),
    ],
  ),
  papelada: scene(
    "Depois de uma hora na fila, falta sempre um papel.",
    "target",
    [
      line(
        "Lucía",
        "Aquí está el formulario, la foto y la copia.",
        "Aqui estão o formulário, a foto e a cópia.",
      ),
      line(
        "Funcionario",
        "Falta su firma en la segunda hoja.",
        "Falta a sua assinatura na segunda folha.",
        "Falta|Falto|Faltan",
      ),
      line("Lucía", "¿Me presta un bolígrafo?", "Pode me emprestar uma caneta?"),
      line(
        "Funcionario",
        "Los bolígrafos los dan en la ventanilla cuatro.",
        "As canetas são dadas no guichê quatro.",
      ),
      line(
        "Lucía",
        "Llevo una hora en esta fila.",
        "Estou há uma hora nesta fila.",
        "Llevo|Hago|Tengo",
      ),
      line("Funcionario", "Y yo veinte años en esta silla.", "E eu há vinte anos nesta cadeira."),
    ],
    [
      question("¿Qué le falta a Lucía?", "Firmar una hoja", "Una foto", "Pagar el trámite"),
      question(
        "¿Qué transmite la respuesta del funcionario?",
        "Que él también está harto",
        "Que quiere ayudar",
        "Que acaba de llegar",
      ),
    ],
  ),
  roteiro: scene(
    "Três amigos, um mapa e nenhuma decisão.",
    "target",
    [
      line(
        "Ana",
        "Cuando tengamos la ruta, reservo los hoteles.",
        "Quando tivermos a rota, reservo os hotéis.",
        "tengamos|tenemos|tendremos",
      ),
      line("Pablo", "Yo quiero ver el desierto.", "Eu quero ver o deserto."),
      line(
        "Lucía",
        "Y yo, la nieve. Están a dos mil kilómetros.",
        "E eu, a neve. Ficam a dois mil quilômetros um do outro.",
      ),
      line(
        "Ana",
        "Compremos los billetes antes de que suban, aunque sea a cualquier parte.",
        "Vamos comprar as passagens antes que subam, nem que seja para qualquer lugar.",
        "suban|suben|subir",
      ),
      line(
        "Pablo",
        "¿Y si hacemos escala en los dos sitios?",
        "E se fizermos escala nos dois lugares?",
      ),
    ],
    [
      question(
        "¿Cuál es el desacuerdo?",
        "Quieren lugares muy distintos",
        "No quieren viajar juntos",
        "No tienen dinero",
      ),
      question(
        "¿Por qué tiene prisa Ana?",
        "Porque los precios pueden subir",
        "Porque hace calor",
        "Porque pierde el trabajo",
      ),
    ],
  ),
  "de-carro": scene(
    "O GPS insiste, e o motorista também.",
    "target",
    [
      line(
        "Diego",
        "El mapa dice que giremos a la derecha.",
        "O mapa diz para virarmos à direita.",
      ),
      line(
        "Pablo",
        "Conozco un atajo por el pueblo.",
        "Conheço um atalho pela cidadezinha.",
        "por|para|a",
      ),
      line("Diego", "Hace una hora también conocías uno.", "Há uma hora você também conhecia um."),
      line("Pablo", "Y vimos una vaca preciosa.", "E vimos uma vaca linda."),
      line(
        "Diego",
        "La hemos visto tres veces. Y nos estamos quedando sin gasolina.",
        "Já a vimos três vezes. E estamos ficando sem gasolina.",
        "quedando|quedado|quedar",
      ),
    ],
    [
      question(
        "¿Qué está pasando?",
        "Están dando vueltas en círculo",
        "Compraron una vaca",
        "Llegaron al pueblo",
      ),
      question(
        "¿Cómo lo sabemos?",
        "Han pasado tres veces por el mismo sitio",
        "Lo dice el mapa",
        "Hay tres vacas iguales",
      ),
    ],
  ),
  "voo-perdido": scene(
    "No balcão da companhia, às onze da noite.",
    "target",
    [
      line(
        "Ana",
        "Perdí la conexión por el retraso de ustedes.",
        "Perdi a conexão por causa do atraso de vocês.",
      ),
      line(
        "Empleado",
        "Si hubiera corrido, quizás habría llegado.",
        "Se a senhora tivesse corrido, talvez tivesse chegado.",
        "hubiera|había|habría",
      ),
      line(
        "Ana",
        "Corrí. Con esta maleta y estos zapatos.",
        "Eu corri. Com esta mala e estes sapatos.",
      ),
      line(
        "Empleado",
        "El próximo vuelo es mañana. Le damos hotel y cena.",
        "O próximo voo é amanhã. Damos hotel e jantar.",
      ),
      line(
        "Ana",
        "Nos cancelaron la cena del avión, así que quiero postre.",
        "Cancelaram o nosso jantar do avião, então quero sobremesa.",
        "cancelaron|cancelamos|cancelan",
      ),
    ],
    [
      question("¿Quién tuvo la culpa del problema?", "La compañía", "Ana, por lenta", "El hotel"),
      question(
        "¿Qué consigue Ana?",
        "Una noche de hotel y comida",
        "Un vuelo esa misma noche",
        "Unos zapatos nuevos",
      ),
    ],
  ),
  natureza: scene(
    "Acampamento: a barraca, a chuva e a lanterna.",
    "target",
    [
      line("Lucía", "¿Trajiste la linterna?", "Você trouxe a lanterna?"),
      line(
        "Diego",
        "Sí, y pilas, por si acaso.",
        "Sim, e pilhas, por via das dúvidas.",
        "por|para|si",
      ),
      line("Lucía", "¿Y la tienda?", "E a barraca?"),
      line(
        "Diego",
        "La tienda la traías tú.",
        "A barraca quem trazia era você.",
        "traías|traes|trajo",
      ),
      line("Lucía", "Yo traje la comida.", "Eu trouxe a comida."),
      line(
        "Diego",
        "Entonces cenamos bien iluminados y volvemos a casa.",
        "Então jantamos bem iluminados e voltamos para casa.",
      ),
    ],
    [
      question("¿Qué se olvidaron?", "La tienda", "La comida", "Las pilas"),
      question(
        "¿Por qué ocurrió?",
        "Cada uno pensó que la llevaba el otro",
        "La perdieron en el río",
        "Se rompió con la lluvia",
      ),
    ],
  ),
  alugar: scene(
    'Anúncio diz "acolhedor". A visita explica o que é isso.',
    "target",
    [
      line("Casero", "Como ve, es un piso acogedor.", "Como vê, é um apartamento aconchegante."),
      line(
        "Ana",
        "Toco las dos paredes con los brazos abiertos.",
        "Encosto nas duas paredes de braços abertos.",
      ),
      line("Casero", "Y tiene mucha luz.", "E tem muita luz."),
      line(
        "Ana",
        "Porque no hay puerta. Busco un piso que tenga puerta y, si puede ser, cocina.",
        "Porque não tem porta. Procuro um apartamento que tenha porta e, se possível, cozinha.",
        "tenga|tiene|tener",
      ),
      line(
        "Casero",
        "Si paga la fianza hoy, le pongo la puerta.",
        "Se pagar a caução hoje, eu ponho a porta.",
        "pongo|pone|puesto",
      ),
    ],
    [
      question("¿Qué significa aquí «acogedor»?", "Muy pequeño", "Muy caro", "Bien decorado"),
      question(
        "¿Qué ofrece el casero?",
        "Instalar una puerta",
        "Bajar el precio",
        "Hacer una cocina",
      ),
    ],
  ),
  contas: scene(
    "No dia vinte, o casal confere o que sobrou do salário.",
    "target",
    [
      line("Pablo", "¿Cuánto queda en la cuenta?", "Quanto sobrou na conta?"),
      line(
        "Lucía",
        "Lo justo para la factura de la luz, que vence mañana.",
        "Só o suficiente para a conta de luz, que vence amanhã.",
        "vence|venció|vencen",
      ),
      line(
        "Pablo",
        "¿En qué se nos va el dinero?",
        "Para onde vai o nosso dinheiro?",
        "va|van|vamos",
      ),
      line(
        "Lucía",
        "En comida a domicilio. Doce veces este mes.",
        "Em comida por entrega. Doze vezes este mês.",
      ),
      line("Pablo", "Hoy cocino yo.", "Hoje quem cozinha sou eu."),
      line("Lucía", "Por eso pedimos tantas veces.", "É por isso que pedimos tantas vezes."),
    ],
    [
      question("¿En qué gastan demasiado?", "En comida preparada", "En luz", "En ropa"),
      question(
        "¿Qué insinúa Lucía al final?",
        "Que Pablo cocina mal",
        "Que Pablo gana poco",
        "Que la luz es cara",
      ),
    ],
  ),
  "comprar-online": scene(
    'O pacote diz "entregue", mas a porta diz outra coisa.',
    "target",
    [
      line(
        "Diego",
        "Según la página, mi paquete ya ha llegado.",
        "Segundo o site, meu pacote já chegou.",
        "llegado|llegar|llegando",
      ),
      line("Lucía", "¿Y dónde está?", "E onde está?"),
      line("Diego", "Dice que lo recibió un tal Coco.", "Diz que quem recebeu foi um tal de Coco."),
      line("Lucía", "Coco es el perro del vecino.", "Coco é o cachorro do vizinho."),
      line(
        "Diego",
        "Entonces no es una estafa. Son mis zapatos nuevos.",
        "Então não é um golpe. São os meus sapatos novos.",
        "estafa|garantía|entrega",
      ),
    ],
    [
      question("¿Quién tiene el paquete?", "El perro del vecino", "El cartero", "Una tienda"),
      question(
        "¿Por qué se preocupa Diego al final?",
        "El perro puede morder los zapatos",
        "Pagó dos veces",
        "El vecino se mudó",
      ),
    ],
  ),
  poupar: scene(
    "Avó e neto conversam sobre dinheiro na cozinha.",
    "target",
    [
      line(
        "Abuela",
        "Guarda una parte siempre que puedas.",
        "Guarde uma parte sempre que puder.",
        "puedas|puedes|poder",
      ),
      line(
        "Nieto",
        "Abuela, con lo que gano no alcanza para guardar nada.",
        "Vó, com o que eu ganho não dá para guardar nada.",
      ),
      line("Abuela", "¿Y ese café de cada mañana?", "E esse café de toda manhã?"),
      line(
        "Nieto",
        "Es lo único que me hace feliz antes de las nueve.",
        "É a única coisa que me faz feliz antes das nove.",
      ),
      line(
        "Abuela",
        "Entonces no lo dejes a menos que sea urgente. Pero págame lo que me debes.",
        "Então não largue a menos que seja urgente. Mas me pague o que você me deve.",
        "sea|es|será",
      ),
    ],
    [
      question(
        "¿Qué acepta la abuela?",
        "Que el café merece el gasto",
        "Que ahorrar es inútil",
        "Que el nieto gana bien",
      ),
      question(
        "¿Qué recuerda al final?",
        "Que él le debe dinero",
        "Que hay que ir al banco",
        "Que el café está frío",
      ),
    ],
  ),
};
