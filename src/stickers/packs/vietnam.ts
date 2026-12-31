import type { StickerDef } from '../types'
import { Pen, ink, white, pink, red, gold, teal, sky, blue, tau } from '../pen'

const leaf = '#8ad34f', pine = '#14796d', clay = '#c45635', sand = '#ffdf90'
const wood = '#a65637', lilac = '#a691ff', cream = '#fff1c9'
const wave = (t: number) => Math.sin(2.4 * t)

function place(id: string, label: string, draw: StickerDef['draw'], ...points: [number, number, number][]): StickerDef {
  return { id, label, draw, spots: points.map(([lat, lng, km]) => ({ lat, lng, km })) }
}

export const vietnam: StickerDef[] = [
  place('hanoi', 'Khuê Văn Các Hà Nội', hanoi, [21.0285, 105.8542, 19], [21.2212, 105.8072, 5]),
  place('ben-thanh', 'Chợ Bến Thành TP. Hồ Chí Minh', market, [10.773, 106.698, 23]),
  place('da-nang', 'Cầu Rồng Đà Nẵng', dragon, [16.061, 108.227, 15]),
  place('hoi-an', 'Đèn lồng Hội An', lanterns, [15.88, 108.329, 11]),
  place('hue', 'Ngọ Môn Huế', gate, [16.463, 107.59, 18]),
  place('ha-long', 'Thuyền buồm Hạ Long', junk, [20.951, 107.08, 24], [21.117, 107.414, 5]),
  place('ninh-binh', 'Đò Tam Cốc Ninh Bình', sampan, [20.238, 105.93, 20]),
  place('sa-pa', 'Mây Fansipan Sa Pa', terraces, [22.336, 103.843, 18]),
  place('ha-giang', 'Tam giác mạch Hà Giang', buckwheat, [22.823, 104.983, 34], [23.19, 105.39, 43]),
  place('da-lat', 'Cẩm tú cầu Đà Lạt', hydrangea, [11.941, 108.438, 17], [11.75, 108.367, 5]),
  place('nha-trang', 'San hô Nha Trang', reef, [12.239, 109.196, 18], [11.998, 109.219, 5]),
  place('phu-quoc', 'Sao biển Phú Quốc', starfish, [10.228, 103.985, 32]),
  place('mui-ne', 'Đồi cát Mũi Né và thanh long Phan Thiết', dunes, [10.934, 108.109, 16], [10.946, 108.286, 19]),
  place('vung-tau', 'Hải đăng Vũng Tàu', lighthouse, [10.345, 107.08, 13]),
  place('can-tho', 'Chợ nổi Cần Thơ', pineapple, [10.034, 105.78, 19]),
  place('quy-nhon', 'Tháp Đôi Quy Nhơn', towers, [13.78, 109.219, 16], [13.955, 109.042, 5]),
  place('con-dao', 'Rùa biển Côn Đảo', turtle, [8.684, 106.608, 17]),
  place('buon-ma-thuot', 'Cà phê Buôn Ma Thuột', coffee, [12.668, 108.038, 19]),
  place('phong-nha', 'Động Phong Nha và Đồng Hới', cave, [17.58, 106.283, 22], [17.469, 106.623, 18]),
  place('cao-bang', 'Thác Bản Giốc Cao Bằng', falls, [22.666, 106.263, 27], [22.854, 106.722, 19]),
  place('moc-chau', 'Bò sữa Mộc Châu', cow, [20.85, 104.64, 23]),
  place('tay-ninh', 'Cáp treo núi Bà Đen Tây Ninh', cable, [11.335, 106.11, 19]),
  place('pleiku', 'Nhà rông Pleiku', rong, [13.983, 108.0, 20]),
  place('phu-yen', 'Gành Đá Đĩa Phú Yên', basalt, [13.355, 109.294, 12], [13.088, 109.31, 19]),
  place('ca-mau', 'Cua rừng ngập mặn Cà Mau', crab, [9.177, 105.152, 23], [8.616, 104.726, 26]),
  place('hai-phong', 'Phượng đỏ Hải Phòng và Cát Bà', flame, [20.858, 106.683, 19], [20.79, 106.995, 14]),
  place('ly-son', 'Tỏi Lý Sơn', garlic, [15.382, 109.119, 9]),
  place('bac-ninh', 'Nón quai thao Bắc Ninh', hat, [21.186, 106.076, 14]),
  place('ben-tre', 'Dừa Bến Tre', coconut, [10.243, 106.375, 20]),
  place('an-giang', 'Thốt nốt An Giang', palms, [10.706, 105.117, 25], [10.386, 105.435, 16]),
  place('mai-chau', 'Nhà sàn Mai Châu', stilt, [20.66, 105.075, 14]),
  place('tam-dao', 'Nhà thờ đá Tam Đảo', church, [21.456, 105.644, 10]),
  place('nghe-an', 'Sen hồng Nghệ An', lotus, [18.674, 105.692, 24]),
]

function cloud(p: Pen, x: number, y: number, scale = 1) {
  p.group(x, y, 0, () => p.path('M-27 8C-40 8 -38 -9 -24 -7C-19 -26 5 -23 9 -11Q24 -17 25 -5C39 -6 39 8 28 8Z', white, 3), scale)
}

function water(p: Pen, t: number) {
  p.path('M-88 47Q-68 37 -47 44T-5 43T36 42T87 44Q93 60 71 62Q74 74 47 74H-52Q-77 74 -73 62Q-94 62 -88 47Z', sky)
  p.group(4 * wave(t), 0, 0, () => p.line('M-68 56H-49M-38 65H-25M28 64H51M61 53H76', 2.5))
}

