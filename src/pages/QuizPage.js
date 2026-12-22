import { icon } from '../components/icons.js?v=20261001-1';
import { loadPublicQuizScores, saveQuizScore } from '../../database/firestore.js?v=20261001-1';
import { SUNDAY_SCHOOL_LESSONS, getLessonReleaseDate, isLessonReleased } from '../data/sundaySchoolLessons.js?v=20261007-1';
import { getBibleBook } from '../services/bibleService.js?v=20261002-1';
import {
  getStreakSummary,
  markTodayCompleted,
  readReaderPrefs,
  readStudentName,
  writeReaderPrefs,
  writeStudentName,
} from '../services/ebdStreakService.js?v=20261221-ebd1';

export const QUIZ_ID = 'licoes-1-11';
const POINTS_PER_QUESTION = 50;
const LOCAL_KEY = 'zuriel:quiz-scores:v1';

const QUESTIONS = [
  {
    lesson: 1,
    text: 'Na visão bíblica, como o tempo e a História são apresentados?',
    options: ['Como ciclos sem propósito', 'Como uma linha guiada por Deus, com começo, desenvolvimento e fim', 'Como resultado apenas do acaso', 'Como uma realidade sem esperança'],
    answer: 1,
  },
  {
    lesson: 2,
    text: 'Qual é uma das funções da escrita e da oralidade destacadas na Lição 2?',
    options: ['Apagar a memória do povo', 'Preservar e transmitir a Palavra de Deus entre as gerações', 'Substituir a fé pela técnica', 'Impedir a comunicação da comunidade'],
    answer: 1,
  },
  {
    lesson: 3,
    text: 'Como Ciência e fé são descritas na Lição 3?',
    options: ['Como inimigas que nunca dialogam', 'Como perspectivas complementares: a Ciência investiga o “como” e a fé aponta o “porquê”', 'Como áreas sem relação com a vida', 'Como formas de conhecimento que rejeitam a responsabilidade'],
    answer: 1,
  },
  {
    lesson: 4,
    text: 'O exemplo de Bezalel ensina que a criatividade e a habilidade técnica podem ser:',
    options: ['Dons concedidos por Deus para servir e glorificá-Lo', 'Sinais de independência em relação a Deus', 'Recursos úteis apenas para guerras', 'Talentos que devem ser escondidos'],
    answer: 0,
  },
  {
    lesson: 5,
    text: 'Qual é o limite da inteligência artificial apresentado na Lição 5?',
    options: ['Ela nunca processa informações', 'Ela pode imitar inteligência, mas não possui espiritualidade nem capacidade de amar como o ser humano', 'Ela é superior à dignidade humana', 'Ela substitui o relacionamento com Deus'],
    answer: 1,
  },
  {
    lesson: 6,
    text: 'Qual princípio deve orientar o uso cristão da tecnologia?',
    options: ['A busca por controle e vantagem pessoal', 'O amor ao próximo, a justiça e o bem comum', 'A rejeição de toda inovação', 'A exposição de toda informação privada'],
    answer: 1,
  },
  {
    lesson: 7,
    text: 'Qual equilíbrio a comunicação digital da Igreja deve buscar?',
    options: ['Trocar completamente a comunhão presencial por telas', 'Usar as plataformas para alcançar pessoas, sem perder a profundidade e o contato humano', 'Publicar qualquer conteúdo para obter alcance', 'Evitar toda conversa sobre o Evangelho na internet'],
    answer: 1,
  },
  {
    lesson: 8,
    text: 'Qual princípio orienta a reflexão cristã sobre biotecnologia?',
    options: ['A vida humana é sagrada e deve ser respeitada desde a concepção', 'A ciência pode buscar qualquer aperfeiçoamento sem limites', 'A vida tem valor apenas quando é saudável', 'A tecnologia deve ocupar o lugar do Criador'],
    answer: 0,
  },
  {
    lesson: 9,
    text: 'Por que a coleta de dados sem transparência é um problema ético?',
    options: ['Porque impede qualquer avanço tecnológico', 'Porque pode invadir a intimidade e ferir o respeito ao próximo', 'Porque torna a internet mais rápida', 'Porque elimina a necessidade de responsabilidade'],
    answer: 1,
  },
  {
    lesson: 10,
    text: 'Quando a tecnologia se transforma em idolatria?',
    options: ['Quando é usada como ferramenta para o bem', 'Quando passa a substituir Deus e dominar o tempo, a mente e os sentimentos', 'Quando ajuda na comunicação', 'Quando é usada com sabedoria e domínio próprio'],
    answer: 1,
  },
  {
    lesson: 11,
    text: 'Qual é a mensagem central de esperança destacada nas profecias apocalípticas?',
    options: ['O medo deve controlar todas as decisões', 'A tecnologia determina o futuro da humanidade', 'Deus conduz a História, Cristo vence e a esperança impulsiona uma vida fiel', 'As profecias não precisam de estudo cuidadoso'],
    answer: 2,
  },
];

