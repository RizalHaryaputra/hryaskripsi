import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import ChapterView from '../views/ChapterView.vue'
import ModelCodeView from '../views/ModelCodeView.vue'
import BackendCodeView from '../views/BackendCodeView.vue'
import FrontendCodeView from '../views/FrontendCodeView.vue'
import PanduanUnyView from '../views/PanduanUnyView.vue'
import DocumentsView from '../views/DocumentsView.vue'
import PresentationScriptView from '../views/PresentationScriptView.vue'
import QuestionBankView from '../views/QuestionBankView.vue'
import { getChapterBySlug } from '../data'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
      meta: { title: 'Ringkasan Sidang - Tarteel Space' }
    },
    {
      path: '/naskah/:slug',
      name: 'chapter',
      component: ChapterView
    },
    {
      path: '/kode/model',
      name: 'code-model',
      component: ModelCodeView,
      meta: { title: 'Bedah Kode Model AI (model_final) - Tarteel Space' }
    },
    {
      path: '/kode/backend',
      name: 'code-backend',
      component: BackendCodeView,
      meta: { title: 'Bedah Kode Backend (tarteel-space-api) - Tarteel Space' }
    },
    {
      path: '/kode/frontend',
      name: 'code-frontend',
      component: FrontendCodeView,
      meta: { title: 'Bedah Kode Frontend (tarteel-space-frontend) - Tarteel Space' }
    },
    {
      path: '/panduan-uny',
      name: 'panduan-uny',
      component: PanduanUnyView,
      meta: { title: 'Panduan Skripsi UNY 2023 & Rubrik Sidang - Tarteel Space' }
    },
    {
      path: '/presentasi',
      name: 'presentasi',
      component: PresentationScriptView,
      meta: { title: 'Naskah & Latihan Presentasi 14 Slide - Tarteel Space' }
    },
    {
      path: '/dokumen',
      name: 'documents',
      component: DocumentsView,
      meta: { title: 'Dokumen PDF Skripsi & Panduan UNY - Tarteel Space' }
    },
    {
      path: '/bank-soal',
      name: 'question-bank',
      component: QuestionBankView,
      meta: { title: 'Bank Soal & Simulasi - Tarteel Space' }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (typeof document === 'undefined') return
  if (to.name === 'chapter' && typeof to.params.slug === 'string') {
    const ch = getChapterBySlug(to.params.slug)
    document.title = ch
      ? `${ch.roman} ${ch.title} - Panduan Sidang Tarteel Space`
      : 'Bab Tidak Ditemukan - Panduan Sidang Tarteel Space'
    return
  }
  const metaTitle = typeof to.meta.title === 'string' ? to.meta.title : 'Panduan Sidang Tarteel Space'
  document.title = metaTitle
})

export default router