function hanoi(p: Pen, t: number) {
  p.oval(-43, -41, 29, 29, gold)
  cloud(p, 58 + 4 * wave(t), -42, 0.79)
  for (const x of [-36, 36]) p.group(x, 0, 0, () => {
    p.path('M-9 19H9V66H-9Z', cream)
    p.path('M-13 59H13V70H-13ZM-12 18H12V29H-12Z', '#b0c4cd', 3)
    p.line('M-2 36V52', 2)
  })
  p.path('M-56 70H56L63 80H-63Z', white)
  p.path('M-43 -36H43V20H-43Z', red)
  p.path('M-56 13H56V22H-56Z', clay)
  p.line('M-34 -27V10M34 -27V10M-48 12V1H48V12')
  p.path('M-60 -76Q-42 -64 -28 -82H28Q42 -64 60 -76L43 -55H-43Z', clay)
  p.path('M-43 -55H43V-38H-43Z', gold)
  p.path('M-69 -47Q-40 -33 -26 -44H26Q40 -33 69 -47L48 -27H-48Z', red)
  p.oval(0, -7, 20, 20, cream, 3)
  for (let i = 0; i < 8; i++) p.group(0, -7, i * tau / 8, () => p.line('M0 -11V-19', 2.5))
  p.oval(0, -7, 11, 11, sky, 3)
  p.star(67, 18 + wave(t) * 3, 10)
}

function market(p: Pen, t: number) {
  cloud(p, -48 + 5 * wave(t), -34)
  p.oval(50, -31, 22, 22, gold)
  p.path('M-86 17H86V63H-86Z', sand)
  p.path('M-91 19L-74 -2H74L91 19Z', red)
  for (const x of [-70, -47, 47, 70]) p.group(x, 0, 0, () => {
    p.path('M-8 63V38A8 8 0 0 1 8 38V63Z', pine, 3)
    p.line('M-7 45H7', 2)
  })
  p.path('M-34 64V-43H34V64Z', cream)
  p.path('M-41 -40L-23 -65H23L41 -40ZM-29 -65L-16 -78H16L29 -65Z', red)
  p.path('M-34 12H34V21H-34Z', gold, 3)
  p.oval(0, -13, 20, 20, white)
  p.line('M-9 -22L0 -13L12 -19M0 -30V-28M0 2V4')
  p.path('M-22 64V46A22 19 0 0 1 22 46V64Z', teal)
  p.line('M-21 47H21M-8 48V63M8 48V63')
  p.path('M-90 63H90V72H-90Z', white, 3)
  p.star(65, -60, 8 + 2 * wave(t))
}

function dragon(p: Pen, t: number) {
  water(p, t)
  p.path('M-76 49V25H-61V49ZM-14 50V25H1V50ZM53 49V25H68V49Z', cream)
  p.path('M-88 19H84V30H-88Z', gold)
  p.path('M16 18Q30 0 51 6Q65 11 79 18Z', gold, 3)
  p.line('M-64 18V7M-51 18V-5M-36 18V-6M-23 18V5M7 17V-8')
  p.path('M-89 20Q-47 -48 -10 6L-4 -28L-20 -50L-1 -47L-14 -72L16 -54L30 -65L29 -45L50 -41L48 -25L24 -25L43 -13L32 -5L15 -12Q15 39 -17 19Q-46 -24 -74 21Z', gold)
  p.path('M-9 -27L-27 -31L-12 -15L-22 -10L-8 -4L0 -19Z', red, 3)
  p.path('M4 -48L23 -41Q9 -24 4 -48Z', white, 3)
  p.dot(14, -40, 3)
  p.line('M29 -26Q20 -17 33 -13L50 -10', 2.4)
  p.dot(42, -35, 2.6)
  p.line('M-57 -6L-53 2M-40 -11V-2M-26 -5L-31 1M-11 7L-16 13', 2)
  p.group(45, -22, 0.09 * Math.sin(t * 6), () => {
    p.path('M0 0Q13 -19 30 -18L24 -11L51 -6L36 2L48 14L26 10L29 19Q10 15 0 0Z', red, 3)
    p.path('M2 0L23 -6L19 -1L35 5L15 5Z', gold, 0)
  }, 0.92 + 0.08 * Math.sin(t * 7))
}

function lanterns(p: Pen, t: number) {
  p.line('M-83 -84Q0 -46 83 -84')
  for (const [x, y, scale, color] of [[-57,-74,0.73,teal],[0,-65,1,red],[56,-74,0.8,gold]] as const) {
    p.group(x, y, 0.09 * Math.sin(2 * t + x), () => {
      p.path('M-7 0H7V10H-7ZM-7 60H7V70H-7Z', gold, 3)
      p.path('M-7 8C-44 22 -24 50 -6 62H6C24 50 44 22 7 8Z', color)
      p.line('M-4 9Q-19 30 -3 61M4 9Q19 30 3 61M0 70V83M-4 74L-5 81M4 74L5 81', 2.5)
      p.oval(-16, 26, 3, 6, white, 0)
    }, scale)
  }
  water(p, t)
  p.group(0, 2 * wave(t), -0.06, () => {
    p.path('M-83 20Q4 47 84 14L60 45Q12 59 -53 49Z', wood)
    p.path('M-79 22Q1 45 81 17L72 29Q5 51 -70 31Z', gold, 2.5)
    p.line('M-43 7L-17 56')
    p.path('M-23 49L-15 45L-3 61L-14 65Z', red, 3)
  })
}

function gate(p: Pen, t: number) {
  p.oval(-46, -38, 25, 25, gold)
  cloud(p, 54 + wave(t) * 4, -38, 0.8)
  p.path('M-87 13H87V65H-87Z', '#e8ad70')
  p.path('M-48 9H48V70H-48Z', sand)
  for (const x of [-67,-31,0,31,67]) p.group(x, 0, 0, () => {
    p.path('M-10 65V43A10 11 0 0 1 10 43V65Z', ink, 3)
    p.path('M-7 65V47Q0 38 7 47V65Z', red, 0)
    p.line('M0 46V65', 2)
  }, x === 0 ? 1.08 : 1)
  function pavilion(x: number, y: number, color: string, scale: number) {
    p.group(x, y, 0, () => {
      p.path('M-25 0V-38H25V0Z', red, 3)
      p.line('M-15 0V-16M0 0V-16M15 0V-16')
      p.path('M-36 -49Q-22 -41 -16 -55H16Q22 -41 36 -49L25 -35H-25ZM-40 -26Q-25 -19 -19 -31H19Q25 -19 40 -26L28 -13H-28Z', color, 3)
    }, scale)
  }
  pavilion(-60, 11, teal, 0.81)
  pavilion(60, 11, teal, 0.81)
  pavilion(0, 7, gold, 1.32)
  p.line('M-20 -46V-52M20 -46V-52M-27 -20L-22 -26M27 -20L22 -26', 2.5)
  p.path('M-91 8H91V18H-91Z', cream)
  p.path('M-21 59H21L30 73H-30Z', white, 3)
  p.line('M-22 66H22', 2)
}

