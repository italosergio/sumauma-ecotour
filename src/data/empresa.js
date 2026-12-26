// Dados reais conferidos em 26/12/2026 (Instagram oficial @sumauma_turismo + cadastro no Maps).
// Marca atual: MAUMA Turismo (logo laranja vista por Ítalo no Instagram em 26/12/2026); o @ continua @sumauma_turismo.
// Sem preços, durações ou roteiros fechados: nada disso foi confirmado pela empresa.
export const empresa = {
  nome: 'MAUMA Turismo',
  slogan: 'Turismo de experiência e contemplação',
  cidade: 'Barreirinhas/MA',
  endereco: 'Av. Amapá, s/n — Barreirinhas/MA',
  instagram: '@sumauma_turismo',
  instagramUrl: 'https://www.instagram.com/sumauma_turismo/',
  email: 'contatosumaumaturismo@gmail.com',
  telefonePerfil: '(98) 99191-6263',
  // Link de WhatsApp real da bio do Instagram oficial:
  whatsappBio: 'https://wa.me/message/WXQAG4JMPJ2BA1',
  whatsappNumero: '5598991916263',
}

export const experiencias = [
  {
    numero: '01',
    titulo: 'Lagoas dos Lençóis',
    texto:
      'O Parque Nacional dos Lençóis Maranhenses no seu ritmo: dunas brancas, lagoas de água da chuva e o silêncio que só existe lá dentro. Roteiro e horário combinados com você, conforme a época e as lagoas do momento.',
    imagem: '/images/lagoa-bonita.webp',
    alt: 'Lagoa de água turquesa entre dunas brancas dos Lençóis Maranhenses',
    tags: ['Parque Nacional', 'Banho de lagoa', 'Pôr do sol'],
  },
  {
    numero: '02',
    titulo: 'Rio Preguiças',
    texto:
      'De lancha pelo rio que corta Barreirinhas até o mar: Vassouras e os Pequenos Lençóis, o farol de Mandacaru e a praia de Caburé. Um dia de rio, vento e paisagem mudando a cada curva.',
    imagem: '/images/rio-preguicas-lancha.webp',
    alt: 'Lancha com visitantes navegando pelo Rio Preguiças em direção ao farol',
    tags: ['Vassouras', 'Mandacaru', 'Caburé'],
  },
  {
    numero: '03',
    titulo: 'Expedições sob medida',
    texto:
      'Viagens, expedições e experiências únicas pelo Maranhão, desenhadas a partir do que você quer viver — de Atins aos encantos maranhenses fora do roteiro comum. Conta a ideia que a MAUMA monta o caminho.',
    imagem: '/images/atins-aereo.webp',
    alt: 'Vista aérea da vila de Atins entre o rio, o mar e as dunas',
    tags: ['Atins', 'Roteiro personalizado', 'Grupos e famílias'],
  },
]

export const galeria = [
  { src: '/images/hero-lagoa-por-do-sol.webp', alt: 'Pôr do sol sobre lagoa entre dunas dos Lençóis Maranhenses' },
  { src: '/images/nascer-do-sol.webp', alt: 'Nascer do sol sobre as dunas e lagoas dos Lençóis' },
  { src: '/images/farol-mandacaru.webp', alt: 'Barcos na margem e o farol de Mandacaru ao fundo' },
  { src: '/images/lagoas-aereo.webp', alt: 'Vista ampla de lagoas entre dunas ao entardecer' },
  { src: '/images/por-do-sol-dunas.webp', alt: 'Visitantes caminhando sobre a duna ao pôr do sol' },
  { src: '/images/atins-aereo.webp', alt: 'Atins vista de cima, entre rio e mar' },
]
