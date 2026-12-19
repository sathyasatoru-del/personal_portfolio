import { createApp } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faArrowDown, faArrowRight, faArrowUp, faArrowUpRightFromSquare, faBars, faCertificate, faCode, faDownload, faGraduationCap, faImage, faLayerGroup, faMoon, faSun, faUser, faXmark } from '@fortawesome/free-solid-svg-icons'
import { faFacebookF, faGithub, faTelegram } from '@fortawesome/free-brands-svg-icons'
import './style.css'
import App from './App.vue'



library.add(faArrowDown, faArrowRight, faArrowUp, faArrowUpRightFromSquare, faBars, faCertificate, faCode, faDownload, faGraduationCap, faImage, faLayerGroup, faMoon, faSun, faUser, faXmark, faFacebookF, faGithub, faTelegram)

createApp(App).component('font-awesome-icon', FontAwesomeIcon).mount('#app')
