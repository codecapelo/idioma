import { line, question, scene, type Scenes } from "../../write.ts";

export const medicinaScenes: Scenes = {
  "med-queixa": scene(
    "Primeira consulta de um paciente que fala pouco.",
    "pt",
    [
      line(
        "Médica",
        "Buenas tardes. ¿Qué lo trae a la consulta?",
        "Boa tarde. O que o traz à consulta?",
        "trae|traigo|traen",
      ),
      line("Paciente", "Me duele el estómago.", "Estou com dor de estômago."),
      line("Médica", "¿Desde cuándo?", "Desde quando?", "Desde|Hasta|Hacia"),
      line("Paciente", "Desde el lunes. Por la noche es peor.", "Desde segunda. À noite é pior."),
      line("Médica", "¿Y qué cenó el domingo?", "E o que o senhor jantou no domingo?"),
      line("Paciente", "Prefiero no decirlo.", "Prefiro não dizer."),
    ],
    [
      question("Quando a dor piora?", "À noite", "De manhã", "Depois de andar"),
      question(
        "O que a médica suspeita?",
        "De algo que ele comeu",
        "De uma queda",
        "De falta de sono",
      ),
    ],
  ),
  "med-sintomas": scene(
    "Uma paciente descreve o que sente ao se levantar.",
    "pt",
    [
      line(
        "Paciente",
        "Tengo mareos cuando me levanto de la cama.",
        "Tenho tonturas quando me levanto da cama.",
        "mareos|mareas|mares",
      ),
      line("Médico", "¿Se ha caído alguna vez?", "A senhora já caiu alguma vez?"),
      line(
        "Paciente",
        "No, pero me agarro a la pared. También siento hormigueo en la mano.",
        "Não, mas me seguro na parede. Também sinto formigamento na mão.",
        "siento|siente|sentir",
      ),
      line("Médico", "¿En las dos manos o solo en una?", "Nas duas mãos ou só em uma?"),
      line("Paciente", "En la derecha.", "Na direita."),
    ],
    [
      question("O que a paciente sente ao levantar?", "Tontura", "Falta de ar", "Dor de cabeça"),
      question("Onde está o formigamento?", "Na mão direita", "Nas duas mãos", "No pé"),
    ],
  ),
  "med-antecedentes": scene(
    "Antes de receitar, a médica revisa o histórico.",
    "pt",
    [
      line(
        "Médica",
        "¿Es alérgico a algún medicamento?",
        "O senhor é alérgico a algum medicamento?",
        "alérgico|enfermo|alergia",
      ),
      line("Paciente", "A la penicilina.", "À penicilina."),
      line(
        "Médica",
        "¿Hay enfermedades del corazón en su familia?",
        "Há doenças do coração na sua família?",
      ),
      line(
        "Paciente",
        "Mi padre tuvo un infarto a los cincuenta años.",
        "Meu pai teve um infarto aos cinquenta anos.",
        "tuvo|tuve|tenía",
      ),
      line("Médica", "¿Y usted cuántos tiene?", "E o senhor, quantos tem?"),
      line("Paciente", "Cuarenta y nueve. Por eso vine.", "Quarenta e nove. Por isso vim."),
    ],
    [
      question("Que remédio ele não pode tomar?", "Penicilina", "Aspirina", "Nenhum"),
      question(
        "Por que ele veio agora?",
        "Está perto da idade em que o pai infartou",
        "Teve um infarto",
        "Fez cinquenta anos",
      ),
    ],
  ),
  "med-exame": scene(
    "O exame físico de um menino que não quer colaborar.",
    "pt",
    [
      line(
        "Médico",
        "Respira hondo, por favor.",
        "Respire fundo, por favor.",
        "Respira|Respire|Respiras",
      ),
      line("Niño", "¿Me va a doler?", "Vai doer?"),
      line(
        "Médico",
        "No. Solo voy a escuchar tus pulmones. ¿Te duele cuando aprieto aquí?",
        "Não. Só vou escutar seus pulmões. Dói quando aperto aqui?",
        "duele|dueles|duelen",
      ),
      line("Niño", "Me da risa.", "Me faz cócegas."),
      line("Médico", "Buena señal.", "Bom sinal."),
    ],
    [
      question("O que o médico examina primeiro?", "Os pulmões", "Os olhos", "A garganta"),
      question(
        "O menino sente dor na barriga?",
        "Não, sente cócegas",
        "Sim, muita",
        "Só quando respira",
      ),
    ],
  ),
  "med-urgencia": scene(
    "A ambulância chega com um ciclista.",
    "pt",
    [
      line(
        "Paramédica",
        "Varón de treinta años. Se golpeó la cabeza y perdió mucha sangre.",
        "Homem de trinta anos. Bateu a cabeça e perdeu muito sangue.",
        "golpeó|golpeé|golpea",
      ),
      line("Médico", "¿Está consciente?", "Está consciente?"),
      line(
        "Paramédica",
        "Llegó inconsciente, pero ya responde.",
        "Chegou inconsciente, mas já responde.",
      ),
      line("Médico", "Señor, ¿sabe dónde está?", "Senhor, sabe onde está?", "está|es|estoy"),
      line("Paciente", "¿Y mi bicicleta?", "E a minha bicicleta?"),
      line("Médico", "Va a estar bien.", "Ele vai ficar bem."),
    ],
    [
      question(
        "O que aconteceu com o paciente?",
        "Bateu a cabeça",
        "Quebrou a perna",
        "Desmaiou de calor",
      ),
      question("Como ele está agora?", "Consciente", "Inconsciente", "Sem pulso"),
    ],
  ),
  "med-exames": scene(
    "A enfermeira explica o preparo do exame de sangue.",
    "pt",
    [
      line(
        "Enfermera",
        "Mañana tiene que venir en ayunas.",
        "Amanhã o senhor tem que vir em jejum.",
        "en|de|a",
      ),
      line("Paciente", "¿Puedo tomar café?", "Posso tomar café?"),
      line(
        "Enfermera",
        "No, solo agua. Y traiga una muestra de orina.",
        "Não, só água. E traga uma amostra de urina.",
      ),
      line(
        "Paciente",
        "¿Cuándo están los resultados?",
        "Quando saem os resultados?",
        "resultados|resfriados|recados",
      ),
      line("Enfermera", "El jueves por la tarde.", "Na quinta à tarde."),
    ],
    [
      question(
        "O que o paciente pode tomar antes do exame?",
        "Só água",
        "Café sem açúcar",
        "Leite",
      ),
      question("Quando sai o resultado?", "Na quinta", "Amanhã", "Na segunda"),
    ],
  ),
  "med-tratamento": scene(
    "A médica explica o diagnóstico a um pai preocupado.",
    "pt",
    [
      line(
        "Médica",
        "Se trata de una infección leve en el oído.",
        "Trata-se de uma infecção leve no ouvido.",
        "trata|trate|tratan",
      ),
      line("Padre", "¿Cuánto dura el tratamiento?", "Quanto dura o tratamento?"),
      line(
        "Médica",
        "Una semana. Si aparece fiebre, vuelva enseguida.",
        "Uma semana. Se aparecer febre, volte logo.",
        "aparece|aparecer|aparezco",
      ),
      line("Padre", "¿Puede ir a la piscina?", "Ele pode ir à piscina?"),
      line("Médica", "Esta semana, no.", "Esta semana, não."),
    ],
    [
      question("O que a criança tem?", "Uma infecção no ouvido", "Febre alta", "Uma alergia"),
      question("O que está proibido por enquanto?", "Piscina", "Escola", "Sorvete"),
    ],
  ),
  "med-receita": scene(
    "Dia de alta, com a receita na mão.",
    "pt",
    [
      line("Médico", "Mañana le damos el alta.", "Amanhã damos alta à senhora.", "damos|da|dimos"),
      line("Paciente", "¡Por fin! ¿Y las pastillas?", "Finalmente! E os comprimidos?"),
      line(
        "Médico",
        "Una cada ocho horas, durante diez días.",
        "Um a cada oito horas, durante dez dias.",
        "cada|toda|todo",
      ),
      line("Paciente", "¿Y si me siento bien antes?", "E se eu me sentir bem antes?"),
      line(
        "Médico",
        "No suspenda el antibiótico, aunque se sienta bien.",
        "Não suspenda o antibiótico, mesmo que se sinta bem.",
      ),
    ],
    [
      question("Por quanto tempo ela toma o remédio?", "Dez dias", "Oito dias", "Até melhorar"),
      question("O que ela não deve fazer?", "Parar antes do fim", "Tomar à noite", "Sair de casa"),
    ],
  ),
  "med-cardio": scene(
    "Um taxista de cinquenta e oito anos sente algo ao subir escadas.",
    "target",
    [
      line("Cardióloga", "¿Qué nota exactamente?", "O que o senhor sente exatamente?"),
      line(
        "Paciente",
        "Una opresión aquí, cuando subo escaleras. Si me paro, se me pasa.",
        "Um aperto aqui, quando subo escadas. Se eu paro, passa.",
        "opresión|impresión|oración",
      ),
      line(
        "Cardióloga",
        "¿Le baja el dolor hacia el brazo?",
        "A dor desce para o braço?",
        "baja|bajan|bajo",
      ),
      line(
        "Paciente",
        "A veces. Pensé que era por conducir.",
        "Às vezes. Achei que era de dirigir.",
      ),
      line(
        "Cardióloga",
        "El electro salió normal, pero ese dolor que aparece con el esfuerzo no lo puedo dejar pasar.",
        "O eletro deu normal, mas essa dor que aparece com o esforço eu não posso deixar passar.",
      ),
    ],
    [
      question(
        "¿Por qué preocupa el síntoma?",
        "Aparece con el esfuerzo y cede con el reposo",
        "Ocurre siempre de noche",
        "Duró un mes",
      ),
      question(
        "¿Qué actitud toma la médica ante un electro normal?",
        "Sigue investigando",
        "Le da el alta",
        "Repite la pregunta",
      ),
    ],
  ),
  "med-pediatria": scene(
    "Pais de primeira viagem no pronto-socorro.",
    "target",
    [
      line(
        "Pediatra",
        "¿Cuántos pañales moja al día?",
        "Quantas fraldas ele molha por dia?",
        "moja|mojan|mojo",
      ),
      line("Madre", "Hoy solo dos. Y no quiere comer.", "Hoje só duas. E não quer comer."),
      line(
        "Pediatra",
        "¿Tiene las vacunas al día?",
        "Ele está com as vacinas em dia?",
        "día|hora|mes",
      ),
      line("Padre", "Sí, todas. ¿Es grave?", "Sim, todas. É grave?"),
      line(
        "Pediatra",
        "Vamos a vigilar que beba. Si no baja la fiebre o sigue mojando poco, tráiganlo de nuevo sin esperar.",
        "Vamos vigiar se ele bebe. Se a febre não baixar ou continuar molhando pouco, tragam de novo sem esperar.",
      ),
    ],
    [
      question(
        "¿Por qué pregunta por los pañales?",
        "Para saber si está deshidratado",
        "Para calcular el peso",
        "Para ver si duerme",
      ),
      question(
        "¿Cuándo deben volver?",
        "Si la fiebre no baja o moja poco",
        "En un mes",
        "Solo si llora",
      ),
    ],
  ),
  "med-mental": scene(
    "A primeira pergunta aberta de uma consulta longa.",
    "target",
    [
      line(
        "Psiquiatra",
        "¿Cómo ha estado de ánimo este mes?",
        "Como tem estado seu humor este mês?",
        "ánimo|alma|animal",
      ),
      line(
        "Paciente",
        "Cansada. He perdido el interés por casi todo, hasta por cocinar.",
        "Cansada. Perdi o interesse por quase tudo, até por cozinhar.",
        "por|para|en",
      ),
      line("Psiquiatra", "¿Y el sueño?", "E o sono?"),
      line(
        "Paciente",
        "Me cuesta conciliarlo. Me quedo mirando el techo y repasando el día.",
        "Tenho dificuldade de pegar no sono. Fico olhando o teto e repassando o dia.",
      ),
      line(
        "Psiquiatra",
        "Gracias por contármelo. No está sola en esto. ¿Quién la acompaña en casa?",
        "Obrigado por me contar. A senhora não está sozinha nisso. Quem está com a senhora em casa?",
      ),
    ],
    [
      question(
        "¿Qué síntomas describe?",
        "Cansancio, desinterés e insomnio",
        "Fiebre y dolor",
        "Mareos",
      ),
      question(
        "¿Qué busca la última pregunta?",
        "Saber si tiene apoyo",
        "Conocer su dirección",
        "Terminar la consulta",
      ),
    ],
  ),
  "med-cirurgia": scene(
    "Na véspera da cirurgia, o paciente faz a pergunta que importa.",
    "target",
    [
      line(
        "Cirujana",
        "La operación durará unas dos horas. No coma ni beba nada desde la medianoche.",
        "A operação vai durar umas duas horas. Não coma nem beba nada a partir da meia-noite.",
        "ni|no|o",
      ),
      line("Paciente", "¿Y si me despierto en medio?", "E se eu acordar no meio?"),
      line(
        "Cirujana",
        "No va a pasar: la anestesista estará a su lado todo el tiempo. ¿Ha tenido problemas con la anestesia?",
        "Não vai acontecer: a anestesista vai estar ao seu lado o tempo todo. Já teve problemas com a anestesia?",
        "tenido|tener|tenía",
      ),
      line(
        "Paciente",
        "Nunca me han operado. ¿Cuántas veces ha hecho usted esto?",
        "Nunca fui operado. Quantas vezes a senhora já fez isso?",
      ),
      line(
        "Cirujana",
        "Más de quinientas. Y nunca con prisa.",
        "Mais de quinhentas. E nunca com pressa.",
      ),
    ],
    [
      question(
        "¿Qué teme el paciente?",
        "Despertarse durante la operación",
        "El precio",
        "La cicatriz",
      ),
      question(
        "¿Cómo lo tranquiliza la cirujana?",
        "Con su experiencia y con calma",
        "Cambiando la fecha",
        "Sin responder",
      ),
    ],
  ),
  "med-ma-noticia": scene(
    "Uma sala silenciosa, uma cadeira puxada para perto.",
    "target",
    [
      line(
        "Médica",
        "¿Prefiere que esperemos a su hija?",
        "Prefere que a gente espere a sua filha?",
        "esperemos|esperamos|esperar",
      ),
      line("Paciente", "No. Dígamelo.", "Não. Pode me dizer."),
      line(
        "Médica",
        "Me temo que no son buenas noticias. El tumor ha vuelto.",
        "Receio que não sejam boas notícias. O tumor voltou.",
        "temo|teme|tema",
      ),
      line(
        "Narrador",
        "La médica no llenó el silencio. Esperó.",
        "A médica não preencheu o silêncio. Esperou.",
      ),
      line("Paciente", "¿Y ahora qué hacemos?", "E agora, o que fazemos?"),
      line(
        "Médica",
        "Ahora, lo que usted necesite. No tiene que decidir nada hoy.",
        "Agora, o que o senhor precisar. Não tem que decidir nada hoje.",
      ),
    ],
    [
      question(
        "¿Qué hace bien la médica?",
        "Respeta el silencio y el ritmo del paciente",
        "Explica cada detalle técnico",
        "Cambia de tema",
      ),
      question("¿Qué le ofrece?", "Tiempo para decidir", "Una operación inmediata", "Otra opinión"),
    ],
  ),
  "med-consentimento": scene(
    "Um paciente quer entender antes de assinar.",
    "target",
    [
      line(
        "Paciente",
        "Aquí dice que puede haber complicaciones. ¿Me voy a morir?",
        "Aqui diz que pode haver complicações. Eu vou morrer?",
      ),
      line(
        "Médico",
        "Es muy poco probable: ocurre en uno de cada mil casos.",
        "É muito pouco provável: acontece em um de cada mil casos.",
        "de|en|a",
      ),
      line("Paciente", "¿Y si cambio de opinión?", "E se eu mudar de ideia?"),
      line(
        "Médico",
        "Puede hacerlo cuando quiera, incluso en la puerta del quirófano. Está en su derecho.",
        "Pode fazer isso quando quiser, até na porta do centro cirúrgico. Está no seu direito.",
        "quiera|quiere|querer",
      ),
      line(
        "Paciente",
        "Entonces explíquemelo otra vez, pero sin mirar el papel.",
        "Então me explique de novo, mas sem olhar para o papel.",
      ),
    ],
    [
      question(
        "¿Qué garantiza el médico?",
        "Que puede negarse en cualquier momento",
        "Que no hay riesgos",
        "Que será rápido",
      ),
      question(
        "¿Qué pide el paciente al final?",
        "Una explicación más humana",
        "Otro médico",
        "Una copia",
      ),
    ],
  ),
  "med-caso": scene(
    "Sessão clínica: três médicos e uma febre sem dono.",
    "target",
    [
      line(
        "Residente",
        "El cuadro cursa con fiebre y dolor articular desde hace tres semanas.",
        "O quadro apresenta febre e dor articular há três semanas.",
        "cursa|cruza|cursó",
      ),
      line("Jefa", "¿Qué ha descartado?", "O que você descartou?"),
      line(
        "Residente",
        "Infección y lupus. De confirmarse el hallazgo de la eco, sería una endocarditis.",
        "Infecção e lúpus. Se for confirmado o achado do eco, seria uma endocardite.",
        "confirmarse|confirmado|confirmar",
      ),
      line(
        "Adjunto",
        "¿Alguien le preguntó por el dentista?",
        "Alguém perguntou a ele sobre o dentista?",
      ),
      line("Residente", "… No.", "… Não."),
      line(
        "Jefa",
        "Pues ahí empieza la historia clínica.",
        "Pois é aí que começa a história clínica.",
      ),
    ],
    [
      question(
        "¿Qué se les había pasado por alto?",
        "Preguntar por un procedimiento dental",
        "Pedir una ecografía",
        "Tomar la temperatura",
      ),
      question(
        "¿Qué lección da la jefa?",
        "Hay que interrogar bien al paciente",
        "Hay que operar",
        "Hay que repetir la eco",
      ),
    ],
  ),
  "med-pesquisa": scene(
    "A plateia aperta a autora do estudo.",
    "target",
    [
      line(
        "Investigadora",
        "La mortalidad fue menor en el grupo tratado, frente al control.",
        "A mortalidade foi menor no grupo tratado, em relação ao controle.",
        "tratado|tratada|tratando",
      ),
      line("Público", "¿Cuánto menor?", "Quanto menor?"),
      line(
        "Investigadora",
        "Un veinte por ciento en términos relativos.",
        "Vinte por cento em termos relativos.",
      ),
      line("Público", "¿Y en absolutos?", "E em absolutos?"),
      line(
        "Investigadora",
        "Un punto. Conviene interpretarlo con cautela.",
        "Um ponto. Convém interpretar com cautela.",
        "interpretarlo|interpretar|interpretado",
      ),
      line(
        "Público",
        "Le agradezco que no lo haya escondido.",
        "Agradeço que não tenha escondido isso.",
      ),
    ],
    [
      question(
        "¿Por qué insiste el público?",
        "La cifra relativa puede engañar",
        "No oyó bien",
        "Quiere el fármaco",
      ),
      question("¿Qué demuestra la investigadora?", "Honestidad", "Inseguridad", "Enfado"),
    ],
  ),
  "med-entrelinhas": scene(
    'Uma senhora veio "só acompanhar" o marido.',
    "target",
    [
      line(
        "Marido",
        "El que está malo soy yo. Ella solo viene a acompañar.",
        "Quem está doente sou eu. Ela só veio acompanhar.",
      ),
      line(
        "Médica",
        "¿Y usted, señora? Ha adelgazado desde la última vez.",
        "E a senhora? Emagreceu desde a última vez.",
      ),
      line(
        "Señora",
        "No será nada. Cosas de la edad.",
        "Não deve ser nada. Coisas da idade.",
        "edad|época|verdad",
      ),
      line(
        "Narrador",
        "Le restaba importancia, pero no soltaba el bolso.",
        "Ela minimizava, mas não largava a bolsa.",
        "restaba|sumaba|resta",
      ),
      line(
        "Médica",
        "La semana que viene tengo un hueco. Me gustaría verla a usted sola.",
        "Na semana que vem tenho um horário. Eu gostaria de ver a senhora sozinha.",
      ),
      line("Señora", "¿A qué hora?", "A que horas?"),
    ],
    [
      question(
        "¿Qué detecta la médica?",
        "Que la señora también necesita ayuda",
        "Que el marido miente",
        "Que se pelearon",
      ),
      question(
        "¿Qué revela la rapidez de la última respuesta?",
        "Que quería que se lo preguntaran",
        "Que tiene prisa",
        "Que no piensa ir",
      ),
    ],
  ),
  "med-fim-de-vida": scene(
    "A família decide com a equipe o que ainda faz sentido.",
    "target",
    [
      line("Hijo", "¿Es que nos rendimos?", "Então a gente desiste?"),
      line(
        "Médico",
        "No se trata de rendirse, sino de cuidar de otra manera.",
        "Não se trata de desistir, e sim de cuidar de outra maneira.",
        "sino|pero|si",
      ),
      line("Hijo", "¿Va a sufrir?", "Ele vai sofrer?"),
      line(
        "Médico",
        "Haremos todo lo posible para que no. Él pidió estar en casa y oír la radio.",
        "Faremos todo o possível para que não. Ele pediu para ficar em casa e ouvir rádio.",
      ),
      line("Hijo", "Siempre la ponía demasiado alta.", "Ele sempre punha alto demais."),
      line(
        "Médico",
        "Pues que la ponga como quiera.",
        "Pois que ponha como quiser.",
        "quiera|quiere|querrá",
      ),
    ],
    [
      question(
        "¿Qué cambia en el objetivo del cuidado?",
        "Se busca el bienestar, no la curación",
        "Se busca otro hospital",
        "Se suspende toda atención",
      ),
      question(
        "¿Qué se respeta?",
        "La voluntad del paciente",
        "El horario del hospital",
        "La opinión del hijo",
      ),
    ],
  ),
  "med-laudo": scene(
    "Um perito lê o laudo que contradiz a testemunha.",
    "target",
    [
      line(
        "Perito",
        "Según consta en la historia clínica, ingresó a las tres con una fractura.",
        "Segundo consta no prontuário, ele deu entrada às três com uma fratura.",
        "consta|conste|costa",
      ),
      line(
        "Jueza",
        "El testigo dice que se cayó de una silla.",
        "A testemunha diz que ele caiu de uma cadeira.",
      ),
      line(
        "Perito",
        "Las lesiones no son compatibles con esa versión, señoría.",
        "As lesões não são compatíveis com essa versão, excelência.",
        "compatibles|compatible|competentes",
      ),
      line("Jueza", "¿Y con cuál lo son?", "E com qual são?"),
      line(
        "Perito",
        "Con una caída de cuatro metros. O con una silla muy alta.",
        "Com uma queda de quatro metros. Ou com uma cadeira muito alta.",
      ),
    ],
    [
      question(
        "¿Qué pone en duda el perito?",
        "El relato del testigo",
        "La hora de ingreso",
        "La fractura",
      ),
      question(
        "¿Qué altura sugieren las lesiones?",
        "Mucho mayor que la de una silla",
        "La de una cama",
        "Ninguna",
      ),
    ],
  ),
  "med-palestra": scene(
    "O encerramento de uma palestra sobre incerteza.",
    "target",
    [
      line(
        "Ponente",
        "Si se me permite la metáfora, el diagnóstico es un mapa dibujado de noche.",
        "Se me permitem a metáfora, o diagnóstico é um mapa desenhado de noite.",
        "permite|permita|permiten",
      ),
      line(
        "Ponente",
        "Lejos de zanjar las dudas, cada prueba enciende una linterna más.",
        "Longe de encerrar as dúvidas, cada exame acende mais uma lanterna.",
        "zanjar|zanja|sanar",
      ),
      line("Público", "¿Y si las linternas se contradicen?", "E se as lanternas se contradizem?"),
      line(
        "Ponente",
        "Entonces mire al paciente: suele saber por dónde ha venido.",
        "Então olhe para o paciente: ele costuma saber por onde veio.",
      ),
      line(
        "Ponente",
        "Si se quedan con una sola idea, que sea esta.",
        "Se ficarem com uma só ideia, que seja esta.",
      ),
    ],
    [
      question(
        "¿Qué idea central transmite?",
        "Escuchar al paciente orienta más que las pruebas solas",
        "Las pruebas nunca fallan",
        "Hay que trabajar de noche",
      ),
      question(
        "¿Qué representan las linternas?",
        "Las pruebas médicas",
        "Los médicos",
        "Los errores",
      ),
    ],
  ),
};