function karst(p: Pen, x: number, y: number, scale: number, color: string, flip = false) {
  p.group(x, y, 0, () => {
    p.path('M-37 0L-29 -32Q-30 -71 -15 -68Q-4 -101 13 -78L23 -55L25 -24L37 0Z', color)
    p.path('M-26 -6L-20 -53L-10 -61L-14 -23L-8 -32L-11 -6Z', '#ffffff55', 0)
    p.line('M13 -49L16 -22', 2.5)
  }, scale, flip)
}

function junk(p: Pen, t: number) {
  p.oval(30, -44, 27, 27, gold)
  karst(p, -48, 46, 1.09, teal)
  karst(p, 67, 45, 0.68, pine, true)
  water(p, t)
  p.group(6, 2 * wave(t), 0.025 * wave(t), () => {
    p.line('M-7 -80V34M40 -49V31', 4)
    p.path('M-8 -73Q-55 -41 -49 16L-8 8Q-16 -36 -8 -73Z', red)
    p.path('M40 -43Q8 -34 3 14L41 9Z', '#ff8546')
    p.line('M-34 -46L-12 -52M-44 -25L-12 -32M-49 -5L-11 -12M16 -21L40 -26M7 -4L40 -9', 2.6)
    p.path('M-56 34L-46 19H31L39 33Z', cream, 3)
    p.line('M-35 23V31M-21 23V31M-7 23V31M7 23V31', 3)
    p.path('M-69 27Q0 42 68 19L47 49H-46Z', wood)
    p.path('M-52 39Q1 49 57 32L50 42Q3 52 -45 45Z', gold, 0)
  })
}

function sampan(p: Pen, t: number) {
  p.oval(0, -27, 35, 35, '#ffab53')
  karst(p, -50, 31, 1.26, pine)
  karst(p, 46, 26, 1.09, leaf, true)
  p.path('M-91 9Q-44 -12 -7 11Q48 -11 89 5L78 43L0 72L-85 42Z', gold)
  p.path('M-11 10Q41 11 38 24Q37 31 75 42Q102 55 56 73H-53Q-95 54 -29 37Q25 25 -11 10Z', teal)
  p.group(-2, wave(t) * 2, 0, () => {
    p.path('M-15 39L-11 15H11L15 39Z', red)
    p.path('M-22 15L0 -2L22 15Q0 22 -22 15Z', sand, 3)
    p.path('M-32 29Q0 41 32 29L14 66H-14Z', wood)
    p.line('M-23 45Q0 53 23 45M-18 56H18', 2.5)
    for (const flip of [false,true]) p.group(0, 29, 0.05 * wave(t), () => {
      p.line('M8 0L51 24', 4)
      p.path('M39 21L44 14L66 24L60 34Z', cream, 3)
    }, 1, flip)
  })
}

function terraces(p: Pen, t: number) {
  p.oval(-42, -42, 25, 25, gold)
  p.path('M-87 10L-43 -35L-29 -25L10 -82L39 -34L50 -44L88 11Z', blue)
  p.path('M-16 -44L10 -82L34 -42L15 -57L6 -43L2 -54Z', '#8ccacb', 3)
  cloud(p, 50 + 6 * wave(t), -15, 1.07)
  cloud(p, -44 - 5 * wave(t), -7, 0.8)
  p.path('M-88 20Q-21 -20 40 7Q100 22 81 57Q57 89 -29 76Q-84 69 -88 20Z', leaf)
  p.path('M-87 21Q-20 -10 17 9Q40 24 -8 31Q-63 41 -20 77L-45 72Q-82 37 -21 23Q8 16 -23 15Q-54 16 -83 34Z', gold, 3)
  p.path('M26 3Q84 27 19 41Q-32 53 18 78L43 75Q-11 57 42 50Q104 35 60 13Z', '#f4e55b', 3)
  p.line('M-69 53Q-87 35 -43 28M70 60Q46 59 49 69', 2.5)
}

function flower(p: Pen, x: number, y: number, r: number, color: string, petals = 5) {
  p.group(x, y, 0, () => {
    for (let i = 0; i < petals; i++) p.group(0, 0, i * tau / petals, () =>
      p.path('M0 1C-23 -10 -13 -28 0 -23C13 -28 23 -10 0 1Z', color, 2.6))
    p.oval(0, 0, 6, 6, gold, 2)
  }, r / 24)
}

function buckwheat(p: Pen, t: number) {
  p.path('M-90 31L-67 -25L-43 -7L-9 -70L21 -30L44 -47L86 25L47 70L-39 65Z', pine)
  p.path('M-87 32L-53 4L-28 12L-9 -23L20 13L60 -5L87 32L36 75H-49Z', teal)
  p.path('M-40 73Q-90 31 -14 27Q41 19 2 4Q68 16 3 36Q-47 46 16 75Z', sky, 3)
  p.group(28, 70, 0.045 * wave(t), () => {
    p.line('M0 0L-9 -88M-5 -41L34 -99M-7 -54L-42 -95', 4)
    p.path('M0 -9Q-46 -6 -47 -38Q-11 -43 0 -9ZM0 -17Q8 -57 51 -50Q43 -14 0 -17Z', leaf)
    for (const [x,y,r] of [[-43,-98,16],[-25,-86,15],[-9,-111,18],[13,-95,16],[35,-109,19],[25,-75,15],[-8,-68,18]] as const)
      flower(p, x, y, r, x % 3 ? pink : white)
  })
  p.star(-65, -52, 10)
}

function tree(p: Pen, x: number, y: number, scale: number) {
  p.group(x, y, 0, () => {
    p.path('M-5 0H5V-26H-5Z', wood)
    p.path('M0 -93L-20 -57H-11L-29 -32H-17L-34 -12H34L17 -32H29L11 -57H20Z', pine)
    p.line('M0 -60V-14M0 -32L12 -42M0 -44L-8 -51', 2.5)
  }, scale)
}