const DEVOTIONALS = [
  {
    lesson: 1,
    title: 'A singularidade da visão bíblica do tempo e da história',
    reference: 'Apocalipse 21:1; Romanos 8:18',
    verse: '“Eis que faço novas todas as coisas.” (Ap 21:5)',
    quote: '“A história não caminha para o acaso; ela caminha nas mãos soberanas do Deus que promete restaurar todas as coisas.”',
    text: 'A Bíblia apresenta a História como uma jornada linear, conduzida pela soberania de Deus. Cristo é o centro dessa história, e o verdadeiro progresso aparece no crescimento espiritual, no conhecimento de Deus e na expansão do Seu Reino. A promessa de um novo céu e uma nova terra sustenta nossa esperança.',
    practice: 'Hoje, escolha uma atitude de santidade e esperança que aponte para o futuro de Deus.',
  },
  {
    lesson: 2,
    title: 'A tecnologia no contexto bíblico',
    reference: 'Provérbios 8:12',
    verse: '“Depois, falou o Senhor a Moisés, dizendo: Eis que eu tenho chamado por nome a Bezalel [...] e o enchi do Espírito de Deus, e de sabedoria, e de entendimento, e de Ciência em todo artifício.” (Êx 31:1-3)',
    quote: '“Toda habilidade técnica, quando entregue nas mãos de Deus, torna-se instrumento de serviço, beleza e adoração.”',
    text: 'A Bíblia é uma janela para o passado e mostra como agricultura, metalurgia, construção, escrita e comunicação oral moldaram a vida no Oriente Médio antigo. O Templo de Salomão exigiu planejamento, organização e domínio técnico, enquanto a Palavra foi preservada e transmitida entre gerações.',
    practice: 'Use hoje uma habilidade ou ferramenta como um dom para servir alguém e glorificar a Deus.',
  },
  {
    lesson: 3,
    title: 'Ciência e fé: aliadas ou rivais?',
    reference: 'Daniel 12:3-4',
    verse: '“Pela fé, entendemos que os mundos, pela palavra de Deus, foram criados; de maneira que aquilo que se vê não foi feito do que é aparente.” (Hb 11:3)',
    quote: '“A Ciência investiga o como da criação; a fé revela o porquê e nos conduz ao coração do Criador.”',
    text: 'A leitura semanal conduz da criação revelada nos céus (Sl 19.1-4) à percepção dos atributos invisíveis de Deus (Rm 1.20), à fé que sustenta o conhecimento (Hb 11.1-3), ao crescimento em Ciência e virtude (2Pe 1.5,6), ao cuidado com filosofias vazias (Cl 2.8) e ao amor ao próximo como princípio ético (Mt 22.39). Ciência e fé podem caminhar juntas sob a verdade da Palavra.',
    practice: 'Leia o texto do dia, agradeça a Deus pela criação e pense em como o conhecimento pode servir ao próximo e glorificar o Criador.',
  },
  {
    lesson: 4,
    title: 'A evolução das ferramentas',
    reference: '1 Reis 7:9',
    verse: '“Tudo quanto fizerdes, fazei-o para a glória de Deus.” (1Co 10:31)',
    quote: '“Criar e inovar refletem a imagem de Deus em nós, mas o caráter de quem usa a ferramenta define o seu fruto.”',
    text: 'A capacidade de criar e inovar é uma expressão da imagem de Deus. Bezalel recebeu habilidade para construir o Tabernáculo, mostrando que arte e técnica podem ser graça comum. Entretanto, a tecnologia é ambígua: pode promover o bem ou ser usada para destruição, dependendo do caráter de quem a utiliza.',
    practice: 'Antes de usar uma tecnologia, pergunte: isto edifica, serve ao bem comum e honra a Deus?',
  },
  {
    lesson: 5,
    title: 'Inteligência artificial e criação divina',
    reference: 'Salmo 139:6',
    verse: '“Criou Deus, pois, o homem à sua imagem, à imagem de Deus o criou.” (Gn 1:27)',
    quote: '“Máquinas podem processar dados em segundos, mas somente o ser humano carrega a imagem de Deus e a capacidade de amar.”',
    text: 'A inteligência artificial pode simular funções cognitivas e processar muitos dados, mas continua sendo uma ferramenta criada por pessoas. A dignidade humana é singular porque inclui racionalidade, criatividade, espiritualidade e relacionamento com Deus. Nenhuma máquina substitui o amor genuíno ou a Imago Dei.',
    practice: 'Use a IA com honestidade, justiça e responsabilidade, sem diminuir o valor de nenhuma pessoa.',
  },
  {
    lesson: 6,
    title: 'Tecnologia e ética cristã',
    reference: 'Romanos 14:21',
    verse: '“E tudo quanto fizerdes, fazei-o de todo o coração, como para o Senhor e não para homens.” (Cl 3:23-24)',
    quote: '“A verdadeira liberdade digital não é fazer tudo o que a tela permite, mas escolher o que honra a Cristo.”',
    text: 'A tecnologia não é boa ou má por si só; o uso é orientado pelas motivações e pelos impactos. O amor ao próximo, a mordomia da criação, a busca da verdade e o bem comum devem guiar nossas escolhas. Isso inclui evitar difamação, cyberbullying, desinformação e dependência.',
    practice: 'Revise uma atitude digital e troque uma reação impulsiva por uma resposta sábia e edificante.',
  },
  {
    lesson: 7,
    title: 'Comunicação digital e evangelização',
    reference: 'Atos 1:8',
    verse: '“E disse-lhes: Ide por todo o mundo, pregai o Evangelho a toda criatura.” (Mc 16:15)',
    quote: '“As redes podem levar a mensagem longe, mas é a vida transformada que dá peso e verdade ao Evangelho.”',
    text: 'As plataformas digitais ampliam o alcance da Igreja e podem levar o Evangelho a pessoas distantes. Porém, velocidade não deve produzir superficialidade. Conteúdo relevante, verdade, mansidão e relacionamento presencial continuam essenciais para uma comunicação cristã autêntica.',
    practice: 'Compartilhe uma mensagem que edifique alguém e procure também fortalecer um relacionamento presencial.',
  },
  {
    lesson: 8,
    title: 'A biotecnologia e a santidade da vida',
    reference: 'Salmo 139:13-16',
    verse: '“Pois tu formaste o meu interior, tu me teceste no seio de minha mãe.” (Sl 139:13-14)',
    quote: '“Cada vida humana é obra cuidadosa das mãos de Deus e carrega dignidade sagrada desde o primeiro instante.”',
    text: 'Avanços como terapias genéticas podem aliviar o sofrimento e cuidar da saúde. Ao mesmo tempo, manipulação genética, reprodução assistida e descarte de embriões exigem discernimento. A vida humana tem dignidade desde a concepção, e a Ciência deve ser praticada com sabedoria, humildade e respeito ao Criador.',
    practice: 'Ore por sabedoria para defender a vida e tratar cada pessoa com compaixão e dignidade.',
  },
  {
    lesson: 9,
    title: 'Privacidade e controle no mundo digital',
    reference: 'Levítico 19:16',
    verse: '“Para onde me irei do teu Espírito, ou para onde fugirei da tua face?” (Sl 139:7-8)',
    quote: '“Enquanto o olhar de Deus protege e acolhe, a ética cristã nos chama a guardar a intimidade e a dignidade do próximo.”',
    text: 'A vigilância tecnológica e a coleta massiva de dados podem invadir a intimidade e ameaçar a liberdade. O olhar de Deus é perfeito e amoroso; já o controle humano sem ética pode manipular e oprimir. Justiça, transparência, consentimento e respeito ao próximo são indispensáveis.',
    practice: 'Confira as permissões de um aplicativo e escolha proteger seus dados e os dados de outras pessoas.',
  },
  {
    lesson: 10,
    title: 'Os perigos da idolatria tecnológica',
    reference: '1 Coríntios 10:14',
    verse: '“Portanto, meus amados, fugi da idolatria.” (1Co 10:14)',
    quote: '“A tecnologia foi criada para servir à vida; quando ela domina nosso tempo e paz, é hora de devolver o trono a Cristo.”',
    text: 'A tecnologia se torna um ídolo quando ocupa o lugar de Deus, domina o tempo e promete uma realização que só Cristo pode oferecer. Consumo, validação por curtidas e dependência digital podem afastar a pessoa da comunhão e do propósito. A ferramenta deve servir à vida, e não escravizar o coração.',
    practice: 'Separe um período sem telas para buscar a Deus e estar presente com sua família ou comunidade.',
  },
  {
    lesson: 11,
    title: 'As profecias apocalípticas e os avanços tecnológicos',
    reference: 'Apocalipse 13:15-18',
    verse: '“Eis que faço novas todas as coisas.” (Ap 21:5)',
    quote: '“O futuro não pertence ao medo nem às máquinas; o futuro pertence a Cristo, que conduz a História em vitória.”',
    text: 'As profecias devem ser estudadas com reverência, contexto e humildade. A tecnologia pode criar estruturas de comunicação, vigilância e controle que tornam certos cenários plausíveis, mas não determina o futuro. A mensagem central do Apocalipse é esperança: Deus conduz a História, Cristo vence e o povo é chamado a perseverar.',
    practice: 'Troque o medo do futuro por uma ação fiel hoje: ore, sirva e viva com propósito.',
  },
];

const LESSON_KEYWORDS = {
  1: { term: 'Kairós', lang: 'Grego · Tempo de Deus', meaning: 'O tempo oportuno conduzido pela soberania divina, no qual cada geração é chamada a viver com esperança ativa.' },
  2: { term: 'Chokmah', lang: 'Hebraico · Sabedoria Prática', meaning: 'Habilidade técnica aliada ao temor do Senhor, como visto em Bezalel ao consagrar seu ofício para a glória de Deus.' },
  3: { term: 'Pistis & Gnosis', lang: 'Grego · Fé e Conhecimento', meaning: 'A fé madura não teme investigar a criação; ela une razão humilde e reverência diante do Criador.' },
  4: { term: 'Mordomia', lang: 'Princípio Bíblico', meaning: 'Administrar com responsabilidade criativa tudo o que Deus confia às nossas mãos, incluindo ferramentas e inovação.' },
  5: { term: 'Imago Dei', lang: 'Latim · Imagem de Deus', meaning: 'A dignidade singular do ser humano criado para amar, criar e se relacionar com Deus — algo que nenhuma máquina substitui.' },
  6: { term: 'Agape', lang: 'Grego · Amor Prático', meaning: 'O critério ético que orienta cada escolha digital: buscar a verdade, a justiça e a edificação real do próximo.' },
  7: { term: 'Kerygma', lang: 'Grego · Proclamação', meaning: 'Anunciar o Evangelho com fidelidade e mansidão, usando o alcance digital como ponte para comunhão verdadeira.' },
  8: { term: 'Santidade da Vida', lang: 'Princípio Bíblico', meaning: 'Reconhecer que cada ser humano tem valor sagrado desde a concepção, acima de qualquer interesse técnico.' },
  9: { term: 'Integridade', lang: 'Princípio Ético', meaning: 'Transparência, respeito à intimidade do próximo e fidelidade diante de Deus, mesmo quando ninguém está olhando.' },
  10: { term: 'Enkrateia', lang: 'Grego · Domínio Próprio', meaning: 'A liberdade gerada pelo Espírito para usar a tecnologia como ferramenta sem ser dominado por telas e notificações.' },
  11: { term: 'Diákrisis', lang: 'Grego · Discernimento', meaning: 'Capacidade espiritual desenvolvida na comunhão diária com Deus para ler os sinais do tempo sem medo e com firme esperança.' },
};

