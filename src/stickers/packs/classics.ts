import type { StickerDef } from '../types'
import { camera } from '../camera'
import { sakura, fuji, torii, deer } from '../japan'
import { swordfish, esports, paraglider } from '../outings'
import { themepark } from '../themepark'

export const classics: StickerDef[] = [
  { id:'sakura', label:'Hoa anh đào Tokyo', spots:[{lat:35.68,lng:139.69,km:12}], draw:sakura },
  { id:'fuji', label:'Núi Phú Sĩ', spots:[{lat:35.5011,lng:138.7653,km:4}], draw:fuji },
  { id:'torii', label:'Cổng torii Kyoto', spots:[{lat:35.01,lng:135.77,km:10}], draw:torii },
  { id:'deer', label:'Hươu Nara', spots:[{lat:34.6845,lng:135.8048,km:8}], draw:deer },
  { id:'swordfish', label:'Cá kiếm Osaka', spots:[{lat:34.69,lng:135.50,km:12}], draw:swordfish },
  { id:'paraglider', label:'Dù lượn Mù Cang Chải', spots:[{lat:21.8516,lng:104.0896,km:15}], draw:paraglider },
  { id:'themepark', label:'Cáo và thỏ ở công viên', spots:[{lat:31.1463,lng:121.6563,km:4}], draw:themepark },
  { id:'esports', label:'Thể thao điện tử', spots:[], draw:esports },
  { id:'camera', label:'Máy ảnh', spots:[], draw:camera },
]