function hydrangea(p: Pen, t: number) {
  p.oval(26, -33, 34, 34, sand)
  tree(p, -24, 16, 1.1)
  tree(p, -60, 20, 0.75)
  p.path('M-89 21Q-9 -10 84 24L58 57Q-52 85 -89 21Z', leaf)
  p.group(19, 19, 0.06 * wave(t), () => {
    p.path('M-3 55Q-66 73 -84 11Q-31 5 -3 55ZM-6 55Q10 6 72 13Q64 70 -6 55Z', teal)
    p.line('M-60 27L-5 54L51 29')
    p.oval(0, -8, 49, 45, blue)
    for (const [x,y,i] of [[-31,-24,0],[0,-42,1],[29,-27,2],[36,4,0],[13,24,1],[-19,22,2],[-37,3,1],[-6,-9,2],[10,0,0]] as const)
      flower(p,x,y,19,[sky,lilac,'#d7ceff'][i]!,4)
  })
}

function reef(p: Pen, t: number) {
  p.path('M-72 48Q-84 12 -61 4Q-46 6 -51 26Q-34 -4 -22 15Q-14 28 -35 55Z', teal)
  p.path('M-55 69Q-18 49 -11 16L-16 -14Q-15 -26 -5 -22Q2 -18 2 -3Q21 -12 20 -44Q29 -57 36 -43L34 -22Q51 -23 51 -57Q62 -69 67 -54Q69 -21 46 -11Q22 -1 18 21Q46 21 51 -3Q65 -11 65 6L61 14Q77 17 79 -8Q91 -17 93 -1Q90 31 59 30Q28 31 21 63Z', red)
  p.path('M-77 69Q-73 41 -43 47Q-20 27 1 51Q35 38 47 52Q73 42 84 69Z', sand)
  p.line('M-53 60H-45M20 59H29')
  p.group(-46 + wave(t) * 4, -38 + wave(t) * 3, 0.06 * wave(t), () => {
    p.path('M-21 -5L-44 -19V17L-21 6Q11 39 40 0Q11 -38 -21 -5Z', gold)
    p.path('M-14 -11Q-5 -18 4 -18Q-5 0 4 18Q-5 17 -14 11Q-20 0 -14 -11Z', white, 3)
    p.dot(21, -3, 4)
  })
  p.oval(-10, -65 + 6 * wave(t), 6, 6, sky, 3)
  p.oval(7, -80 + 4 * wave(t), 4, 4, white, 2.5)
}

function starfish(p: Pen, t: number) {
  p.oval(-13, -19, 52, 52, '#ff885b')
  p.path('M-62 -4H36L31 10H-57ZM-47 19H21L8 28H-34Z', gold, 0)
  p.line('M29 -55Q38 -62 46 -51Q55 -61 65 -56M-87 -36Q-77 -44 -68 -32Q-59 -40 -52 -37')
  p.path('M-89 6Q-65 -3 -43 7T2 6T48 6T89 4L77 49H-70Z', teal)
  p.path('M-79 40Q-32 22 0 39Q37 49 78 32L68 63Q-4 91 -69 65Z', sand)
  p.line('M-68 20H-37M-26 17H-5M-50 53H-36')
  p.group(34, 29, 0.22 + wave(t) * 0.05, () => {
    p.path('M-9 -13Q0 -67 10 -14Q13 -10 36 -13Q56 -11 20 10Q40 59 7 26Q0 17 -7 26Q-45 56 -21 10Q-63 -15 -35 -13Z', red)
    for (let j = 0; j < 5; j++) p.group(0, 0, j * tau / 5, () => {
      p.dot(0, -12, 3.5, cream)
      p.dot(0, -22, 2, cream)
    })
  })
  p.star(-68, -60, 8 + 2 * wave(t))
}

function dunes(p: Pen, t: number) {
  p.oval(-31, -38, 33, 33, gold)
  cloud(p, 30 + wave(t) * 6, -52, 0.84)
  p.path('M-90 9Q-50 -24 -13 -19Q22 -13 78 -34L89 29L-70 55Z', '#ff9246')
  p.path('M-89 9Q-38 25 -14 12Q29 -10 78 -34Q37 -3 72 18L54 56Q-53 87 -89 9Z', sand)
  p.line('M-66 28Q-42 41 -15 32M-51 46Q-36 53 -25 49')
  p.group(32, 27, 0.38, () => {
    p.path('M-23 -17L-49 -49L-14 -39L-7 -67L12 -39L38 -59L25 -14Z', leaf)
    p.path('M-39 7Q-44 -40 0 -41Q38 -43 43 4Q42 51 3 51Q-35 52 -39 7Z', '#f34277')
    p.oval(2, 4, 30, 37, white, 3)
    for (let i = 0; i < 18; i++) {
      const r = Math.sqrt(i) * 5.5
      p.oval(2 + r * Math.cos(i * 2.4), 4 + r * 1.28 * Math.sin(i * 2.4), 1.7, 2.7, ink, 0)
    }
    p.path('M-37 24L-55 1L-34 9ZM39 17L52 -12L32 3Z', leaf, 3)
  })
}

function lighthouse(p: Pen, t: number) {
  p.oval(36, -24, 32, 32, gold)
  cloud(p, -50 + wave(t) * 4, -20, 0.87)
  p.path('M-88 58Q-63 24 -31 36Q16 7 84 50L70 70H-66Z', leaf)
  p.path('M-43 52L-28 -31H9L23 52Z', white)
  p.path('M0 -29H7L20 50H-2Q6 21 0 -29Z', '#c6dfec', 0)
  p.path('M-29 -31V-63H10V-31Z', sky)
  p.path('M-36 -62Q-11 -94 17 -62Z', red)
  p.line('M-10 -78V-87M-20 -60V-34M0 -60V-34')
  p.path('M-40 -32H21V-24H-40ZM-47 48H27V57H-47Z', cream)
  p.line('M-38 -32V-44H18V-32M-10 -12V-3M-10 10V19', 4)
  p.path('M-18 47V36A8 8 0 0 1 -2 36V47Z', wood, 3)
  p.star(-10, -49, 7 + 2 * wave(t))
  p.group(0, 15, 0, () => water(p, t), 0.94)
}