const DEVOTIONAL_DETAILS = {
  1: { context: 'Hoje você vai olhar para a História com os olhos da esperança bíblica: Deus não abandonou a criação e conduz todas as coisas para a restauração em Cristo.', reflection: 'O progresso que Deus deseja começa dentro de nós: conhecer Sua Palavra, amadurecer na fé e viver de modo coerente com a esperança.', questions: ['Onde tenho procurado segurança para o futuro?', 'Que atitude de santidade posso praticar hoje?', 'Como minha esperança pode encorajar alguém?'], prayer: 'Senhor, firma meu coração na Tua promessa e ensina-me a viver o presente com esperança e fidelidade.' },
  2: { context: 'A revista mostra que ferramentas, construção, escrita e comunicação já faziam parte da vida bíblica. A questão não é fugir da técnica, mas consagrá-la ao serviço.', reflection: 'Deus pode usar sua habilidade profissional, criatividade e ferramentas simples para abençoar pessoas e preservar a verdade.', questions: ['Que habilidade Deus me deu?', 'Como posso usá-la para servir?', 'Minha forma de comunicar transmite verdade?'], prayer: 'Deus, recebe minhas habilidades e guia minhas mãos para que tudo o que eu fizer sirva ao bem e glorifique o Teu nome.' },
  3: { context: 'A leitura semanal começa contemplando os céus que declaram a Glória de Deus e segue mostrando que Seus atributos são percebidos na criação. Depois, a fé fundamenta o que não vemos e o amor ao próximo orienta o uso do conhecimento.', reflection: 'Aprender não diminui a fé. A sabedoria nasce quando observação, conhecimento, humildade e amor caminham juntos sob a verdade da Palavra.', questions: ['O que a leitura de hoje revela sobre o Criador?', 'Como posso acrescentar conhecimento à minha fé?', 'Que atitude de amor ao próximo deve orientar o uso do que aprendi?'], prayer: 'Senhor, ajuda Tua Igreja a dialogar com a Ciência sem abandonar a Verdade da Palavra. Dá-nos humildade e amor para usar todo conhecimento para a Tua Glória.' },
  4: { context: 'De ferramentas antigas às tecnologias atuais, a capacidade de criar revela parte da criatividade recebida de Deus. Toda inovação também exige discernimento.', reflection: 'Antes de perguntar se posso usar algo, pergunte se isso edifica, protege pessoas e honra a Deus.', questions: ['Que tecnologia facilita meu serviço?', 'Que uso precisa de limite?', 'Quem pode ser afetado pela minha escolha?'], prayer: 'Pai, dá-me criatividade com domínio próprio e ajuda-me a escolher aquilo que promove vida e justiça.' },
  5: { context: 'A inteligência artificial pode acelerar tarefas, mas não possui a dignidade, a consciência moral e o relacionamento com Deus que pertencem ao ser humano.', reflection: 'Nenhum algoritmo define o valor de uma pessoa. A Imago Dei não pode ser automatizada, copiada ou substituída.', questions: ['Tenho tratado pessoas como números?', 'Onde preciso ser mais transparente ao usar IA?', 'Como posso proteger quem é mais vulnerável?'], prayer: 'Senhor, preserva em mim o respeito pela dignidade humana e dá-me honestidade para usar a tecnologia.' },
  6: { context: 'A ética cristã olha para motivações e consequências. Verdade, justiça, amor ao próximo e domínio próprio devem acompanhar cada escolha digital.', reflection: 'Liberdade não é fazer tudo o que uma ferramenta permite; é escolher o que edifica mesmo quando ninguém está observando.', questions: ['Minha fala digital edifica?', 'Que hábito precisa ser interrompido?', 'Como posso reparar um dano causado?'], prayer: 'Deus, guarda minhas palavras e escolhas. Que minha presença digital seja marcada por verdade, graça e responsabilidade.' },
  7: { context: 'A Igreja pode alcançar pessoas distantes pela comunicação digital, mas o Evangelho continua sendo relacionamento, cuidado, discipulado e presença.', reflection: 'Alcance é uma ponte, não o destino. A mensagem precisa ser verdadeira e levar a uma vida transformada.', questions: ['O que tenho compartilhado?', 'Tenho ouvido antes de responder?', 'Quem precisa de uma conversa cuidadosa hoje?'], prayer: 'Senhor, usa minhas palavras para alcançar e acolher. Ensina-me a comunicar o Evangelho com verdade e mansidão.' },
  8: { context: 'A biotecnologia pode aliviar sofrimento, mas os limites da manipulação genética e da reprodução assistida exigem respeito à santidade da vida.', reflection: 'Cuidar da vida é diferente de controlar o valor da vida. A ciência precisa caminhar com humildade, compaixão e ética.', questions: ['Como posso defender os vulneráveis?', 'Tenho reduzido alguém às suas limitações?', 'Onde preciso agir com mais compaixão?'], prayer: 'Senhor, ensina-me a valorizar cada vida e a buscar sabedoria para unir conhecimento, cuidado e dignidade.' },
  9: { context: 'Dados revelam muito sobre uma pessoa. A privacidade protege liberdade, intimidade e confiança; por isso, transparência e consentimento são deveres de amor.', reflection: 'Proteger dados também é proteger histórias, famílias e pessoas que confiaram em nós.', questions: ['Quais permissões meus aplicativos têm?', 'Tenho compartilhado informações de outras pessoas?', 'Como posso ser mais transparente?'], prayer: 'Deus, dá-me responsabilidade para cuidar da intimidade do próximo e sabedoria para proteger o que foi confiado a mim.' },
  10: { context: 'Uma ferramenta ocupa o lugar de Deus quando domina atenção, tempo e desejos. A idolatria tecnológica pode parecer normal, mas escraviza silenciosamente.', reflection: 'O que recebe meu primeiro olhar, meu melhor tempo e minha ansiedade revela muito sobre o que governa meu coração.', questions: ['O que mais interrompe minha comunhão?', 'Consigo ficar em silêncio sem uma tela?', 'Que limite pode devolver presença à minha família?'], prayer: 'Jesus, liberta meu coração de toda dependência e ensina-me a usar a tecnologia sem ser usado por ela.' },
  11: { context: 'As profecias pedem reverência e contexto. A tecnologia pode levantar possibilidades, mas não controla o futuro: Deus continua no trono.', reflection: 'A esperança cristã não nega os desafios; ela nos dá coragem para permanecer fiéis enquanto esperamos a vitória de Cristo.', questions: ['O medo do futuro tem guiado minhas decisões?', 'Que fidelidade Deus pede hoje?', 'Como posso testemunhar esperança?'], prayer: 'Senhor, livra-me do medo e da especulação. Faz-me perseverante, fiel e cheio de esperança até a volta de Cristo.' },
};

