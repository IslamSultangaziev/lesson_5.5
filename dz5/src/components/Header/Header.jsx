import { Layout, Menu, ConfigProvider, theme as antdTheme } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { routeConfig } from '../../config/route-config.js'
import styles from './Header.module.css'

const items = [
  { key: routeConfig.catalog, label: 'Каталог' },
  { key: routeConfig.favorites, label: 'Избранное' },
  { key: routeConfig.orders, label: 'Заказы' },
  { key: routeConfig.cart, label: 'Корзина' },
  { key: routeConfig.auth, label: 'Войти' },
]

export function AppHeader() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const onClick = (e) => {
    navigate(e.key)
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: antdTheme.darkAlgorithm,
        token: {
          colorBgHeader: 'transparent',
          colorPrimary: '#f5a623',
          colorBgContainer: 'transparent',
        },
        components: {
          Menu: {
            darkItemBg: 'transparent',
            darkItemSelectedBg: 'rgba(245, 166, 35, 0.15)',
            darkItemSelectedColor: '#f5a623',
            darkItemHoverBg: 'rgba(245, 166, 35, 0.08)',
            darkItemColor: '#c9d1d9',
            darkItemHoverColor: '#ffffff',
            itemBorderRadius: 8,
            itemMarginInline: 4,
          },
        },
      }}
    >
      <Layout.Header className={styles.header}>
        <div className={styles.logo} onClick={() => navigate(routeConfig.catalog)}>
          <span className={styles.logoIcon}></span>
          <span className={styles.logoText}>
            WEAPON<span className={styles.logoAccent}>.DESIGN</span>
          </span>
        </div>

        <Menu
          onClick={onClick}
          mode="horizontal"
          selectedKeys={[pathname]}
          items={items}
          className={styles.menu}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Layout.Header>
    </ConfigProvider>
  )
}