function pineapple(p: Pen, t: number) {
  water(p, t)
  p.group(0, 2 * wave(t), 0.034 * wave(t), () => {
    p.line('M-61 29L-49 -78H-10M-25 -78V-61', 4)
    p.path('M-31 -47L-47 -65L-31 -60L-25 -75L-19 -61L-5 -66L-17 -47Z', leaf, 3)
    p.oval(-25, -33, 17, 23, gold)
    p.line('M-39 -42L-17 -18M-32 -51L-10 -28M-40 -28L-18 -51M-33 -17L-11 -41', 2.3)
    p.path('M1 25V-10H56V25Z', wood)
    p.path('M-10 -6Q21 -49 65 -10L70 2H-14Z', sand)
    p.line('M10 -8Q18 -20 28 -22M14 8V21M29 8V21M44 8V21')
    for (const [x,y] of [[-44,16],[-28,6],[-15,17],[-31,21]] as const)
      p.oval(x, y, 12, 11, x === -28 ? gold : leaf, 3)
    p.path('M-91 7Q0 42 88 12L64 43Q10 60 -64 44Z', red)
    p.path('M-81 19Q5 49 80 22L73 31Q0 56 -73 30Z', cream, 2.5)
    p.oval(-65, 20, 9, 6, white, 2.5)
    p.dot(-68, 20, 3)
  })
}

function towers(p: Pen, t: number) {
  p.oval(40, -36, 35, 35, gold)
  cloud(p, -52 + 4 * wave(t), -49, 0.8)
  function cham(x: number, scale: number) {
    p.group(x, 61, 0, () => {
      p.path('M-33 0V-81H33V0Z', '#ed854d')
      p.path('M-35 -83L-32 -99L-26 -102L-26 -114L-20 -117L-19 -127L-11 -133H11L19 -127L20 -117L26 -114L26 -102L32 -99L35 -83Z', clay)
      p.path('M-22 -85L-17 -103L-12 -106L-10 -117L0 -125L10 -117L12 -106L17 -103L22 -85Z', '#f3904d', 3)
      p.path('M-37 -88H37V-76H-37ZM-39 -9H39V2H-39Z', clay)
      p.path('M-16 -10V-46Q-16 -55 0 -69Q16 -55 16 -46V-10Z', sand, 3)
      p.path('M-9 -10V-42L0 -54L9 -42V-10Z', ink, 3)
      p.line('M-25 -68V-16M25 -68V-16M-7 -95L0 -111L7 -95M-32 -70H32M-34 -15H34', 2.6)
      p.path('M-38 -89L-39 -106L-28 -98V-89ZM38 -89L39 -106L28 -98V-89Z', sand, 2.5)
    }, scale)
  }
  cham(39, 0.86)
  cham(-32, 1.05)
  p.path('M-88 63Q-81 42 -64 55Q-48 52 -42 63H42Q54 47 68 54Q82 44 89 63L77 73H-76Z', leaf)
}

function turtle(p: Pen, t: number) {
  p.group(0, 4 * wave(t), 0.54, () => {
    p.path('M-12 42L0 70L12 42Z', teal)
    for (const flip of [false,true]) {
      p.group(flip ? -33 : 33, -22, (flip ? -0.14 : 0.14) * wave(t), () => {
        p.path('M0 -4Q39 -44 61 -1Q74 38 50 34Q38 13 3 23Z', teal)
        p.path('M21 -9Q38 -22 48 -8L33 0Z', pine, 0)
      }, 1, flip)
      p.group(0, 0, 0, () => p.path('M19 34Q59 31 53 69Q22 64 15 46Z', teal), 1, flip)
    }
    p.oval(0, -58, 25, 28, leaf)
    for (const x of [-15,15]) {
      p.dot(x, -66, 5)
      p.dot(x - 1, -68, 1.8, white)
    }
    p.line('M-6 -76Q0 -81 6 -76', 2.5)
    p.oval(0, 4, 46, 54, sand)
    p.oval(0, 4, 39, 47, pine, 3)
    p.path('M0 -27L23 -12L20 15L0 32L-20 15L-23 -12Z', leaf, 3)
    p.line('M0 -27V-43M23 -12L34 -19M20 15L33 27M0 32V51M-20 15L-33 27M-23 -12L-34 -19')
    p.path('M-14 -10L-3 -18L-9 -3Z', white, 0)
  })
  p.oval(-22, -73 - 5 * wave(t), 8, 8, sky, 3)
  p.oval(-4, -85 - 3 * wave(t), 5, 5, white, 3)
}

function coffee(p: Pen, t: number) {
  p.oval(-10, 56, 73, 19, teal)
  p.path('M-56 -5H36L27 56Q-9 68 -46 56Z', '#d6f4fa')
  p.path('M-49 12Q-10 23 30 12L24 53Q-10 64 -43 53Z', '#693525', 0)
  p.path('M-43 40Q-31 35 -14 42T25 40L24 53Q-10 64 -43 53Z', cream, 0)
  p.path('M-42 16L-36 18L-34 33L-40 31Z', white, 0)
  p.oval(-10, -3, 61, 12, white)
  p.path('M-52 -52H32L25 -4Q-10 6 -45 -4Z', '#a0b8cc')
  p.path('M-40 -46H-24L-20 -9H-35Z', white, 0)
  p.path('M-37 -54V-60H16V-54M-20 -61V-70H0V-61', '#a0b8cc', 3)
  p.oval(-10, -51, 49, 8, white)
  p.line('M13 -36L11 -17')
  for (const x of [52,70]) p.group(x, -16 + wave(t) * 4, 0.1 * wave(t), () =>
    p.line('M0 0C-16 -14 14 -23 0 -37', 3))
  for (const [x,y,a] of [[40,61,0.75],[66,43,-0.51]] as const) p.group(x,y,a,() => {
    p.oval(0,0,15,22,wood)
    p.line('M1 -20C-14 -9 13 8 -2 21', 3)
  })
}