const WEEKLY_READINGS = {
  1: [['Seg', 'Gn 1.1-5', 'O ponto de partida da História.', 'GEN:1:1'], ['Ter', 'Ec 3.1-8', 'A soberania de Deus no tempo.', 'ECC:3:1'], ['Qua', '1Co 1.18-22', 'Cristo, o centro e o cumprimento da História.', '1CO:1:18'], ['Qui', 'Mt 28.16-20', 'A missão da Igreja na expansão do Reino.', 'MAT:28:16'], ['Sex', 'Hb 1.1-2', 'A revelação progressiva de Deus.', 'HEB:1:1'], ['Sáb', 'Ap 21.1-5', 'A esperança na restauração final.', 'REV:21:1']],
  2: [['Seg', 'Gn 4.22,23', 'A metalurgia e seu uso ambíguo.', 'GEN:4:22'], ['Ter', 'Is 2.4', 'Ferramentas de guerra em ferramentas de paz.', 'ISA:2:4'], ['Qua', 'Êx 5.7', 'A produção de tijolos no Egito.', 'EXO:5:7'], ['Qui', '1Rs 6.14-16', 'A construção do Templo.', '1KI:6:14'], ['Sex', 'Jr 36.2', 'A escrita como preservação da Palavra.', 'JER:36:2'], ['Sáb', 'Dt 6.6,7', 'A comunicação oral da fé.', 'DEU:6:6']],
  3: [['Seg', 'Sl 19.1-4', 'A natureza declara a Glória de Deus.', 'PSA:19:1'], ['Ter', 'Rm 1.20', 'A revelação de Deus na Criação.', 'ROM:1:20'], ['Qua', 'Hb 11.1-3', 'Fé: o fundamento das coisas que não se veem.', 'HEB:11:1'], ['Qui', '2Pe 1.5-6', 'Acrescentando Ciência à fé.', '2PE:1:5'], ['Sex', 'Cl 2.8', 'Advertência contra filosofias vazias.', 'COL:2:8'], ['Sáb', 'Mt 22.39', 'O princípio ético do amor ao próximo.', 'MAT:22:39']],
  4: [['Seg', 'Gn 1.28', 'O mandato cultural: domínio da terra.', 'GEN:1:28'], ['Ter', 'Êx 31.5', 'Bezalel: dom divino para a criação.', 'EXO:31:5'], ['Qua', 'Cl 1.17', 'Tudo subsiste em Cristo.', 'COL:1:17'], ['Qui', 'Gn 4.22-23', 'A ambiguidade da tecnologia e seu mau uso.', 'GEN:4:22'], ['Sex', 'Mt 22.39', 'Amor ao próximo: o fundamento da ética cristã.', 'MAT:22:39'], ['Sáb', '1Co 10.31', 'Façamos tudo para a Glória de Deus.', '1CO:10:31']],
  5: [['Seg', 'Pv 2.6', 'Deus é a fonte da sabedoria e do conhecimento.', 'PRO:2:6'], ['Ter', '1Co 2.16', 'Ter a mente de Cristo.', '1CO:2:16'], ['Qua', 'Cl 3.23', 'Trabalhar para o Senhor em tudo.', 'COL:3:23'], ['Qui', 'Ec 3.11', 'O “mundo” no coração do homem e a transcendência.', 'ECC:3:11'], ['Sex', 'Pv 14.31', 'Honrar a Deus cuidando do necessitado.', 'PRO:14:31'], ['Sáb', 'Cl 2.8', 'Advertência contra filosofias e tradições humanas.', 'COL:2:8']],
  6: [['Seg', 'Lv 19.18', 'Amar o próximo como a si mesmo.', 'LEV:19:18'], ['Ter', 'Fp 2.4', 'O cuidado com o próximo.', 'PHP:2:4'], ['Qua', 'Gn 1.28', 'O mandato da Mordomia.', 'GEN:1:28'], ['Qui', '1Ts 5.21', 'Examinar tudo e reter o bem.', '1TH:5:21'], ['Sex', 'Pv 3.5-6', 'Confiar em Deus e buscar a sabedoria.', 'PRO:3:5'], ['Sáb', 'Jo 8.32', 'Conhecer a Verdade e ser livre.', 'JHN:8:32']],
  7: [['Seg', 'Mt 24.14', 'O Evangelho do Reino pregado em todo o mundo.', 'MAT:24:14'], ['Ter', 'At 2.42', 'Comunhão e Doutrina na Igreja Primitiva.', 'ACT:2:42'], ['Qua', 'Cl 4.6', 'Palavra agradável e temperada com sal.', 'COL:4:6'], ['Qui', 'Jo 8.32', 'A Verdade que liberta contra a desinformação.', 'JHN:8:32'], ['Sex', '1Pe 3.15', 'Preparados para responder com mansidão e temor.', '1PE:3:15'], ['Sáb', 'At 1.8', 'Testemunhas de Cristo até os confins da terra.', 'ACT:1:8']],
  8: [['Seg', 'Gn 1.27', 'A criação do homem à imagem de Deus.', 'GEN:1:27'], ['Ter', 'Jr 1.5', 'Deus nos conhece antes da nossa formação no ventre.', 'JER:1:5'], ['Qua', 'Is 14.12-14', 'Advertência contra o orgulho e a usurpação do lugar de Deus.', 'ISA:14:12'], ['Qui', 'Mt 22.39', 'O maior Mandamento: amar o próximo.', 'MAT:22:39'], ['Sex', 'Tg 1.2-4', 'A paciência como prova da fé.', 'JAS:1:2'], ['Sáb', 'Hb 12.14', 'Seguir a paz e a santificação.', 'HEB:12:14']],
  9: [['Seg', 'Pv 11.13', 'O perigo da fofoca e o respeito ao segredo.', 'PRO:11:13'], ['Ter', 'Mq 6.8', 'Praticar a justiça e amar a misericórdia.', 'MIC:6:8'], ['Qua', 'Pv 13.11', 'Advertência contra a riqueza adquirida com vaidade.', 'PRO:13:11'], ['Qui', 'Pv 14.15', 'O prudente atenta para os próprios passos.', 'PRO:14:15'], ['Sex', 'Gl 5.13', 'Chamados à liberdade para servir em amor.', 'GAL:5:13'], ['Sáb', 'Pv 24.3,4', 'A sabedoria edifica a casa.', 'PRO:24:3']],
  10: [['Seg', 'Êx 20.3', 'O primeiro Mandamento.', 'EXO:20:3'], ['Ter', 'Sl 20.7', 'Nossa confiança está no Senhor.', 'PSA:20:7'], ['Qua', 'Rm 12.2', 'Não se conformar com o mundo, mas transformar a mente.', 'ROM:12:2'], ['Qui', 'Mt 6.24', 'Não é possível servir a Deus e a Mamom.', 'MAT:6:24'], ['Sex', '1Co 6.12', 'Tudo me é lícito, mas não me deixarei dominar.', '1CO:6:12'], ['Sáb', 'Jo 14.6', 'Cristo: o Caminho, a Verdade e a Vida.', 'JHN:14:6']],
  11: [['Seg', 'Ap 1.1-8', 'A revelação de Jesus Cristo.', 'REV:1:1'], ['Ter', 'Mt 24.4-14', 'Perseverar sem medo.', 'MAT:24:4'], ['Qua', 'Dn 7.13-14', 'O reino eterno do Filho.', 'DAN:7:13'], ['Qui', 'Ap 13.15-18', 'Discernimento diante do poder.', 'REV:13:15'], ['Sex', 'Ap 14.6-13', 'Fidelidade até o fim.', 'REV:14:6'], ['Sáb', 'Ap 21.1-5', 'Deus faz novas todas as coisas.', 'REV:21:1']],
};

const FULL_PASSAGE_ROUTES = { 1: 'REV:21:1', 2: 'PRO:8:12', 3: 'HEB:11:1', 4: '1CO:10:31', 5: 'GEN:1:27', 6: 'COL:3:23', 7: 'ACT:1:8', 8: 'PSA:139:13', 9: 'PSA:139:7', 10: '1CO:10:14', 11: 'REV:21:1' };

const STEP_LABELS = ['Citação', 'Passagem', 'Devocional', 'Diário', 'Oração', 'Questionário'];

let scoresUnsubscribe;
let latestMergedScores = [];

function stopNarration() {
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch { /* ignore */ }
}

function speakText(text, rate, { onStart, onProgress, onEnd, onUnsupported }) {
  if (!('speechSynthesis' in window)) {
    onUnsupported?.();
    return;
  }
  stopNarration();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'pt-BR';
  utter.rate = rate || 1;
  utter.onstart = () => onStart?.();
  utter.onboundary = (ev) => {
    if (text.length > 0) {
      onProgress?.(Math.min(100, Math.round((ev.charIndex / text.length) * 100)));
    }
  };
  utter.onend = () => onEnd?.();
  utter.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utter);
}

