import { Outlet, useLocation, Link } from 'react-router-dom'
import { Breadcrumb, Layout } from 'antd'
import { AppHeader } from '../Header/Header.jsx'
import { routeConfig } from '../../config/route-config.js'
import { AppFilters } from '../App-Filters/App-Filters.jsx'
import styles from './Layout.module.css'

const { Content, Footer } = Layout

const Breadcrumb_Labels = {
  [routeConfig.catalog]: 'Каталог',
  [routeConfig.favorites]: 'Избранное',
  [routeConfig.orders]: 'Заказы',
  [routeConfig.cart]: 'Корзина',
  [routeConfig.auth]: 'Войти',
}

export function AppLayout() {
  const currentYear = new Date().getFullYear()
  const { pathname } = useLocation()

  const breadcrumbItems = [
    {
      title: pathname === '/' ? 'Главная' : <Link to="/">Главная</Link>,
    },
  ]

  if (pathname !== '/') {
    const label = Breadcrumb_Labels[pathname]
    breadcrumbItems.push({
      title: label ?? 'Страница',
    })
  }

  return (
    <Layout className={styles.layout}>
      <AppHeader />

      <Content className={styles.content}>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
           <Breadcrumb
             className={styles.breadcrumb}
              items={breadcrumbItems}
           />
           <AppFilters/>
        </div>
        

        <div className={styles.page}>
          <Outlet />
        </div>
      </Content>

      <Footer className={styles.footer}>
        <div className={styles.footerContent}>
          <span className={styles.footerBrand}>
            WEAPON<span className={styles.footerAccent}>.DESIGN</span>
          </span>
          <span className={styles.footerDivider}>·</span>
          <span>© {currentYear}</span>
          <span className={styles.footerDivider}>·</span>
          <span className={styles.footerNote}>
            Created by <b>Islam</b>
          </span>
        </div>
        <div className={styles.footerNote}>
          CS2-скины, ножи, перчатки · безопасные сделки · моментальная доставка
        </div>
      </Footer>
    </Layout>
  )
}