function cave(p: Pen, t: number) {
  p.path('M-89 53Q-96 -42 -55 -54Q-33 -88 -4 -74Q30 -85 44 -55Q91 -58 91 52Z', '#a36c5d')
  p.path('M-72 48Q-77 -27 -36 -38Q20 -66 50 -22Q75 -8 72 48Z', '#423b66')
  p.path('M-59 -24L-40 -43L-32 -3L-22 -43L-13 -48L3 -22L8 -54L33 -42L39 -2L54 -30L45 -54L-9 -63L-50 -51Z', '#e7a45a', 3)
  p.path('M-80 49L-64 -5L-56 28L-39 4L-33 46ZM47 47L54 7L62 20L73 -3L81 48Z', '#efae67', 3)
  water(p, t)
  p.group(4, wave(t) * 2, -0.08, () => {
    p.path('M-53 25Q0 40 54 21L36 48H-35Z', gold)
    p.path('M-17 30L-11 10H5L11 30Z', red, 3)
    p.path('M-20 11L-4 -1L12 11Z', cream, 3)
    p.line('M3 17L34 54M29 54L37 60')
  })
  p.path('M-52 46Q-22 51 43 45L34 53H-41Z', teal, 0)
  p.star(16, -9, 7 + 2 * wave(t))
}

function falls(p: Pen, t: number) {
  karst(p, -29, 2, 1, pine)
  karst(p, 23, 9, 0.86, leaf, true)
  p.path('M-86 52L-75 -22L-51 -38H17L27 -14L68 -17L87 52Z', pine)
  p.path('M-56 -35H13Q7 -11 23 20H-70Q-51 -4 -56 -35Z', sky)
  p.path('M-85 6Q-72 -4 -52 6H16Q33 -12 47 -3L73 9L81 58H-82Z', teal)
  p.path('M-61 7H-18Q-20 34 -8 58H-80Q-60 38 -61 7ZM5 1H55Q51 26 74 58H-7Q7 32 5 1Z', '#a3efff')
  for (const [x,y,h] of [[-43,-28,23],[-18,-29,19],[-45,13,32],[-30,15,22],[16,9,36],[39,7,28]] as const)
    p.group(x,y + 3 * Math.sin(t * 4 + x),0,() => p.path(`M0 0Q-1 ${h/2} -6 ${h}H1Q6 ${h/2} 5 0Z`, white, 0))
  water(p, t)
  cloud(p, -46, 54 + 2 * wave(t), 1.13)
  cloud(p, 34, 51 - 2 * wave(t), 1.32)
}

function cow(p: Pen, t: number) {
  p.group(0, 0, wave(t) * 0.05, () => {
    for (const flip of [false,true]) p.group(0,0,0,() => {
      p.path('M25 -45Q43 -50 43 -78Q66 -62 51 -33Z', sand)
      p.path('M43 -28Q65 -56 92 -29Q77 7 49 -5Z', ink)
      p.path('M54 -23Q68 -35 81 -26Q72 -13 54 -14Z', pink, 0)
    },1,flip)
    p.path('M-57 -3Q-60 -65 0 -63Q60 -65 57 -3L50 42H-50Z', white)
    p.path('M-54 -15Q-51 -57 -10 -60Q-3 -40 -13 -27Q-29 -23 -22 1Q-41 19 -55 8Z', ink, 0)
    p.oval(-33, -7, 8, 10, white, 0)
    p.dot(-32, -6, 5)
    p.dot(30, -6, 6)
    p.dot(32, -8, 2, white)
    p.oval(0, 37, 61, 34, '#ffb8ae')
    p.oval(-27, 30, 6, 9, ink, 0)
    p.oval(27, 30, 6, 9, ink, 0)
    p.line('M-11 48Q0 57 11 48', 3)
    flower(p, 27, -51, 23, white)
  })
}

function cable(p: Pen, t: number) {
  p.oval(-37, -35, 32, 32, gold)
  p.path('M-91 56Q-59 31 -36 -18Q-6 -91 21 -46Q43 14 89 56Z', pine)
  p.path('M-87 55Q-32 28 2 -42L-7 6L10 -1L-4 29L36 13L75 56Z', leaf, 0)
  cloud(p,-53,15 + 3 * wave(t),0.91)
  p.line('M-80 -22L83 -81', 4)
  p.group(40 + 7 * wave(t), -65 - 2.53 * wave(t), 0.04 * wave(t), () => {
    p.line('M-11 3L11 -5M0 0V22', 5)
    p.path('M-25 21H25Q42 55 30 80Q0 89 -30 80Q-42 55 -25 21Z', red)
    p.path('M-21 31H21L27 57H-27Z', sky, 3)
    p.line('M0 31V57M-10 72H10')
    p.path('M5 34H17L5 51Z', white, 0)
  })
  cloud(p, 8 + wave(t) * 6, 61, 1.31)
}

function rong(p: Pen, t: number) {
  p.oval(49, -27, 26, 26, '#ff8659')
  cloud(p, -55 + 5 * wave(t), -30, 0.8)
  p.path('M-53 37H-42V76H-53ZM42 37H53V76H42Z', wood)
  p.path('M-60 6H60V48H-60Z', '#da8850')
  p.path('M-73 12Q-24 -32 -20 -79L17 -91Q23 -38 72 12Z', sand)
  p.path('M-70 11Q-14 -20 17 -91Q24 -33 72 12Z', '#db923e', 3)
  p.line('M-49 -1Q-17 -33 -6 -70M-18 2Q9 -32 15 -60M17 -42L34 -4M-73 11H72', 2.5)
  p.path('M-61 18H61V33H-61Z', clay, 3)
  for (const x of [-48,-26,26,48]) p.group(x,25,0,() => p.path('M-9 0L0 -6L9 0L0 6Z', cream, 2))
  p.path('M-14 48V17H14V48Z', ink)
  p.path('M-12 46H12L0 83H-28Z', sand)
  p.line('M-15 56H8M-19 66H4M-24 76H1', 2.5)
}