export function renderQuiz(root, navigate, route = 'devotional') {
  stopNarration();
  scoresUnsubscribe?.();
  root.closest('.app-shell')?.classList.add('devotional-shell');
  const streak = getStreakSummary();
  const monthName = new Date().toLocaleDateString('pt-BR', { month: 'long' });

  root.innerHTML = `
    <section class="quiz-page ebd-pro-page fade-in">
      <div class="ebd-top-nav-row">
        <button class="quiz-back-link" type="button" data-route="ebd">${icon('arrow-left')} Escola Bíblica</button>
        <span class="ebd-top-streak-chip">
          <svg width="13" height="17" viewBox="0 0 56 76" aria-hidden="true"><path fill="currentColor" d="M29 2c6 13-5 19 1 29 4 7 11 7 13 15 3 12-6 25-20 28 6-5 8-10 6-15-2-4-6-5-7-10-2-7 5-12 6-19-6 6-16 12-17 23-7-10-4-19 3-27C21 18 28 12 29 2Z"/></svg>
          <span data-header-streak>${streak.streak} ${streak.streak === 1 ? 'dia' : 'dias'} de ofensiva</span>
        </span>
      </div>

      <div class="quiz-layout">
        <div class="quiz-stage" data-quiz-stage></div>

        <aside class="quiz-ranking ebd-ranking-card" data-ranking-panel>
          <div class="ebd-ranking-header">
            <small>Ranking Geral · ${escapeHtml(monthName)}</small>
            <h3>Constância da EBD</h3>
          </div>
          <div data-ranking-list><p class="empty">Carregando ranking...</p></div>
          <div class="ebd-prize-banner">
            <span class="ebd-prize-ico">${icon('award')}</span>
            <div>
              <small>Premiação Mensal EBD</small>
              <strong>No final do mês, o 1º lugar do ranking geral ganha o prêmio especial da EBD.</strong>
            </div>
          </div>
        </aside>
      </div>
    </section>
  `;

  root.querySelector('[data-route="ebd"]').addEventListener('click', () => {
    stopNarration();
    navigate('ebd');
  });

  latestMergedScores = mergeScores(readLocalScores(), []);
  renderRanking(root, latestMergedScores);
  scoresUnsubscribe = loadPublicQuizScores((remoteScores) => {
    latestMergedScores = mergeScores(remoteScores, readLocalScores());
    renderRanking(root, latestMergedScores);
  });

  if (String(route).includes('ranking')) {
    showIntro(root, 0);
    setTimeout(() => root.querySelector('[data-ranking-panel]')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    return;
  }

  const requestedLesson = Number(String(route).match(/lesson-(\d+)/)?.[1] || 0);
  const savedName = readStudentName();
  const availableIndexes = getAvailableIndexes();
  if (requestedLesson > 0 && savedName.length >= 2) {
    const firstIdx = getFirstAvailableIndex(requestedLesson, availableIndexes);
    const pos = availableIndexes.indexOf(firstIdx);
    startDevotional(root, savedName, availableIndexes, pos >= 0 ? pos : 0);
  } else {
    showIntro(root, requestedLesson);
  }
}

function getAvailableIndexes(now = new Date()) {
  return DEVOTIONALS
    .map((devotional, index) => (isLessonReleased(SUNDAY_SCHOOL_LESSONS[devotional.lesson - 1], now) ? index : -1))
    .filter((index) => index >= 0);
}

function getFirstAvailableIndex(requestedLesson = 0, availableIndexes = getAvailableIndexes()) {
  const requestedIndex = requestedLesson > 0 ? DEVOTIONALS.findIndex((item) => item.lesson === requestedLesson) : -1;
  if (requestedIndex >= 0 && availableIndexes.includes(requestedIndex)) return requestedIndex;
  return availableIndexes[availableIndexes.length - 1] ?? 0;
}

function formatReleaseDate(lessonNumber) {
  const lesson = SUNDAY_SCHOOL_LESSONS[lessonNumber - 1];
  if (!lesson) return '';
  const [year, month, day] = getLessonReleaseDate(lesson.date).split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

function showIntro(root, requestedLesson = 0) {
  stopNarration();
  const stage = root.querySelector('[data-quiz-stage]');
  const savedName = readStudentName();
  const availableIndexes = getAvailableIndexes();
  const nextLocked = DEVOTIONALS.find((devotional) => !availableIndexes.includes(DEVOTIONALS.indexOf(devotional)));
  const firstAvailableIndex = getFirstAvailableIndex(requestedLesson, availableIndexes);
  const firstLesson = DEVOTIONALS[firstAvailableIndex] || DEVOTIONALS[0];
  const firstLessonPosition = availableIndexes.indexOf(firstAvailableIndex);

  stage.innerHTML = `
    <article class="quiz-card quiz-intro-card plan-start-card ebd-intro-pro">
      <div class="ebd-intro-badge">Rotina Guiada · Estilo Glorify</div>
      <h2>Seu momento diário com Deus</h2>
      <p class="plan-lead">6 passos calmos e focados: citação de abertura, passagem bíblica, devocional com áudio, diário de reflexão, oração guiada e questionário da EBD.</p>

      <div class="devotional-path">
        <strong>Escolha a lição da revista</strong>
        <div class="devotional-dots" aria-label="Lições disponíveis">
          ${DEVOTIONALS.map((item, index) => {
            const unlocked = availableIndexes.includes(index);
            return `<button type="button" class="ebd-lesson-dot ${unlocked ? (index === firstAvailableIndex ? 'active' : 'available') : 'locked'}" data-pick-lesson="${item.lesson}" ${unlocked ? '' : 'disabled'} title="${unlocked ? `Lição ${item.lesson}: ${item.title}` : `Libera em ${formatReleaseDate(item.lesson)}`}">${item.lesson}</button>`;
          }).join('')}
        </div>
      </div>

      <div class="plan-steps">
        <div><span>${icon('book')}</span><strong>Passagem</strong><small>Leitura limpa e guiada</small></div>
        <div><span>${icon('heart')}</span><strong>Devocional</strong><small>Áudio, diário e oração</small></div>
        <div><span>${icon('award')}</span><strong>Ofensiva</strong><small>+50 pts no ranking</small></div>
      </div>

      <label class="quiz-name-label" for="quiz-participant-name">Seu nome para a ofensiva e o ranking</label>
      <input id="quiz-participant-name" class="quiz-name-input" type="text" maxlength="40" autocomplete="name" placeholder="Digite seu nome (ex.: Victor)" value="${escapeHtml(savedName)}" />
      <button class="ebd-cta-red-full" type="button" data-start-quiz>Iniciar Rotina · Lição ${firstLesson.lesson} ${icon('arrow')}</button>
      ${nextLocked ? `<p class="quiz-release-note">Próximo devocional: Lição ${nextLocked.lesson} libera em ${formatReleaseDate(nextLocked.lesson)}.</p>` : '<p class="quiz-release-note">Todas as 11 lições deste trimestre já estão liberadas.</p>'}
    </article>
  `;

  let chosenPos = firstLessonPosition >= 0 ? firstLessonPosition : 0;
  const startBtn = stage.querySelector('[data-start-quiz]');
  stage.querySelectorAll('[data-pick-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lessonNum = Number(btn.dataset.pickLesson);
      const idx = DEVOTIONALS.findIndex((d) => d.lesson === lessonNum);
      const p = availableIndexes.indexOf(idx);
      if (p >= 0) {
        chosenPos = p;
        stage.querySelectorAll('[data-pick-lesson]').forEach((el) => el.classList.toggle('active', el === btn));
        startBtn.innerHTML = `Iniciar Rotina · Lição ${lessonNum} ${icon('arrow')}`;
      }
    });
  });

  const input = stage.querySelector('#quiz-participant-name');
  const start = () => {
    const name = input.value.trim().replace(/\s+/g, ' ');
    if (name.length < 2) {
      input.focus();
      input.setCustomValidity('Digite pelo menos duas letras.');
      input.reportValidity();
      return;
    }
    input.setCustomValidity('');
    writeStudentName(name);
    startDevotional(root, name, availableIndexes, chosenPos);
  };
  startBtn.addEventListener('click', start);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') start();
  });
}

function startDevotional(root, displayName, availableIndexes = getAvailableIndexes(), position = 0) {
  const safeIndexes = availableIndexes.length ? availableIndexes : [0];
  const safePosition = Math.min(Math.max(position, 0), safeIndexes.length - 1);
  const dow = new Date().getDay();
  const defaultDay = dow >= 1 && dow <= 6 ? dow - 1 : 0;
  const state = {
    displayName,
    availableIndexes: safeIndexes,
    position: safePosition,
    index: safeIndexes[safePosition],
    readingDay: defaultDay,
    step: 0, // 0=Quote, 1=Passage, 2=Devotional, 3=Journal, 4=Prayer, 5=Quiz
    selected: null,
    answered: false,
  };
  renderGlorifyStep(root, state);
}

function getDailyDevotional(devotional, detail, reading) {
  const [day, reference, focus] = reading || ['Hoje', devotional.reference, devotional.title];
  return {
    context: `A leitura de ${day}-feira é ${reference}. Observe com calma o que essa passagem revela sobre ${focus.toLowerCase()} Esse estudo acompanha a Lição ${devotional.lesson} da revista.`,
    reflection: `Depois de meditar em ${reference}, traga o tema da lição para a sua rotina: ${focus} Pergunte ao Senhor qual passo prático de fé essa Palavra pede hoje.`,
    questions: detail.questions || [`O que ${reference} revela sobre Deus?`, 'Que atitude prática essa passagem pede de mim hoje?'],
    prayer: detail.prayer,
  };
}

async function loadFullChapter(target, reading) {
  const route = String(reading?.[3] || '').split(':');
  const [bookCode, chapterNumber] = route;
  if (!bookCode || !chapterNumber) return;
  try {
    const book = await getBibleBook(bookCode);
    const chapter = book.chapters.find((item) => item.number === Number(chapterNumber));
    if (!chapter || !target.isConnected) return;
    target.innerHTML = `<div class="devotional-chapter-heading"><strong>${escapeHtml(book.name || bookCode)} ${chapter.number}</strong><small>Capítulo completo · ARC</small></div><div class="devotional-chapter-verses">${chapter.verses.map((verse) => `<p><b>${verse.number}</b><span>${escapeHtml(verse.text)}</span></p>`).join('')}</div>`;
  } catch {
    if (target.isConnected) target.innerHTML = '<p class="devotional-chapter-error">Não foi possível carregar o capítulo agora. Você pode abrir diretamente na aba Bíblia.</p>';
  }
}

function renderStoryHeader(state, devotional, prefs) {
  return `
    <div class="glorify-progress-bars" role="progressbar" aria-valuenow="${state.step + 1}" aria-valuemin="1" aria-valuemax="6" aria-label="Etapa ${state.step + 1} de 6">
      ${STEP_LABELS.map((label, idx) => `
        <button type="button" class="glorify-bar-seg ${idx < state.step ? 'is-done' : idx === state.step ? 'is-now' : ''}" data-jump-step="${idx}" title="Ir para ${label}" aria-label="${label}">
          <span></span>
        </button>
      `).join('')}
    </div>
    <div class="glorify-step-meta">
      <span class="glorify-step-tag">Etapa ${state.step + 1} de 6 · ${STEP_LABELS[state.step]}</span>
      <div class="glorify-meta-tools">
        <button type="button" class="glorify-mini-btn" data-cycle-font title="Ajustar tamanho do texto">Aa</button>
        <button type="button" class="glorify-mini-btn" data-change-lesson title="Trocar lição">Lição ${devotional.lesson}</button>
      </div>
    </div>
  `;
}

