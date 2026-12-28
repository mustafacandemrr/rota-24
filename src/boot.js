import {launch} from './main.js'
import {dilSec,yerellestir} from './dil.js'
import {oyunAdi,altBaslik} from './marka.js'
import {brand} from './icons.js'

dilSec('tr')
document.title=oyunAdi
const yukleme=document.getElementById('load')
yukleme.querySelector('.brand').outerHTML=brand
yukleme.querySelector('.routeName').textContent=altBaslik
yerellestir(yukleme)
launch({kariyer:true})