function basalt(p: Pen, t: number) {
  p.oval(40,-39,30,30,gold)
  p.line('M-2 -68Q9 -76 17 -64Q25 -74 35 -69')
  p.path('M-86 -4Q-25 -22 24 -7Q48 -24 87 -10L80 50Q50 87 -27 70Z', teal)
  function column(x: number, y: number, h: number) {
    p.group(x,y,0,() => {
      p.path(`M-20 0H20V${h}L0 ${h+10}L-20 ${h}Z`, '#53647e', 3)
      p.path(`M0 8L18 0V${h-1}L0 ${h+8}Z`, '#354763', 0)
      p.path('M-20 -6L0 -16L20 -6V6L0 16L-20 6Z', '#a1b8ce', 3.5)
      p.line(`M0 16V${h+7}`, 2.5)
    })
  }
  column(-44,-40,66)
  column(-4,-26,58)
  column(36,-11,47)
  column(-64,-4,45)
  column(-24,8,48)
  column(16,24,38)
  p.group(3 * wave(t), 1.5 * wave(t), 0, () =>
    p.path('M37 52Q77 37 62 12Q82 10 88 29Q90 56 35 72L-3 70Q12 52 37 52Z', sky, 3))
  p.oval(81, 0 - wave(t) * 4, 6, 6, white, 3)
}

function crab(p: Pen, t: number) {
  p.path('M-34 -5Q-69 -56 -42 -73Q-12 -61 -23 -20Q-15 -77 22 -84Q36 -43 -8 -18Q20 -52 46 -43Q46 -11 14 0Z', leaf)
  p.line('M-39 -55L-28 -24M12 -63L-10 -21')
  for (const flip of [false,true]) p.group(0,0,0,() => {
    p.line('M39 23L69 10L85 27M41 36L70 33L84 52M32 46L57 56L61 76', 6)
    p.group(44,13,0.12 * wave(t),() => {
      p.path('M-8 5L4 -18Q-14 -42 9 -57L14 -35L33 -61Q65 -27 25 -10L12 14Z', red)
      p.path('M36 -48Q46 -33 32 -24Q38 -35 36 -48Z', sand, 0)
    })
    p.line('M20 11V-8', 6)
    p.oval(20,-9,11,12,white)
    p.dot(18,-8,5)
  },1,flip)
  p.oval(0,30,52,30,red)
  p.path('M-35 43Q0 53 35 43Q3 70 -35 43Z', '#ff9763', 0)
  p.line('M-10 26Q0 37 10 26', 3)
  for (const x of [-33,33]) p.oval(x,22,7,4,cream,0)
}

function flame(p: Pen, t: number) {
  p.group(0,0,0.05 * wave(t),() => {
    p.line('M-76 78L29 -28M-19 21L-27 -35M-29 31L38 39', 6)
    for (const [x,y,a] of [[-46,44,-0.41],[-28,35,1.99],[26,-20,0.78]] as const)
      p.group(x,y,a,() => {
        p.line('M0 0V-67')
        for (let i = 0; i < 5; i++) for (const side of [-1,1])
          p.group(0,-12 * i,side * 0.93,() => p.oval(0,-11,5,13,leaf,2.3))
      })
    for (const [x,y,a,r] of [[-28,-30,-0.4,1.16],[31,28,0.58,1.21],[25,-47,0.3,0.87]] as const)
      p.group(x,y,a,() => {
        for (let i = 0; i < 5; i++) p.group(0,0,i * tau / 5,() => {
          p.path('M0 2Q-3 -8 -13 -13C-30 -34 -1 -41 0 -33C14 -46 29 -21 11 -13Q3 -8 0 2Z', i ? red : cream,3)
          p.path('M0 0L-6 -21L0 -16L6 -23Z', i ? '#ff9147' : red,0)
        })
        p.line('M0 0Q4 10 17 11M0 0Q14 3 20 -3',2)
        p.dot(17,11,3,gold)
        p.dot(20,-3,3,gold)
      },r)
  })
}

function garlic(p: Pen, t: number) {
  p.group(-10, 1, -0.19 + wave(t) * 0.04, () => {
    p.path('M-13 -21Q-10 -63 -43 -76Q-9 -86 4 -43Q19 -87 55 -80Q22 -64 20 -19Z', leaf)
    p.path('M-22 60L-29 78L-9 70L0 85L9 70L28 76L20 55Z', sand, 3)
    p.path('M-10 -52H13Q8 -28 43 -16C86 -3 78 75 30 63Q9 73 0 64Q-14 75 -32 63C-70 68 -89 -2 -39 -16Q-13 -24 -10 -52Z', cream)
    p.path('M-9 -34Q-6 -24 -32 -12C-69 4 -49 70 -23 65Q-11 71 0 64Q13 73 32 61C63 51 55 -5 26 -15Q9 -23 10 -34', white, 3)
    p.path('M0 -27C-35 7 -26 68 0 66C27 66 29 3 0 -27Z', '#eee5ff', 3)
    p.path('M-4 -5Q-19 19 -8 40L-2 37Z', white, 0)
  })
  p.star(69,-29,11 + wave(t) * 2)
  p.star(-67,-47,7)
}

function hat(p: Pen, t: number) {
  p.group(0,-16,-0.17,() => {
    p.group(0,0,0.06 * wave(t),() => {
      p.path('M-57 13C-57 103 18 112 50 15H37C6 88 -40 88 -44 13Z', '#7a4681')
      for (const flip of [false,true]) p.group(0,0,0,() => {
        p.path('M49 9L56 11L66 49L59 53Z', red,3)
        p.oval(63,51,7,7,gold,3)
        p.path('M60 57L68 54L81 81L59 86Z', red,3)
        p.line('M65 63L69 80',2)
      },1,flip)
    })
    p.path('M-90 -15Q-89 -58 0 -58Q89 -58 90 -15V5H-90Z', gold)
    p.oval(0,4,90,40,sand)
    p.oval(0,4,78,32,cream,3)
    p.oval(0,4,52,23,sand,2.5)
    p.oval(0,4,32,15,wood,3)
    p.oval(0,4,23,9,'#723b37',2)
    p.line('M-74 -5L-50 -3M74 -5L50 -3M-63 23L-43 16M63 23L43 16M0 27V35',2)
  })
}