function renderGlorifyStep(root, state) {
  stopNarration();
  const stage = root.querySelector('[data-quiz-stage]');
  const devotional = DEVOTIONALS[state.index];
  const detail = DEVOTIONAL_DETAILS[devotional.lesson] || { context: devotional.text, reflection: devotional.practice, questions: ['O que Deus está me ensinando?'], prayer: 'Senhor, ajuda-me a viver a Tua Palavra.' };
  const keyword = LESSON_KEYWORDS[devotional.lesson] || LESSON_KEYWORDS[11];
  const weekly = WEEKLY_READINGS[devotional.lesson] || [];
  const reading = weekly[state.readingDay] || weekly[0];
  const daily = getDailyDevotional(devotional, detail, reading);
  const passageRoute = reading?.[3] || FULL_PASSAGE_ROUTES[devotional.lesson] || '';
  const prefs = readReaderPrefs();
  const noteKey = getDevotionalNoteKey(devotional.lesson);

  let stepBody = '';

  if (state.step === 0) {
    // STEP 1: GLORIFY MINIMALIST OPENING QUOTE
    stepBody = `
      <div class="glorify-quote-stage">
        <span class="glorify-kicker">Preparação · Lição ${String(devotional.lesson).padStart(2, '0')} · ${escapeHtml(reading?.[0] || 'Hoje')}</span>
        <svg class="glorify-quote-mark" width="38" height="30" viewBox="0 0 38 30" fill="currentColor" aria-hidden="true"><path d="M15.6 0C6.8 3.6 0 11.4 0 20.6 0 26.2 3.8 30 8.8 30c4.8 0 8.4-3.5 8.4-8.2 0-4.4-3.2-7.8-7.4-8.1.9-3.9 3.7-7.4 8.2-9.6L15.6 0zm20.2 0C27 3.6 20.2 11.4 20.2 20.6c0 5.6 3.8 9.4 8.8 9.4 4.8 0 8.4-3.5 8.4-8.2 0-4.4-3.2-7.8-7.4-8.1.9-3.9 3.7-7.4 8.2-9.6L35.8 0z"/></svg>
        <blockquote class="glorify-big-quote">${escapeHtml(devotional.quote || devotional.verse)}</blockquote>
        <p class="glorify-quote-topic">${escapeHtml(devotional.title)}</p>
        <div class="glorify-quote-chips">
          <span>6 min de rotina</span>
          <span>${escapeHtml(reading?.[1] || devotional.reference)}</span>
        </div>
      </div>
      <div class="glorify-nav-footer">
        <button class="ebd-cta-red-full" type="button" data-next-step>Começar Passagem Bíblica ${icon('arrow')}</button>
      </div>
    `;
  } else if (state.step === 1) {
    // STEP 2: GLORIFY CLEAN SCRIPTURE PASSAGE
    stepBody = `
      <div class="glorify-body-pane">
        <div class="glorify-pane-head">
          <small>Passagem Bíblica · ${escapeHtml(reading?.[0] || 'Hoje')}</small>
          <h2>${escapeHtml(reading?.[1] || devotional.reference)}</h2>
          <p>${escapeHtml(reading?.[2] || devotional.title)}</p>
        </div>

        <div class="ebd-day-pills" role="tablist" aria-label="Escolher dia da semana">
          ${weekly.map(([day, ref], idx) => `
            <button type="button" class="ebd-day-pill ${idx === state.readingDay ? 'is-active' : ''}" data-reading-day="${idx}">
              <b>${day}</b>
              <small>${ref}</small>
            </button>
          `).join('')}
        </div>

        <blockquote class="ebd-verse-hero">
          <small>Texto Áureo da Lição</small>
          <p>${escapeHtml(devotional.verse)}</p>
          <div class="ebd-verse-footer">
            <span>${escapeHtml(devotional.reference)}</span>
            ${passageRoute ? `<a class="ebd-bible-jump" href="/#bible:${passageRoute}">${icon('book')} Abrir na Bíblia</a>` : ''}
          </div>
        </blockquote>

        <section class="glorify-chapter-box">
          <div class="devotional-chapter-content" data-full-chapter>
            <p class="devotional-chapter-loading">Carregando o capítulo completo...</p>
          </div>
        </section>
      </div>
      <div class="glorify-nav-footer is-split">
        <button class="glorify-back-btn" type="button" data-prev-step>${icon('arrow-left')} Voltar</button>
        <button class="ebd-cta-red-full" type="button" data-next-step>Ir para o Devocional ${icon('arrow')}</button>
      </div>
    `;
  } else if (state.step === 2) {
    // STEP 3: GLORIFY GUIDED DEVOTIONAL + AUDIO
    stepBody = `
      <div class="glorify-body-pane">
        <div class="glorify-pane-head">
          <small>Devocional Guiado · Revista EBD</small>
          <h2>${escapeHtml(devotional.title)}</h2>
        </div>

        <div class="ebd-audio-card" data-audio-card>
          <div class="ebd-audio-row">
            <button class="ebd-play-btn" type="button" data-toggle-audio aria-label="Ouvir devocional guiado">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" data-play-icon><polygon points="6 4 20 12 6 20 6 4"/></svg>
            </button>
            <div class="ebd-audio-meta">
              <strong>Ouvir reflexão guiada</strong>
              <small>Narração em áudio · Lição ${devotional.lesson}</small>
            </div>
            <button type="button" class="ebd-tb-chip" data-cycle-rate>${prefs.speechRate}x</button>
          </div>
          <div class="ebd-audio-scrub">
            <span data-audio-status>Toque para ouvir</span>
            <div class="ebd-scrub-track"><div class="ebd-scrub-fill" data-scrub-fill></div></div>
            <div class="ebd-eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
        </div>

        <section class="ebd-article-card">
          <h3>${icon('book')} Contexto da Revista</h3>
          <p>${escapeHtml(devotional.text)}</p>
          <p>${escapeHtml(daily.context)}</p>
        </section>

        <section class="ebd-keyword-card">
          <div class="ebd-kw-head">
            <small>Palavra-Chave do Estudo</small>
            <span>${escapeHtml(keyword.lang)}</span>
          </div>
          <strong>${escapeHtml(keyword.term)}</strong>
          <p>${escapeHtml(keyword.meaning)}</p>
        </section>

        <section class="ebd-article-card">
          <h3>${icon('heart')} Aplicação na Semana</h3>
          <p>${escapeHtml(detail.reflection)}</p>
          <p>${escapeHtml(daily.reflection)}</p>
        </section>
      </div>
      <div class="glorify-nav-footer is-split">
        <button class="glorify-back-btn" type="button" data-prev-step>${icon('arrow-left')} Voltar</button>
        <button class="ebd-cta-red-full" type="button" data-next-step>Ir para Reflexão e Diário ${icon('arrow')}</button>
      </div>
    `;
  } else if (state.step === 3) {
    // STEP 4: GLORIFY PROMPTED REFLECTION & PERSONAL JOURNAL
    stepBody = `
      <div class="glorify-body-pane">
        <div class="glorify-pane-head">
          <small>Reflexão &amp; Diário Pessoal</small>
          <h2>O que Deus falou com você, ${escapeHtml(state.displayName)}?</h2>
          <p>Reserve um minuto para refletir com sinceridade e registrar sua anotação.</p>
        </div>

        <section class="ebd-meditation-card">
          <h3>${icon('award')} Perguntas para Meditar</h3>
          <ol class="ebd-med-list">
            ${daily.questions.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}
          </ol>
          <div class="ebd-journal-box">
            <label for="devotional-note-${devotional.lesson}">Diário de ${escapeHtml(state.displayName)} (privado neste aparelho)</label>
            <textarea id="devotional-note-${devotional.lesson}" data-devotional-note data-note-key="${noteKey}" maxlength="1200" placeholder="Escreva uma frase, decisão ou pedido de oração...">${escapeHtml(readDevotionalNote(devotional.lesson))}</textarea>
            <small data-devotional-note-status>Salvo automaticamente neste aparelho</small>
          </div>
        </section>

        <section class="ebd-challenge-card">
          <small>Desafio Prático de Hoje</small>
          <p>${escapeHtml(devotional.practice)}</p>
        </section>
      </div>
      <div class="glorify-nav-footer is-split">
        <button class="glorify-back-btn" type="button" data-prev-step>${icon('arrow-left')} Voltar</button>
        <button class="ebd-cta-red-full" type="button" data-next-step>Ir para a Oração Guiada ${icon('arrow')}</button>
      </div>
    `;
  } else if (state.step === 4) {
    // STEP 5: GLORIFY SERENE GUIDED PRAYER
    stepBody = `
      <div class="glorify-prayer-stage">
        <span class="glorify-kicker">Oração Guiada · Momento de Silêncio</span>
        <h2>Converse com Deus</h2>
        <blockquote class="glorify-prayer-quote">“${escapeHtml(daily.prayer)}”</blockquote>
        <button class="glorify-audio-pill" type="button" data-toggle-prayer-audio>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" data-prayer-icon><polygon points="6 4 20 12 6 20 6 4"/></svg>
          <span data-prayer-audio-label>Ouvir oração guiada</span>
        </button>
        <p class="glorify-prayer-hint">Respire fundo, apresente seu dia ao Senhor e avance para concluir o questionário da lição.</p>
      </div>
      <div class="glorify-nav-footer is-split">
        <button class="glorify-back-btn" type="button" data-prev-step>${icon('arrow-left')} Voltar</button>
        <button class="ebd-cta-red-full" type="button" data-next-step>Responder Questionário · +${POINTS_PER_QUESTION} PTS ${icon('arrow')}</button>
      </div>
    `;
  } else {
    // STEP 6: QUIZ QUESTION
    const question = QUESTIONS[state.index];
    stepBody = `
      <div class="glorify-body-pane">
        <div class="ebd-quiz-top">
          <span class="ebd-dev-pill">Questionário · Lição ${question.lesson}</span>
          <strong>+${POINTS_PER_QUESTION} PTS</strong>
        </div>
        <div class="ebd-quiz-feedback" data-quiz-feedback hidden></div>
        <div class="ebd-quiz-qbox">
          <small>Fixação do Devocional de Hoje</small>
          <h2>${escapeHtml(question.text)}</h2>
        </div>
        <div class="ebd-quiz-options" role="radiogroup" aria-label="Alternativas">
          ${question.options.map((option, index) => `
            <button class="ebd-quiz-opt" type="button" role="radio" aria-checked="false" data-option="${index}">
              <span class="ebd-opt-ltr">${String.fromCharCode(65 + index)}</span>
              <span class="ebd-opt-txt">${escapeHtml(option)}</span>
              <span class="ebd-opt-tag" hidden>+${POINTS_PER_QUESTION} PTS</span>
            </button>
          `).join('')}
        </div>
      </div>
      <div class="glorify-nav-footer is-split">
        <button class="glorify-back-btn" type="button" data-prev-step>${icon('arrow-left')} Oração</button>
        <button class="ebd-cta-red-full" type="button" data-finish-ofensiva disabled>Registrar Ofensiva ${icon('arrow')}</button>
      </div>
    `;
  }

  stage.innerHTML = `
    <article class="quiz-card glorify-shell font-${prefs.fontSize} fade-in">
      ${renderStoryHeader(state, devotional, prefs)}
      ${stepBody}
    </article>
  `;

  // Top bar bindings (step jump, font size, change lesson)
  stage.querySelectorAll('[data-jump-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.step = Number(btn.dataset.jumpStep);
      state.selected = null;
      state.answered = false;
      renderGlorifyStep(root, state);
    });
  });

  stage.querySelector('[data-cycle-font]')?.addEventListener('click', () => {
    const order = ['sm', 'md', 'lg'];
    const next = order[(order.indexOf(readReaderPrefs().fontSize) + 1) % order.length];
    writeReaderPrefs({ fontSize: next });
    renderGlorifyStep(root, state);
  });

  stage.querySelector('[data-change-lesson]')?.addEventListener('click', () => showIntro(root, devotional.lesson));

  stage.querySelector('[data-prev-step]')?.addEventListener('click', () => {
    if (state.step > 0) {
      state.step -= 1;
      renderGlorifyStep(root, state);
      stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  stage.querySelector('[data-next-step]')?.addEventListener('click', () => {
    if (state.step < 5) {
      state.step += 1;
      state.selected = null;
      state.answered = false;
      renderGlorifyStep(root, state);
      stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Step 2 bindings: weekday selector + full Bible chapter
  if (state.step === 1) {
    stage.querySelectorAll('[data-reading-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readingDay = Number(btn.dataset.readingDay);
        renderGlorifyStep(root, state);
      });
    });
    loadFullChapter(stage.querySelector('[data-full-chapter]'), reading);
  }

  // Step 3 bindings: guided audio & speed
  if (state.step === 2) {
    stage.querySelector('[data-cycle-rate]')?.addEventListener('click', () => {
      const rates = [1, 1.25, 1.5];
      const next = rates[(rates.indexOf(readReaderPrefs().speechRate) + 1) % rates.length];
      writeReaderPrefs({ speechRate: next });
      renderGlorifyStep(root, state);
    });
    const audioCard = stage.querySelector('[data-audio-card]');
    const playBtn = stage.querySelector('[data-toggle-audio]');
    const playIcon = stage.querySelector('[data-play-icon]');
    const audioStatus = stage.querySelector('[data-audio-status]');
    const scrubFill = stage.querySelector('[data-scrub-fill]');
    let isPlaying = false;

    playBtn?.addEventListener('click', () => {
      if (isPlaying) {
        stopNarration();
        isPlaying = false;
        audioCard.classList.remove('is-playing');
        playIcon.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"/>';
        audioStatus.textContent = 'Pausado';
        return;
      }
      const text = [
        `Lição ${devotional.lesson}. ${devotional.title}.`,
        devotional.text,
        `Palavra-chave: ${keyword.term}. ${keyword.meaning}.`,
        detail.reflection,
      ].join(' ');
      speakText(text, readReaderPrefs().speechRate, {
        onUnsupported: () => { audioStatus.textContent = 'Áudio indisponível neste navegador'; },
        onStart: () => {
          isPlaying = true;
          audioCard.classList.add('is-playing');
          playIcon.innerHTML = '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
          audioStatus.textContent = 'Reproduzindo narração...';
        },
        onProgress: (pct) => { if (scrubFill) scrubFill.style.width = `${pct}%`; },
        onEnd: () => {
          isPlaying = false;
          audioCard.classList.remove('is-playing');
          playIcon.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"/>';
          audioStatus.textContent = 'Narração concluída';
          if (scrubFill) scrubFill.style.width = '100%';
        },
      });
    });
  }

  // Step 4 bindings: journal autosave
  if (state.step === 3) {
    const note = stage.querySelector('[data-devotional-note]');
    const noteStatus = stage.querySelector('[data-devotional-note-status]');
    note?.addEventListener('input', () => {
      writeDevotionalNote(devotional.lesson, note.value);
      noteStatus.textContent = 'Anotação salva neste aparelho';
    });
  }

  // Step 5 bindings: prayer narration
  if (state.step === 4) {
    const btn = stage.querySelector('[data-toggle-prayer-audio]');
    const lbl = stage.querySelector('[data-prayer-audio-label]');
    const ico = stage.querySelector('[data-prayer-icon]');
    let playing = false;
    btn?.addEventListener('click', () => {
      if (playing) {
        stopNarration();
        playing = false;
        lbl.textContent = 'Ouvir oração guiada';
        ico.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"/>';
        return;
      }
      speakText(`Oração do dia. ${daily.prayer}`, readReaderPrefs().speechRate, {
        onUnsupported: () => { lbl.textContent = 'Áudio indisponível neste navegador'; },
        onStart: () => {
          playing = true;
          lbl.textContent = 'Pausar oração';
          ico.innerHTML = '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
        },
        onEnd: () => {
          playing = false;
          lbl.textContent = 'Ouvir oração novamente';
          ico.innerHTML = '<polygon points="6 4 20 12 6 20 6 4"/>';
        },
      });
    });
  }

  // Step 6 bindings: quiz
  if (state.step === 5) {
    const question = QUESTIONS[state.index];
    const finishBtn = stage.querySelector('[data-finish-ofensiva]');
    const feedbackEl = stage.querySelector('[data-quiz-feedback]');
    const optButtons = [...stage.querySelectorAll('[data-option]')];

    optButtons.forEach((button) => {
      button.addEventListener('click', () => {
        if (state.answered) return;
        state.selected = Number(button.dataset.option);
        state.answered = true;
        const isCorrect = state.selected === question.answer;

        optButtons.forEach((btn, idx) => {
          btn.disabled = true;
          if (idx === question.answer) {
            btn.classList.add('is-correct');
            btn.querySelector('.ebd-opt-ltr').textContent = '✓';
            if (isCorrect) btn.querySelector('.ebd-opt-tag').hidden = false;
          } else if (idx === state.selected && !isCorrect) {
            btn.classList.add('is-wrong');
          }
        });

        feedbackEl.hidden = false;
        feedbackEl.className = `ebd-quiz-feedback ${isCorrect ? 'is-ok' : 'is-info'}`;
        feedbackEl.textContent = isCorrect
          ? `Resposta correta! +${POINTS_PER_QUESTION} pontos garantidos para o ranking.`
          : 'Boa tentativa! Veja a resposta destacada em verde e registre sua ofensiva de hoje.';

        finishBtn.disabled = false;
      });
    });

    finishBtn?.addEventListener('click', () => completeLessonAndShowStreak(root, state, state.selected === question.answer));
  }
}

async function completeLessonAndShowStreak(root, state, isCorrect) {
  const streak = markTodayCompleted();
  const headerStreak = root.querySelector('[data-header-streak]');
  if (headerStreak) headerStreak.textContent = `${streak.streak} ${streak.streak === 1 ? 'dia' : 'dias'} de ofensiva`;

  const earnedPoints = isCorrect ? POINTS_PER_QUESTION : 10;
  const participantId = slugify(state.displayName);
  const existing = latestMergedScores.find((item) => item.participantId === participantId);
  const previousScore = Number(existing?.score || 0);
  const entry = {
    quizId: QUIZ_ID,
    participantId,
    displayName: state.displayName,
    score: previousScore + earnedPoints,
    correctAnswers: Number(existing?.correctAnswers || 0) + (isCorrect ? 1 : 0),
    totalQuestions: Number(existing?.totalQuestions || 0) + 1,
    streak: streak.streak,
    updatedAt: Date.now(),
  };

  const merged = mergeScores(latestMergedScores, readLocalScores(), [entry]);
  latestMergedScores = merged;
  writeLocalScores(merged);
  renderRanking(root, merged);
  renderStreakCelebration(root, state, streak, earnedPoints, entry);

  try {
    await saveQuizScore(entry);
  } catch { /* offline fallback */ }
}

function renderStreakCelebration(root, state, streak, earnedPoints, entry) {
  const stage = root.querySelector('[data-quiz-stage]');
  const devotional = DEVOTIONALS[state.index];
  const position = latestMergedScores.findIndex((i) => i.participantId === entry.participantId) + 1;
  const shareText = `Concluí meu devocional da EBD hoje (${streak.streak} ${streak.streak === 1 ? 'dia' : 'dias'} de ofensiva) na Pasta de Hinos Mocidade Zuriel!\n\n${devotional.verse}\n${location.origin}${location.pathname}#ebd`;

  stage.innerHTML = `
    <article class="quiz-card ebd-lucis-card fade-in">
      <div class="ebd-lucis-brand">
        <strong>ZURIEL</strong>
        <small>Rotina Concluída · EBD</small>
      </div>

      <div class="ebd-lucis-emblem" aria-hidden="true">
        <div class="ebd-lucis-aura"></div>
        <svg width="164" height="154" viewBox="0 0 264 248" fill="none">
          <defs>
            <linearGradient id="zFlameApp" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#FFE89E"/>
              <stop offset="0.45" stop-color="#E0A324"/>
              <stop offset="1" stop-color="#B21B2C"/>
            </linearGradient>
          </defs>
          <circle cx="132" cy="114" r="84" stroke="#D99B1E" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.6"/>
          <g transform="translate(99, 30) scale(1.18)">
            <path fill="url(#zFlameApp)" d="M29 2c6 13-5 19 1 29 4 7 11 7 13 15 3 12-6 25-20 28 6-5 8-10 6-15-2-4-6-5-7-10-2-7 5-12 6-19-6 6-16 12-17 23-7-10-4-19 3-27C21 18 28 12 29 2Z"/>
            <path fill="#8C1220" d="M30 36c2 8 10 10 7 20-2 6-7 10-13 13 4-6 1-10-2-13-4-5 2-13 8-20Z"/>
          </g>
          <g transform="translate(52, 132)">
            <path d="M10 68 C42 54 66 56 80 68 C94 56 118 54 150 68 L156 76 C122 63 96 65 80 77 C64 65 38 63 4 76 Z" fill="#8C1220"/>
            <path d="M14 26 C44 16 68 20 80 34 L80 68 C66 56 42 52 10 64 Z" fill="#FFFFFF" stroke="#D99B1E" stroke-width="1.6"/>
            <path d="M146 26 C116 16 92 20 80 34 L80 68 C94 56 118 52 150 64 Z" fill="#FFF7EA" stroke="#D99B1E" stroke-width="1.6"/>
            <path d="M80 66 L76 92 L80 87 L84 92 Z" fill="#B21B2C"/>
          </g>
        </svg>
      </div>

      <h2 class="ebd-lucis-count"><span>${streak.streak}</span> ${streak.streak === 1 ? 'Dia de Ofensiva!' : 'Dias de Ofensiva!'}</h2>
      <p class="ebd-lucis-msg">Parabéns, <strong>${escapeHtml(state.displayName)}</strong>! Você somou <strong>+${earnedPoints} pontos</strong> e está em <strong>${position}º lugar</strong> no ranking.</p>

      <div class="ebd-lucis-week">
        ${streak.weekDays.map((day) => `
          <div class="ebd-lw-day">
            <small>${day.label}</small>
            <span class="ebd-lw-dot ${day.isToday ? 'is-pop' : day.done ? 'is-done' : ''}">${day.done || day.isToday ? '✓' : ''}</span>
          </div>
        `).join('')}
      </div>

      <div class="ebd-lucis-stats">
        <div class="ebd-stat-box">
          <strong>${streak.streak}</strong>
          <span>Dias Seguidos</span>
        </div>
        <div class="ebd-stat-box">
          <strong>${streak.monthDays}</strong>
          <span>Dias no Mês</span>
        </div>
      </div>

      <div class="ebd-lucis-actions">
        <button class="ebd-cta-red-full" type="button" data-scroll-ranking>Ver Ranking Geral do Mês ${icon('arrow')}</button>
        <a class="glorify-share-btn" href="https://wa.me/?text=${encodeURIComponent(shareText)}" target="_blank" rel="noopener">${icon('whatsapp')} Compartilhar Versículo do Dia</a>
        <button class="ebd-link-plain" type="button" data-back-intro>Escolher outra lição</button>
      </div>
    </article>
  `;

  stage.querySelector('[data-scroll-ranking]').addEventListener('click', () => {
    root.querySelector('[data-ranking-panel]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  stage.querySelector('[data-back-intro]').addEventListener('click', () => showIntro(root));
}

function renderRanking(root, scores) {
  const target = root.querySelector('[data-ranking-list]');
  if (!target) return;
  const ordered = mergeScores(scores, []).slice(0, 10);
  const myId = slugify(readStudentName());
  if (!ordered.length) {
    target.innerHTML = '<p class="empty">Ainda não há pontuações este mês. Conclua o devocional de hoje e seja o 1º!</p>';
    return;
  }

  const top3 = ordered.slice(0, 3);
  const rest = ordered.slice(3);

  target.innerHTML = `
    <div class="ebd-podium">
      ${top3.map((item, idx) => `
        <div class="ebd-pod-card is-pos-${idx + 1} ${item.participantId === myId ? 'is-me' : ''}">
          <span class="ebd-pod-rank">${idx + 1}º</span>
          <strong class="ebd-pod-name">${escapeHtml(item.displayName)}</strong>
          <span class="ebd-pod-pts">${item.score} pts</span>
        </div>
      `).join('')}
    </div>
    ${rest.length ? `
      <div class="ebd-rank-rows">
        ${rest.map((item, idx) => `
          <div class="ebd-rank-row ${item.participantId === myId ? 'is-me' : ''}">
            <span class="ebd-rk-pos">${idx + 4}º</span>
            <span class="ebd-rk-name">${escapeHtml(item.displayName)}${item.participantId === myId ? ' (Você)' : ''}</span>
            <strong>${item.score} pts</strong>
          </div>
        `).join('')}
      </div>
    ` : ''}
  `;
}

function readLocalScores() {
  try {
    const value = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function getDevotionalNoteKey(lessonNumber) {
  return `zuriel:devotional-note:v1:${lessonNumber}`;
}

function readDevotionalNote(lessonNumber) {
  try { return localStorage.getItem(getDevotionalNoteKey(lessonNumber)) || ''; } catch { return ''; }
}

function writeDevotionalNote(lessonNumber, value) {
  try { localStorage.setItem(getDevotionalNoteKey(lessonNumber), String(value || '').slice(0, 1200)); } catch { /* ignore */ }
}

function writeLocalScores(scores) {
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(scores.slice(0, 50))); } catch { /* ignore */ }
}

function mergeScores(...lists) {
  const byParticipant = new Map();
  lists.flat().forEach((item) => {
    if (!item?.displayName) return;
    if (item.quizId && item.quizId !== QUIZ_ID) return;
    const normalized = {
      ...item,
      participantId: item.participantId || slugify(item.displayName),
      score: Number(item.score || 0),
    };
    const current = byParticipant.get(normalized.participantId);
    if (!current || normalized.score > current.score || (normalized.score === current.score && Number(normalized.updatedAt || 0) > Number(current.updatedAt || 0))) {
      byParticipant.set(normalized.participantId, normalized);
    }
  });
  return [...byParticipant.values()].sort((a, b) => Number(b.score) - Number(a.score) || Number(a.updatedAt || 0) - Number(b.updatedAt || 0));
}

function slugify(value) {
  return String(value || 'participante').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 36) || 'participante';
}

function escapeHtml(value) {
  return String(value || '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
}