function coconut(p: Pen, t: number) {
  p.group(-12,6,-0.11,() => {
    p.path('M-35 -42Q-85 -17 -65 41Q-45 85 12 75Q77 67 65 -6Q57 -31 33 -42Z', leaf)
    p.path('M-61 8Q-47 47 -17 54Q20 67 61 21Q54 74 -2 74Q-52 75 -61 8Z', teal, 0)
    p.path('M-50 -4Q-53 24 -34 35Q-42 11 -37 -6Z', '#e6ff97',0)
    p.path('M-49 -30L-26 -52H25L49 -30Q4 1 -49 -30Z', cream)
    p.oval(0,-43,28,10,white,3)
    p.oval(0,-42,14,5,wood,2)
    p.group(3,-42,wave(t) * 0.05,() => {
      p.path('M-5 0L15 -42H54V-32H22L5 2Z', red,3)
      p.line('M7 -24L15 -18M31 -41V-33',2)
    })
  })
  p.group(50,35,0.44,() => {
    p.path('M-38 -4Q-36 49 0 46Q34 43 38 -4Z', wood)
    p.oval(0,-5,38,23,white)
    p.oval(0,-4,25,13,'#b5e6df',3)
  })
  p.star(69,-37,9 + 2 * wave(t))
}

function palms(p: Pen, t: number) {
  p.oval(-13, -7, 61, 61, '#ff9a55')
  p.path('M-69 12H43L31 30H-57Z', sand,0)
  p.path('M-90 46Q-57 20 -3 36Q46 19 89 39Q66 83 -17 77Q-70 72 -90 46Z', leaf)
  p.path('M-78 59Q-29 47 -5 56Q14 65 76 53Q44 79 -21 77Z', gold,3)
  for (const [x,y,s] of [[-42,-14,0.74],[28,-39,1]] as const) p.group(x,y,0,() => {
    p.path('M-6 0Q3 44 -11 85H7Q17 36 6 0Z', wood)
    p.line('M-4 21H7M-2 41H9M-4 62H8', 2.5)
    p.group(0,0,0.07 * Math.sin(t * 2 + x),() => {
      for (let j = -2; j <= 2; j++) p.group(0,0,j * 1.03,() =>
        p.path('M0 0L-20 -23L-14 -37L-7 -29L-4 -44L6 -46L9 -31L18 -39L22 -25Z', j % 2 ? teal : pine,3))
      for (const dx of [-10,1,12]) p.oval(dx,dx === 1 ? 10 : 2,8,8,'#663847',2.5)
    })
  },s)
  p.line('M-83 -55Q-75 -62 -68 -51Q-58 -61 -51 -56')
}

function stilt(p: Pen, t: number) {
  p.path('M-89 7L-55 -44L-32 -32L5 -73L27 -42L51 -62L86 -3Z', teal)
  cloud(p,-48 + 4 * wave(t),-51,0.9)
  p.path('M-90 56Q-12 22 90 54L69 72H-72Z', leaf)
  for (const x of [-63,-22,20,63]) p.group(x,0,0,() => p.path('M-5 27H5V63H-5Z',wood,3))
  p.path('M-68 -8H70V33H-68Z', '#e4a361')
  p.path('M-66 -13L-37 -43L-6 -8V29H-66Z', sand,3)
  p.path('M-85 -6L-40 -49H43L86 -5H-4L-39 -34L-70 -6Z', wood)
  p.path('M-37 -48H43L86 -5H0Z', '#edb54f', 3)
  p.line('M-21 -42L4 -12M-5 -42L19 -12M12 -42L35 -12M29 -42L51 -12M44 -38L68 -12',2.5)
  p.path('M-51 31V-6H-27V31ZM8 1H25V17H8ZM39 1H56V17H39Z', pine,3)
  p.path('M-75 25H75V35H-75Z',wood,3)
  p.line('M-16 23V12H68V23M0 13V23M16 13V23M32 13V23M48 13V23',2.5)
  p.path('M-50 33H-26L-47 79H-74Z', cream)
  p.line('M-53 43H-31M-59 55H-37M-65 67H-43',3)
}

function church(p: Pen, t: number) {
  p.oval(-28,-25,40,40,'#ffd894')
  tree(p,-62,50,1)
  p.path('M-60 56V-4L-12 -42L39 -3V56Z', '#adc1ca')
  p.path('M-70 0L-12 -52L47 0L37 6L-12 -35L-59 6Z', clay)
  p.oval(-12,-9,10,10,sky,3)
  p.line('M-12 -18V0M-21 -9H-3',2.5)
  p.path('M-31 56V32Q-31 21 -12 10Q7 21 7 32V56Z', cream)
  p.path('M-24 56V33L-12 21L0 33V56Z', wood,3)
  p.path('M24 58V-57H62V58Z', '#879bb6')
  p.path('M19 -57H67V-46H19ZM20 -6H66V3H20Z', cream,3)
  p.path('M34 -17V-32Q34 -37 43 -41Q52 -37 52 -32V-17Z', ink,3)
  p.line('M43 -57V-83M34 -75H52',4)
  p.line('M27 19H42V10M48 39H61M-56 15H-43M-48 15V24',2.5)
  cloud(p, 46 + 5 * wave(t), 55, 1.24)
  cloud(p,-36 - 6 * wave(t), 64, 1.41)
}

function lotus(p: Pen, t: number) {
  p.oval(-6,52,81,27,teal)
  p.path('M-4 54L-54 74Q-24 83 16 78Z', pine, 2.5)
  p.line('M34 60L63 61M-65 51L-44 55', 2.5)
  p.group(0,46,wave(t) * 0.055,() => {
    p.path('M0 0Q-55 -61 0 -127Q55 -61 0 0Z', pink)
    p.path('M0 -106L-7 -69L0 -50L7 -69Z', '#ffd9e6',0)
    for (const flip of [false,true]) p.group(0,0,0,() => {
      p.path('M0 -1Q-15 -78 55 -100Q72 -30 0 -1Z', '#ffb4d1')
      p.path('M0 -1Q27 -67 88 -60Q66 5 0 -1Z', '#f95c91')
      p.path('M0 0Q44 -43 87 -20Q42 18 0 0Z', pink)
      p.line('M26 -29L49 -44',2.5)
    },1,flip)
    p.path('M0 3Q-42 -22 0 -69Q42 -22 0 3Z','#ffd0df')
    p.path('M0 -6Q-12 -19 0 -43Q12 -19 0 -6Z',pink,0)
  })
  p.star(-64,-63,9 + 2 * wave(t))
  p.oval(65,64,8,5,sky,2.5)
}
