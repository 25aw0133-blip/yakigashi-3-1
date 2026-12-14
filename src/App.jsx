import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import './App.css'

// Images live in src/assets/ and are bundled by Vite.
import aboutMainImg from './assets/about-main.jpg'
import aboutPhotoImg from './assets/about-photo.jpg'
import aboutSubImg from './assets/about-sub.jpg'
import accessMapPhotoImg from './assets/access-map-photo.jpg'
import accessHeroImg from './assets/access-hero.jpg'
import accessMapImg from './assets/access-map.png'
import beurreMainImg from './assets/beurre-main.jpg'
import beurreThumb1Img from './assets/beurre-thumb1.jpg'
import beurreThumb2Img from './assets/beurre-thumb2.jpg'
import cartImg from './assets/cart.png'
import chocoNutMainImg from './assets/choco-nut-main.jpg'
import chocoNutThumb1Img from './assets/choco-nut-thumb1.jpg'
import chocoNutThumb2Img from './assets/choco-nut-thumb2.jpg'
import dividerImg from './assets/divider.svg'
import doubleRightImg from './assets/double-right.png'
import doubleUpImg from './assets/double-up.png'
import eggBasketImg from './assets/egg-basket.jpg'
import florentinMainImg from './assets/florentin-main.jpg'
import florentinThumb1Img from './assets/florentin-thumb1.jpg'
import florentinThumb2Img from './assets/florentin-thumb2.jpg'
import footerBgPhotoImg from './assets/footer-bg-photo.png'
import giftBoxClosedImg from './assets/gift-box-closed.jpg'
import giftBoxOpenImg from './assets/gift-box-open.jpg'
import giftDetailBoxImg from './assets/gift-detail-box.png'
import giftDetailQtyImg from './assets/gift-detail-qty.png'
import giftDetailRec2Img from './assets/gift-detail-rec2.jpg'
import giftDetailRec3Img from './assets/gift-detail-rec3.jpg'
import giftDetailThumb1Img from './assets/gift-detail-thumb1.jpg'
import giftDetailThumb2Img from './assets/gift-detail-thumb2.jpg'
import giftHeroBeurreImg from './assets/gift-hero-beurre.png'
import giftHeroBeurre2Img from './assets/gift-hero-beurre2.png'
import giftHeroBoxImg from './assets/gift-hero-box.png'
import giftHeroCakeImg from './assets/gift-hero-cake.png'
import giftHeroCake2Img from './assets/gift-hero-cake2.png'
import giftHeroCookiesImg from './assets/gift-hero-cookies.png'
import giftHeroFlorentinImg from './assets/gift-hero-florentin.png'
import giftHeroFlorentin2Img from './assets/gift-hero-florentin2.png'
import giftItemBeurreImg from './assets/gift-item-beurre.jpg'
import giftItemChocoNutImg from './assets/gift-item-choco-nut.jpg'
import giftItemFlorentinImg from './assets/gift-item-florentin.jpg'
import giftItemLemonCakeImg from './assets/gift-item-lemon-cake.jpg'
import giftItemLemonCookiesImg from './assets/gift-item-lemon-cookies.jpg'
import giftItemWhiteChocImg from './assets/gift-item-white-choc.jpg'
import giftSceneImg from './assets/gift-scene.jpg'
import heroCakeImg from './assets/hero-cake.png'
import icon14Img from './assets/icon-14.png'
import icon15Img from './assets/icon-15.png'
import icon16Img from './assets/icon-16.png'
import icon17Img from './assets/icon-17.png'
import icon18Img from './assets/icon-18.png'
import icon25Img from './assets/icon-25.png'
import lemonBasketImg from './assets/lemon-basket.jpg'
import lemonCakeMainImg from './assets/lemon-cake-main.jpg'
import lemonCakeThumb1Img from './assets/lemon-cake-thumb1.jpg'
import lemonCakeThumb2Img from './assets/lemon-cake-thumb2.jpg'
import lemonCookiesBuyThumb2Img from './assets/lemon-cookies-buy-thumb2.jpg'
import lemonCookiesMainImg from './assets/lemon-cookies-main.jpg'
import lemonCookiesThumb1Img from './assets/lemon-cookies-thumb1.jpg'
import lemonCookiesThumb2Img from './assets/lemon-cookies-thumb2.jpg'
import logoImg from './assets/logo.png'
import mapImg from './assets/map.jpg'
import menuImg from './assets/menu.png'
import productsGridLemonCakeImg from './assets/products-grid-lemon-cake.jpg'
import scatter29Img from './assets/scatter-29.png'
import scatter30Img from './assets/scatter-30.png'
import scatter31Img from './assets/scatter-31.png'
import scatter32Img from './assets/scatter-32.png'
import scatter33Img from './assets/scatter-33.png'
import scatter46Img from './assets/scatter-46.png'
import scatter49Img from './assets/scatter-49.png'
import scatter50Img from './assets/scatter-50.png'
import scatter51Img from './assets/scatter-51.png'
import shippingTableImg from './assets/shipping-table.jpg'
import shopHeroImg from './assets/shop-hero.jpg'
import shopOrderImg from './assets/shop-order.jpg'
import whiteChocMainImg from './assets/white-choc-main.jpg'
import whiteChocThumb1Img from './assets/white-choc-thumb1.jpg'
import whiteChocThumb2Img from './assets/white-choc-thumb2.jpg'

const HOME_W = 393
const HOME_H = 4804
const ABOUT_W = 401
const ABOUT_H = 1704
const GIFT_W = 393
const GIFT_H = 1596
const LEMON_CAKE_W = 393
const LEMON_CAKE_H = 1069
const WHITE_CHOC_W = 393
const WHITE_CHOC_H = 1033
const LEMON_COOKIES_W = 393
const LEMON_COOKIES_H = 1009
const FLORENTIN_W = 393
const FLORENTIN_H = 1049
const CHOCO_NUT_W = 393
const CHOCO_NUT_H = 1062
const BEURRE_W = 393
const BEURRE_H = 1037
const CART_W = 393
const CART_H = 671 // was 611 — gained the shared 60px fixed header 2026-12-08; content shifts down 60
// One cart row's pitch (2026-12-11): photo 170 + 26 gap to the divider + 26
// to the next photo. Each item beyond the first grows the cart page by
// exactly this much; 0 or 1 items keep the base 671px.
const CART_ROW_PITCH = 222
const REVIEW_W = 393
const REVIEW_H = 1171 // was 1111 — gained the shared 60px fixed header 2026-12-08; content shifts down 60
const SHOP_W = 393
const SHOP_H = 1253 // was 1226 — whitespace evened 2026-12-10 (photo→label 9px, label→price 6px, row gap 12px, price→button 20px; footer down 27px)
const PRODUCTS_W = 393
const PRODUCTS_H = 1950 // was 1905 — ranking photos enlarged to 110×110 unified 2026-12-10, everything below the divider down 45px
const LEMON_CAKE_BUY_W = 393
const LEMON_CAKE_BUY_H = 1158
const WHITE_CHOC_BUY_W = 393
const WHITE_CHOC_BUY_H = 1226
const LEMON_COOKIES_BUY_W = 393
const LEMON_COOKIES_BUY_H = 1160
const LEMON_COOKIES_ORDER_W = 393
const LEMON_COOKIES_ORDER_H = 2363
const WHITE_CHOC_ORDER_W = 393
const WHITE_CHOC_ORDER_H = 2397
const FLORENTIN_ORDER_W = 393
const FLORENTIN_ORDER_H = 2287
const BEURRE_ORDER_W = 393
const BEURRE_ORDER_H = 2287
const GIFT_ORDER_W = 393
const GIFT_ORDER_H = 2325
const LEMON_CAKE_ORDER_W = 393
const LEMON_CAKE_ORDER_H = 2383
const CHOCO_NUT_ORDER_W = 393
const CHOCO_NUT_ORDER_H = 2287
const CHECKOUT_W = 393
const CHECKOUT_H = 1552
const ORDER_COMPLETE_W = 393
const ORDER_COMPLETE_H = 1207
const ORDER_DONE_W = 393
const ORDER_DONE_H = 905
const ACCESS_W = 393
const ACCESS_H = 1552
const SHOPPING_GUIDE_W = 393
const SHOPPING_GUIDE_H = 1042
const MENU_W = 393
const MENU_H = 831
const INSTAGRAM_URL = 'https://www.instagram.com/3and1_yakigashi/'

// Section tops in design coordinates (px, home page). Home body rebuilt
// 2026-12-08 from Poe's own HTML (index-2699507f.html): the access
// section moved down (new オンラインショップ section added before it).
// Home page restyled 2026-12-08 from Poe's 7 screenshots of the rendered
// HTML (serif, larger type, cropped photos): access moved again.
const SECTION_Y = {
  top: 0,
  about: 604,
  kodawari: 1266,
  gift: 2552,
  access: 3899,
}

// Menu overlay (Figma node 292:1370 "iPhone 16 - 7", 393 x 831):
// トップページ / ギフトセット / オンラインショップ / アクセス.
// Figma のメニューに「こだわり」リンクはないため、旧メニューにあった
// こだわり（トップ y1166）は削除。オンラインショップは 2026-12-08 に
// #/shop へ配線（Figma のメニューに遷移先はなかったが、オンライン
// ショップページができたため）。アクセスは 2026-12-08 に #/access へ
// 配線（Poe のメニュースクリーンショット指定「このメニューのアクセス
// を押すと直接アクセスページに飛べるように」— 以前はトップのアクセス
// 欄 y3899 へスクロール）。top/width は Figma のリンク位置
// （生成コードの値）。
const MENU_ACTIONS = [
  { label: 'トップページ', route: 'home', y: SECTION_Y.top, top: 174, width: 95 },
  { label: 'ギフトセット', route: 'gift', y: null, top: 312, width: 96 },
  { label: 'オンラインショップ', route: 'shop', y: null, top: 449, width: 143 },
  { label: 'アクセス', route: 'access', y: null, top: 587, width: 63 },
]

function getRoute() {
  if (window.location.hash === '#/about') return 'about'
  if (window.location.hash === '#/gift') return 'gift'
  if (window.location.hash === '#/lemon-cake') return 'lemon-cake'
  if (window.location.hash === '#/lemon-cake-buy') return 'lemon-cake-buy'
  if (window.location.hash === '#/white-choc') return 'white-choc'
  if (window.location.hash === '#/white-choc-buy') return 'white-choc-buy'
  if (window.location.hash === '#/lemon-cookies') return 'lemon-cookies'
  if (window.location.hash === '#/lemon-cookies-buy') return 'lemon-cookies-buy'
  if (window.location.hash === '#/lemon-cake-order') return 'lemon-cake-order'
  if (window.location.hash === '#/lemon-cookies-order') return 'lemon-cookies-order'
  if (window.location.hash === '#/white-choc-order') return 'white-choc-order'
  if (window.location.hash === '#/florentin-order') return 'florentin-order'
  if (window.location.hash === '#/beurre-order') return 'beurre-order'
  if (window.location.hash === '#/gift-order') return 'gift-order'
  if (window.location.hash === '#/choco-nut-order') return 'choco-nut-order'
  if (window.location.hash === '#/checkout') return 'checkout'
  if (window.location.hash === '#/order-complete') return 'order-complete'
  if (window.location.hash === '#/order-done') return 'order-done'
  if (window.location.hash === '#/florentin') return 'florentin'
  if (window.location.hash === '#/choco-nut') return 'choco-nut'
  if (window.location.hash === '#/beurre') return 'beurre'
  if (window.location.hash === '#/cart') return 'cart'
  if (window.location.hash === '#/review') return 'review'
  if (window.location.hash === '#/shop') return 'shop'
  if (window.location.hash === '#/products') return 'products'
  if (window.location.hash === '#/access') return 'access'
  if (window.location.hash === '#/shopping-guide') return 'shopping-guide'
  return 'home'
}

function routeHash(route) {
  if (route === 'about') return '#/about'
  if (route === 'gift') return '#/gift'
  if (route === 'lemon-cake') return '#/lemon-cake'
  if (route === 'lemon-cake-buy') return '#/lemon-cake-buy'
  if (route === 'white-choc') return '#/white-choc'
  if (route === 'white-choc-buy') return '#/white-choc-buy'
  if (route === 'lemon-cookies') return '#/lemon-cookies'
  if (route === 'lemon-cookies-buy') return '#/lemon-cookies-buy'
  if (route === 'lemon-cake-order') return '#/lemon-cake-order'
  if (route === 'lemon-cookies-order') return '#/lemon-cookies-order'
  if (route === 'white-choc-order') return '#/white-choc-order'
  if (route === 'florentin-order') return '#/florentin-order'
  if (route === 'beurre-order') return '#/beurre-order'
  if (route === 'gift-order') return '#/gift-order'
  if (route === 'choco-nut-order') return '#/choco-nut-order'
  if (route === 'checkout') return '#/checkout'
  if (route === 'order-complete') return '#/order-complete'
  if (route === 'order-done') return '#/order-done'
  if (route === 'florentin') return '#/florentin'
  if (route === 'choco-nut') return '#/choco-nut'
  if (route === 'beurre') return '#/beurre'
  if (route === 'cart') return '#/cart'
  if (route === 'review') return '#/review'
  if (route === 'shop') return '#/shop'
  if (route === 'products') return '#/products'
  if (route === 'access') return '#/access'
  if (route === 'shopping-guide') return '#/shopping-guide'
  return '#/'
}

function routeSize(route) {
  if (route === 'about') return { w: ABOUT_W, h: ABOUT_H }
  if (route === 'gift') return { w: GIFT_W, h: GIFT_H }
  if (route === 'lemon-cake') return { w: LEMON_CAKE_W, h: LEMON_CAKE_H }
  if (route === 'lemon-cake-buy') return { w: LEMON_CAKE_BUY_W, h: LEMON_CAKE_BUY_H }
  if (route === 'white-choc') return { w: WHITE_CHOC_W, h: WHITE_CHOC_H }
  if (route === 'white-choc-buy') return { w: WHITE_CHOC_BUY_W, h: WHITE_CHOC_BUY_H }
  if (route === 'lemon-cookies') return { w: LEMON_COOKIES_W, h: LEMON_COOKIES_H }
  if (route === 'lemon-cookies-buy') return { w: LEMON_COOKIES_BUY_W, h: LEMON_COOKIES_BUY_H }
  if (route === 'lemon-cake-order') return { w: LEMON_CAKE_ORDER_W, h: LEMON_CAKE_ORDER_H }
  if (route === 'lemon-cookies-order') return { w: LEMON_COOKIES_ORDER_W, h: LEMON_COOKIES_ORDER_H }
  if (route === 'white-choc-order') return { w: WHITE_CHOC_ORDER_W, h: WHITE_CHOC_ORDER_H }
  if (route === 'florentin-order') return { w: FLORENTIN_ORDER_W, h: FLORENTIN_ORDER_H }
  if (route === 'beurre-order') return { w: BEURRE_ORDER_W, h: BEURRE_ORDER_H }
  if (route === 'gift-order') return { w: GIFT_ORDER_W, h: GIFT_ORDER_H }
  if (route === 'choco-nut-order') return { w: CHOCO_NUT_ORDER_W, h: CHOCO_NUT_ORDER_H }
  if (route === 'checkout') return { w: CHECKOUT_W, h: CHECKOUT_H }
  if (route === 'order-complete') return { w: ORDER_COMPLETE_W, h: ORDER_COMPLETE_H }
  if (route === 'order-done') return { w: ORDER_DONE_W, h: ORDER_DONE_H }
  if (route === 'florentin') return { w: FLORENTIN_W, h: FLORENTIN_H }
  if (route === 'choco-nut') return { w: CHOCO_NUT_W, h: CHOCO_NUT_H }
  if (route === 'beurre') return { w: BEURRE_W, h: BEURRE_H }
  if (route === 'cart') return { w: CART_W, h: CART_H }
  if (route === 'review') return { w: REVIEW_W, h: REVIEW_H }
  if (route === 'shop') return { w: SHOP_W, h: SHOP_H }
  if (route === 'products') return { w: PRODUCTS_W, h: PRODUCTS_H }
  if (route === 'access') return { w: ACCESS_W, h: ACCESS_H }
  if (route === 'shopping-guide') return { w: SHOPPING_GUIDE_W, h: SHOPPING_GUIDE_H }
  return { w: HOME_W, h: HOME_H }
}

function useScale(designW) {
  const [scale, setScale] = useState(() =>
    Math.min(window.innerWidth / designW, 1),
  )
  useEffect(() => {
    const onResize = () =>
      setScale(Math.min(window.innerWidth / designW, 1))
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [designW])
  return scale
}

// Menu overlay scale: the 393x831 Figma menu is scaled uniformly to fit
// the viewport (same idea as the page scaling wrapper), so the overlay
// looks like the design at every smartphone width. At 393x852 the scale
// is exactly 1, so the menu is pixel-identical to the fixed-px version.
function useMenuScale() {
  const [scale, setScale] = useState(() =>
    Math.min(window.innerWidth / MENU_W, window.innerHeight / MENU_H),
  )
  useEffect(() => {
    const onResize = () =>
      setScale(
        Math.min(window.innerWidth / MENU_W, window.innerHeight / MENU_H),
      )
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [])
  return scale
}

export default function App() {
  const homeScale = useScale(HOME_W)
  const aboutScale = useScale(ABOUT_W)
  const giftScale = useScale(GIFT_W)
  const lemonCakeScale = useScale(LEMON_CAKE_W)
  const lemonCakeBuyScale = useScale(LEMON_CAKE_BUY_W)
  const whiteChocScale = useScale(WHITE_CHOC_W)
  const whiteChocBuyScale = useScale(WHITE_CHOC_BUY_W)
  const lemonCookiesScale = useScale(LEMON_COOKIES_W)
  const lemonCookiesBuyScale = useScale(LEMON_COOKIES_BUY_W)
  const lemonCakeOrderScale = useScale(LEMON_CAKE_ORDER_W)
  const lemonCookiesOrderScale = useScale(LEMON_COOKIES_ORDER_W)
  const whiteChocOrderScale = useScale(WHITE_CHOC_ORDER_W)
  const florentinOrderScale = useScale(FLORENTIN_ORDER_W)
  const beurreOrderScale = useScale(BEURRE_ORDER_W)
  const giftOrderScale = useScale(GIFT_ORDER_W)
  const chocoNutOrderScale = useScale(CHOCO_NUT_ORDER_W)
  const checkoutScale = useScale(CHECKOUT_W)
  const orderCompleteScale = useScale(ORDER_COMPLETE_W)
  const orderDoneScale = useScale(ORDER_DONE_W)
  const florentinScale = useScale(FLORENTIN_W)
  const chocoNutScale = useScale(CHOCO_NUT_W)
  const beurreScale = useScale(BEURRE_W)
  const cartScale = useScale(CART_W)
  const reviewScale = useScale(REVIEW_W)
  const shopScale = useScale(SHOP_W)
  const productsScale = useScale(PRODUCTS_W)
  const accessScale = useScale(ACCESS_W)
  const shoppingGuideScale = useScale(SHOPPING_GUIDE_W)
  const menuScale = useMenuScale()
  const [route, setRoute] = useState(getRoute)
  const [menuOpen, setMenuOpen] = useState(false)
  // Per-product cart (in-memory only for this session — no localStorage or
  // backend, so it resets on reload): quantities keyed by product id. The
  // header badge shows the total across all products. Poe 2026-12-10 asked
  // that the order-page stepper BE the cart quantity: before tapping it is
  // 0, and tapping ＋ to 1 shows the price and puts the item in the cart
  // (the badge updates live with the stepper).
  const [cart, setCart] = useState({})
  const cartCount = Object.values(cart).reduce((sum, q) => sum + q, 0)
  const addToCart = useCallback((id, n) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + n }))
  }, [])
  // Sets a product's cart quantity absolutely (the order-page stepper);
  // 0 removes the product from the cart. Never negative.
  const setCartQty = useCallback((id, qty) => {
    setCart((c) => {
      const next = { ...c }
      if (qty <= 0) delete next[id]
      else next[id] = qty
      return next
    })
  }, [])
  // Cancelling on the cart page empties the cart (Poe 2026-12-09: 「キャンセル
  // する時にカートの数もきえるように作ってください」) — the header badge
  // disappears with it. The 「商品を購入する」 button does NOT clear.
  const clearCart = useCallback(() => {
    setCart({})
  }, [])
  // Total extra canvas height from open accordion bodies on the current
  // order/buy page (2026-12-10): the page reports its measured expanded
  // height so the canvas grows; reset on every route change.
  const [accExtra, setAccExtra] = useState(0)
  // Extra canvas height from saved reviews shown on the current
  // order/buy page (2026-12-10): same pattern as accExtra.
  const [reviewsExtra, setReviewsExtra] = useState(0)
  useEffect(() => { setAccExtra(0); setReviewsExtra(0) }, [route])
  // Product the user came from when tapping 「レビューを書く」 (2026-12-10):
  // App state only — hash navigation does not reload the SPA, so the
  // product survives the trip to #/review. A fresh load of #/review has
  // no product, so a review saved there has no productId.
  const [reviewProduct, setReviewProduct] = useState(null)
  const pendingYRef = useRef(null)

  // Scroll lock while the menu overlay is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Anchor scrolling must account for the scale transform:
  // scroll to the design-coordinate offset multiplied by the live scale.
  const scrollToDesignY = useCallback((designY, designW) => {
    const s = Math.min(window.innerWidth / designW, 1)
    window.scrollTo({ top: designY * s, behavior: 'smooth' })
  }, [])

  // Route changes (hashchange): scroll to the pending home section if one
  // was requested, otherwise back to the top of the new page.
  useEffect(() => {
    const onHash = () => {
      const r = getRoute()
      setRoute(r)
      const pending = pendingYRef.current
      pendingYRef.current = null
      if (r === 'home' && pending != null) {
        window.setTimeout(() => scrollToDesignY(pending, HOME_W), 80)
      } else {
        window.scrollTo(0, 0)
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [scrollToDesignY])

  // Navigate to a page, optionally scrolling to a home section afterwards.
  const navigate = useCallback(
    (target, designY) => {
      setMenuOpen(false)
      const current = getRoute()
      const targetW = routeSize(target).w
      if (target === current) {
        // Same page: just scroll (let the overlay close first)
        window.setTimeout(() => {
          if (designY != null) scrollToDesignY(designY, targetW)
          else window.scrollTo({ top: 0, behavior: 'smooth' })
        }, 60)
        return
      }
      pendingYRef.current = designY ?? null
      window.location.hash = routeHash(target)
    },
    [scrollToDesignY],
  )

  // Same-page scroll on the home page (menu/footer/buttons).
  const goHome = useCallback(
    (designY) => {
      setMenuOpen(false)
      window.setTimeout(() => scrollToDesignY(designY, HOME_W), 60)
    },
    [scrollToDesignY],
  )

  // Go to the review form for one product (2026-12-10): remembers which
  // product the user came from, so the saved review belongs to it and
  // the confirmation can go back to that product's page.
  const goReview = useCallback((productId, kind) => {
    setReviewProduct({
      id: productId,
      route: kind === 'buy' ? `${productId}-buy` : `${productId}-order`,
      name: PRODUCT_JA[productId] || productId,
    })
    navigate('review')
  }, [navigate])

  const isAbout = route === 'about'
  const isGift = route === 'gift'
  const isLemonCake = route === 'lemon-cake'
  const isLemonCakeBuy = route === 'lemon-cake-buy'
  const isWhiteChoc = route === 'white-choc'
  const isWhiteChocBuy = route === 'white-choc-buy'
  const isLemonCookies = route === 'lemon-cookies'
  const isLemonCookiesBuy = route === 'lemon-cookies-buy'
  const isLemonCakeOrder = route === 'lemon-cake-order'
  const isLemonCookiesOrder = route === 'lemon-cookies-order'
  const isWhiteChocOrder = route === 'white-choc-order'
  const isFlorentinOrder = route === 'florentin-order'
  const isBeurreOrder = route === 'beurre-order'
  const isGiftOrder = route === 'gift-order'
  const isChocoNutOrder = route === 'choco-nut-order'
  const isCheckout = route === 'checkout'
  const isOrderComplete = route === 'order-complete'
  const isOrderDone = route === 'order-done'
  const isFlorentin = route === 'florentin'
  const isChocoNut = route === 'choco-nut'
  const isBeurre = route === 'beurre'
  const isCart = route === 'cart'
  const isReview = route === 'review'
  const isShop = route === 'shop'
  const isProducts = route === 'products'
  const isAccess = route === 'access'
  const isShoppingGuide = route === 'shopping-guide'
  // White page background (override classes .sp-root-white etc.): only #/review,
  // #/order-complete and #/order-done stay white — Poe's 2026-12-08 correction
  // ("今の写真のページだけです"); every other page is cream #f5e9d3 again.
  const isWhiteBg = isReview || isOrderComplete || isOrderDone
  const scale = isShoppingGuide ? shoppingGuideScale : isAccess ? accessScale : isOrderComplete ? orderCompleteScale : isOrderDone ? orderDoneScale : isCheckout ? checkoutScale : isProducts ? productsScale : isShop ? shopScale : isReview ? reviewScale : isCart ? cartScale : isBeurre ? beurreScale : isChocoNut ? chocoNutScale : isFlorentin ? florentinScale : isAbout ? aboutScale : isGift ? giftScale : isLemonCakeBuy ? lemonCakeBuyScale : isLemonCake ? lemonCakeScale : isWhiteChocBuy ? whiteChocBuyScale : isWhiteChoc ? whiteChocScale : isLemonCookiesBuy ? lemonCookiesBuyScale : isLemonCakeOrder ? lemonCakeOrderScale : isLemonCookiesOrder ? lemonCookiesOrderScale : isWhiteChocOrder ? whiteChocOrderScale : isFlorentinOrder ? florentinOrderScale : isBeurreOrder ? beurreOrderScale : isGiftOrder ? giftOrderScale : isChocoNutOrder ? chocoNutOrderScale : isLemonCookies ? lemonCookiesScale : homeScale
  const { w: designW, h: baseDesignH } = routeSize(route)
  // The 7 order pages + 3 buy pages grow when accordions open (2026-12-10)
  // and when saved reviews are shown (2026-12-10); the scale depends
  // only on width, so a taller canvas is safe.
  const isAccPage = isLemonCakeOrder || isLemonCookiesOrder || isWhiteChocOrder || isFlorentinOrder || isBeurreOrder || isGiftOrder || isChocoNutOrder || isLemonCakeBuy || isWhiteChocBuy || isLemonCookiesBuy
  const designH = isAccPage ? baseDesignH + accExtra + reviewsExtra : isCart ? CART_H + Math.max(0, Object.keys(cart).length - 1) * CART_ROW_PITCH : baseDesignH

  return (
    <div className={isWhiteBg ? 'sp-root sp-root-white' : 'sp-root'}>
      {/* Header is cream on ALL pages now — Poe 2026-12-09 said 「これも」
          (this too) for #/review, after the same change for #/order-complete
          on 2026-12-08 23:49 JST. The white header variant is gone entirely:
          no `white` prop is passed. The PAGES themselves stay white:
          isWhiteBg still drives the root/viewport/canvas classes below. */}
      <SiteHeader navigate={navigate} setMenuOpen={setMenuOpen} scale={scale} cartCount={cartCount} />
      <div
        className={isWhiteBg ? 'sp-viewport sp-viewport-white' : 'sp-viewport'}
        style={{ width: designW * scale, height: designH * scale }}
      >
        <div
          className={isWhiteBg ? 'sp-canvas sp-canvas-white' : 'sp-canvas'}
          style={{ width: designW, height: designH, transform: `scale(${scale})` }}
        >
          {isReview ? (
            <ReviewPage navigate={navigate} reviewProduct={reviewProduct} />
          ) : isProducts ? (
            <ProductsPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isShop ? (
            <ShopPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isCart ? (
            <CartPage navigate={navigate} clearCart={clearCart} cart={cart} setCartQty={setCartQty} />
          ) : isBeurre ? (
            <BeurrePage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isChocoNut ? (
            <ChocoNutPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isFlorentin ? (
            <FlorentinPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isLemonCookiesBuy ? (
            <LemonCookiesBuyPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} addToCart={addToCart} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isLemonCakeOrder ? (
            <LemonCakeOrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} cart={cart} setCartQty={setCartQty} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isLemonCookiesOrder ? (
            <LemonCookiesOrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} cart={cart} setCartQty={setCartQty} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isWhiteChocOrder ? (
            <WhiteChocOrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} cart={cart} setCartQty={setCartQty} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isFlorentinOrder ? (
            <FlorentinOrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} cart={cart} setCartQty={setCartQty} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isBeurreOrder ? (
            <BeurreOrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} cart={cart} setCartQty={setCartQty} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isGiftOrder ? (
            <GiftOrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} cart={cart} setCartQty={setCartQty} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isChocoNutOrder ? (
            <ChocoNutOrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} cart={cart} setCartQty={setCartQty} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isLemonCookies ? (
            <LemonCookiesPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isWhiteChocBuy ? (
            <WhiteChocBuyPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} addToCart={addToCart} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isWhiteChoc ? (
            <WhiteChocPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isLemonCakeBuy ? (
            <LemonCakeBuyPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} addToCart={addToCart} onAccordionExtra={setAccExtra} goReview={goReview} onReviewsExtra={setReviewsExtra} />
          ) : isLemonCake ? (
            <LemonCakePage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isGift ? (
            <GiftPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} addToCart={addToCart} />
          ) : isAbout ? (
            <AboutPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isOrderComplete ? (
            <OrderCompletePage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isOrderDone ? (
            <OrderDonePage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isShoppingGuide ? (
            <ShoppingGuidePage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isAccess ? (
            <AccessPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : isCheckout ? (
            <CheckoutPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} />
          ) : (
            <HomePage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} scrollToDesignY={scrollToDesignY} />
          )}
        </div>
      </div>

      {/* ---------- Full-screen menu overlay (Figma node 292:1370, shared by all pages) ---------- */}
      {menuOpen && (
        <div className="sp-menu" role="dialog" aria-modal="true" aria-label="メニュー">
          <div className="sp-menu-column" aria-hidden="true" />
          <div
            className="sp-menu-canvas"
            style={{ transform: `scale(${menuScale})` }}
          >
            <img className="sp-menu-logo" src={logoImg} alt="焼き菓子3&1 ロゴ" />
            <button
              className="sp-menu-close"
              onClick={() => setMenuOpen(false)}
              aria-label="メニューを閉じる"
            >
              <span className="sp-menu-close-bar sp-menu-close-bar-a" />
              <span className="sp-menu-close-bar sp-menu-close-bar-b" />
            </button>
            <nav className="sp-menu-nav">
              {MENU_ACTIONS.map((link) =>
                link.route == null ? (
                  <a
                    key={link.label}
                    className="sp-menu-link"
                    style={{ top: link.top, width: link.width }}
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      setMenuOpen(false)
                    }}
                  >
                    {link.label}
                  </a>
                ) : (
                  <button
                    key={link.label}
                    className="sp-menu-link"
                    style={{ top: link.top, width: link.width }}
                    onClick={() => navigate(link.route, link.y)}
                  >
                    {link.label}
                  </button>
                ),
              )}
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}

/* ================= Home page (rebuilt 2026-12-08 from Poe's own HTML index-2699507f.html, 393 x 4804; home photos resized 2026-12-10 to the egg-photo size 287x169, height 4956 -> 4704; hero lengthened +100px 2026-12-11 at Poe's request, height 4704 -> 4804, lemons 4 -> 7; hero fixes 2026-12-11 — two top green lemons moved apart, bottom-right cluster realigned + enlarged 132x115 -> 148x128, English title moved left 232.5 -> 212.5 to clear the cluster) ================= */
/* Hero kept from Figma node 292:576 (the HTML hero has no <img> and its
   text is identical to the Figma hero text). Body sections follow the
   HTML's order and texts exactly: About → こだわり (incl. 5-icon row)
   → ギフトセット → オンラインショップ (new) → アクセス → back-to-top
   → shared SiteFooter. Photos are mapped to existing src/assets files
   (see README photo-mapping table); no new photos were invented. */


/* ================= Shared footer (Poe's photo spec, 2026-12-08) ================= */
/* Photo measurements (fractions of the 305px footer height, centres):
   links at 0.097 / 0.200 / 0.302 / 0.406 / 0.508, Instagram icon at 0.669,
   copyright at 0.886. All centred on the page centre. No Joox, no arrows,
   no brand-site link. Wave image is the photo's wave (footer-bg-photo.png),
   NOT the Figma footer-bg.png wave. All five links go to real pages
   (wired 2026-12-08 from Poe's footer screenshot: 「ボタンを押すと関連
   するページに直接飛べるように」): ギフトセット → #/gift, オンライン
   ショップ → #/shop, 一覧商品 → #/products, アクセス → #/access,
   買い物ガイド → #/shopping-guide. No href="#" placeholder links
   remain in the footer (一覧商品 used to be one, with a preventDefault
   guard so tapping it could not change the hash; アクセス used to scroll
   to the home access section). The MENU's アクセス still scrolls to the
   home access section — Poe's message was footer-only.
   Wave + font sizes updated 2026-12-08 from Poe's second footer photo
   (image-97b19da1.png, content 487x395): wave crest 0.046 deep at x~0.18,
   trough 0.192 deep at x~0.78, left edge 0.089, right edge 0.147
   (fractions of footer height; rebuilt footer-bg-photo.png, brown kept
   #835f41 — photo measured (130,95,65)). Link font was 16px and
   copyright 7px then (photo kana pitch ~19.8px x 393/487, copyright
   ~8.4px em x 393/487) — superseded 2026-12-08 when Poe sent the
   footer photo image-6b045486.png again (23:33 JST): the photo's text
   is serif, matching the home page's footer only, so the footer is now
   Noto Serif JP site-wide, links 15px. Copyright was first set to 12px
   (the home footer's size) but Poe corrected it at 23:37 JST
   (「Copyright の文字が小さい…font size 8pxぐらいです」) — it is ~8px
   site-wide now, including the home page. Layout, link set, Instagram
   icon and all texts UNCHANGED by that photo (its staggered layout,
   "》", dark icon and 4 links were not adopted). The photo appears to
   show "Copyright © .3&1" with a space after ©, but the text is kept
   as "Copyright ©.3&1" (no space) — Poe's instruction covered wave
   shape and font size only.
   Wave-overlap fix 2026-12-08 (Poe's screenshot image-c626e4e0.png,
   752x594, scale x1.908, footer top at y~14): link 1 ink measured at
   footer y20-33 while the wave edge runs 30.6-51.5 deep across the
   link's x-range (151-242), so the whole first link sat on cream and
   was unreadable. Shifted all content down +34 (links now 51/82/114/
   145/176, Instagram 224) so link 1 ink (54-67) clears the deepest
   wave point (51.5) with ~2.5px to spare; link 2 ink (85-97) is well
   below the wave too. Copyright shifted only +28 (now 290) so it still
   ends inside the 305px footer (with the ~8px copyright the ink ends
   around footer y300, comfortable margin — the earlier 12px serif
   ended ~304 with only a 1px margin). Wave asset, font sizes and texts
   unchanged.
   Page heights are unchanged — the shift is inside the footer. */
function SiteFooter({ top, imgLeft, centerX, navigate }) {
  return (
    <footer>
      <img
        className="abs fit-cover"
        style={{ left: imgLeft, top, width: 401, height: 305 }}
        src={footerBgPhotoImg}
        alt=""
      />
      <a className="abs footer-link centered-x" style={{ left: centerX, top: top + 51 }} onClick={() => navigate('gift')}>
        ギフトセット
      </a>
      <a className="abs footer-link centered-x" style={{ left: centerX, top: top + 82 }} onClick={() => navigate('shop')}>
        オンラインショップ
      </a>
      <a className="abs footer-link centered-x" style={{ left: centerX, top: top + 114 }} onClick={() => navigate('products')}>
        一覧商品
      </a>
      <a className="abs footer-link centered-x" style={{ left: centerX, top: top + 145 }} onClick={() => navigate('access')}>
        アクセス
      </a>
      <a className="abs footer-link centered-x" style={{ left: centerX, top: top + 176 }} onClick={() => navigate('shopping-guide')}>
        買い物ガイド
      </a>
      <a
        className="abs footer-insta centered-x"
        style={{ left: centerX, top: top + 224 }}
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <defs>
            <linearGradient id="igGradFooter" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#feda75" />
              <stop offset="35%" stopColor="#fa7e1e" />
              <stop offset="60%" stopColor="#d62976" />
              <stop offset="80%" stopColor="#962fbf" />
              <stop offset="100%" stopColor="#4f5bd5" />
            </linearGradient>
          </defs>
          <rect x="0.5" y="0.5" width="23" height="23" rx="6" fill="url(#igGradFooter)" />
          <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.4" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.5" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="17.1" cy="6.9" r="1.3" fill="#fff" />
        </svg>
      </a>
      <p className="abs copyright centered-x" style={{ left: centerX, top: top + 290 }}>
        Copyright ©.3&amp;1 焼き菓子専門店 All rights reserved
      </p>
    </footer>
  )
}

/* ================= Shared header (unified 2026-12-08 per Poe: same design on
   every page, fixed while scrolling) ================= */
/* One fixed bar, 393 x 60 design px: logo 70x32 at (17,17), menu 38x30 at
   (303,19), cart 33x30 at (349,19) — the Access page's header geometry,
   matching Poe's header photo. Rendered once in App (outside the scaled
   canvas) as position:fixed, left calc(50% - 196.5*scale), transform
   scale(scale), so it stays aligned with the 393px canvas at every viewport
   width and pinned at the top while scrolling. (Sticky inside the canvas was
   not used: the .sp-viewport ancestor has overflow:hidden, which would trap
   a sticky element.) Background is cream #f5e9d3 on EVERY page now (the white
   header variant was removed 2026-12-09: Poe asked that #/review's header
   also be cream like the other pages, after #/order-complete on 2026-12-08;
   both white pages keep their white canvas, only the 60px header band is
   cream) so scrolling content never shows through — the bar is 60px tall
   (not 64) so it never overlaps the earliest non-header content (gift hero
   band and one buy-page title both start at y62). z-index 40 sits above
   page content and below the full-screen menu overlay (z-index 100). The 19
   per-page headers were removed; cart + review, which had no header, gain
   this one (their content shifts down 60px and their heights grow by 60). */
function SiteHeader({ navigate, setMenuOpen, scale, cartCount }) {
  return (
    <header
      className="sp-header"
      style={{ left: `calc(50% - ${196.5 * scale}px)`, transform: `scale(${scale})` }}
      aria-label="ヘッダー"
    >
      <button
        className="abs logo-btn"
        style={{ left: 17, top: 17, width: 70, height: 32 }}
        onClick={() => navigate('home', 0)}
        aria-label="トップページへ戻る"
      >
        <img src={logoImg} alt="焼き菓子3&1 ロゴ" />
      </button>
      <button
        className="abs header-btn"
        style={{ left: 303, top: 19, width: 38, height: 30 }}
        onClick={() => setMenuOpen(true)}
        aria-label="メニューを開く"
      >
        <img className="fit-contain" src={menuImg} alt="" />
      </button>
      {/* Cart icon: opens #/cart (was a placeholder until 2026-12-09 — a cart
          icon showing a count must open the cart). The badge shows the total
          cart count across all products, only when > 0; brown circle, white
          number, top-right of the 33×30 icon. */}
      <button
        className="abs header-btn"
        style={{ left: 349, top: 19, width: 33, height: 30 }}
        onClick={() => navigate('cart')}
        aria-label="カートを見る"
        title="カートを見る"
      >
        <img className="fit-contain" src={cartImg} alt="" />
        {cartCount > 0 && (
          <span className="header-cart-badge" aria-label={`カートに${cartCount}個`}>
            {cartCount}
          </span>
        )}
      </button>
    </header>
  )
}

function HomePage({ navigate, goHome, setMenuOpen, scrollToDesignY }) {
  // Home page restyled 2026-12-08 from Poe's 7 screenshots of the rendered
  // HTML: Noto Serif JP throughout (see .home-serif in App.css), photos
  // cropped from the screenshots, titles centred. The .home-serif wrapper
  // scopes the serif styles to this page only — the other 12 pages keep
  // Inter/Alice. Positions below are design px, measured from the screenshots.

  // Hero float animation (added 2026-12-10 at Poe's request): the scattered
  // green lemons (scatter-30 x4), yellow lemons (scatter-31 x3) and
  // face-shaped cookies (scatter-46/49/50/51) bob gently on a sine via a
  // single requestAnimationFrame loop — JavaScript, not CSS keyframes, as
  // Poe asked. Each item has its own phase/amplitude/period so they never
  // move in lockstep. The base transform (e.g. Figma's rotate on the lemon
  // wrappers) is read once and kept: the animated transform is
  // translateY + base + extra rotate. The big cake photo, the mini-cake
  // plate, the lemon-cluster illustrations, the tagline and the title are
  // NOT in .hero-float and never move. Respects prefers-reduced-motion.
  // HomePage only mounts on the home route, so unmounting (navigating
  // away) cancels the loop.
  const heroRef = useRef(null)
  useEffect(() => {
    const root = heroRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = Array.from(root.querySelectorAll('.hero-float')).map((el, i) => ({
      el,
      base: el.style.transform || '',
      // amplitude 6-8px, period 3.4-4.9s, rotation sway 2-3deg, phase spread
      amp: 6 + (i % 3),
      period: 3400 + (i % 4) * 500,
      rotAmp: 2 + (i % 2),
      phase: i * 1.3,
    }))
    if (items.length === 0) return
    let raf = 0
    const start = performance.now()
    const tick = (now) => {
      const t = now - start
      for (const s of items) {
        const w = (Math.PI * 2) / s.period
        const y = Math.sin(t * w + s.phase) * s.amp
        const r = Math.sin(t * w + s.phase + 0.9) * s.rotAmp
        s.el.style.transform = `translateY(${y.toFixed(2)}px)${s.base ? ` ${s.base}` : ''} rotate(${r.toFixed(2)}deg)`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className="home-serif">
      {/* ---------- Hero (Frame 147) ---------- */}
      <div ref={heroRef} className="abs" style={{ left: -8, top: 77, width: 406, height: 613 }}>
        <div className="abs hero-orange" style={{ left: 8, top: 15, width: 393, height: 587 }} />
        {/* Top-left lemon cluster (matched to bottom-right 2026-12-11 at Poe's request: both clusters now 156x135, 180-degree rotationally symmetric about the band centre (196.5,385.5); TL page (-5,75), 5px left bleed + 17px above the band, mirroring BR's 5px right bleed + 17px below the band. Moved 14px right 2026-12-11 at Poe's request (was page -19, 19px left bleed — Poe asked to fix both sides). NOTE: the move brings the cluster's lemon ink onto the cake photo's top-left corner (24px, x62-70 y144-147) and touching the floating green lemon (was 12px clear); both disclosed, see README. */}
        <img className="abs fit-cover" style={{ left: 3, top: -2, width: 156, height: 135 }} src={scatter32Img} alt="" />
        <img className="abs fit-cover" style={{ left: 5, top: 416, width: 107, height: 105 }} src={scatter29Img} alt="" />
        {/* Bottom-right lemon cluster (matched to top-left 2026-12-11 at Poe's request: both clusters now 156x135, 180-degree rotationally symmetric about the band centre (196.5,385.5); BR page (242,561), 5px right bleed + 17px below the band. Moved 14px left 2026-12-11 at Poe's request (was page 256, 19px right bleed — too close to the right edge); symmetry restored the same day when Poe asked to fix both sides (TL also moved 14px right to a 5px left bleed). Title ink clears the cluster's ink by 63.8px; the cluster's bottom (696) stays 8px above the About title (704). */}
        <img className="abs fit-cover" style={{ left: 250, top: 484, width: 156, height: 135 }} src={scatter33Img} alt="" />
        <img className="abs fit-cover hero-float" style={{ left: 23, top: 212, width: 32, height: 45 }} src={scatter30Img} alt="" />
        <img className="abs fit-cover hero-float" style={{ left: 158, top: 15, width: 30, height: 42 }} src={scatter30Img} alt="" />
        <div className="abs hero-float" style={{ left: 349, top: 282, width: 49.1, height: 53.7, transform: 'rotate(12.18deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img className="fit-cover" style={{ width: 40.25, height: 46.26 }} src={scatter31Img} alt="" />
        </div>
        <div className="abs hero-float" style={{ left: 131, top: 381, width: 47.27, height: 51.7, transform: 'rotate(12.18deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img className="fit-cover" style={{ width: 38.75, height: 44.53 }} src={scatter31Img} alt="" />
        </div>
        <div className="abs hero-float" style={{ left: 313, top: 4, width: 74.72, height: 74.72, transform: 'rotate(-61.98deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img className="fit-cover" style={{ width: 55.24, height: 55.24 }} src={scatter46Img} alt="" />
        </div>
        <img className="abs fit-cover hero-float" style={{ left: 269, top: 381, width: 53, height: 51 }} src={scatter51Img} alt="" />
        <img className="abs fit-cover hero-float" style={{ left: 99, top: 535, width: 48, height: 43 }} src={scatter49Img} alt="" />
        <img className="abs fit-cover hero-float" style={{ left: 14, top: 106, width: 53, height: 52 }} src={scatter50Img} alt="" />
        {/* Extra lemons (added 2026-12-11 at Poe's request — hero lengthened +100px, lemons 4 -> 7): green lemon top strip, yellow lemon bottom centre-right, green lemon left middle. Same .hero-float treatment, own phases/amplitudes via the loop below. 2026-12-11: the two top-strip green lemons were too close (same colour, 47px apart) — the existing one moved left (wrapper 169 -> 158, page 161 -> 150) and this one right (wrapper 246 -> 268, page 238 -> 260), gap now 80px. */}
        <img className="abs fit-cover hero-float" style={{ left: 268, top: 13, width: 30, height: 42 }} src={scatter30Img} alt="" />
        <div className="abs hero-float" style={{ left: 188, top: 529, width: 47.27, height: 51.7, transform: 'rotate(12.18deg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img className="fit-cover" style={{ width: 38.75, height: 44.53 }} src={scatter31Img} alt="" />
        </div>
        <img className="abs fit-cover hero-float" style={{ left: 22, top: 279, width: 30, height: 42 }} src={scatter30Img} alt="" />
      </div>

      {/* Hero photo — Figma crop: inner img 176.16% x 180.5%, offset -74.64% / -53% */}
      <div className="abs hero-photo" style={{ left: 62, top: 144, width: 331, height: 200 }}>
        <img src={heroCakeImg} alt="瀬戸内レモンケーキ" />
      </div>

      <div className="abs tagline" style={{ left: 152.5, top: 399, width: 339 }}>
        <p>「大切な人を守りながら、</p>
        <p>{'                       \u3000\u3000\u3000自分も大切にするママへ」'}</p>
      </div>
      {/* English title (moved left 2026-12-11 at Poe's request — was left 232.5, its right end sat over the bottom-right cluster's box; now left 212.5, 20px clear of the cluster's visible lemons; top unchanged). */}
      <div className="abs hero-title" style={{ left: 212.5, top: 527 }}>
        <p>OrganicSetouchi</p>
        <p>Lemon Cake</p>
      </div>

      {/* ---------- About ---------- */}
      <section id="about">
        <p className="abs section-title centered-x" style={{ left: 196.5, top: 704 }}>
          焼き菓子3&amp;1について
        </p>
        <img
          className="abs photo-rounded"
          style={{ left: 62, top: 743, width: 252, height: 198 }}
          src={aboutMainImg}
          alt="焼き菓子の詰め合わせ"
        />
        <img
          className="abs photo-rounded"
          style={{ left: 216, top: 859, width: 143, height: 100 }}
          src={aboutSubImg}
          alt="焼き菓子"
        />
        <div className="abs about-body" style={{ left: 50, top: 966, width: 298 }}>
          <p className="about-heading">心をほどく、焼き菓子の贈りもの</p>
          <p>
            忙しさで少し元気をなくしていた友人を励ましたくて、焼き菓子の詰め合わせを贈りました。
          </p>
          <p>
            箱を開けた瞬間、ふわっと広がる甘い香りと、美しく並んだお菓子たちに、友人の表情がぱっと明るくなったのを今でも覚えています。
          </p>
          <p>
            「こんなに嬉しい贈り物は久しぶり！」と喜んでもらえたその瞬間、焼き菓子には人の心をそっと温め、笑顔を生み出す不思議な力があると感じました。
          </p>
          <p>
            大切な人を思う気持ちを、言葉ではなく焼き菓子に託して贈る――その優しい時間こそが、私にとって忘れられないひとつの思い出です。
          </p>
        </div>
        <button
          className="abs brown-btn"
          style={{ left: 93, top: 1312 }}
          onClick={() => navigate('about')}
        >
          詳しく見る
        </button>
      </section>

      {/* ---------- こだわり ---------- */}
      <section id="kodawari">
        <img className="abs divider" style={{ left: 42, top: 1366, width: 301 }} src={dividerImg} alt="" />
        <p className="abs section-title centered-x" style={{ left: 196.5, top: 1391 }}>
          こだわり
        </p>

        <p className="abs item-title" style={{ left: 19, top: 1456 }}>
          岡崎のランニングエッグ
        </p>
        <div className="abs item-text" style={{ left: 18, top: 1515, width: 343 }}>
          <p>
            「ランニングエッグ」は愛知県岡崎市で、産卵後3日以内のものだけを販売しています。安心安全なこだわりのエサで飼育したおいしくて栄養たっぷりの新鮮な卵です。
          </p>
          <p>食の安全を追求し、濃厚な黄身と深いコクが特徴です。</p>
        </div>
        <img
          className="abs photo-rounded"
          style={{ left: 53, top: 1662, width: 287, height: 169 }}
          src={eggBasketImg}
          alt="岡崎のランニングエッグ"
        />

        <p className="abs item-title" style={{ left: 19, top: 1881 }}>
          瀬戸内の無農薬レモン
        </p>
        <div className="abs item-text" style={{ left: 18, top: 1943, width: 343 }}>
          <p>
            瀬戸内の大三島で育てられた無農薬レモンは、豊かな自然環境で丁寧に栽培され、防腐剤やワックスを一切使用していません。
          </p>
          <p>爽やかな酸味と香りが特徴で、皮まで安心して使えるレモンです。</p>
        </div>
        <img
          className="abs photo-rounded"
          style={{ left: 53, top: 2112, width: 287, height: 185 }}
          src={lemonBasketImg}
          alt="瀬戸内の無農薬レモン"
        />

        {/* Ingredients logo + 5-icon row (Poe's HTML: "ingredients logo.png" + crack/lemon1/wheat/sugar/butter) */}
        <img
          className="abs ing-logo"
          style={{ left: 19, top: 2356, width: 90, height: 90 }}
          src={icon25Img}
          alt="こだわりの素材"
        />
        <div className="abs ing-row" style={{ left: 24, top: 2489, width: 350 }}>
          <div className="ing-col">
            <img className="ing-ico" src={icon14Img} alt="ランニングエッグ" />
            <p className="ing-label">
              岡崎のランニング
              <br />
              エッグ
            </p>
          </div>
          <div className="ing-col">
            <img className="ing-ico" src={icon15Img} alt="瀬戸内の無農薬レモン" />
            <p className="ing-label">
              瀬戸内の無農薬
              <br />
              レモン
            </p>
          </div>
          <div className="ing-col">
            <img className="ing-ico" src={icon16Img} alt="安心の国産小麦粉" />
            <p className="ing-label">
              安心の
              <br />
              国産小麦粉
            </p>
          </div>
          <div className="ing-col">
            <img className="ing-ico" src={icon17Img} alt="優しい甘さのきび砂糖" />
            <p className="ing-label">
              優しい甘さの
              <br />
              きび砂糖
            </p>
          </div>
          <div className="ing-col">
            <img className="ing-ico" src={icon18Img} alt="確かな美味しさ北海道産バター" />
            <p className="ing-label">
              確かな美味しさ
              <br />
              北海道産バター
            </p>
          </div>
        </div>
      </section>

      {/* ---------- ギフトセット ---------- */}
      <section id="gift">
        <img className="abs divider" style={{ left: 39, top: 2627, width: 301 }} src={dividerImg} alt="" />
        <p className="abs section-title centered-x" style={{ left: 196.5, top: 2652 }}>
          ギフトセット
        </p>
        <img
          className="abs photo-rounded"
          style={{ left: 53, top: 2739, width: 287, height: 169 }}
          src={giftSceneImg}
          alt="ギフトセット"
        />
        <div className="abs item-text gift-text" style={{ left: 24, top: 2966, width: 345 }}>
          <p>
            ギフトセットは、大切な人への贈り物としてはもちろん、頑張る自分へのご褒美にもぴったりです。
          </p>
          <p>「誰かを想う気持ち」と「自分をいたわる時間」</p>
          <p>どちらの想いにも寄り添う、心満たすひと箱です。</p>
        </div>
        <button
          className="abs brown-btn"
          style={{ left: 93, top: 3096 }}
          onClick={() => navigate('gift')}
        >
          詳しく見る
        </button>
      </section>

      {/* ---------- オンラインショップ (NEW — Poe's HTML, no such section on the Figma home page) ---------- */}
      <section id="shop">
        <img className="abs divider" style={{ left: 39, top: 3175, width: 301 }} src={dividerImg} alt="" />
        <p className="abs onsearch-title centered-x" style={{ left: 196.5, top: 3209 }}>
          オンラインショップ
        </p>
        <img
          className="abs photo-rounded"
          style={{ left: 53, top: 3282, width: 287, height: 169 }}
          src={shopOrderImg}
          alt="オンラインショップ"
        />
        <div className="abs item-text item-text-shop" style={{ left: 31, top: 3505, width: 311 }}>
          <p>私たちのオンラインショップでは、</p>
          <p>日々の暮らしにそっと寄り添う焼き菓子を取り揃えています。</p>
          <p>心を込めて作ったお菓子を、オンラインでいつでもご購入いただけるショップです。</p>
        </div>
        <button
          className="abs brown-btn"
          style={{ left: 93, top: 3697 }}
          onClick={() => navigate('shop')}
        >
          詳しく見る
        </button>
      </section>

      {/* ---------- アクセス ---------- */}
      <section id="access">
        <img className="abs divider" style={{ left: 39, top: 3776, width: 301 }} src={dividerImg} alt="" />
        <p className="abs section-title centered-x" style={{ left: 196.5, top: 3810 }}>
          アクセス
        </p>
        <img
          className="abs photo-rounded"
          style={{ left: 53, top: 3876, width: 287, height: 169 }}
          src={mapImg}
          alt="店舗の外観"
        />
        <div className="abs access-info" style={{ left: 19, top: 4067, width: 355 }}>
          <div className="access-pair">
            <p className="access-dt">所在地</p>
            <p className="access-dd">〒422‐0856　愛知県豊川市宿町水入48番地</p>
          </div>
          <div className="access-pair">
            <p className="access-dt">Instagram</p>
            <p className="access-dd">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                https://www.instagram.com/3and1_yakigashi/
              </a>
            </p>
          </div>
          <div className="access-pair">
            <p className="access-dt">メール</p>
            <p className="access-dd">yakigashi3and1@gmail.com</p>
          </div>
        </div>
        <button
          className="abs brown-btn"
          style={{ left: 93, top: 4266 }}
          onClick={() => navigate('access')}
        >
          詳しく見る
        </button>
      </section>

      {/* ---------- Back to top ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 4383, width: 57, height: 51 }}
        onClick={() => scrollToDesignY(0, HOME_W)}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={4499} imgLeft={-2} centerX={196.5} navigate={navigate} />
    </div>
  )
}

/* ================= About page (Figma node 292:638, 401 x 1704) ================= */
/* Node 292:640 "OrganicSetouchi Lemon Cake" sits at y=-895, outside the frame — ignored. */

function AboutPage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- About Us ---------- */}
      <div className="abs about-us" style={{ left: 48, top: 97, width: 307 }}>
        <p className="about-us-title">About Us</p>
        <p className="about-us-blank">&nbsp;</p>
        <p>
          {'\u3000\u3000\u3000 上2人が小さい頃、やんちゃな男の子2人を毎日朝から公園に連れて行っていました。孤独と疲労の毎日でしたが、いろんな公園へ行き、帰りに近くのパン屋やお菓子屋さんを見つけて買って帰り、2人がお昼寝したときに食べることが幸せでした。そんな過去の自分のような人にお菓子を届けたいと思いました。'}
        </p>
        <p>
          {'       この商品は、あなたという存在が、家族にとって最も大切な**「安心」**であることを知っています。だからこそ、まずあなた自身が満たされるための時間を、最高の実用性と心地よさで創造しました。'}
        </p>
        <p>
          さあ、今日から、あなたの**「守る時間」が、「ご自愛の時間」**に変わりますように。
        </p>
      </div>

      {/* ---------- 焼き菓子3&1について ---------- */}
      <p className="abs section-title" style={{ left: 41, top: 354 }}>
        焼き菓子3&amp;1について
      </p>
      <img
        className="abs fit-cover"
        style={{ left: 77, top: 404, width: 238, height: 198 }}
        src={aboutPhotoImg}
        alt="スライスしたレモンケーキ"
      />
      <div className="abs story-body" style={{ left: 53, top: 619, width: 296 }}>
        <p className="about-heading">心をほどく、焼き菓子の贈りもの</p>
        <p>
          {'\u3000\u3000忙しさで少し元気をなくしていた友人を励ましたくて、焼き菓子の詰め合わせを贈りました。'}
          <br />
          {' 箱を開けた瞬間、ふわっと広がる甘い香りと、美しく並んだお菓子たちに、友人の表情がぱっと明るくなったのを今でも覚えています。'}
        </p>
        <p>
          「こんなに嬉しい贈り物は久しぶり！」と喜んでもらえたその瞬間、焼き菓子には人の心をそっと温め、笑顔を生み出す不思議な力があると感じました。
        </p>
        <p>
          大切な人を思う気持ちを、言葉ではなく焼き菓子に託して贈るその優しい時間こそが、私にとって忘れられないひとつの思い出です。
        </p>
      </div>

      {/* ---------- こだわり ---------- */}
      <p className="abs section-title centered-x" style={{ left: 71, top: 809 }}>
        こだわり
      </p>
      <img className="abs divider" style={{ left: 43, top: 841, width: 301 }} src={dividerImg} alt="" />

      <p className="abs item-title" style={{ left: 43, top: 849 }}>
        岡崎のランニングエッグ
      </p>
      <div className="abs item-text" style={{ left: 41, top: 884, width: 208 }}>
        <p>
          {'      「ランニングエッグ」は愛知県岡崎市で、産卵後3日以内のものだけを販売しています。安心安全なこだわりのエサで飼育したおいしくて栄養たっぷりの新鮮な卵です。'}
        </p>
        <p>食の安全を追求し、濃厚な黄身と深いコクが特徴です。</p>
      </div>

      <p className="abs item-title" style={{ left: 43, top: 987 }}>
        瀬戸内の無農薬レモン
      </p>
      <div className="abs item-text" style={{ left: 47, top: 1019, width: 199 }}>
        <p>{' 瀬戸内の大三島で育てられた無農薬レモンは、豊かな自然環境で丁寧に栽培され、'}</p>
        <p>防腐剤やワックスを一切使用していません。爽やかな酸味と香りが特徴で、</p>
        <p>皮まで安心して使えるレモンです。</p>
      </div>

      <p className="abs item-title" style={{ left: 47, top: 1101 }}>
        きび砂糖
      </p>
      <p className="abs item-text" style={{ left: 47, top: 1133, width: 191 }}>
        {'   きび砂糖については、甘さが控えめなところが選ばれた理由になります．'}
      </p>

      <p className="abs item-title" style={{ left: 49, top: 1163 }}>
        国産小麦
      </p>
      <p className="abs item-text centered-x" style={{ left: 174.5, top: 1200, width: 251, textAlign: 'center' }}>
        {'          北海道を中心に育った小麦を厳選。香りとやさしい甘みが、お菓子の風味を引き立てる安心の素材です。'}
      </p>

      <p className="abs item-title" style={{ left: 47, top: 1241 }}>
        北海道バター
      </p>
      <div className="abs item-text" style={{ left: 54, top: 1280, width: 238 }}>
        <p>{'   北海道バターは、手に入りやすい品質が確かな'}</p>
        <p>ものだからです。</p>
      </div>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 1332, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={1396} imgLeft={0} centerX={200.5} navigate={navigate} />
    </>
  )
}

/* ================= Gift page (Figma node 292:669, 393 x 1596) ================= */
/* Node 292:673 "OrganicSetouchi Lemon Cake" sits at y=-1003, outside the frame — ignored. */
/* The hero/grid label containers use font Alex_Brush in Figma, but every child
   renders in Alice or Inter, so Alex_Brush is not loaded (see README). */

function GiftPage({ navigate, goHome, setMenuOpen, addToCart }) {
  // Gift hero animation (added 2026-12-10 at Poe's request): the centre gift
  // box rocks gently and each of the 5 sweets floats vertically together
  // with its name + description, via a single requestAnimationFrame loop —
  // JavaScript, not CSS keyframes, as Poe asked. Each product's photo,
  // name label and description share one data-gift-group value and get the
  // SAME sine value, so they move as one unit and their relative positions
  // never change (the Beurre desc stays centred under its label at every
  // phase). Labels keep their CSS translateX(-50%) base (they are centred
  // on their left value); it is re-applied after the translateY.
  // Phases are deliberately near-locked for the tight pairs, not fully
  // independent: the Lemon Cookies desc bottom (143) sits only 8px above
  // the Lemon Cake photo (151), and the Florentin photo bottom (203.5)
  // only 6.5px above the White Chocolate label (210) — fully opposing
  // phases would close those gaps, so each pair shares a period with a
  // 0.4 rad offset (a visible timing difference, max relative move
  // ~2.4px). The Lemon Cookies group also shares the box's 4000ms period
  // with phase +PI, so it is at its TOP when the rocking box leans
  // closest to its label. The box rocks 0 to +10deg only (total tilt
  // -17.35deg to -7.35deg), never below its rest tilt: rocking the other
  // way would swing its bottom edge into the price text below it (the
  // edge already grazes the price at -8.5deg). The price text under the
  // box does NOT move.
  // Respects prefers-reduced-motion. GiftPage only mounts on the gift
  // route, so unmounting (navigating away) cancels the loop.
  const heroRef = useRef(null)
  useEffect(() => {
    const root = heroRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = root.querySelector('.gift-box-rot')
    const groups = [
      { name: 'cookies', amp: 6, period: 4000, phase: Math.PI },
      { name: 'lemon-cake', amp: 7, period: 4000, phase: Math.PI + 0.4 },
      { name: 'florentin', amp: 6, period: 4600, phase: 0.9 },
      { name: 'white-choc', amp: 6, period: 4600, phase: 1.3 },
      { name: 'beurre', amp: 8, period: 3400, phase: 2.2 },
    ].map((g) => ({
      ...g,
      els: Array.from(root.querySelectorAll(`[data-gift-group="${g.name}"]`)).map((el) => ({
        el,
        base: el.classList.contains('gift-hero-label') ? 'translateX(-50%)' : (el.style.transform || ''),
      })),
    }))
    if (!box && groups.every((g) => g.els.length === 0)) return
    let raf = 0
    const start = performance.now()
    const wBox = (Math.PI * 2) / 4000
    const tick = (now) => {
      const t = now - start
      if (box) box.style.transform = `rotate(${(5 + 5 * Math.sin(t * wBox)).toFixed(2)}deg)`
      for (const g of groups) {
        const w = (Math.PI * 2) / g.period
        const y = Math.sin(t * w + g.phase) * g.amp
        for (const s of g.els) {
          s.el.style.transform = `translateY(${y.toFixed(2)}px)${s.base ? ` ${s.base}` : ''}`
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <>
      {/* ---------- Hero collage (animated: gift box + 5 sweets) ----------
          NOTE 2026-12-10: the 8 small hero cutout imgs (cookies, florentin x2, cake x2, beurre x2) were NOT given the 8px rounding Poe asked for on the gift/products photos: they are irregular transparent PNG cutouts, not rectangular photos, and rounding would visibly chop the sweets' corners (measured opaque pixels inside an 8px corner radius: florentin 2197/5490, cake 5258/4495, beurre2 924; cookies/beurre 0 = no visible change). The gift-box photo, the two Gift Box section photos, and the grid photos below ARE rounded. */}
      <div ref={heroRef}>
      {/* ---------- Hero band (Rectangle 2, same bg as the page) ---------- */}
      <div className="abs" style={{ left: 0, top: 62, width: 393, height: 262, background: '#f5e9d3' }} />

      {/* Centre gift box — inner img 116x73 rotated -17.35deg.
          2026-12-10: 8px rounded corners like the shop photos (Poe's request) — applied to the img itself, not the rotating .gift-box-rot wrapper, so the rocking animation is unaffected. (Visually a no-op: the box cutout's corners are already transparent.) */}
      <div className="abs gift-box-rot" style={{ left: 123.76, top: 88.37, width: 132.49, height: 104.27, display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: 'center' }}>
        <img
          style={{ width: 116, height: 73, transform: 'rotate(-17.35deg)', borderRadius: 8 }}
          src={giftHeroBoxImg}
          alt="ギフトセット"
        />
      </div>

      {/* Price */}
      <div className="abs gift-price" style={{ left: 216, top: 181, width: 112 }}>
        <p>ギフトセット</p>
        <p>¥3,500ー（税込）</p>
      </div>

      {/* Lemon Cookies (top left) */}
      <img className="abs fit-cover" data-gift-group="cookies" style={{ left: 15, top: 77, width: 43, height: 34 }} src={giftHeroCookiesImg} alt="" />
      <div className="abs gift-hero-label" data-gift-group="cookies" style={{ left: 108, top: 82, width: 104 }}>
        <p className="gift-en">Lemon Cookies</p>
        <p className="gift-jp">(レモンガレット)</p>
      </div>
      <div className="abs gift-desc" data-gift-group="cookies" style={{ left: 18, top: 113, lineHeight: '15px' }}>
        <p>レモンの酸味が爽やかな </p>
        <p>見た目もかわいいクッキー</p>
      </div>

      {/* Florentin (top right) */}
      <img className="abs fit-cover" data-gift-group="florentin" style={{ left: 280, top: 78, width: 35, height: 32 }} src={giftHeroFlorentinImg} alt="" />
      <div className="abs" data-gift-group="florentin" style={{ left: 303, top: 163, width: 41.75, height: 40.53, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img
          style={{ width: 34.79, height: 33.12, transform: 'rotate(-13.96deg)' }}
          src={giftHeroFlorentin2Img}
          alt=""
        />
      </div>
      <div className="abs gift-hero-label" data-gift-group="florentin" style={{ left: 350, top: 82 }}>
        <p className="gift-en" style={{ lineHeight: 'normal' }}>Florentin</p>
        <p className="gift-jp" style={{ lineHeight: 'normal' }}>(フロランタン)</p>
      </div>
      <div className="abs gift-desc" data-gift-group="florentin" style={{ left: 273, top: 116, lineHeight: '10px' }}>
        <p>キャラメルアーモンドを </p>
        <p>サクサクのクッキーに </p>
        <p>乗せて焼き上げました</p>
      </div>

      {/* Lemon Cake (bottom left) */}
      <img className="abs fit-cover" data-gift-group="lemon-cake" style={{ left: 35, top: 151, width: 34, height: 37 }} src={giftHeroCakeImg} alt="" />
      <img className="abs fit-cover" data-gift-group="lemon-cake" style={{ left: 58, top: 172, width: 33, height: 37 }} src={giftHeroCake2Img} alt="" />
      <div className="abs gift-hero-label" data-gift-group="lemon-cake" style={{ left: 67.5, top: 211, width: 87 }}>
        <p className="gift-en" style={{ lineHeight: 'normal' }}>Lemon Cake</p>
        <p className="gift-jp" style={{ lineHeight: 'normal' }}>(無農薬瀬戸内 </p>
        <p className="gift-jp" style={{ lineHeight: 'normal' }}>レモンケーキ)</p>
      </div>
      <div className="abs gift-desc" data-gift-group="lemon-cake" style={{ left: 21, top: 252, width: 94, lineHeight: '10px' }}>
        <p>瀬戸内の大三島の無農薬レモンを </p>
        <p>たっぷり使っています</p>
      </div>

      {/* White Chocolate Lemon Cake (bottom right) — no hero photo, label + desc only */}
      <div className="abs gift-hero-label" data-gift-group="white-choc" style={{ left: 325.5, top: 210 }}>
        <p className="gift-en">White Chocolate</p>
        <p className="gift-en">Lemon Cake</p>
        <p className="gift-jp">(ホワイトチョコ </p>
        <p className="gift-jp">レモンケーキ（冬季のみ</p>
      </div>
      <div className="abs gift-desc" data-gift-group="white-choc" style={{ left: 279, top: 260, width: 100, lineHeight: '10px' }}>
        <p>瀬戸内レモンピール入りのレモン型の </p>
        <p>レモンケーキホワイトチョコのトッピング</p>
      </div>

      {/* Beurre de neige (bottom centre) */}
      <img className="abs fit-cover" data-gift-group="beurre" style={{ left: 141, top: 229, width: 45, height: 36 }} src={giftHeroBeurreImg} alt="" />
      <img className="abs fit-cover" data-gift-group="beurre" style={{ left: 181, top: 231, width: 48, height: 30 }} src={giftHeroBeurre2Img} alt="" />
      <div className="abs gift-hero-label" data-gift-group="beurre" style={{ left: 191.5, top: 269, width: 99 }}>
        <p className="gift-en">Beurre de neige</p>
        <p className="gift-jp">ブールドネージュ</p>
      </div>
      {/* Beurre desc — centred under its own label (label centre x=191.5):
          was left 186 (box centre 265), which pushed it into the White
          Chocolate desc on the right: the two descs overlapped 65x7px
          (x279-344, y293-300). Now left 112.5 = 191.5 - 158/2, box
          x112.5-270.5, 8.5px clear of the White Chocolate desc (x279+).
          Wording, width, top and centre alignment unchanged. */}
      <div className="abs gift-desc gift-desc-alice" data-gift-group="beurre" style={{ left: 112.5, top: 293, width: 158, lineHeight: '10px', textAlign: 'center' }}>
        <p>バニラやいちごなどのフレーバーがあり </p>
        <p>粉糖をまぶしたコロンとまるいクッキー</p>
      </div>
      </div>{/* end of hero collage (heroRef) — title, intro, grid, button below do not move */}

      {/* ---------- ”ギフトセット” + intro ---------- */}
      <p className="abs gift-title" style={{ left: 133, top: 340 }}>
        ”ギフトセット”
      </p>
      <div className="abs gift-intro" style={{ left: 197, top: 384, width: 332 }}>
        <p>
          大切な人への贈り物としてはもちろん、
          <br />
          {' 「いつもありがとう」「あなたも休んでね」という気持ちを伝える自分自身へのプレゼントにも。あなたの想いが、やさしく届きますように。'}
        </p>
      </div>

      {/* ---------- Gift box photos (2026-12-10: 8px rounded corners like the shop photos, Poe's request; sizes unchanged) ---------- */}
      <div className="abs" style={{ left: 66, top: 486, width: 122.33, height: 92.28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img
          className="fit-cover"
          style={{ width: 121.43, height: 91.07, transform: 'rotate(0.57deg)', borderRadius: 8 }}
          src={giftBoxClosedImg}
          alt="ギフトボックス（閉）"
        />
      </div>
      <div className="abs" style={{ left: 209, top: 486, width: 112, height: 95, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img
          className="fit-cover"
          style={{ width: 112, height: 95, transform: 'rotate(180deg) scaleY(-1)', borderRadius: 8 }}
          src={giftBoxOpenImg}
          alt="ギフトボックス（開）"
        />
      </div>
      <div className="abs gift-box-label" style={{ left: 196, top: 596 }}>
        <p className="gift-box-en">Gift Box</p>
        <p className="gift-box-jp">（ギフトボックス）</p>
      </div>

      {/* ---------- カートに入れる → カートページ (#/cart, direct; rewired 2026-12-08) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 86, top: 642 }}
        onClick={() => { addToCart('gift', 1); navigate('cart') }}
        aria-label="カートに入れる"
      >
        カートに入れる
      </button>

      {/* ---------- セットの内容 ---------- */}
      <img className="abs divider" style={{ left: 48, top: 706, width: 301 }} src={dividerImg} alt="" />
      <p className="abs section-title centered-x" style={{ left: 196, top: 726 }}>
        セットの内容
      </p>

      {/* Lemon Cake grid photo → レモンケーキ詳細ページ (only this photo is a link; the label below stays plain text) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 72, top: 776, width: 112, height: 90 }}
        onClick={() => navigate('lemon-cake')}
        aria-label="レモンケーキの詳細へ"
      >
        <img className="fit-cover" src={giftItemLemonCakeImg} alt="レモンケーキ" />
      </button>
      {/* Lemon Cookies grid photo → レモンガレット詳細ページ (only this photo is a link; the label below stays plain text) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 209, top: 776, width: 112, height: 90 }}
        onClick={() => navigate('lemon-cookies')}
        aria-label="レモンガレットの詳細へ"
      >
        <img className="fit-cover" src={giftItemLemonCookiesImg} alt="レモンガレット" />
      </button>
      {/* White Chocolate grid photo → ホワイトチョコ詳細ページ (only this photo is a link; the label below stays plain text) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 72, top: 918, width: 112, height: 90 }}
        onClick={() => navigate('white-choc')}
        aria-label="ホワイトチョコ レモンケーキの詳細へ"
      >
        <img className="fit-cover" src={giftItemWhiteChocImg} alt="ホワイトチョコ レモンケーキ" />
      </button>
      {/* Florentin grid photo → フロランタン詳細ページ (only this photo is a link; the label below stays plain text) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 209, top: 918, width: 112, height: 90 }}
        onClick={() => navigate('florentin')}
        aria-label="フロランタンの詳細へ"
      >
        <img className="fit-cover" src={giftItemFlorentinImg} alt="フロランタン" />
      </button>
      {/* Choco Nut Cake grid photo → チョコナッツケーキ詳細ページ (only this photo is a link; the label below stays plain text) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 72, top: 1073, width: 112, height: 90 }}
        onClick={() => navigate('choco-nut')}
        aria-label="チョコナッツケーキの詳細へ"
      >
        <img className="fit-cover" src={giftItemChocoNutImg} alt="チョコナッツケーキ" />
      </button>
      {/* Beurre de neige grid photo → ブールドネージュ詳細ページ (only this photo is a link; the label below stays plain text) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 209, top: 1073, width: 112, height: 90 }}
        onClick={() => navigate('beurre')}
        aria-label="ブールドネージュの詳細へ"
      >
        <img className="fit-cover" src={giftItemBeurreImg} alt="ブールドネージュ" />
      </button>

      <div className="abs gift-grid-label" style={{ left: 116, top: 875 }}>
        <p className="gift-grid-en" style={{ lineHeight: 'normal' }}>Lemon Cake</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>(無農薬瀬戸内 </p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>レモンケーキ)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 262.5, top: 878, width: 97 }}>
        <p className="gift-grid-en">Lemon Cookies</p>
        <p className="gift-grid-jp">(レモンガレット)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 125, top: 1018 }}>
        <p className="gift-grid-en">White Chocolate</p>
        <p className="gift-grid-en">Lemon Cake</p>
        <p className="gift-grid-jp">(ホワイトチョコ </p>
        <p className="gift-grid-jp">レモンケーキ（冬季のみ）)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 266.5, top: 1018 }}>
        <p className="gift-grid-en" style={{ lineHeight: 'normal' }}>Florentin</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>(フロランタン)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 123.5, top: 1167, width: 87 }}>
        <p className="gift-grid-en" style={{ lineHeight: 'normal' }}>Choco Nut Cake</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>(チョコナッツケーキ)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 265, top: 1169 }}>
        <p className="gift-grid-en" style={{ lineHeight: '15px' }}>Beurre de neige</p>
        <p className="gift-grid-jp" style={{ lineHeight: '15px' }}>(ブールドネージュ)</p>
      </div>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 1233, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={1291} imgLeft={1} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Lemon Cake page (Figma node 292:815, 393 x 1069) ================= */
/* Node 292:817 "OrganicSetouchi Lemon Cake" sits at y=-1554, outside the frame — ignored. */
/* Info text keeps Figma's wording verbatim, including its quirks:
   「ない容量」 (looks like a typo for 内容量), 「愛知県川市宿町水48番地」
   (the top page writes 愛知県豊川市宿町水入48番地), full-width 「．」 marks
   and the double space after the first 「．」 — see README.
   The brown 「ご注文いただけます」 button → #/lemon-cake-order is NOT in
   Figma — added 2026-12-08 at Poe's request, mirroring Beurre's button. */

function LemonCakePage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Title ---------- */}
      <div className="abs lemon-cake-title" style={{ left: 192, top: 78 }}>
        <p className="lemon-cake-title-en">Lemon Cake</p>
        <p className="lemon-cake-title-jp">{'(無農薬瀬戸内 '}</p>
        <p className="lemon-cake-title-jp">レモンケーキ)</p>
      </div>

      {/* ---------- Main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 74, top: 145, width: 239, height: 198 }}
        src={lemonCakeMainImg}
        alt="レモンケーキ"
      />
      <img
        className="abs fit-cover"
        style={{ left: 83, top: 371, width: 98, height: 78 }}
        src={lemonCakeThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 204, top: 371, width: 97, height: 78 }}
        src={lemonCakeThumb2Img}
        alt=""
      />

      {/* ---------- ご注文いただけます → #/lemon-cake-order (added 2026-12-08 at Poe's request — NOT in Figma. Mirrors Beurre's button exactly: .brown-btn 219x38 #8b5e3c, left 86, 28px below the thumbnails, 34px above the info block. Info / back-to-top / footer shifted down 24px.) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 86, top: 477 }}
        onClick={() => navigate('lemon-cake-order')}
        aria-label="ご注文いただけます"
      >
        ご注文いただけます
      </button>

      {/* ---------- Info (Figma wording verbatim — see the header comment above) ---------- */}
      <div className="abs lemon-cake-info" style={{ left: 39, top: 549, width: 326 }}>
        <p>{'原材料名　　：小麦粉（国内製造）、バター（国内製造）、卵（愛知県'}</p>
        <p>{'                      産）、粉糖、きび砂糖、レモン（愛知県産）、ピスタチ'}</p>
        <p>{'                      オ、ベーキングパウダー（一部に小麦．  卵．ピスタチオ'}</p>
        <p>{'                      を含む）'}</p>
        <p>{'ない容量　：1個'}</p>
        <p>{'賞味期限　：生産から7日前後　'}</p>
        <p>{'保存方法　：高温多湿、直射日光を避けてください．'}</p>
        <p>{'製造者　　：（有）橋本造園　愛知県川市宿町水48番地'}</p>
        <p>＊アレルギー表＊</p>
        <p>{'　　　'}</p>
      </div>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 694, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={770} imgLeft={0} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Lemon Cake purchase page (Figma node 292:925 "iPhone 16 - 21", 393 x 1158) ================= */
/* Same structure as Figma node 292:879 but with a two-column
   top layout: main photo + thumbnails on the left, title / price / qty /
   カートに追加 / intro / accordion on the right. The shop page's Lemon
   Cake photo now goes here (#/lemon-cake-buy); the gift grid, the
   products page and the #/lemon-cake info page are unchanged.
   Figma wording kept verbatim, including its quirks: price "¥3３0"
   (ASCII 3, FULL-WIDTH ３, ASCII 0), tax line "税込 -<NBSP>配送料は購入
   手続き時に計算されます。" (non-breaking space after the hyphen — the
   node 292:879's tax line has a plain space there), qty text
   "ー　1　✛" (full-width spaces), intro "プレゼントギフトや 自分への
   ご褒美に！ " (trailing space), review text with 4 leading full-width
   spaces and full-width ． before （30代女性） (same review text as node
   292:879). Accordion bullets are real <ul><li> list-disc
   markers (as in Figma's generated code); the chevrons are drawn inline
   SVG (12x6, stroke 2) like the chevron fix on the two-column pages — Figma's "^" text
   glyphs render as giant Vs. The two footer variants in Figma (image 77
   / image 78) are rendered ONCE via the shared SiteFooter. Node
   "OrganicSetouchi Lemon Cake" (y=-1441, outside the frame) is ignored.
   Assets are all reuses (see README): the two thumbnails are NOT the
   node 292:879's thumbnails despite sharing the Figma node names "IMG_6317
   2" / "IMG_6320 2" — here they are the sliced-cake and cup-and-plate
   photos (= lemon-cake-thumb1/2.jpg). The left carousel arrow sits at
   the page edge (left 0, top 704) like node 292:879 — Figma's
   metadata (25,728) contradicts the screenshot and the generated code
   (-1,703) there, and the screenshot wins. */

function LemonCakeBuyPage({ navigate, goHome, setMenuOpen, addToCart, onAccordionExtra, goReview, onReviewsExtra }) {
  const buyAcc = ORDER_ACC['lemon-cake']
  const buyAccBodies = [
    ORDER_DELIVERY_NOTE,
    `賞味期限：${buyAcc.shelfLife}`,
    `保存方法：${buyAcc.storage}`,
  ]
  const { open, toggle, bodyRefs, extraAbove, totalExtra } = useAccordion(onAccordionExtra)
  // Saved reviews for this product (2026-12-10): shown under the static
  // 30代女性 review; the sections below shift down by savedExtra.
  const { reviews: savedReviews, blockRef: savedRef, extra: savedExtra } = useSavedReviews('lemon-cake', onReviewsExtra, 20)
  return (
    <>
      {/* ---------- Left column: main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 55, top: 84, width: 113, height: 113 }}
        src={giftItemLemonCakeImg}
        alt="レモンケーキ"
      />
      <img
        className="abs fit-cover"
        style={{ left: 61, top: 217, width: 51, height: 38 }}
        src={lemonCakeThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 119, top: 217, width: 44, height: 37 }}
        src={lemonCakeThumb2Img}
        alt=""
      />

      {/* ---------- Right column: title ---------- */}
      <div className="abs gift-detail-title" style={{ left: 262.5, top: 62, width: 141, height: 36 }}>
        <p className="gift-detail-title-en">Lemon Cake</p>
        <p className="gift-detail-title-jp">(無農薬瀬戸内 </p>
        <p className="gift-detail-title-jp">レモンケーキ)</p>
      </div>

      {/* ---------- Price / tax / quantity ---------- */}
      <p className="abs gift-detail-meta" style={{ left: 193, top: 106 }}>
        ¥3３0
      </p>
      <p className="abs gift-detail-meta" style={{ left: 192, top: 120 }}>
        {'税込 -\u00a0配送料は購入手続き時に計算されます。'}
      </p>
      <p className="abs gift-detail-meta" style={{ left: 192, top: 133 }}>
        数量
      </p>
      <img
        className="abs fit-cover"
        style={{ left: 192, top: 147, width: 22, height: 12 }}
        src={giftDetailQtyImg}
        alt=""
      />
      <p className="abs gift-detail-qty-text" style={{ left: 194, top: 151 }}>
        ー　1　✛
      </p>

      {/* ---------- カートに追加 → #/cart ---------- */}
      <button
        className="abs gift-detail-small-btn"
        style={{ left: 214, top: 168 }}
        onClick={() => { addToCart('lemon-cake', 1); navigate('cart') }}
        aria-label="カートに追加"
      >
        カートに追加
      </button>

      {/* ---------- Intro ---------- */}
      <div className="abs gift-detail-intro" style={{ left: 189, top: 202, width: 149 }}>
        <p>プレゼントギフトや 自分へのご褒美に！ </p>
        <p>焼き菓子は いかがですか？</p>
      </div>
      <p className="abs gift-detail-intro-sub" style={{ left: 253, top: 226, width: 128 }}>
        缶の色は、季節によって変わります
      </p>

      {/* ---------- Accordion rows (expandable, 2026-12-10): tapping a row
          (or its chevron) shows the text below the row — full width, since
          the right column is only 141px wide — and pushes everything below
          down; the v chevron flips to ^ when open. Rows toggle
          independently. ---------- */}
      {[254, 286, 314, 345].map((t, k) => (
        <img key={t} className="abs divider" style={{ left: 190, top: t + extraAbove(k), width: 141 }} src={dividerImg} alt="" />
      ))}
      <div className="abs gift-detail-row" style={{ left: 190, top: 258 + extraAbove(0), height: 22 }}>
        <ul>
          <li>配送についてのご案内</li>
        </ul>
      </div>
      <div className="abs gift-detail-row" style={{ left: 190, top: 292 + extraAbove(1), height: 20 }}>
        <ul>
          <li>賞味期限</li>
        </ul>
      </div>
      <div className="abs lemon-buy-row3" style={{ left: 234.5, top: 328 + extraAbove(2) }}>
        <ul>
          <li>保管方法について</li>
        </ul>
      </div>
      {/* Drawn chevrons (inline SVG, not a text glyph): 12x6, stroke 2 — positions measured from Figma's visible glyph ink; they flip 180 deg when their row is open */}
      {[257, 291, 325].map((t, i) => (
        <svg key={t} className={`abs gift-detail-chevron${open[i] ? ' open' : ''}`} style={{ left: [316, 316, 316][i], top: t + extraAbove(i) }} width="12" height="6" viewBox="0 0 12 6" aria-hidden="true">
          <polyline points="1,1 6,5 11,1" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
      {/* Transparent hit buttons over each row slot (the rows themselves
          keep their <ul> markup, which cannot sit inside a <button>) */}
      {[0, 1, 2].map((i) => (
        <button
          key={i}
          type="button"
          className="abs buy-acc-hit"
          style={{ left: 190, top: [254, 286, 314][i] + extraAbove(i), width: 141, height: [32, 28, 31][i] }}
          onClick={() => toggle(i)}
          aria-expanded={open[i]}
          aria-controls={`buy-acc-body-lemon-cake-${i}`}
          aria-label={['配送についてのご案内', '賞味期限', '保管方法について'][i]}
        />
      ))}
      {open.map((o, i) => o && (
        <div
          key={i}
          ref={(el) => { bodyRefs.current[i] = el }}
          className="abs acc-body"
          style={{ left: 19, top: [280, 312, 343][i] + extraAbove(i), width: 357 }}
          id={`buy-acc-body-lemon-cake-${i}`}
        >
          {buyAccBodies[i]}
        </div>
      ))}

      {/* ---------- Customer reviews ---------- */}
      <p className="abs section-title" style={{ left: 119, top: 410 + totalExtra }}>
        カスタマーレビュー
      </p>
      {/* ---------- レビューを書く → #/review ---------- */}
      <button
        className="abs gift-detail-small-btn"
        style={{ left: 134, top: 441 + totalExtra }}
        onClick={() => goReview('lemon-cake', 'buy')}
        aria-label="レビューを書く"
      >
        レビューを書く
      </button>
      <p className="abs section-title" style={{ left: 55, top: 491 + totalExtra }}>
        お客様のレビュー
      </p>
      <div className="abs" style={{ left: 39, top: 520 + totalExtra, width: 315 }}>
        <p className="gift-detail-review">
        {'\u3000\u3000\u3000\u3000私にとって頑張った時、とっておきのご褒美はやっぱり3＆1のおやつ!甘すぎないちょうどいいおやつに、エナジーチャージ!されて、「よ~し、またがんばろう!」と明るく優しい気持ちに戻ってこれる!こどもたちの「一口ちょうだい!」「もう一口!」がとまらなくて全部食べられちゃうことも(笑)季節にぴったりのいろんな味がうれしい!私の元気の源です．（30代女性）'}
        </p>
        {savedReviews.length > 0 && (
          <div className="order-saved-reviews" ref={savedRef}>
            {savedReviews.map((r) => (
              <SavedReviewItem key={r.id} review={r} />
            ))}
          </div>
        )}
      </div>

      {/* ---------- Recommended ---------- */}
      <img className="abs divider" style={{ left: 54, top: 611 + totalExtra + savedExtra, width: 280 }} src={dividerImg} alt="" />
      <p className="abs gift-detail-rec-title" style={{ left: 193.5, top: 623 + totalExtra + savedExtra }}>
        こちらも一緒におすすめです
      </p>
      <img
        className="abs fit-cover"
        style={{ left: 39, top: 682 + totalExtra + savedExtra, width: 94, height: 75 }}
        src={lemonCookiesThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 150, top: 682 + totalExtra + savedExtra, width: 74, height: 75 }}
        src={giftDetailRec2Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 242, top: 682 + totalExtra + savedExtra, width: 108, height: 75 }}
        src={giftDetailRec3Img}
        alt=""
      />
      {/* Carousel arrows are static buttons — no extra slides in Figma */}
      <button
        className="abs gift-detail-arrow"
        style={{ left: 0, top: 704 + totalExtra + savedExtra }}
        aria-label="前のおすすめ（準備中）"
        title="前のおすすめ（準備中）"
      >
        <span className="gift-detail-arrow-flip">
          <img src={doubleRightImg} alt="" />
        </span>
      </button>
      <button
        className="abs gift-detail-arrow"
        style={{ left: 367, top: 704 + totalExtra + savedExtra }}
        aria-label="次のおすすめ（準備中）"
        title="次のおすすめ（準備中）"
      >
        <img src={doubleRightImg} alt="" />
      </button>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 788 + totalExtra + savedExtra, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={853 + totalExtra + savedExtra} imgLeft={-7} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= White Chocolate purchase page (Figma node 292:1150 "iPhone 16 - 22", 393 x 1226) ================= */
/* Same structure as the Lemon Cake purchase page (292:925), with these
   differences: two-line title ("White Chocolate" / "Lemon Cake" + two-line
   subtitle, 180x65 block centred at (265, 121.5)), price "¥390" (plain
   ASCII — no full-width quirk), main photo + thumbnails lower (title block
   is taller), and a full-width brown 「ご注文いただけます」 button
   (164,430, 219x38) below the accordions — now goes to #/white-choc-order
   (wired 2026-12-08). The shop page's
   White Chocolate photo now goes here (#/white-choc-buy); the gift grid,
   the products page and the #/white-choc info page are unchanged.
   Figma wording kept verbatim, including its quirks: tax line
   "税込 -<NBSP>配送料は購入手続き時に計算されます。" (non-breaking space
   after the hyphen), subtitle "レモンケーキ（冬季のみ）)" (fullwidth ）
   + ASCII )), qty text "ー　1　✛" (full-width spaces), intro
   "プレゼントギフトや 自分へのご褒美に！ " (trailing space), review text
   with 4 leading full-width spaces and full-width ． before （30代女性）
   (same review text as the other purchase pages). Accordion bullets are
   real <ul><li> list-disc markers (as in Figma's generated code); the
   chevrons are drawn inline SVG (12x6, stroke 2) — Figma's "^" text
   glyphs render as giant Vs, and the glyph boxes mislead (the ink sits
   left of the box centre), so the positions below are measured from the
   screenshot's visible chevron ink (centres (324,333), (321,366),
   (320,400)). The left carousel arrow sits at the page edge (left 0,
   top 726) — Figma's metadata (25,728) contradicts the generated code
   (0,726) and the screenshot's white box (0, 726.7), and the code +
   screenshot win. The third recommended photo (APC_0111 1) reuses the
   same Figma asset as the first thumbnail (cad9b.png) — both are the
   white-choc cake on a plate (= gift-detail-rec3.jpg). The two footer
   variants in Figma (image 77 / image 78) are rendered ONCE via the
   shared SiteFooter. Node "OrganicSetouchi Lemon Cake" (y=-1373,
   outside the frame) is ignored. Assets are all reuses (see README). */

function WhiteChocBuyPage({ navigate, goHome, setMenuOpen, addToCart, onAccordionExtra, goReview, onReviewsExtra }) {
  const buyAcc = ORDER_ACC['white-choc']
  const { reviews: savedReviews, blockRef: savedRef, extra: savedExtra } = useSavedReviews('white-choc', onReviewsExtra, 20)
  const buyAccBodies = [
    ORDER_DELIVERY_NOTE,
    `賞味期限：${buyAcc.shelfLife}`,
    `保存方法：${buyAcc.storage}`,
  ]
  const { open, toggle, bodyRefs, extraAbove, totalExtra } = useAccordion(onAccordionExtra)
  return (
    <>
      {/* ---------- Left column: main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 55, top: 157, width: 113, height: 113 }}
        src={giftItemWhiteChocImg}
        alt="ホワイトチョコ レモンケーキ"
      />
      <img
        className="abs fit-cover"
        style={{ left: 62, top: 290, width: 51, height: 38 }}
        src={giftDetailRec3Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 120, top: 290, width: 44, height: 37 }}
        src={whiteChocThumb2Img}
        alt=""
      />

      {/* ---------- Right column: title ---------- */}
      <div className="abs white-choc-title" style={{ left: 265, top: 89, width: 180 }}>
        <p className="white-choc-title-en">White Chocolate</p>
        <p className="white-choc-title-en">Lemon Cake</p>
        <p className="white-choc-title-jp">{'(ホワイトチョコ '}</p>
        <p className="white-choc-title-jp">レモンケーキ（冬季のみ）)</p>
      </div>

      {/* ---------- Price / tax / quantity ---------- */}
      <p className="abs gift-detail-meta" style={{ left: 193, top: 179 }}>
        ¥390
      </p>
      <p className="abs gift-detail-meta" style={{ left: 192, top: 193 }}>
        {'税込 -\u00a0配送料は購入手続き時に計算されます。'}
      </p>
      <p className="abs gift-detail-meta" style={{ left: 192, top: 206 }}>
        数量
      </p>
      <img
        className="abs fit-cover"
        style={{ left: 192, top: 220, width: 22, height: 12 }}
        src={giftDetailQtyImg}
        alt=""
      />
      <p className="abs gift-detail-qty-text" style={{ left: 194, top: 224 }}>
        ー　1　✛
      </p>

      {/* ---------- カートに追加 → #/cart ---------- */}
      <button
        className="abs gift-detail-small-btn"
        style={{ left: 214, top: 241 }}
        onClick={() => { addToCart('white-choc', 1); navigate('cart') }}
        aria-label="カートに追加"
      >
        カートに追加
      </button>

      {/* ---------- Intro ---------- */}
      <div className="abs gift-detail-intro" style={{ left: 189, top: 275, width: 149 }}>
        <p>プレゼントギフトや 自分へのご褒美に！ </p>
        <p>焼き菓子は いかがですか？</p>
      </div>
      <p className="abs gift-detail-intro-sub" style={{ left: 253, top: 299, width: 128 }}>
        缶の色は、季節によって変わります
      </p>

      {/* ---------- Accordion rows (expandable, 2026-12-10): tapping a row
          (or its chevron) shows the text below the row — full width, since
          the right column is only 141px wide — and pushes everything below
          down; the v chevron flips to ^ when open. Rows toggle
          independently. ---------- */}
      {[327, 359, 387, 418].map((t, k) => (
        <img key={t} className="abs divider" style={{ left: 190, top: t + extraAbove(k), width: 141 }} src={dividerImg} alt="" />
      ))}
      <div className="abs gift-detail-row" style={{ left: 190, top: 331 + extraAbove(0), height: 22 }}>
        <ul>
          <li>配送についてのご案内</li>
        </ul>
      </div>
      <div className="abs gift-detail-row" style={{ left: 190, top: 365 + extraAbove(1), height: 20 }}>
        <ul>
          <li>賞味期限</li>
        </ul>
      </div>
      <div className="abs lemon-buy-row3" style={{ left: 235.5, top: 402 + extraAbove(2) }}>
        <ul>
          <li>保管方法について</li>
        </ul>
      </div>
      {/* Drawn chevrons (inline SVG, not a text glyph): 12x6, stroke 2 — positions measured from Figma's visible glyph ink; they flip 180 deg when their row is open */}
      {[330, 363, 397].map((t, i) => (
        <svg key={t} className={`abs gift-detail-chevron${open[i] ? ' open' : ''}`} style={{ left: [318, 315, 314][i], top: t + extraAbove(i) }} width="12" height="6" viewBox="0 0 12 6" aria-hidden="true">
          <polyline points="1,1 6,5 11,1" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
      {/* Transparent hit buttons over each row slot (the rows themselves
          keep their <ul> markup, which cannot sit inside a <button>) */}
      {[0, 1, 2].map((i) => (
        <button
          key={i}
          type="button"
          className="abs buy-acc-hit"
          style={{ left: 190, top: [327, 359, 387][i] + extraAbove(i), width: 141, height: [32, 28, 31][i] }}
          onClick={() => toggle(i)}
          aria-expanded={open[i]}
          aria-controls={`buy-acc-body-white-choc-${i}`}
          aria-label={['配送についてのご案内', '賞味期限', '保管方法について'][i]}
        />
      ))}
      {open.map((o, i) => o && (
        <div
          key={i}
          ref={(el) => { bodyRefs.current[i] = el }}
          className="abs acc-body"
          style={{ left: 19, top: [353, 385, 417][i] + extraAbove(i), width: 357 }}
          id={`buy-acc-body-white-choc-${i}`}
        >
          {buyAccBodies[i]}
        </div>
      ))}

      {/* ---------- ご注文いただけます → #/white-choc-order (wired 2026-12-08) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 164, top: 430 + totalExtra }}
        onClick={() => navigate('white-choc-order')}
        aria-label="ご注文いただけます"
      >
        ご注文いただけます
      </button>

      {/* ---------- Customer reviews ---------- */}
      <p className="abs section-title" style={{ left: 119, top: 483 + totalExtra }}>
        カスタマーレビュー
      </p>
      {/* ---------- レビューを書く → #/review ---------- */}
      <button
        className="abs gift-detail-small-btn"
        style={{ left: 134, top: 514 + totalExtra }}
        onClick={() => goReview('white-choc', 'buy')}
        aria-label="レビューを書く"
      >
        レビューを書く
      </button>
      <p className="abs section-title" style={{ left: 55, top: 564 + totalExtra }}>
        お客様のレビュー
      </p>
      <div className="abs" style={{ left: 39, top: 593 + totalExtra, width: 315 }}>
        <p className="gift-detail-review">
        {'\u3000\u3000\u3000\u3000私にとって頑張った時、とっておきのご褒美はやっぱり3＆1のおやつ!甘すぎないちょうどいいおやつに、エナジーチャージ!されて、「よ~し、またがんばろう!」と明るく優しい気持ちに戻ってこれる!こどもたちの「一口ちょうだい!」「もう一口!」がとまらなくて全部食べられちゃうことも(笑)季節にぴったりのいろんな味がうれしい!私の元気の源です．（30代女性）'}
        </p>
        {savedReviews.length > 0 && (
          <div className="order-saved-reviews" ref={savedRef}>
            {savedReviews.map((r) => (
              <SavedReviewItem key={r.id} review={r} />
            ))}
          </div>
        )}
      </div>

      {/* ---------- Recommended ---------- */}
      <img className="abs divider" style={{ left: 54, top: 684 + totalExtra + savedExtra, width: 280 }} src={dividerImg} alt="" />
      <p className="abs gift-detail-rec-title" style={{ left: 193.5, top: 696 + totalExtra + savedExtra }}>
        こちらも一緒におすすめです
      </p>
      <img
        className="abs fit-cover"
        style={{ left: 39, top: 755 + totalExtra + savedExtra, width: 94, height: 75 }}
        src={lemonCookiesThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 150, top: 755 + totalExtra + savedExtra, width: 74, height: 75 }}
        src={giftDetailRec2Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 242, top: 755 + totalExtra + savedExtra, width: 108, height: 75 }}
        src={giftDetailRec3Img}
        alt=""
      />
      {/* Carousel arrows are static buttons — no extra slides in Figma */}
      <button
        className="abs gift-detail-arrow"
        style={{ left: 0, top: 726 + totalExtra + savedExtra }}
        aria-label="前のおすすめ（準備中）"
        title="前のおすすめ（準備中）"
      >
        <span className="gift-detail-arrow-flip">
          <img src={doubleRightImg} alt="" />
        </span>
      </button>
      <button
        className="abs gift-detail-arrow"
        style={{ left: 367, top: 777 + totalExtra + savedExtra }}
        aria-label="次のおすすめ（準備中）"
        title="次のおすすめ（準備中）"
      >
        <img src={doubleRightImg} alt="" />
      </button>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 861 + totalExtra + savedExtra, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={921 + totalExtra + savedExtra} imgLeft={-1} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Lemon Cookies purchase page (Figma node 292:965 "iPhone 16 - 23", 393 x 1160) ================= */
/* Same structure as the Lemon Cake purchase page (292:925), with these
   differences: title "Lemon Cookies" + "(レモンガレット)" + an empty
   third line (Figma's generated code has a zero-width-space line, kept
   here so the visible lines sit at the same heights as Figma's
   3-line block), price "¥330" (plain ASCII — no full-width quirk),
   and NO 「ご注文いただけます」 button (unlike White Chocolate).
   The shop page's Lemon Cookies photo now goes here
   (#/lemon-cookies-buy); the gift grid, the products page and the
   #/lemon-cookies info page are unchanged.
   Figma wording kept verbatim, including its quirks: tax line
   "税込 -<NBSP>配送料は購入手続き時に計算されます。" (non-breaking space
   after the hyphen, as on the other buy pages), qty text "ー　1　✛"
   (full-width spaces), intro "プレゼントギフトや 自分へのご褒美に！ "
   (trailing space), review text with 4 leading full-width spaces and
   full-width ． before （30代女性） (same review text as the other
   purchase pages). Accordion bullets are real <ul><li> list-disc
   markers (as in Figma's generated code); the chevrons are drawn inline
   SVG (12x6, stroke 2) — Figma's "^" text glyphs render as giant Vs,
   and the glyph boxes mislead, so the positions below are measured from
   the screenshot's visible chevron ink: (318,257), (315,290), (314,324).
   The left carousel arrow sits at the page edge (left 0, top 704) —
   the generated code and the screenshot's white box agree; Figma's
   metadata (25,728) contradicts them. The first recommended photo
   (APC_0094 1) reuses the same Figma asset as the first thumbnail
   (ac6e8.png) — both are the two round cookies on a plate
   (= lemon-cookies-thumb1.jpg). The second thumbnail (IMG_6320 2) is
   the same photo as lemon-cookies-thumb2.jpg but a tighter crop
   (corr 0.49 because the crops differ), so the Figma original was
   saved as lemon-cookies-buy-thumb2.jpg (same precedent as
   products-grid-lemon-cake.jpg). The two footer variants in Figma
   (image 77 / image 78) are rendered ONCE via the shared SiteFooter.
   Node "OrganicSetouchi Lemon Cake" (y=-1439, outside the frame) is
   ignored. Assets: 1 new file (lemon-cookies-buy-thumb2.jpg); the rest
   are reuses (see README). */

function LemonCookiesBuyPage({ navigate, goHome, setMenuOpen, addToCart, onAccordionExtra, goReview, onReviewsExtra }) {
  const buyAcc = ORDER_ACC['lemon-cookies']
  const { reviews: savedReviews, blockRef: savedRef, extra: savedExtra } = useSavedReviews('lemon-cookies', onReviewsExtra, 20)
  const buyAccBodies = [
    ORDER_DELIVERY_NOTE,
    `賞味期限：${buyAcc.shelfLife}`,
    `保存方法：${buyAcc.storage}`,
  ]
  const { open, toggle, bodyRefs, extraAbove, totalExtra } = useAccordion(onAccordionExtra)
  return (
    <>
      {/* ---------- Left column: main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 55, top: 84, width: 113, height: 113 }}
        src={lemonCookiesMainImg}
        alt="レモンガレット"
      />
      <img
        className="abs fit-cover"
        style={{ left: 60, top: 217, width: 51, height: 38 }}
        src={lemonCookiesThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 119, top: 217, width: 44, height: 37 }}
        src={lemonCookiesBuyThumb2Img}
        alt=""
      />

      {/* ---------- Right column: title ---------- */}
      {/* Figma 3-line block, line-height 15px, 36px frame, centre 88. lh 15px (not the shared 10px) so the EN ink lands at y63–79 and the subtitle at y88–93 as in Figma; with lh 10px the lines compressed and the EN ink sat 6px low */}
      <div className="abs gift-detail-title" style={{ left: 276.5, top: 69, width: 167, height: 36 }}>
        <p className="gift-detail-title-en" style={{ lineHeight: '15px' }}>Lemon Cookies</p>
        <p className="gift-detail-title-jp" style={{ lineHeight: '15px', marginTop: 3 }}>(レモンガレット)</p>
        <p className="gift-detail-title-en" style={{ lineHeight: '15px' }}>{'\u200b'}</p>
      </div>

      {/* ---------- Price / tax / quantity ---------- */}
      <p className="abs gift-detail-meta" style={{ left: 193, top: 106 }}>
        ¥330
      </p>
      <p className="abs gift-detail-meta" style={{ left: 192, top: 120 }}>
        {'税込 -\u00a0配送料は購入手続き時に計算されます。'}
      </p>
      <p className="abs gift-detail-meta" style={{ left: 192, top: 133 }}>
        数量
      </p>
      <img
        className="abs fit-cover"
        style={{ left: 192, top: 147, width: 22, height: 12 }}
        src={giftDetailQtyImg}
        alt=""
      />
      <p className="abs gift-detail-qty-text" style={{ left: 194, top: 151 }}>
        ー　1　✛
      </p>

      {/* ---------- カートに追加 → #/cart ---------- */}
      <button
        className="abs gift-detail-small-btn"
        style={{ left: 214, top: 168 }}
        onClick={() => { addToCart('lemon-cookies', 1); navigate('cart') }}
        aria-label="カートに追加"
      >
        カートに追加
      </button>

      {/* ---------- Intro ---------- */}
      <div className="abs gift-detail-intro" style={{ left: 189, top: 202, width: 149 }}>
        <p>プレゼントギフトや 自分へのご褒美に！ </p>
        <p>焼き菓子は いかがですか？</p>
      </div>
      <p className="abs gift-detail-intro-sub" style={{ left: 253, top: 226, width: 128 }}>
        缶の色は、季節によって変わります
      </p>

      {/* ---------- Accordion rows (expandable, 2026-12-10): tapping a row
          (or its chevron) shows the text below the row — full width, since
          the right column is only 141px wide — and pushes everything below
          down; the v chevron flips to ^ when open. Rows toggle
          independently. ---------- */}
      {[254, 286, 314, 345].map((t, k) => (
        <img key={t} className="abs divider" style={{ left: 190, top: t + extraAbove(k), width: 141 }} src={dividerImg} alt="" />
      ))}
      <div className="abs gift-detail-row" style={{ left: 190, top: 258 + extraAbove(0), height: 22 }}>
        <ul>
          <li>配送についてのご案内</li>
        </ul>
      </div>
      <div className="abs gift-detail-row" style={{ left: 190, top: 292 + extraAbove(1), height: 20 }}>
        <ul>
          <li>賞味期限</li>
        </ul>
      </div>
      <div className="abs lemon-buy-row3" style={{ left: 234.5, top: 328 + extraAbove(2) }}>
        <ul>
          <li>保管方法について</li>
        </ul>
      </div>
      {/* Drawn chevrons (inline SVG, not a text glyph): 12x6, stroke 2 — positions measured from Figma's visible glyph ink; they flip 180 deg when their row is open */}
      {[257, 290, 324].map((t, i) => (
        <svg key={t} className={`abs gift-detail-chevron${open[i] ? ' open' : ''}`} style={{ left: [318, 315, 314][i], top: t + extraAbove(i) }} width="12" height="6" viewBox="0 0 12 6" aria-hidden="true">
          <polyline points="1,1 6,5 11,1" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
      {/* Transparent hit buttons over each row slot (the rows themselves
          keep their <ul> markup, which cannot sit inside a <button>) */}
      {[0, 1, 2].map((i) => (
        <button
          key={i}
          type="button"
          className="abs buy-acc-hit"
          style={{ left: 190, top: [254, 286, 314][i] + extraAbove(i), width: 141, height: [32, 28, 31][i] }}
          onClick={() => toggle(i)}
          aria-expanded={open[i]}
          aria-controls={`buy-acc-body-lemon-cookies-${i}`}
          aria-label={['配送についてのご案内', '賞味期限', '保管方法について'][i]}
        />
      ))}
      {open.map((o, i) => o && (
        <div
          key={i}
          ref={(el) => { bodyRefs.current[i] = el }}
          className="abs acc-body"
          style={{ left: 19, top: [280, 312, 343][i] + extraAbove(i), width: 357 }}
          id={`buy-acc-body-lemon-cookies-${i}`}
        >
          {buyAccBodies[i]}
        </div>
      ))}

      {/* ---------- Customer reviews ---------- */}
      <p className="abs section-title" style={{ left: 119, top: 410 + totalExtra }}>
        カスタマーレビュー
      </p>
      {/* ---------- レビューを書く → #/review ---------- */}
      <button
        className="abs gift-detail-small-btn"
        style={{ left: 134, top: 441 + totalExtra }}
        onClick={() => goReview('lemon-cookies', 'buy')}
        aria-label="レビューを書く"
      >
        レビューを書く
      </button>
      <p className="abs section-title" style={{ left: 55, top: 491 + totalExtra }}>
        お客様のレビュー
      </p>
      <div className="abs" style={{ left: 39, top: 520 + totalExtra, width: 315 }}>
        <p className="gift-detail-review">
        {'\u3000\u3000\u3000\u3000私にとって頑張った時、とっておきのご褒美はやっぱり3＆1のおやつ!甘すぎないちょうどいいおやつに、エナジーチャージ!されて、「よ~し、またがんばろう!」と明るく優しい気持ちに戻ってこれる!こどもたちの「一口ちょうだい!」「もう一口!」がとまらなくて全部食べられちゃうことも(笑)季節にぴったりのいろんな味がうれしい!私の元気の源です．（30代女性）'}
        </p>
        {savedReviews.length > 0 && (
          <div className="order-saved-reviews" ref={savedRef}>
            {savedReviews.map((r) => (
              <SavedReviewItem key={r.id} review={r} />
            ))}
          </div>
        )}
      </div>

      {/* ---------- Recommended ---------- */}
      <img className="abs divider" style={{ left: 54, top: 611 + totalExtra + savedExtra, width: 280 }} src={dividerImg} alt="" />
      <p className="abs gift-detail-rec-title" style={{ left: 193.5, top: 623 + totalExtra + savedExtra }}>
        こちらも一緒におすすめです
      </p>
      <img
        className="abs fit-cover"
        style={{ left: 39, top: 682 + totalExtra + savedExtra, width: 94, height: 75 }}
        src={lemonCookiesThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 150, top: 682 + totalExtra + savedExtra, width: 74, height: 75 }}
        src={giftDetailRec2Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 242, top: 682 + totalExtra + savedExtra, width: 108, height: 75 }}
        src={giftDetailRec3Img}
        alt=""
      />
      {/* Carousel arrows are static buttons — no extra slides in Figma */}
      <button
        className="abs gift-detail-arrow"
        style={{ left: 0, top: 704 + totalExtra + savedExtra }}
        aria-label="前のおすすめ（準備中）"
        title="前のおすすめ（準備中）"
      >
        <span className="gift-detail-arrow-flip">
          <img src={doubleRightImg} alt="" />
        </span>
      </button>
      <button
        className="abs gift-detail-arrow"
        style={{ left: 367, top: 704 + totalExtra + savedExtra }}
        aria-label="次のおすすめ（準備中）"
        title="次のおすすめ（準備中）"
      >
        <img src={doubleRightImg} alt="" />
      </button>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 788 + totalExtra + savedExtra, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={855 + totalExtra + savedExtra} imgLeft={-1} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Screenshot-style order pages (Poe's 3 screenshots, 2026-12-08) ================= */
/* One shared OrderPage component + 6 thin wrappers. Layout measured from
   Poe's 3 screenshots of the Lemon Cookies order page (754px wide, scale
   393/754 ≈ 0.521): single-column, big main photo, centred serif title /
   price / tax / quantity, working −/+ stepper (count below the buttons),
   wide brown カートに追加, centred intro, ▶ accordion rows (3rd row is
   「原材料」, NOT 「保管方法について」), brown 注文する (placeholder — no
   destination known), カスタマーレビュー + レビューを書く, お客様のレビュー
   + the same 30代女性 review, divider, single-photo おすすめ carousel
   (arrows cycle the 3 photos), back-to-top, shared SiteFooter. Only the
   product data changes between the 6 pages. Font is Noto Serif JP
   (600 body / 700 headings) like the home page, NOT Alice/Inter.
   Section tops are computed from the title block: White Chocolate's
   two-line English title adds 34px; Lemon Cake's two-line subtitle adds
   20px; Gift's 2-line intro removes 38px;
   Florentin/Beurre's 1-line intro removes 76px (heights in the _H
   constants above). The screenshots were 3 separate scroll positions;
   the gaps between them are stitched (45px after the count, 20px after
   レビューを書く) — internal spacing inside each screenshot is exact. */

const ORDER_REC_PHOTOS = [lemonCookiesThumb1Img, giftDetailRec2Img, giftDetailRec3Img]

/* Same review text as the buy pages, split into the 3 paragraphs the
   screenshots show (no leading full-width spaces — the screenshot's
   first line starts flush). */
const ORDER_REVIEW_PARAS = [
  ['私にとって頑張った時、とっておきのご褒美はやっぱり', '3＆1のおやつ!甘すぎないちょうどいいおやつに、'],
  ['エナジーチャージ!されて、「よ~し、またがんばろう!」', 'と明るく優しい気持ちに戻ってこれる!こどもたちの'],
  ['「一口ちょうだい!」「もう一口!」がとまらなくて全部食', 'べられちゃうことも(笑)季節にぴったりのいろんな味がう', 'れしい!私の元気の源です．（30代女性）'],
]

const ORDER_PRODUCTS = {
  'lemon-cake': {
    id: 'lemon-cake',
    titleEn: ['Lemon Cake'],
    subtitle: ['(無農薬瀬戸内', 'レモンケーキ)'],
    priceYen: 330,
    main: giftItemLemonCakeImg,
    mainAlt: 'レモンケーキ',
    thumbs: [lemonCakeThumb1Img, lemonCakeThumb2Img],
    intro: ['プレゼントギフトや自分へのご褒美に！', '焼き菓子はいかがですか？', '缶の色は、季節によって変わります。'],
  },
  'lemon-cookies': {
    id: 'lemon-cookies',
    titleEn: ['Lemon Cookies'],
    subtitle: ['(レモンガレット)'],
    priceYen: 330,
    main: lemonCookiesMainImg,
    mainAlt: 'レモンガレット',
    thumbs: [lemonCookiesThumb1Img, lemonCookiesBuyThumb2Img],
    intro: ['プレゼントギフトや自分へのご褒美に！', '焼き菓子はいかがですか？', '缶の色は、季節によって変わります。'],
  },
  'white-choc': {
    id: 'white-choc',
    titleEn: ['White Chocolate', 'Lemon Cake'],
    subtitle: ['(ホワイトチョコ レモンケーキ（冬季のみ）)'],
    priceYen: 390,
    main: giftItemWhiteChocImg,
    mainAlt: 'ホワイトチョコ レモンケーキ',
    thumbs: [whiteChocThumb2Img, giftDetailRec3Img],
    intro: ['プレゼントギフトや自分へのご褒美に！', '焼き菓子はいかがですか？', '缶の色は、季節によって変わります。'],
  },
  florentin: {
    id: 'florentin',
    titleEn: ['Florentin'],
    subtitle: ['(フロランタン)'],
    priceYen: 320,
    main: giftItemFlorentinImg,
    mainAlt: 'フロランタン',
    thumbs: [florentinThumb1Img, florentinThumb2Img],
    intro: ['プレゼントギフトや自分へのご褒美に！'],
  },
  beurre: {
    id: 'beurre',
    titleEn: ['Beurre de neige'],
    subtitle: ['(ブールドネージュ)'],
    priceYen: 250,
    main: beurreMainImg,
    mainAlt: 'ブールドネージュ',
    thumbs: [beurreThumb1Img, beurreThumb2Img],
    intro: ['プレゼントギフトや自分へのご褒美に！'],
  },
  'choco-nut': {
    id: 'choco-nut',
    titleEn: ['Choco Nut Cake'],
    subtitle: ['(チョコナッツケーキ)'],
    priceYen: 330,
    main: chocoNutMainImg,
    mainAlt: 'チョコナッツケーキ',
    thumbs: [chocoNutThumb1Img, chocoNutThumb2Img],
    intro: ['プレゼントギフトや自分へのご褒美に！'],
  },
  gift: {
    id: 'gift',
    titleEn: ['Gift Set'],
    subtitle: ['(ギフトボックス)'],
    priceYen: 3500,
    main: giftDetailBoxImg,
    mainAlt: 'ギフトセット',
    thumbs: [giftDetailThumb1Img, giftDetailThumb2Img],
    intro: ['プレゼントギフトや自分へのご褒美に！', '焼き菓子はいかがですか？'],
  },
}

/* ---------- Expandable accordion content (2026-12-10) ----------
   Shelf life and ingredients are taken VERBATIM from each product's
   info/detail page (the 賞味期限 / 原材料名 lines) — only the label
   spacing is normalised to a single "：" for the accordion body; the
   values are character-exact, quirks included (「麦粉」, 「、（一部に」,
   「小麦．  卵．」 with its double space). Storage (保存方法) is likewise
   verbatim from the info pages, used by the buy pages' third row
   (「保管方法について」 — the buy pages have no 「原材料」 row).
   The 配送 note reuses two sentences already on the site: the
   shopping-guide 送料 line and the order-page tax line's delivery
   sentence — NOT invented copy, but it is a new combination, so it is
   provisional until Poe confirms it.
   Gift Set has NO info block of its own in Figma, so its shelf life /
   ingredients are a note built from the six sweets' own info pages
   (5×7日, Beurre 20日) — PROVISIONAL, for Poe to correct/supply. */
const ORDER_DELIVERY_NOTE = '送料はお客様のご負担とさせていただきます．配送料は購入手続き時に計算されます。'
const ORDER_ACC = {
  'lemon-cake': {
    shelfLife: '生産から7日前後',
    ingredients: '小麦粉（国内製造）、バター（国内製造）、卵（愛知県産）、粉糖、きび砂糖、レモン（愛知県産）、ピスタチオ、ベーキングパウダー（一部に小麦．  卵．ピスタチオを含む）',
    storage: '高温多湿、直射日光を避けてください．',
  },
  'lemon-cookies': {
    shelfLife: '生産から7日前後',
    ingredients: '小麦粉（国内製造）、バター、きび砂糖、粉糖、レモンパウダー、レモン（愛知県産）、ピスタチオ、（一部に小麦．乳成分．ピスタチオを含む）',
    storage: '高温多湿、直射日光を避けてください．',
  },
  'white-choc': {
    shelfLife: '生産から7日前後',
    ingredients: '小麦粉（国内製造）、バター（国内製造）、卵（愛知県産）、きび砂糖、レモンピール、ホワイトチョコ、レモン、フランボワーズ、洋酒、ベーキングパウダー（一部に小麦．卵．乳成分を含む）',
    storage: '高温多湿、直射日光を避けてください．',
  },
  florentin: {
    shelfLife: '生産から7日前後',
    ingredients: '小麦粉（北海道産）、バター（北海道産）、生クリーム、アーモンドスライス、きび砂糖、卵（愛知県産）、水あめ、粉糖、ゲランドの塩/バニラ香料（一部に小麦．卵．乳成分．アーモンドを含む）',
  },
  beurre: {
    shelfLife: '生産から20日前後',
    ingredients: '小麦粉（国内製造）、バター、アーモンドパウダー、砂糖、バニラパウダー、食塩、（一部に卵・小麦・乳成分を含む）',
  },
  'choco-nut': {
    shelfLife: '生産から7日前後',
    ingredients: 'バター（北海道産）、卵（愛知県産）、きび砂糖、麦粉（北海道産）、チョコレート、くるみ、カシューナッツ、アーモンド、ココア/ベーキングパウダー（一部に小麦．卵．乳成分．くるみ．カシューナッツ．アーモンドを含む）',
  },
  gift: {
    shelfLife: 'セット内容の焼き菓子により異なります。レモンケーキ、レモンガレット、ホワイトチョコ レモンケーキ、フロランタン、チョコナッツケーキは生産から7日前後、ブールドネージュは生産から20日前後です。',
    ingredients: 'ギフトセットには、レモンケーキ、レモンガレット、ホワイトチョコ レモンケーキ、フロランタン、チョコナッツケーキ、ブールドネージュが入っています。各お菓子の原材料は、それぞれの商品ページをご覧ください。',
  },
}

/* Shared expandable-accordion logic for the 7 order pages and the 3 buy
   pages (2026-12-10): each row toggles independently; open bodies are
   measured in layout px (unaffected by the canvas scale) via
   useLayoutEffect, so the rows below and the page height shift by the
   exact expanded height with no flash. The total extra height is
   reported to App (onExtra) so the canvas grows; App resets it on
   navigation. */
function useAccordion(onExtra) {
  const [open, setOpen] = useState([false, false, false])
  const [bodyH, setBodyH] = useState([0, 0, 0])
  const bodyRefs = useRef([])
  useLayoutEffect(() => {
    let changed = false
    const next = bodyH.slice()
    for (let i = 0; i < 3; i++) {
      const el = bodyRefs.current[i]
      if (el && el.offsetHeight !== next[i]) { next[i] = el.offsetHeight; changed = true }
    }
    if (changed) setBodyH(next)
  })
  const extraAbove = (i) => {
    let s = 0
    for (let j = 0; j < i; j++) if (open[j]) s += bodyH[j]
    return s
  }
  const totalExtra = extraAbove(3)
  useEffect(() => { if (onExtra) onExtra(totalExtra) }, [totalExtra, onExtra])
  const toggle = (i) => setOpen(open.map((o, j) => (j === i ? !o : o)))
  return { open, toggle, bodyRefs, extraAbove, totalExtra }
}

/* ---------- Saved reviews (2026-12-10) ----------
   The site has NO backend — it is a static React SPA — so "save" means
   save in the browser's localStorage, which persists across reloads on
   the same device/browser. Reviews are a list under the key below; each
   review is {id, productId, rating, title, text, nickname, email,
   createdAt}. The email is stored (for possible contact, as the form's
   Judge.me note says) but is NEVER displayed anywhere on the site — the
   form says メールアドレス（公開されません）. A review with no product
   (user opened #/review directly) is saved with productId null and is
   not shown on any product page. */
const REVIEWS_KEY = 'yakigashi-reviews'
function loadReviews() {
  try {
    const raw = window.localStorage.getItem(REVIEWS_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr : []
  } catch {
    return []
  }
}
function reviewsFor(productId) {
  return loadReviews()
    .filter((r) => r.productId === productId)
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
}
function saveReview(review) {
  const all = loadReviews()
  const entry = {
    ...review,
    id: `r${Date.now().toString(36)}${Math.floor(Math.random() * 1000000).toString(36)}`,
    createdAt: Date.now(),
  }
  all.push(entry)
  try {
    window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(all))
  } catch {
    /* storage full or unavailable — the confirmation still shows */
  }
  return entry
}
function formatReviewDate(ts) {
  const d = new Date(ts)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

/* Japanese product names for the review confirmation ("…のページへ戻る"). */
const PRODUCT_JA = {
  'lemon-cake': 'レモンケーキ',
  'lemon-cookies': 'レモンガレット',
  'white-choc': 'ホワイトチョコ レモンケーキ',
  florentin: 'フロランタン',
  beurre: 'ブールドネージュ',
  'choco-nut': 'チョコナッツケーキ',
  gift: 'ギフトセット',
}

/* One saved review as shown under お客様のレビュー: 5 small stars,
   nickname + date, title (if any), text. Email is never rendered. */
function SavedReviewItem({ review }) {
  return (
    <div className="saved-review">
      <div className="saved-review-stars" aria-label={`星${review.rating}つ`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <svg key={n} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 2.6 L14.3 8.9 L20.9 9.1 L15.7 13.2 L17.5 19.6 L12 15.9 L6.5 19.6 L8.3 13.2 L3.1 9.1 L9.7 8.9 Z"
              fill={n <= review.rating ? '#846041' : 'none'}
              stroke={n <= review.rating ? '#846041' : '#999'}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </div>
      <p className="saved-review-meta">{`${review.nickname}・${formatReviewDate(review.createdAt)}`}</p>
      {review.title ? <p className="saved-review-title">{review.title}</p> : null}
      <p className="saved-review-text">{review.text}</p>
    </div>
  )
}

/* Saved reviews for one product + the extra canvas height they need.
   Same measurement pattern as useAccordion: the saved block is measured
   in layout px and the extra is reported to App so the canvas grows and
   the sections below shift down. extra = saved block height + the 16px
   gap above it + gapBelow (buy pages have almost no room between the
   static review and the divider, so they get 20px of breathing room;
   order pages keep their original 36px gap, so 0). With no saved
   reviews the extra is 0 and the page height is unchanged. */
function useSavedReviews(productId, onExtra, gapBelow) {
  const [reviews] = useState(() => reviewsFor(productId))
  const blockRef = useRef(null)
  const [extra, setExtra] = useState(0)
  useLayoutEffect(() => {
    const h = blockRef.current ? blockRef.current.offsetHeight : 0
    const next = reviews.length > 0 ? h + 16 + (gapBelow || 0) : 0
    if (next !== extra) setExtra(next)
  })
  useEffect(() => { if (onExtra) onExtra(extra) }, [extra, onExtra])
  return { reviews, blockRef, extra }
}

function OrderPage({ navigate, goHome, setMenuOpen, product, cart, setCartQty, onAccordionExtra, goReview, onReviewsExtra }) {
  // The stepper IS this product's cart quantity: 0 when not in the cart
  // (min 0), kept per product across page visits, so leaving and coming
  // back shows the same number. The badge total updates live with it.
  // Poe 2026-12-10.
  const qty = cart[product.id] || 0
  const [recIdx, setRecIdx] = useState(0)
  const enLines = product.titleEn.length
  const introLines = product.intro.length
  const subLines = product.subtitle.length
  const dTitle = (enLines - 1) * 34
  const dIntro = (introLines - 3) * 38
  /* Lemon Cake's subtitle is 2 lines ("(無農薬瀬戸内" / "レモンケーキ)"),
     like its buy page; each extra subtitle line is 20px (.order-subtitle
     line-height) and pushes everything below the title block down. */
  const dSub = (subLines - 1) * 20
  /* Sections above the intro (stepper, count, カートに追加, intro itself)
     move only with the title block; only the divider and everything below
     it also move with the shorter intro. */
  const shift = dTitle + dIntro + dSub
  const subtitleTop = 411 + 34 * enLines + 18
  const priceTop = subtitleTop + 42 + dSub
  const taxTop = priceTop + 42
  const qtyLabelTop = taxTop + 43
  const div1 = 934 + shift
  const footerTop = 2058 + shift
  const accordionLabels = ['配送についてのご案内', '賞味期限', '原材料']
  // Expandable accordions (2026-12-10): each row toggles independently;
  // the bodies push everything below down and the canvas grows by the
  // total expanded height (reported to App). Body text is per product:
  // the shelf-life and ingredients values from its info page.
  const acc = ORDER_ACC[product.id]
  const accBodies = [
    ORDER_DELIVERY_NOTE,
    `賞味期限：${acc.shelfLife}`,
    `原材料名：${acc.ingredients}`,
  ]
  // Saved reviews for this product (2026-12-10): shown under the static
  // 30代女性 review; the sections below shift down by savedExtra.
  const { reviews: savedReviews, blockRef: savedRef, extra: savedExtra } = useSavedReviews(product.id, onReviewsExtra, 0)
  const { open, toggle, bodyRefs, extraAbove, totalExtra } = useAccordion(onAccordionExtra)
  return (
    <div className="order-page">
      {/* ---------- Main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover order-photo"
        style={{ left: 67, top: 89, width: 260, height: 208 }}
        src={product.main}
        alt={product.mainAlt}
      />
      <img
        className="abs fit-cover order-photo"
        style={{ left: 108, top: 316, width: 83, height: 68 }}
        src={product.thumbs[0]}
        alt=""
      />
      <img
        className="abs fit-cover order-photo"
        style={{ left: 204, top: 316, width: 83, height: 68 }}
        src={product.thumbs[1]}
        alt=""
      />

      {/* ---------- Title block ---------- */}
      <div className="abs" style={{ left: 0, top: 411, width: 393 }}>
        {product.titleEn.map((line) => (
          <p key={line} className="order-title">{line}</p>
        ))}
        <p className="order-subtitle">{product.subtitle.map((line, i) => (
          <span key={line}>{line}{i < product.subtitle.length - 1 && <br />}</span>
        ))}</p>
      </div>

      {/* ---------- Price / tax / quantity ----------
          Live price: unit price × stepper qty, with a thousands separator
          (¥660, ¥7,000); the tax line below it carries no amount and stays
          static. At qty 0 the price is hidden but its space is reserved
          (visibility hidden), so the page height never changes and nothing
          jumps when the price appears. */}
      <p className="abs order-price" style={{ top: priceTop, visibility: qty === 0 ? 'hidden' : 'visible' }} aria-hidden={qty === 0}>
        {'¥' + (product.priceYen * qty).toLocaleString('en-US')}
      </p>
      <p className="abs order-tax" style={{ top: taxTop }}>
        {'税込 -\u00a0配送料は購入手続き時に計算されます。'}
      </p>
      <p className="abs order-qty-label" style={{ top: qtyLabelTop }}>
        数量
      </p>
      {/* Working stepper: − decreases (min 0), ＋ increases; the stepper
          edits this product's cart quantity directly, so the header badge
          and the price follow live. Count below. */}
      <button
        className="abs order-step-btn"
        style={{ left: 166, top: 633 + dTitle + dSub }}
        onClick={() => setCartQty(product.id, Math.max(0, qty - 1))}
        aria-label="数量を減らす"
      >
        {'\u2212'}
      </button>
      <button
        className="abs order-step-btn"
        style={{ left: 201, top: 633 + dTitle + dSub }}
        onClick={() => setCartQty(product.id, qty + 1)}
        aria-label="数量を増やす"
      >
        {'\uFF0B'}
      </button>
      <p className="abs order-qty-count" style={{ top: 680 + dTitle + dSub }}>
        {qty}
      </p>

      {/* ---------- カートに追加 → #/cart directly (the stepper already put
          the quantity in the cart, so this only navigates — adding again
          would double-count. If the quantity is 0, set it to 1 first, so
          the cart is never empty when arriving via this button.) ---------- */}
      <button
        className="abs order-wide-btn"
        style={{ left: 94, top: 740 + dTitle + dSub }}
        onClick={() => { if (qty === 0) setCartQty(product.id, 1); navigate('cart') }}
        aria-label="カートに追加"
      >
        カートに追加
      </button>

      {/* ---------- Intro ---------- */}
      {/* line-height 38px centres the 14px text in each line box, so the
          first line's ink lands at top+13 as in Poe's screenshots */}
      <div className="abs order-intro" style={{ top: 810 + dTitle + dSub }}>
        {product.intro.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      {/* ---------- Accordion rows (expandable, 2026-12-10): tapping a row
          shows its text below the title and pushes everything below down;
          the ▶ triangle rotates to ▼ when open. Rows toggle
          independently. ---------- */}
      {[0, 1, 2, 3].map((k) => (
        <img key={k} className="abs divider" style={{ left: 19, top: div1 + k * 50 + extraAbove(k), width: 357 }} src={dividerImg} alt="" />
      ))}
      {accordionLabels.map((label, i) => (
        <button
          key={label}
          type="button"
          className="abs order-acc-row"
          style={{ left: 19, top: div1 + i * 50 + extraAbove(i), height: 50 }}
          onClick={() => toggle(i)}
          aria-expanded={open[i]}
          aria-controls={`order-acc-body-${product.id}-${i}`}
        >
          <svg className={`order-acc-tri${open[i] ? ' open' : ''}`} width="8" height="10" viewBox="0 0 8 10" aria-hidden="true">
            <polygon points="0,0 0,10 8,5" fill="#000" />
          </svg>
          <span>{label}</span>
        </button>
      ))}
      {accordionLabels.map((label, i) => open[i] && (
        <div
          key={`body-${label}`}
          ref={(el) => { bodyRefs.current[i] = el }}
          className="abs acc-body"
          style={{ left: 19, top: div1 + i * 50 + 50 + extraAbove(i), width: 357 }}
          id={`order-acc-body-${product.id}-${i}`}
        >
          {accBodies[i]}
        </div>
      ))}

      {/* ---------- 注文する → #/checkout ---------- */}
      <button
        className="abs order-wide-btn"
        style={{ left: 94, top: div1 + 184 + totalExtra }}
        onClick={() => navigate('checkout')}
        aria-label="注文する"
      >
        注文する
      </button>

      {/* ---------- Customer reviews ---------- */}
      <p className="abs order-review-title" style={{ top: div1 + 295 + totalExtra }}>
        カスタマーレビュー
      </p>
      {/* ---------- レビューを書く → #/review (remembers this product, 2026-12-10) ---------- */}
      <button
        className="abs order-review-btn"
        style={{ left: 137, top: div1 + 339 + totalExtra }}
        onClick={() => goReview(product.id, 'order')}
        aria-label="レビューを書く"
      >
        レビューを書く
      </button>
      <p className="abs order-cust-title" style={{ left: 36, top: div1 + 396 + totalExtra }}>
        お客様のレビュー
      </p>
      {/* Static 30代女性 review + this product's saved reviews (2026-12-10):
          the wrapper grows with the saved block; the divider and everything
          below shift down by savedExtra (measured in layout px). */}
      <div className="abs" style={{ left: 20, top: div1 + 445 + totalExtra, width: 353 }}>
        <div className="order-review-text">
          {ORDER_REVIEW_PARAS.map((para, i) => (
            <p key={i}>
              {para.map((line, j) => (
                <span key={line}>
                  {line}
                  {j < para.length - 1 && <br />}
                </span>
              ))}
            </p>
          ))}
        </div>
        {savedReviews.length > 0 && (
          <div className="order-saved-reviews" ref={savedRef}>
            {savedReviews.map((r) => (
              <SavedReviewItem key={r.id} review={r} />
            ))}
          </div>
        )}
      </div>

      {/* ---------- Recommended: one photo at a time, arrows cycle ---------- */}
      <img className="abs divider" style={{ left: 19, top: div1 + 658 + totalExtra + savedExtra, width: 357 }} src={dividerImg} alt="" />
      <p className="abs order-rec-title" style={{ left: 21, top: div1 + 708 + totalExtra + savedExtra }}>
        こちらも一緒におすすめです
      </p>
      <img
        className="abs fit-cover order-photo"
        style={{ left: 103, top: div1 + 791 + totalExtra + savedExtra, width: 187, height: 156 }}
        src={ORDER_REC_PHOTOS[recIdx]}
        alt="おすすめ商品"
      />
      <button
        className="abs order-carousel-arrow"
        style={{ left: 28, top: div1 + 791 + 65 + totalExtra + savedExtra }}
        onClick={() => setRecIdx((recIdx + ORDER_REC_PHOTOS.length - 1) % ORDER_REC_PHOTOS.length)}
        aria-label="前のおすすめ"
      >
        <svg width="14" height="20" viewBox="0 0 14 20" aria-hidden="true">
          <polyline points="12,2 3,10 12,18" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        className="abs order-carousel-arrow"
        style={{ left: 340, top: div1 + 791 + 65 + totalExtra + savedExtra }}
        onClick={() => setRecIdx((recIdx + 1) % ORDER_REC_PHOTOS.length)}
        aria-label="次のおすすめ"
      >
        <svg width="14" height="20" viewBox="0 0 14 20" aria-hidden="true">
          <polyline points="2,2 11,10 2,18" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: div1 + 1017 + totalExtra + savedExtra, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — the screenshots end at トップページ, footer added for consistency) ---------- */}
      <SiteFooter top={footerTop + totalExtra + savedExtra} imgLeft={-1} centerX={196.5} navigate={navigate} />
    </div>
  )
}

function LemonCakeOrderPage({ navigate, goHome, setMenuOpen, cart, setCartQty, onAccordionExtra, goReview, onReviewsExtra }) {
  return <OrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} product={ORDER_PRODUCTS['lemon-cake']} cart={cart} setCartQty={setCartQty} onAccordionExtra={onAccordionExtra} goReview={goReview} onReviewsExtra={onReviewsExtra} />
}

function LemonCookiesOrderPage({ navigate, goHome, setMenuOpen, cart, setCartQty, onAccordionExtra, goReview, onReviewsExtra }) {
  return <OrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} product={ORDER_PRODUCTS['lemon-cookies']} cart={cart} setCartQty={setCartQty} onAccordionExtra={onAccordionExtra} goReview={goReview} onReviewsExtra={onReviewsExtra} />
}

function WhiteChocOrderPage({ navigate, goHome, setMenuOpen, cart, setCartQty, onAccordionExtra, goReview, onReviewsExtra }) {
  return <OrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} product={ORDER_PRODUCTS['white-choc']} cart={cart} setCartQty={setCartQty} onAccordionExtra={onAccordionExtra} goReview={goReview} onReviewsExtra={onReviewsExtra} />
}

function FlorentinOrderPage({ navigate, goHome, setMenuOpen, cart, setCartQty, onAccordionExtra, goReview, onReviewsExtra }) {
  return <OrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} product={ORDER_PRODUCTS.florentin} cart={cart} setCartQty={setCartQty} onAccordionExtra={onAccordionExtra} goReview={goReview} onReviewsExtra={onReviewsExtra} />
}

function BeurreOrderPage({ navigate, goHome, setMenuOpen, cart, setCartQty, onAccordionExtra, goReview, onReviewsExtra }) {
  return <OrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} product={ORDER_PRODUCTS.beurre} cart={cart} setCartQty={setCartQty} onAccordionExtra={onAccordionExtra} goReview={goReview} onReviewsExtra={onReviewsExtra} />
}

function GiftOrderPage({ navigate, goHome, setMenuOpen, cart, setCartQty, onAccordionExtra, goReview, onReviewsExtra }) {
  return <OrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} product={ORDER_PRODUCTS.gift} cart={cart} setCartQty={setCartQty} onAccordionExtra={onAccordionExtra} goReview={goReview} onReviewsExtra={onReviewsExtra} />
}

function ChocoNutOrderPage({ navigate, goHome, setMenuOpen, cart, setCartQty, onAccordionExtra, goReview, onReviewsExtra }) {
  return <OrderPage navigate={navigate} goHome={goHome} setMenuOpen={setMenuOpen} product={ORDER_PRODUCTS['choco-nut']} cart={cart} setCartQty={setCartQty} onAccordionExtra={onAccordionExtra} goReview={goReview} onReviewsExtra={onReviewsExtra} />
}

/* ================= Checkout page (Poe's 2 screenshots, 2026-12-08) ================= */
/* Payment form reached from the 5 order pages' 「注文する」 buttons
   (route #/checkout, 393 x 1552). Layout measured from Poe's 2 screenshots
   (750px wide, scale 393/750 ≈ 0.524 — the 2nd shot is 754px wide only
   because of a 2px black frame; its content is 750px wide too): cream
   header, then a WHITE sheet with rounded TOP corners (radius 8) holding
   the whole form, shared SiteFooter below. Noto Serif JP (600 body /
   700 headings) like the home and order pages, NOT Alice/Inter — except
   the G Pay button, whose text is sans (Inter). The 2 screenshots are
   2 scroll positions of one page; the gap between them is stitched
   (30px after the billing-address checkbox, matching the form's other
   section gaps — the exact gap is unknowable from the shots).
   Working interactions: the payment-method radios switch (default is
   代金引換 selected, exactly as the screenshot shows — the card fields
   stay visible in both states, as in the screenshot); the checkbox
   toggles (default unchecked); both dropdowns are real selects
   (国 / 地域 has only 日本; 都道府県 lists all 47 prefectures, default
   「選択してください」); text inputs accept typing. NOTHING is submitted
   anywhere — no backend, no payment processing. G Pay and お手続き are
   placeholders (no G Pay integration, no submission). No order summary
   (items/total) appears in the screenshots, so none was added.
   2026-12-10 (Poe): the 都道府県 dropdown is now the same size as the
   郵便番号 field (176x35, was 137x28 — the 8-char 「選択してください」
   was clipped at 137px) and a white strip sits behind the footer so
   the band between the white sheet and the brown wave reads white.
   2026-12-10 (Poe, later the same day): the 都道府県 dropdown moved
   BELOW the 郵便番号 box (same left x=25, label above it — Poe
   corrected "beside" to "below") and its text colour is now the
   郵便番号 placeholder grey #8c8c8c; the fields below shifted down
   26px, so the page is now 393 x 1552. */

const PREFECTURES = [
  '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
  '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
  '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県',
  '静岡県', '愛知県', '三重県', '滋賀県', '京都府', '大阪府', '兵庫県',
  '奈良県', '和歌山県', '鳥取県', '島根県', '岡山県', '広島県', '山口県',
  '徳島県', '香川県', '愛媛県', '高知県', '福岡県', '佐賀県', '長崎県',
  '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
]

function CheckoutPage({ navigate, goHome, setMenuOpen }) {
  const [method, setMethod] = useState('cod')
  const [useShipping, setUseShipping] = useState(false)
  const [country, setCountry] = useState('JP')
  const [pref, setPref] = useState('')
  return (
    <div className="checkout-page">
      {/* ---------- White sheet (rounded top corners) ---------- */}
      <div className="abs checkout-sheet" style={{ left: 0, top: 70, width: 393, height: 1177 }} />

      {/* ---------- G Pay (no G Pay integration — placeholder) ---------- */}
      <button
        className="abs checkout-gpay"
        style={{ left: 25, top: 95 }}
        aria-label="G Pay（準備中）"
        title="G Pay（準備中）"
      >
        G Pay
      </button>

      {/* ---------- Dark divider + または ---------- */}
      <div className="abs" style={{ left: 25, top: 165, width: 342, height: 1, background: '#000' }} />
      <div className="abs checkout-or" style={{ left: 25, top: 172, width: 342 }}>
        <span className="checkout-or-line" />
        <span className="checkout-or-text">または</span>
        <span className="checkout-or-line" />
      </div>

      {/* ---------- お支払い ---------- */}
      <p className="abs checkout-pay-title" style={{ top: 217 }}>
        お支払い
      </p>
      <p className="abs checkout-secure" style={{ top: 272 }}>
        すべての取引は安全で、暗号化されています。
      </p>

      {/* ---------- Payment method radios (switchable; card fields stay visible either way) ---------- */}
      <button
        className="abs checkout-radio"
        style={{ left: 190, top: 311 }}
        role="radio"
        aria-checked={method === 'card'}
        onClick={() => setMethod('card')}
        aria-label="クレジットカード"
      >
        {method === 'card' && <span className="checkout-radio-dot" />}
      </button>
      <p className="abs checkout-radio-label" style={{ top: 338 }}>
        クレジットカード
      </p>
      <button
        className="abs checkout-radio"
        style={{ left: 190, top: 365 }}
        role="radio"
        aria-checked={method === 'cod'}
        onClick={() => setMethod('cod')}
        aria-label="代金引換（宅急便コレクト）"
      >
        {method === 'cod' && <span className="checkout-radio-dot" />}
      </button>
      <p className="abs checkout-radio-label" style={{ top: 390 }}>
        代金引換（宅急便コレクト）
      </p>

      {/* ---------- Card fields (real inputs; nothing is submitted anywhere) ---------- */}
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 411, width: 356 }}
        type="text"
        inputMode="numeric"
        autoComplete="cc-number"
        placeholder="カード番号"
        aria-label="カード番号"
      />
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 460, width: 171 }}
        type="text"
        inputMode="numeric"
        autoComplete="cc-exp"
        placeholder="有効期限（月/年）"
        aria-label="有効期限（月/年）"
      />
      <input
        className="abs checkout-input"
        style={{ left: 201, top: 460, width: 180 }}
        type="text"
        inputMode="numeric"
        autoComplete="cc-csc"
        placeholder="セキュリティコード"
        aria-label="セキュリティコード"
      />
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 508, width: 346 }}
        type="text"
        autoComplete="cc-name"
        placeholder="カードの名義人"
        aria-label="カードの名義人"
      />

      {/* ---------- Billing-address checkbox (toggleable, default unchecked) ---------- */}
      <button
        className="abs checkout-check"
        style={{ left: 29, top: 559 }}
        role="checkbox"
        aria-checked={useShipping}
        onClick={() => setUseShipping((v) => !v)}
        aria-label="お届け先住所を請求先住所として使用する"
      >
        {useShipping && (
          <svg width="11" height="9" viewBox="0 0 11 9" aria-hidden="true">
            <polyline points="1,5 4,8 10,1" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <p className="abs checkout-check-label" style={{ left: 59, top: 562 }}>
        お届け先住所を請求先住所として使用する
      </p>

      {/* ---------- 請求先住所 ---------- */}
      <p className="abs checkout-billing-title" style={{ left: 26, top: 603 }}>
        請求先住所
      </p>
      <p className="abs checkout-field-label" style={{ left: 0, top: 657, width: 393, textAlign: 'center' }}>
        国 / 地域
      </p>
      <div className="abs checkout-select-wrap" style={{ left: 25, top: 678, width: 356, height: 28 }}>
        <select
          className="checkout-select"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          aria-label="国 / 地域"
        >
          <option value="JP">日本</option>
        </select>
        <svg className="checkout-select-chev" width="12" height="7" viewBox="0 0 12 7" aria-hidden="true">
          <polyline points="1,1 6,6 11,1" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 719, width: 176 }}
        type="text"
        autoComplete="family-name"
        placeholder="姓"
        aria-label="姓"
      />
      <input
        className="abs checkout-input"
        style={{ left: 206, top: 719, width: 175 }}
        type="text"
        autoComplete="given-name"
        placeholder="名"
        aria-label="名"
      />
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 767, width: 356 }}
        type="text"
        autoComplete="organization"
        placeholder="会社（任意）"
        aria-label="会社（任意）"
      />
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 816, width: 176 }}
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="郵便番号"
        aria-label="郵便番号"
      />
      {/* 都道府県 label + dropdown now sit BELOW the 郵便番号 box
          (2026-12-10, Poe: "beside" corrected to "below"): label top
          865 = 郵便番号 bottom 851 + 14px form gap; dropdown top 887 =
          label top + 22 (same label→dropdown offset as before). */}
      <p className="abs checkout-field-label" style={{ left: 25, top: 865, width: 176, textAlign: 'center' }}>
        都道府県
      </p>
      <div className="abs checkout-select-wrap" style={{ left: 25, top: 887, width: 176, height: 35 }}>
        <select
          className="checkout-select"
          value={pref}
          onChange={(e) => setPref(e.target.value)}
          aria-label="都道府県"
          style={{ color: '#8c8c8c' }}
        >
          <option value="" disabled>選択してください</option>
          {PREFECTURES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <svg className="checkout-select-chev" width="12" height="7" viewBox="0 0 12 7" aria-hidden="true">
          <polyline points="1,1 6,6 11,1" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 978, width: 356 }}
        type="text"
        autoComplete="address-level2"
        placeholder="市区町村"
        aria-label="市区町村"
      />
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 1027, width: 356 }}
        type="text"
        autoComplete="address-line1"
        placeholder="住所"
        aria-label="住所"
      />
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 1075, width: 356 }}
        type="text"
        autoComplete="address-line2"
        placeholder="建物名、部屋番号など（任意）"
        aria-label="建物名、部屋番号など（任意）"
      />
      <input
        className="abs checkout-input"
        style={{ left: 25, top: 1123, width: 356 }}
        type="tel"
        autoComplete="tel"
        placeholder="電話番号（任意）"
        aria-label="電話番号（任意）"
      />

      {/* ---------- お手続き → #/order-complete ---------- */}
      <button
        className="abs checkout-submit"
        style={{ left: 117, top: 1188 }}
        onClick={() => navigate('order-complete')}
        aria-label="お手続き"
      >
        お手続き
      </button>

      {/* ---------- White band behind the footer wave (checkout only, 2026-12-10) ---------- */}
      {/* The footer image's top is transparent, so the cream canvas showed
          between the white sheet and the brown wave (Poe's screenshot).
          This white strip sits behind the footer (top 1247, 60px = the
          wave's deepest point, 0.192 of the 305px footer height) so the
          band reads white like the sheet. Checkout only — the other
          pages' footers are untouched. */}
      <div className="abs" style={{ left: 0, top: 1247, width: 393, height: 60, background: '#fff' }} />

      {/* ---------- Footer (shared SiteFooter — the screenshots do not show one; added for consistency) ---------- */}
      <SiteFooter top={1247} imgLeft={-1} centerX={196.5} navigate={navigate} />
    </div>
  )
}

/* ================= Order complete page (route #/order-complete, 393 x 1207).
   NOT a Figma design (no Figma node). Layout measured from Poe's 2
   screenshots (752px wide, scale 393/752 ≈ 0.523): cream header, then a
   WHITE sheet with rounded TOP corners (radius 8) holding the contact +
   shipping form and a 送信する button below it in the completion text's
   old spot (top 747). Before 2026-12-11 the completion text was always
   visible with NO submit button between it and the form (that is how
   Poe's screenshots showed it); Poe asked on 2026-12-11 00:08 for the
   button instead. The button does NOT reveal the text on this page: Poe
   corrected that on 2026-12-11 00:39 (「送信ボタンを押すと次のページに
   完了です！ "ご注文ありがとうございました。"がでるように」) — pressing
   送信する navigates to the separate #/order-done page, which shows
   「完了です！」 (NOT 「ご注文完了です！」, per Poe's 00:10 clarification,
   centred per Poe's 00:11 instruction) and the thanks line. The same-page
   reveal built on 2026-12-11 00:28 is superseded and removed. No
   validation and no data saving — the button simply navigates. Shared
   SiteFooter below.
   Noto Serif JP (600 body / 700 headings) like the checkout and order
   pages, NOT Alice/Inter.
   Measured positions (design px): 連絡先 (18,108, 18px bold) + ログイン
   (324,109, 14px, placeholder — no login exists); メールアドレス input
   (18,156, 362x35); checkbox 1 (22,207) + 「お得な情報をメールで受け
   取る」 (50,208, 12px); お届け先 (centred, top 256, 18px bold);
   国 / 地域 label (centred, top 294, 14px); 国/地域 select (18,316,
   358x28) showing 「東京」 (see quirk below); 姓 (18,357, 178x35) +
   名 (201,357, 178x35); 会社（任意） (18,406, 362x35); 郵便番号
   (18,454, 178x35); 市区町村 (18,502, 362x35); 住所 (18,550, 362x35);
   建物名、部屋番号など（任意） (18,598, 362x35); 携帯電話 (18,646,
   371x35 — 9px wider than the other full-width fields, screenshot
   verbatim); checkbox 2 (22,698) + 「次回のためにこの情報を保存する」
   (50,699, 12px); a 送信する button (centred, 161x39, top 747, same
   .checkout-submit style as the checkout お手続き button) in place of
   the completion text; pressing it navigates to #/order-done, the
   separate completion page (the completion text is NOT on this page).
   Footer top 902 — the footer is NOT visible in either screenshot (the
   2nd shot ends at page y881 with plain white below the thanks line), so
   the footer is placed 20px below the last visible white; the gap after
   the thanks line is an assumption. Inputs are 1px #ccc, radius 6, height 35 (select 28),
   same as the checkout page. This page's form fields sit at left 18
   (the checkout page's sit at left 25 — the two screenshots genuinely
   differ by ~7px in the source; the right edges agree at ~380).
   QUIRK — reproduce verbatim: the 国 / 地域 select shows 「東京」 as
   its value (the checkout page's 国/地域 shows 日本， and this page
   has NO separate 都道府県 field). The options are the 47 prefectures
   in short form (matching the displayed 「東京」); this is most likely
   a mislabel in Poe's source. Both checkboxes toggle (default
   unchecked). Nothing is submitted anywhere — no backend. */

const PREFECTURES_SHORT = [
  '北海道', '青森', '岩手', '宮城', '秋田', '山形', '福島',
  '茨城', '栃木', '群馬', '埼玉', '千葉', '東京', '神奈川',
  '新潟', '富山', '石川', '福井', '山梨', '長野', '岐阜',
  '静岡', '愛知', '三重', '滋賀', '京都', '大阪', '兵庫',
  '奈良', '和歌山', '鳥取', '島根', '岡山', '広島', '山口',
  '徳島', '香川', '愛媛', '高知', '福岡', '佐賀', '長崎',
  '熊本', '大分', '宮崎', '鹿児島', '沖縄',
]

function OrderCompletePage({ navigate, goHome, setMenuOpen }) {
  const [offers, setOffers] = useState(false)
  const [saveInfo, setSaveInfo] = useState(false)
  const [region, setRegion] = useState('東京')
  return (
    <div className="order-complete-page">
      {/* ---------- White sheet (rounded top corners) ---------- */}
      <div className="abs checkout-sheet" style={{ left: 0, top: 73, width: 393, height: 829 }} />

      {/* ---------- 連絡先 + ログイン (no login exists — placeholder) ---------- */}
      <p className="abs order-complete-heading" style={{ left: 18, top: 108 }}>
        連絡先
      </p>
      <button
        className="abs order-complete-login"
        style={{ left: 324, top: 109 }}
        aria-label="ログイン（準備中）"
        title="ログイン（準備中）"
      >
        ログイン
      </button>

      {/* ---------- メールアドレス (real input; nothing is submitted anywhere) ---------- */}
      <input
        className="abs checkout-input"
        style={{ left: 18, top: 156, width: 362 }}
        type="email"
        autoComplete="email"
        placeholder="メールアドレス"
        aria-label="メールアドレス"
      />

      {/* ---------- Checkbox 1 (toggleable, default unchecked) ---------- */}
      <button
        className="abs checkout-check"
        style={{ left: 22, top: 207 }}
        role="checkbox"
        aria-checked={offers}
        onClick={() => setOffers((v) => !v)}
        aria-label="お得な情報をメールで受け取る"
      >
        {offers && (
          <svg width="11" height="9" viewBox="0 0 11 9" aria-hidden="true">
            <polyline points="1,5 4,8 10,1" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <p className="abs checkout-check-label" style={{ left: 50, top: 208 }}>
        お得な情報をメールで受け取る
      </p>

      {/* ---------- お届け先 ---------- */}
      <p className="abs order-complete-center-title" style={{ top: 256 }}>
        お届け先
      </p>
      <p className="abs checkout-field-label" style={{ left: 0, top: 294, width: 393, textAlign: 'center' }}>
        国 / 地域
      </p>
      <div className="abs checkout-select-wrap" style={{ left: 18, top: 316, width: 358, height: 28 }}>
        <select
          className="checkout-select"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          aria-label="国 / 地域"
        >
          {PREFECTURES_SHORT.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <svg className="checkout-select-chev" width="12" height="7" viewBox="0 0 12 7" aria-hidden="true">
          <polyline points="1,1 6,6 11,1" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <input
        className="abs checkout-input"
        style={{ left: 18, top: 357, width: 178 }}
        type="text"
        autoComplete="family-name"
        placeholder="姓"
        aria-label="姓"
      />
      <input
        className="abs checkout-input"
        style={{ left: 201, top: 357, width: 178 }}
        type="text"
        autoComplete="given-name"
        placeholder="名"
        aria-label="名"
      />
      <input
        className="abs checkout-input"
        style={{ left: 18, top: 406, width: 362 }}
        type="text"
        autoComplete="organization"
        placeholder="会社（任意）"
        aria-label="会社（任意）"
      />
      <input
        className="abs checkout-input"
        style={{ left: 18, top: 454, width: 178 }}
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="郵便番号"
        aria-label="郵便番号"
      />
      <input
        className="abs checkout-input"
        style={{ left: 18, top: 502, width: 362 }}
        type="text"
        autoComplete="address-level2"
        placeholder="市区町村"
        aria-label="市区町村"
      />
      <input
        className="abs checkout-input"
        style={{ left: 18, top: 550, width: 362 }}
        type="text"
        autoComplete="address-line1"
        placeholder="住所"
        aria-label="住所"
      />
      <input
        className="abs checkout-input"
        style={{ left: 18, top: 598, width: 362 }}
        type="text"
        autoComplete="address-line2"
        placeholder="建物名、部屋番号など（任意）"
        aria-label="建物名、部屋番号など（任意）"
      />
      <input
        className="abs checkout-input"
        style={{ left: 18, top: 646, width: 371 }}
        type="tel"
        autoComplete="tel"
        placeholder="携帯電話"
        aria-label="携帯電話"
      />

      {/* ---------- Checkbox 2 (toggleable, default unchecked) ---------- */}
      <button
        className="abs checkout-check"
        style={{ left: 22, top: 698 }}
        role="checkbox"
        aria-checked={saveInfo}
        onClick={() => setSaveInfo((v) => !v)}
        aria-label="次回のためにこの情報を保存する"
      >
        {saveInfo && (
          <svg width="11" height="9" viewBox="0 0 11 9" aria-hidden="true">
            <polyline points="1,5 4,8 10,1" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <p className="abs checkout-check-label" style={{ left: 50, top: 699 }}>
        次回のためにこの情報を保存する
      </p>

      {/* ---------- 送信する → navigates to #/order-done (Poe 2026-12-11 00:39) ----------
          The completion text used to be always visible on this page with no
          submit button (as Poe's screenshots showed). Poe asked on 00:08
          for a 送信 button in its place; the same-page reveal built on
          00:28 is superseded — Poe corrected on 00:39 that pressing the
          button goes to the NEXT page, which shows the completion text.
          No validation and no data saving — Poe did not ask for either;
          the button simply navigates. ---------- */}
      <button
        className="abs checkout-submit"
        style={{ left: 116, top: 747 }}
        onClick={() => navigate('order-done')}
        aria-label="送信する"
      >
        送信する
      </button>

      {/* ---------- Footer (shared SiteFooter — the screenshots do not show one; added for consistency) ---------- */}
      <SiteFooter top={902} imgLeft={-1} centerX={196.5} navigate={navigate} />
    </div>
  )
}

/* ================= Order done page (route #/order-done, 393 x 905).
   NEW page (2026-12-11), no Figma design and no Poe screenshot — created
   because Poe corrected the same-page reveal on 2026-12-11 00:39 (「送信
   ボタンを押すと次のページに 完了です！ "ご注文ありがとうございました。"
   がでるように」): pressing 送信する on #/order-complete navigates here
   instead of showing the text on that page. Dedicated thank-you page:
   white sheet (same .checkout-sheet as #/order-complete) with 「完了です！」
   (NOT 「ご注文完了です！」, per Poe's 00:10 clarification — centred, per
   Poe's 00:11 instruction) and the thanks line, both centred, plus a
   modest brown 「トップページへ戻る」 button (same .checkout-submit style
   as the 送信する button; added so the page is not a dead end — Poe did
   not ask for it, say so if it should go). White page background like
   #/order-complete and #/review; shared SiteHeader and SiteFooter.
   Layout (design px): sheet (0,73, 393x527) → footer top 600; 「完了です！」
   (centred, top 260, 18px bold); thanks line (centred, top 315, 15px):
   "ご注文ありがとうございました。" wrapped in straight double quotes with
   a space inside each quote, exactly as on the old #/order-complete;
   back button (centred, 161x39, top 380). No validation, no data saving. */
function OrderDonePage({ navigate, goHome, setMenuOpen }) {
  return (
    <div className="order-done-page">
      {/* ---------- White sheet (rounded top corners) ---------- */}
      <div className="abs checkout-sheet" style={{ left: 0, top: 73, width: 393, height: 527 }} />

      {/* ---------- Completion message (centred) ---------- */}
      <p className="abs order-complete-center-title" style={{ top: 260 }}>
        完了です！
      </p>
      <p className="abs checkout-secure" style={{ top: 315 }}>
        {"\"ご注文ありがとうございました。\""}
      </p>

      {/* ---------- Back to home top ---------- */}
      <button
        className="abs checkout-submit"
        style={{ left: 116, top: 380 }}
        onClick={() => navigate('home', 0)}
        aria-label="トップページへ戻る"
      >
        トップページへ戻る
      </button>

      {/* ---------- Footer (shared SiteFooter) ---------- */}
      <SiteFooter top={600} imgLeft={-1} centerX={196.5} navigate={navigate} />
    </div>
  )
}

/* ================= White Chocolate Lemon Cake page (Figma node 292:835, 393 x 1033) ================= */

function WhiteChocPage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Title ---------- */}
      <div className="abs white-choc-title" style={{ left: 195, top: 78, width: 182 }}>
        <p className="white-choc-title-en">White Chocolate</p>
        <p className="white-choc-title-en">Lemon Cake</p>
        <p className="white-choc-title-jp">{'(ホワイトチョコ '}</p>
        <p className="white-choc-title-jp">レモンケーキ（冬季のみ）)</p>
      </div>

      {/* ---------- Main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 74, top: 145, width: 239, height: 198 }}
        src={whiteChocMainImg}
        alt="ホワイトチョコ レモンケーキ"
      />
      <img
        className="abs fit-cover"
        style={{ left: 88, top: 371, width: 98, height: 78 }}
        src={whiteChocThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 205, top: 371, width: 97, height: 78 }}
        src={whiteChocThumb2Img}
        alt=""
      />

      {/* ---------- ご注文いただけます → #/white-choc-order (wired 2026-12-08) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 88, top: 465 }}
        onClick={() => navigate('white-choc-order')}
        aria-label="ご注文いただけます"
      >
        ご注文いただけます
      </button>

      {/* ---------- Info (Figma wording verbatim, quirks kept: 「ない容量」,
           製造者「愛知県川市宿町水48番地」, full-width 「．」 marks) ---------- */}
      <div className="abs white-choc-info" style={{ left: 38, top: 520, width: 330 }}>
        <p>{'原材料名　　：小麦粉（国内製造）、バター（国内製造）、卵（愛知県'}</p>
        <p>{'                      産）、きび砂糖、レモンピール、ホワイトチョコ、レモ'}</p>
        <p>{'                      ン、フランボワーズ、洋酒、ベーキングパウダー（一部'}</p>
        <p>{'                       に小麦．卵．乳成分を含む）'}</p>
        <p>{'ない容量　：1個'}</p>
        <p>{'賞味期限　：生産から7日前後　'}</p>
        <p>{'保存方法　：高温多湿、直射日光を避けてください．'}</p>
        <p>{'製造者　　：（有）橋本造園　愛知県川市宿町水48番地'}</p>
        <p>＊アレルギー表＊</p>
        <p>{'　　　'}</p>
      </div>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 670, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={728} imgLeft={-6} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Lemon Cookies page (Figma node 292:1199, 393 x 1009) ================= */
/* Node 292:1201 "OrganicSetouchi Lemon Cake" sits at y=-1590, outside the frame — ignored. */
/* Info text keeps Figma's wording verbatim, including its quirks:
   「ない容量」 (looks like a typo for 内容量), 「愛知県川市宿町水48番地」
   (the top page writes 愛知県豊川市宿町水入48番地), full-width 「．」 marks,
   and 「、（一部に小麦．乳成分．ピスタチオを含む）」 — see README. */

function LemonCookiesPage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Title ---------- */}
      <div className="abs lemon-cookies-title" style={{ left: 191, top: 82, width: 166 }}>
        <p className="lemon-cookies-title-en">Lemon Cookies</p>
        <p className="lemon-cookies-title-jp">(レモンガレット)</p>
        <p className="lemon-cookies-title-blank">{'​'}</p>
      </div>

      {/* ---------- Main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 77, top: 127, width: 228, height: 176 }}
        src={lemonCookiesMainImg}
        alt="レモンガレット"
      />
      <img
        className="abs fit-cover"
        style={{ left: 99, top: 328, width: 87, height: 69 }}
        src={lemonCookiesThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 203, top: 328, width: 76, height: 70 }}
        src={lemonCookiesThumb2Img}
        alt=""
      />

      {/* ---------- ご注文いただけます → #/lemon-cookies-order (wired 2026-12-08) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 86, top: 420 }}
        onClick={() => navigate('lemon-cookies-order')}
        aria-label="ご注文いただけます"
      >
        ご注文いただけます
      </button>

      {/* ---------- Info (Figma wording verbatim — see the header comment above) ---------- */}
      <div className="abs lemon-cookies-info" style={{ left: 31, top: 480, width: 334 }}>
        <p>{'原材料名　　：小麦粉（国内製造）、バター、きび砂糖、粉糖、レモンパ'}</p>
        <p>{'                      ウダー、レモン（愛知県産）、ピスタチオ、（一部に小'}</p>
        <p>{'                      麦．乳成分．ピスタチオを含む）'}</p>
        <p>{'ない容量　：1個'}</p>
        <p>{'賞味期限　：生産から7日前後　'}</p>
        <p>{'保存方法　：高温多湿、直射日光を避けてください．'}</p>
        <p>{'製造者　　：（有）橋本造園　愛知県川市宿町水48番地'}</p>
        <p>＊アレルギー表＊</p>
        <p>{'　　　'}</p>
      </div>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 634, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={704} imgLeft={-4} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Florentin page (Figma node 292:1308, 393 x 1049) ================= */
/* Node 292:1310 "OrganicSetouchi Lemon Cake" sits at y=-1550, outside the frame — ignored. */
/* Info text keeps Figma's wording verbatim, including its quirks:
   「ない容量：4個」 (this page says 4個, unlike the 1個 on the other detail
   pages), 「愛知県川市宿町水48番地」 (the top page writes
   愛知県豊川市宿町水入48番地), full-width 「．」 marks, and
   「ゲランドの塩/バニラ香料」 — see README. */

function FlorentinPage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Title ---------- */}
      <div className="abs florentin-title" style={{ left: 192.5, top: 83 }}>
        <p className="florentin-title-en">Florentin</p>
        <p className="florentin-title-jp">(フロランタン)</p>
      </div>

      {/* ---------- Main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 86, top: 132, width: 207, height: 193 }}
        src={florentinMainImg}
        alt="フロランタン"
      />
      <img
        className="abs fit-cover"
        style={{ left: 104, top: 357, width: 80, height: 64 }}
        src={florentinThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 203, top: 357, width: 66, height: 64 }}
        src={florentinThumb2Img}
        alt=""
      />

      {/* ---------- ご注文いただけます → #/florentin-order (wired 2026-12-08) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 86, top: 440 }}
        onClick={() => navigate('florentin-order')}
        aria-label="ご注文いただけます"
      >
        ご注文いただけます
      </button>

      {/* ---------- Info (Figma wording verbatim — see the header comment above) ---------- */}
      <div className="abs florentin-info" style={{ left: 34, top: 496, width: 328 }}>
        <p>{'原材料名　　：小麦粉（北海道産）、バター（北海道産）、生クリー'}</p>
        <p>{'                     ム、アーモンドスライス、きび砂糖、卵（愛知県産）、水'}</p>
        <p>{'                     あめ、粉糖、ゲランドの塩/バニラ香料（一部に小麦．'}</p>
        <p>{'                     卵．乳成分．アーモンドを含む）'}</p>
        <p>{'ない容量　：4個'}</p>
        <p>{'賞味期限　：生産から7日前後　'}</p>
        <p>{'保存方法　：高温多湿、直射日光を避けてください．'}</p>
        <p>{'製造者　　：（有）橋本造園　愛知県川市宿町水48番地'}</p>
        <p>＊アレルギー表＊</p>
        <p>{'　　　'}</p>
      </div>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 669, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={744} imgLeft={0} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Choco Nut Cake page (Figma node 292:1350, 393 x 1062) ================= */
// Lemon Cake page pattern — NO 「ご注文いただけます」 button on this Figma
// node (unlike White Chocolate / Lemon Cookies / Florentin), but one was
// added 2026-12-08 at Poe's request, mirroring Beurre's button
// (→ #/choco-nut-order).
// Info text keeps Figma's wording verbatim: 「麦粉」（not 小麦粉),
// 「ない容量：1個」, manufacturer 「愛知県川市宿町水48番地」 (drops 豊 and 入
// vs the top page), full-width 「．」 marks, 「ココア/ベーキングパウダー」,
// and the wrapped 「を含む）」 line with its long full-width-space indent.

function ChocoNutPage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Title ---------- */}
      <div className="abs choco-nut-title" style={{ left: 192.5, top: 76 }}>
        <p className="choco-nut-title-en">Choco Nut Cake</p>
        <p className="choco-nut-title-jp">(チョコナッツケーキ)</p>
      </div>

      {/* ---------- Main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 86, top: 137, width: 207, height: 169 }}
        src={chocoNutMainImg}
        alt="チョコナッツケーキ"
      />
      <img
        className="abs fit-cover"
        style={{ left: 104, top: 332, width: 82, height: 60 }}
        src={chocoNutThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 202, top: 332, width: 76, height: 60 }}
        src={chocoNutThumb2Img}
        alt=""
      />

      {/* ---------- ご注文いただけます → #/choco-nut-order (added 2026-12-08 at Poe's request — NOT in Figma. Mirrors Beurre's button exactly: .brown-btn 219x38 #8b5e3c, left 86, 28px below the thumbnails, 34px above the info block. Info / back-to-top / footer shifted down 13px.) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 86, top: 420 }}
        onClick={() => navigate('choco-nut-order')}
        aria-label="ご注文いただけます"
      >
        ご注文いただけます
      </button>

      {/* ---------- Info (Figma wording verbatim — see the header comment above) ---------- */}
      <div className="abs choco-nut-info" style={{ left: 39, top: 492, width: 315 }}>
        <p>{'原材料名　　：バター（北海道産）、卵（愛知県産）、きび砂糖、麦'}</p>
        <p>{'                      粉（北海道産）、チョコレート、くるみ、カシューナッ'}</p>
        <p>{'                      ツ、アーモンド、ココア/ベーキングパウダー（一部に小'}</p>
        <p>{'                      麦．卵．乳成分．くるみ．カシューナッツ．アーモンド'}</p>
        <p>{'　　　　　　を含む）'}</p>
        <p>{'ない容量　：1個'}</p>
        <p>{'賞味期限　：生産から7日前後　'}</p>
        <p>{'保存方法　：高温多湿、直射日光を避けてください．'}</p>
        <p>{'製造者　　：（有）橋本造園　愛知県川市宿町水48番地'}</p>
        <p>＊アレルギー表＊</p>
        <p>{'　　　'}</p>
      </div>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 681, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={757} imgLeft={-4} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Beurre de neige page (Figma node 292:1329, 393 x 1037) ================= */
// Florentin page pattern (same layout with the 「ご注文いただけます」 button).
// This page DIFFERS from the other detail pages — Figma wording verbatim:
// 「内容量：4個」 (correct spelling, NOT 「ない容量」), 「賞味期限：生産から
// 20日前後」 (not 7日), 「保存方法：常温保存（冷暗所）．」 (not 高温多湿…),
// allergen list uses ・ separators (not ．), wrapped lines use 6-full-width-
// space indents, manufacturer 「愛知県川市宿町水48番地」 (drops 豊 and 入
// vs the top page). Do NOT "harmonise" these with the other pages.
// Footer: Figma's generated code contains TWO footer variants (a 5-link one
// with 「ブラントサイト 》」 and a 4-link one without it). The Figma
// screenshot shows only FOUR links and no ブラントサイト, so the 4-link
// variant is rendered once, matching the screenshot and the top page
// (where Poe chose ブランドサイト).

function BeurrePage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Title ---------- */}
      <div className="abs beurre-title" style={{ left: 192.5, top: 83 }}>
        <p className="beurre-title-en">Beurre de neige</p>
        <p className="beurre-title-jp">(ブールドネージュ)</p>
      </div>

      {/* ---------- Main photo + thumbnails ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 86, top: 132, width: 207, height: 193 }}
        src={beurreMainImg}
        alt="ブールドネージュ"
      />
      <img
        className="abs fit-cover"
        style={{ left: 104, top: 357, width: 80, height: 64 }}
        src={beurreThumb1Img}
        alt=""
      />
      <img
        className="abs fit-cover"
        style={{ left: 203, top: 357, width: 66, height: 64 }}
        src={beurreThumb2Img}
        alt=""
      />

      {/* ---------- ご注文いただけます → #/beurre-order (wired 2026-12-08) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 86, top: 449 }}
        onClick={() => navigate('beurre-order')}
        aria-label="ご注文いただけます"
      >
        ご注文いただけます
      </button>

      {/* ---------- Info (Figma wording verbatim — see the header comment above) ---------- */}
      <div className="abs beurre-info" style={{ left: 39, top: 521, width: 315 }}>
        <p>{'原材料名　　：小麦粉（国内製造）、バター、アーモンドパウダー、砂'}</p>
        <p>{'　　　　　　糖、バニラパウダー、食塩、（一部に卵・小麦・乳成分'}</p>
        <p>{'　　　　　　を含む）'}</p>
        <p>{'内容量　：4個'}</p>
        <p>{'賞味期限　：生産から20日前後　'}</p>
        <p>{'保存方法　：常温保存（冷暗所）．'}</p>
        <p>{'製造者　　：（有）橋本造園　愛知県川市宿町水48番地'}</p>
        <p>＊アレルギー表＊</p>
        <p>{'　　　'}</p>
      </div>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 670, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={732} imgLeft={-8} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Cart page (Poe's screenshot, 2026-12-08; real cart 2026-12-11) ================= */
// REDESIGNED from Poe's screenshot (752x1170, scale 393/752 ≈ 0.523) —
// it supersedes the Figma cart (node 292:1268, 393x947, white bg) for
// layout and content. Cream background #f5e9d3 again since Poe's 2026-12-08
// correction (only #/order-complete stays white; the site was white for a
// few hours on 2026-12-08). Title 「カート(n)」 keeps the screenshot's
// HALF-WIDTH parens/digit verbatim, with n the live total quantity.
// REAL CART (2026-12-11): the page now lists the actual cart contents —
// one row per product in the cart, in ORDER_PRODUCTS order — instead of
// the old single static Gift Set row with a local stepper that never
// touched the shared cart. Each row reuses the old row's geometry (photo
// 179x170 at left 17, name/stepper column at left 222, divider 26px below
// the photo); rows repeat every CART_ROW_PITCH (222px). The photo is each
// product's own ORDER_PRODUCTS main image (the gift row's photo changes
// from cart-item.jpg to the gift's main image; cart-item.jpg is now
// unused). Row: product name (titleEn first line) + Japanese name
// (mainAlt; gift keeps the screenshot's 「ギフトボックス」), −/+ stepper
// wired to the shared setCartQty (same grey #ccc style as the order
// pages), unit price, and a line total (小計 unit × qty). Tapping − to 0
// removes the product from the cart and the row disappears. The 合計 row
// sums every line total. Empty cart: a short message + a button to
// #/shop; the total/tax/purchase/cancel rows are hidden. Height is
// dynamic: 671px for 0 or 1 items, +222 per extra item (App adds
// (items-1) * CART_ROW_PITCH to CART_H). × and 「キャンセル」 both clear
// the whole cart and go to #/gift-order (changed 2026-12-10 per Poe).
// 「商品を購入する」 → #/checkout (wired 2026-12-08).
// REMOVED vs Figma: the item-remove ×, the 「カートを見る」 button, the
// white background, the full-width digits/parens, 「ご会計」 (now 「合計」),
// 「税込配送料は…」 (now 「税込・送料は…」 with ・).
// Fonts: Noto Serif JP like the home/order pages, NOT Alice/Inter.
// No header, footer, logo, menu, or back-to-top (same as before).
// Page height 671 = the screenshot's 1170px canvas scaled to 393 wide (611)
// plus the shared 60px fixed header gained 2026-12-08.

function CartPage({ navigate, clearCart, cart, setCartQty }) {
  // Items actually in the cart, in ORDER_PRODUCTS order.
  const items = Object.keys(ORDER_PRODUCTS)
    .filter((id) => (cart[id] || 0) > 0)
    .map((id) => ({ ...ORDER_PRODUCTS[id], qty: cart[id] }))
  const count = items.reduce((sum, p) => sum + p.qty, 0)
  const total = items.reduce((sum, p) => sum + p.priceYen * p.qty, 0)
  // Extra canvas height for rows beyond the first (0 for 0 or 1 items);
  // the App adds the same amount to CART_H, so the page never cuts off.
  const extra = Math.max(0, items.length - 1) * CART_ROW_PITCH
  // Cancelling empties the cart (Poe 2026-12-09): the shared count is reset
  // to 0 (header badge disappears). Both the × and the 「キャンセル」 button
  // do this — they are the same abandon-cart action. Destination is
  // #/gift-order (changed 2026-12-10 per Poe).
  const cancel = () => {
    clearCart()
    navigate('gift-order')
  }
  return (
    <div className="cart2" style={{ top: 60, height: 611 + extra }}>
      {/* ---------- Title (live total quantity) ---------- */}
      <p className="abs cart2-title" style={{ left: 18, top: 30 }}>
        カート({count})
      </p>

      {/* ---------- Close (cancels: clears the cart, then to #/gift-order) ---------- */}
      <button
        className="abs cart2-close"
        style={{ left: 358, top: 22 }}
        onClick={cancel}
        aria-label="カートを閉じて注文ページへ"
      >
        <span className="cart2-close-bar cart2-close-bar-a" />
        <span className="cart2-close-bar cart2-close-bar-b" />
      </button>

      {items.length === 0 ? (
        <>
          {/* ---------- Empty cart ---------- */}
          <p className="abs cart2-empty-msg" style={{ left: 17, top: 200, width: 359 }}>
            カートに商品がありません
          </p>
          <button
            className="abs cart2-btn cart2-empty-btn"
            style={{ left: 87, top: 258 }}
            onClick={() => navigate('shop')}
            aria-label="オンラインショップを見る"
          >
            オンラインショップを見る
          </button>
        </>
      ) : (
        <>
          {/* ---------- One row per cart item ---------- */}
          {items.map((p, i) => {
            const top = 75 + i * CART_ROW_PITCH
            const lineTotal = (p.priceYen * p.qty).toLocaleString('en-US')
            return (
              <div key={p.id}>
                <img
                  className="abs fit-cover cart2-photo"
                  style={{ left: 17, top, width: 179, height: 170 }}
                  src={p.main}
                  alt={p.mainAlt}
                />
                <p className="abs cart2-item-title" style={{ left: 222, top: top + 1, width: 140 }}>
                  {p.titleEn[0]}
                </p>
                <p className="abs cart2-item-sub" style={{ left: 222, top: top + 32, width: 140 }}>
                  {p.id === 'gift' ? 'ギフトボックス' : p.mainAlt}
                </p>

                {/* ---------- Stepper wired to the shared cart: − to 0 removes the row ---------- */}
                <div className="abs cart2-stepper" style={{ left: 240, top: top + 68 }}>
                  <button
                    className="cart2-step-btn"
                    onClick={() => setCartQty(p.id, p.qty - 1)}
                    aria-label="数量を減らす"
                  >
                    {'\u2212'}
                  </button>
                  <span className="cart2-step-count">{p.qty}</span>
                  <button
                    className="cart2-step-btn"
                    onClick={() => setCartQty(p.id, p.qty + 1)}
                    aria-label="数量を増やす"
                  >
                    {'\uFF0B'}
                  </button>
                </div>

                {/* ---------- Unit price + line total ---------- */}
                <p className="abs cart2-unit-price" style={{ left: 222, top: top + 117, width: 140 }}>
                  ¥{p.priceYen.toLocaleString('en-US')}
                </p>
                <p className="abs cart2-line-total" style={{ left: 222, top: top + 141, width: 140 }}>
                  小計 ¥{lineTotal}
                </p>

                {/* ---------- Divider ---------- */}
                <img className="abs divider" style={{ left: 17, top: top + 196, width: 358 }} src={dividerImg} alt="" />
              </div>
            )
          })}

          {/* ---------- Total (sum of all line totals) ---------- */}
          <p className="abs cart2-total-row" style={{ left: 17, top: 300 + extra, width: 358 }}>
            <span>合計</span>
            <span>¥{total.toLocaleString('en-US')}</span>
          </p>

          {/* ---------- Tax line ---------- */}
          <p className="abs cart2-tax" style={{ left: 30, top: 347 + extra }}>
            税込・送料は購入手続き時に計算されます。
          </p>

          {/* ---------- Bottom buttons ---------- */}
          <button
            className="abs cart2-btn"
            style={{ left: 17, top: 422 + extra }}
            onClick={() => navigate('checkout')}
            aria-label="商品を購入する（お支払いページへ）"
            title="商品を購入する（お支払いページへ）"
          >
            商品を購入する
          </button>
          <button
            className="abs cart2-btn"
            style={{ left: 182, top: 422 + extra }}
            onClick={cancel}
            aria-label="キャンセルして注文ページへ"
          >
            キャンセル
          </button>
        </>
      )}
    </div>
  )
}

/* ================= Review page (Poe's 2 screenshots, 393 x 1171 — was 1111; +60 for the shared fixed header 2026-12-08) ================= */
// Rebuilt 2026-12-08 from Poe's 2 screenshots of a REAL fillable review
// form (image-e5ef3750.png 760x1170, image-50c97d69.png 722x388 — the
// 2nd shot is a continuation scroll of the same page). The Figma design
// (node 292:1234, 393x831) had the form as a SINGLE FLAT IMAGE
// ("image 15", review-form.jpg, 55,104 285x315) — that image is no longer
// rendered (the file stays on disk, unused). The old 「トップページ」 text
// link is gone (not in the screenshots); the exit is now
// 「レビューをキャンセル」 → home top. Layout measured pixel-by-pixel
// from the screenshots (760px wide → 393 design = x0.524; shot 2 is
// 722 wide — its content column is the same 605px as shot 1's inputs,
// offset by -28px, so its x-coords were shifted +28 before scaling).
// White background (#ffffff), no header, no back-to-top (same as the
// Figma page). Node 292:1235 "OrganicSetouchi Lemon Cake" sits at
// y=-1768, outside the frame — ignored. "image 24" (292:1236) is an
// EMPTY div in Figma — nothing is rendered there.
// Stars: NOT visible in Poe's screenshots (the gap under 評価 is empty —
// they failed to render there), but the old flat form (review-form.jpg)
// shows 5 outline stars under 評価, so 5 tappable stars are built there:
// grey outlines (#999) unselected, filled brown (#846041) when selected,
// default 0 stars, tapping star n selects 1..n. The old form's stars were
// ~20px at 570px image width (~10px at 285px display); the new form is
// rendered ~2.4x larger, so 24px glyphs in 30px buttons. Font: Noto
// Serif JP — the screenshots' heading looks like a rounded sans, but the
// site's form pages are all Noto Serif JP (flagged in the README).
// 「送信する」 saves the review to localStorage (2026-12-10 — the site has
// no backend); the saved review then shows under お客様のレビュー on that
// product's order/buy page. Footer: the screenshots end at the buttons;
// the shared SiteFooter is kept (same as the old review page) — flagged
// in the README.

function ReviewPage({ navigate, reviewProduct }) {
  const [rating, setRating] = useState(0)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [nick, setNick] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const stars = [1, 2, 3, 4, 5]
  // Save the review (2026-12-10): star rating and review text are
  // required; nickname and email are optional (nickname defaults to
  // 「匿名」). Saved to localStorage — the site has no backend.
  const handleSubmit = () => {
    if (rating === 0 && body.trim() === '') {
      setError('星とレビュー内容を入力してください')
      return
    }
    if (rating === 0) {
      setError('星を選んでください')
      return
    }
    if (body.trim() === '') {
      setError('レビュー内容を入力してください')
      return
    }
    saveReview({
      productId: reviewProduct ? reviewProduct.id : null,
      rating,
      title: title.trim(),
      text: body.trim(),
      nickname: nick.trim() || '匿名',
      email: email.trim(),
    })
    setError('')
    setSaved(true)
    // The confirmation sits at the top of the page; the submit button is
    // near the bottom, so scroll up to show it.
    window.scrollTo(0, 0)
  }
  if (saved) {
    return (
      <div className="review-page" style={{ top: 60 }}>
        {/* ---------- Saved confirmation ---------- */}
        <p className="abs review-heading" style={{ top: 37 }}>
          レビューを保存しました
        </p>
        <p className="abs review-thanks" style={{ left: 40, top: 200, width: 313 }}>
          ありがとうございます。お客様のレビューを保存しました。
          {reviewProduct
            ? `${reviewProduct.name}のページに表示されます。`
            : '商品が指定されていないため、商品ページには表示されません。'}
        </p>
        <button
          className="abs review-submit"
          style={{ left: 120, top: 330 }}
          onClick={() => {
            if (reviewProduct) navigate(reviewProduct.route)
            else navigate('home', 0)
          }}
          aria-label={reviewProduct ? `${reviewProduct.name}のページへ戻る` : 'トップページへ戻る'}
        >
          {reviewProduct ? '商品ページへ戻る' : 'トップページへ戻る'}
        </button>

        {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
        <SiteFooter top={806} imgLeft={0} centerX={196.5} navigate={navigate} />
      </div>
    )
  }
  return (
    <div className="review-page" style={{ top: 60 }}>
      {/* ---------- Heading ---------- */}
      <p className="abs review-heading" style={{ top: 37 }}>
        レビューを書く
      </p>
      <p className="abs review-rating-label" style={{ top: 79 }}>
        評価（5段階でお願いします）
      </p>

      {/* ---------- 5 tappable stars (not visible in Poe's screenshots — see comment above) ---------- */}
      <div className={`abs review-stars${error && rating === 0 ? ' review-stars-error' : ''}`} style={{ left: 110, top: 106 }}>
        {stars.map((n) => (
          <button
            key={n}
            type="button"
            className="review-star"
            role="radio"
            aria-checked={rating === n}
            aria-label={`星${n}つ`}
            onClick={() => { setRating(n); if (error) setError('') }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 2.6 L14.3 8.9 L20.9 9.1 L15.7 13.2 L17.5 19.6 L12 15.9 L6.5 19.6 L8.3 13.2 L3.1 9.1 L9.7 8.9 Z"
                fill={n <= rating ? '#846041' : 'none'}
                stroke={n <= rating ? '#846041' : '#999'}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ))}
      </div>

      {/* ---------- レビュータイトル ---------- */}
      <label className="abs review-label" htmlFor="review-title" style={{ left: 42, top: 195 }}>
        レビュータイトル
      </label>
      <input
        id="review-title"
        className="abs review-input"
        style={{ left: 40, top: 218, width: 317 }}
        type="text"
        placeholder="レビューにタイトルをつける"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* ---------- レビュー内容 ---------- */}
      <label className="abs review-label" htmlFor="review-body" style={{ left: 42, top: 276 }}>
        レビュー内容
      </label>
      <textarea
        id="review-body"
        className={`abs review-textarea${error && body.trim() === '' ? ' review-input-error' : ''}`}
        style={{ left: 40, top: 301, width: 317 }}
        placeholder="ここに書き始めてください"
        value={body}
        onChange={(e) => { setBody(e.target.value); if (error) setError('') }}
      />

      {/* ---------- ニックネーム ---------- */}
      <label className="abs review-label" htmlFor="review-nick" style={{ left: 42, top: 450 }}>
        ニックネーム（公開されます）
      </label>
      <input
        id="review-nick"
        className="abs review-input"
        style={{ left: 40, top: 474, width: 317 }}
        type="text"
        placeholder="例：たろう"
        value={nick}
        onChange={(e) => setNick(e.target.value)}
      />

      {/* ---------- メールアドレス ---------- */}
      <label className="abs review-label" htmlFor="review-email" style={{ left: 42, top: 532 }}>
        メールアドレス（公開されません）
      </label>
      <input
        id="review-email"
        className="abs review-input"
        style={{ left: 40, top: 557, width: 317 }}
        type="email"
        autoComplete="email"
        placeholder="example@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* ---------- Privacy note (verbatim from Poe's screenshot) ---------- */}
      <p className="abs review-note" style={{ left: 40, top: 620, width: 314 }}>
        あなたのデータの使用方法：あなたが残したレビューについてのみ、必要な場合にのみご連絡いたします。レビューを送信することで、Judge.meの利用規約、プライバシーポリシー、コンテンツポリシーに同意したことになります。利用規約・プライバシーポリシー
      </p>

      {/* ---------- Validation error (shown only when 送信する is pressed with missing fields) ---------- */}
      {error && (
        <p className="abs review-error" style={{ left: 40, top: 700, width: 313 }} role="alert">
          {error}
        </p>
      )}

      {/* ---------- レビューをキャンセル → home top / 送信する → localStorage に保存 ---------- */}
      <button
        className="abs review-cancel"
        style={{ left: 40, top: 746 }}
        onClick={() => navigate('home', 0)}
        aria-label="レビューをキャンセルしてトップページへ戻る"
      >
        レビューをキャンセル
      </button>
      <button
        className="abs review-submit"
        style={{ left: 204, top: 746 }}
        onClick={handleSubmit}
        aria-label="送信する"
      >
        送信する
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={806} imgLeft={0} centerX={196.5} navigate={navigate} />
    </div>
  )
}

/* ================= Online Shop page (Figma node 292:782, 393 x 1218) ================= */
// Hero band (hands with cakes on a wooden board) with "Online Shop" and
// the tagline overlaid; intro text; 商品一覧 with exactly 3 products
// (NOT 6 — Figma shows only Lemon Cake / White Chocolate Lemon Cake /
// Lemon Cookies here). Only the product PHOTOS are links (same pattern as
// the gift page's grid); labels and prices stay plain text. Prices keep
// Figma's formats exactly ("1個 ¥330-(税込）" — full-width ）, "1袋"
// for the cookies). 「すべて表示」 is an <a> in Figma with NO destination
// — placeholder button. Node 292:785 "OrganicSetouchi Lemon Cake" sits at
// y=-1381, outside the frame — ignored.
// FOOTER: Figma's footer (360:730-737) is the OLD footer (Joox, "》"
// arrows, 4 links). It is NOT used: the shared SiteFooter (Poe's photo
// spec, 2026-12-08 — 5 centred links incl. 買い物ガイド, Instagram icon,
// no Joox, no "》") is rendered at the same top (913) so the height stays
// 1218. Its オンラインショップ link now goes to #/shop (wired 2026-12-08).
// Hero photo: Figma's Rectangle 2 (3723x3024) is a NEW photo — pixel
// comparison vs hero-cake.png / about-main.jpg / gift-box-open.jpg all
// differ (mean-abs-diff 64-174), so it is saved as shop-hero.jpg
// (centre-cropped to 393:195, 786x390). The 3 product photos are the SAME
// photos as the gift page's grid items (pixel diff ~1.0 vs the gift-item
// files after centre-crop resize): gift-item-lemon-cake.jpg /
// gift-item-white-choc.jpg / gift-item-lemon-cookies.jpg are reused.
// Menu / logo / cart / Double Up are byte-identical to the existing
// menu.png / logo.png / cart.png / double-up.png (md5-verified, reused).

function ShopPage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Hero band ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 0, top: 64, width: 393, height: 195 }}
        src={shopHeroImg}
        alt="焼き菓子を手に取る様子"
      />
      <p className="abs shop-hero-title" style={{ left: 5, top: 70, width: 102 }}>
        Online Shop
      </p>
      <p className="abs shop-tagline" style={{ left: 4, top: 179 }}>
        「大切な人を守りながら、自分も大切にするママへ」
      </p>

      {/* ---------- Title ---------- */}
      <p className="abs shop-title" style={{ left: 46, top: 266 }}>
        オンラインショップ
      </p>

      {/* ---------- Intro (Figma wording verbatim, leading/trailing spaces kept) ---------- */}
      <div className="abs shop-intro" style={{ left: 39, top: 317, width: 308 }}>
        <p>{'         大切な人を想いながら、自分も大切にする。   '}</p>
        <p>{'そんな日々に寄り添う焼き菓子を、心を込めてお届けします。   '}</p>
        <p>ここではご自宅用のほっとするおやつから、大切な方への贈り物まで、すべてオンラインでご購入いただけます。</p>
      </div>

      {/* ---------- 商品一覧 ---------- */}
      <p className="abs section-title" style={{ left: 158, top: 421 }}>
        商品一覧
      </p>

      {/* Lemon Cake photo → レモンケーキ注文ページ (#/lemon-cake-order, order-page design; was #/lemon-cake-buy, rewired 2026-12-08) — only this photo is a link; the label below stays plain text.
          2026-12-10: all 3 shop photos unified to 90×90 (this photo's size) with 8px rounded corners like the home photos (Poe's request; .shop-photo-btn in App.css).
          2026-12-10: enlarged to 100×100 at Poe's second request ("この写真だけをもうちょっと大きく"); labels/prices shifted down 4px to keep the gaps, Lemon Cookies row down 4px more (photo top 614 → 618, 5px clear of the Lemon Cake price box). Centre x=125, top 459 kept. */}
      <button
        className="abs gift-grid-photo-btn shop-photo-btn"
        style={{ left: 75, top: 459, width: 100, height: 100 }}
        onClick={() => navigate('lemon-cake-order')}
        aria-label="レモンケーキの購入へ"
      >
        <img className="fit-cover" src={giftItemLemonCakeImg} alt="レモンケーキ" />
      </button>
      {/* White Chocolate Lemon Cake photo → ホワイトチョコ注文ページ (#/white-choc-order, order-page design; was #/white-choc-buy, rewired 2026-12-08) — only this photo is a link; the label below stays plain text.
          2026-12-10: 107×90 → 90×90, left 214 → 218 to stay centred on its label/price (centre x=263).
          2026-12-10: enlarged to 100×100 (Poe's second "もうちょっと大きく"); centre x=263, top 459 kept; label/price down 4px, 11px label gap unchanged.
          2026-12-10: whitespace evened (Poe: "余白も調整して") — right column moved to centre x=268 so the outer margins are both 75px (columns symmetric on page centre 196.5). */}
      <button
        className="abs gift-grid-photo-btn shop-photo-btn"
        style={{ left: 218, top: 459, width: 100, height: 100 }}
        onClick={() => navigate('white-choc-order')}
        aria-label="ホワイトチョコ レモンケーキの購入へ"
      >
        <img className="fit-cover" src={giftItemWhiteChocImg} alt="ホワイトチョコ レモンケーキ" />
      </button>
      {/* Lemon Cookies photo → レモンガレット注文ページ (#/lemon-cookies-order, order-page design; was #/lemon-cookies-buy, rewired 2026-12-08) — only this photo is a link; the label below stays plain text.
          2026-12-10: 106×85 → 90×90, left 77 → 85 to stay centred on its label/price (centre x=130); top 625 → 620 so the taller photo keeps the 6px gap to its label (bottom stays 710).
          2026-12-10: enlarged to 100×100 (Poe's second "もうちょっと大きく"); centre x=129.5 kept, left 81.5 → 79.5, top 614 → 618 (5px clear of the Lemon Cake price box, ends y613); label/price down 8px.
          2026-12-10: whitespace evened (Poe: "余白も調整して") — left column aligned to centre x=125 (same as Lemon Cake), top 618 → 637 so the row gap is 12px below the row-1 prices. */}
      <button
        className="abs gift-grid-photo-btn shop-photo-btn"
        style={{ left: 75, top: 637, width: 100, height: 100 }}
        onClick={() => navigate('lemon-cookies-order')}
        aria-label="レモンガレットの購入へ"
      >
        <img className="fit-cover" src={giftItemLemonCookiesImg} alt="レモンガレット" />
      </button>

      {/* Product labels (plain text — not links)
          2026-12-10: whitespace evened (Poe: "余白も調整して") — photo→label ink gap is now 9px on all three (WC label top 570 → 571, Cookies label top 724 → 749 and centre 129.5 → 125 to align the left column). */}
      <div className="abs gift-grid-label" style={{ left: 125, top: 568 }}>
        <p className="gift-grid-en" style={{ lineHeight: 'normal' }}>Lemon Cake</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>{'(無農薬瀬戸内 '}</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>レモンケーキ)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 268, top: 571 }}>
        <p className="gift-grid-en">White Chocolate</p>
        <p className="gift-grid-en">Lemon Cake</p>
        <p className="gift-grid-jp">{'(ホワイトチョコ '}</p>
        <p className="gift-grid-jp">レモンケーキ（冬季のみ）</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 125, top: 749, width: 97 }}>
        <p className="gift-grid-en">Lemon Cookies</p>
        <p className="gift-grid-jp">(レモンガレット)</p>
        <p className="gift-grid-jp">{'​'}</p>
        <p className="gift-grid-jp">{'​'}</p>
      </div>

      {/* Prices (plain text — not links)
          2026-12-10: whitespace evened — label→price ink gap is now 6px on all three (this also fixes the old Figma-verbatim 4px box overlap between the Lemon Cake label's last line and its price; the price centres are now aligned with their photos/labels: 129 → 125, 263 → 268, 130 → 125). */}
      <p className="abs shop-price centered-x" style={{ left: 125, top: 610 }}>
        1個 ¥330-(税込）
      </p>
      <p className="abs shop-price centered-x" style={{ left: 268, top: 614 }}>
        1個 ¥390-(税込）
      </p>
      <p className="abs shop-price centered-x" style={{ left: 125, top: 772 }}>
        1袋 ¥330-(税込）
      </p>

      {/* ---------- すべて表示 → 商品一覧ページ (#/products, Figma node 292:712)
          2026-12-10: whitespace evened — top 776 → 803 (20px below the Lemon Cookies price). ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 98, top: 803 }}
        onClick={() => navigate('products')}
        aria-label="すべての商品を見る"
      >
        すべて表示
      </button>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10)
          2026-12-10: whitespace evened — top 843 → 870 (29px below 「すべて表示」). ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 870, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec)
          2026-12-10: whitespace evened — top 921 → 948 (27px below back-to-top). ---------- */}
      <SiteFooter top={948} imgLeft={-4} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= All-products page (Figma node 292:712, "iPhone 16 - 5", 393 x 1905) ================= */
/* Built 2026-12-08; reached from the shop page's 「すべて表示」 button
   (route #/products). Structure from the generated code (primary spec):
   header → title 商品一覧 → tabs (plain <p> in Figma, NOT links) →
   おすすめランキング (3 products with rank badges — since 2026-12-10
   styled brown circles with white numbers, uniform; the old Figma
   quirk where the ➁ glyph differed from ①/③ is gone) → divider →
   (quote + 6-product grid) → divider → 瀬戸内の風を感じるレモンケーキ
   (photo + story + 詳しくはこちら button) → back-to-top → shared
   SiteFooter (NOT Figma's old footer with Joox/》). The outside-frame
   "OrganicSetouchi Lemon Cake" node (y=-694) is not rendered, like the
   other pages. All 9 product PHOTOS link to their detail pages (labels
   and prices stay plain text), matching the gift-grid and shop pattern.
   Prices are verbatim from the generated code — the ranking/grid
   duplicates resolve as: Choco Nut Cake 1個 ¥330-(税込）, Florentin
   1袋 ¥320-(税込） (per 袋, unlike the detail page's 4個 capacity);
   Beurre de neige 1袋 ¥250-(税込） (detail page says 内容量：4個).
   White Chocolate's ranking label ends with ONE fullwidth paren
   "レモンケーキ（冬季のみ）" while its grid label ends with a fullwidth
   paren PLUS an ASCII one "レモンケーキ（冬季のみ）)" — kept verbatim
   (both metadata and generated code agree; this differs from the gift
   page, whose hero label has NO closing paren at all). The two
   left-aligned prices
   (Beurre y941, Florentin y1097) have no -translate-x-1/2 in the
   generated code, so they render left-aligned at their Figma x.
   「詳しくはこちら」 is a brown button that goes to the About Us page
   (#/about, wired 2026-12-10 at Poe's request — Figma gives no
   destination; it was a placeholder until then). Fonts are Alice/Inter
   like the other Figma pages (NOT the home page's Noto Serif JP).
   Photos (asset reuse verified by 64x64 grayscale correlation 1.000
   against the Figma downloads, same aspect): ranking photos reuse the
   gift page's gift-item-*.jpg; grid Lemon Cookies reuses
   lemon-cookies-thumb1.jpg; grid White Chocolate reuses
   gift-detail-rec3.jpg; grid Beurre reuses gift-item-beurre.jpg; grid
   Choco Nut reuses choco-nut-thumb1.jpg; grid Florentin reuses
   gift-item-florentin.jpg; the lemon-story photo renders exactly as
   lemon-cake-main.jpg (Figma asset is wider; object-cover centre-crop
   to 239x198 matches it 1.000). The ONE new file is
   products-grid-lemon-cake.jpg (grid Lemon Cake, Figma APC_0094 2) —
   the gift-detail-rec2.jpg lookalike is a tighter square crop of the
   same shot (corr 0.980 at the 106x84 display aspect), so the Figma
   original was saved instead. Logo/menu/cart/double-up are md5-exact
   reuses. */
function ProductsPage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Title ---------- */}
      <p className="abs section-title" style={{ left: 170, top: 83 }}>
        商品一覧
      </p>

      {/* ---------- Tabs (plain text in Figma — not links) ---------- */}
      <p className="abs products-tab" style={{ left: 115, top: 120 }}>
        おすすめランキング
      </p>
      <p className="abs products-tab" style={{ left: 219, top: 120 }}>
        焼き菓子・クッキー
      </p>

      {/* ---------- おすすめランキング ---------- */}
      <p className="abs section-title" style={{ left: 61, top: 153 }}>
        おすすめランキング
      </p>
      <span className="abs products-rank-badge" style={{ left: 57, top: 180 }} aria-label="1位">1</span>
      <span className="abs products-rank-badge" style={{ left: 212.5, top: 180 }} aria-label="2位">2</span>
      <span className="abs products-rank-badge" style={{ left: 65, top: 385 }} aria-label="3位">3</span>

      {/* ① Lemon Cake photo → レモンケーキ注文ページ (#/lemon-cake-order, order-page design; was #/lemon-cake, rewired 2026-12-08) */}
      {/* 2026-12-10: ranking photos enlarged to 110×110 unified (was 90×90 / 107×90 / 106×85) at Poe's request ("この写真も大きくしてください"); 110 so the ② photo (107 wide) is not shrunk — Poe clarified ① must be the same size as ②. Labels/prices shifted to keep the gaps, badges re-centred on the photos' left edges (lefts 67/214/67 → 57/212.5/65, badge ③ down 20px with its photo), everything below the divider down 45px (page height 1905 → 1950). */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 69, top: 210, width: 110, height: 110 }}
        onClick={() => navigate('lemon-cake-order')}
        aria-label="レモンケーキの注文ページへ"
      >
        <img className="fit-cover" src={giftItemLemonCakeImg} alt="レモンケーキ" />
      </button>
      {/* ➁ White Chocolate Lemon Cake photo → ホワイトチョコ注文ページ (#/white-choc-order, order-page design; was #/white-choc, rewired 2026-12-08) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 224.5, top: 210, width: 110, height: 110 }}
        onClick={() => navigate('white-choc-order')}
        aria-label="ホワイトチョコ レモンケーキの注文ページへ"
      >
        <img className="fit-cover" src={giftItemWhiteChocImg} alt="ホワイトチョコ レモンケーキ" />
      </button>
      {/* ③ Lemon Cookies photo → レモンガレット注文ページ (#/lemon-cookies-order, order-page design; was #/lemon-cookies, rewired 2026-12-08) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 76, top: 416, width: 110, height: 110 }}
        onClick={() => navigate('lemon-cookies-order')}
        aria-label="レモンガレットの注文ページへ"
      >
        <img className="fit-cover" src={giftItemLemonCookiesImg} alt="レモンガレット" />
      </button>

      {/* Ranking labels (plain text — not links) */}
      <div className="abs gift-grid-label" style={{ left: 125, top: 329 }}>
        <p className="gift-grid-en" style={{ lineHeight: 'normal' }}>Lemon Cake</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>{'(無農薬瀬戸内 '}</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>レモンケーキ)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 276, top: 336 }}>
        <p className="gift-grid-en">White Chocolate</p>
        <p className="gift-grid-en">Lemon Cake</p>
        <p className="gift-grid-jp">{'(ホワイトチョコ '}</p>
        <p className="gift-grid-jp">レモンケーキ（冬季のみ）</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 130.5, top: 535, width: 97 }}>
        <p className="gift-grid-en">Lemon Cookies</p>
        <p className="gift-grid-jp">(レモンガレット)</p>
        <p className="gift-grid-jp">{'​'}</p>
      </div>

      {/* Ranking prices (plain text — not links) */}
      <p className="abs shop-price centered-x" style={{ left: 131, top: 371 }}>
        1個 ¥330-(税込）
      </p>
      <p className="abs shop-price centered-x" style={{ left: 276, top: 381 }}>
        1個 ¥390-(税込）
      </p>
      <p className="abs shop-price centered-x" style={{ left: 131, top: 558 }}>
        1袋 ¥330-(税込）
      </p>

      {/* ---------- Divider ---------- */}
      <img className="abs divider" style={{ left: 53, top: 586, width: 280 }} src={dividerImg} alt="" />

      {/* ---------- 焼き菓子・クッキー ---------- */}
      <p className="abs section-title" style={{ left: 53, top: 602 }}>
        焼き菓子・クッキー
      </p>
      <p className="abs section-title centered-x" style={{ left: 195, top: 643, lineHeight: '30px' }}>
        “愛を込め手作りの味”
      </p>

      {/* Grid row 1: Lemon Cookies photo → レモンガレット詳細ページ */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 78, top: 687, width: 106, height: 84 }}
        onClick={() => navigate('lemon-cookies')}
        aria-label="レモンガレットの詳細へ"
      >
        <img className="fit-cover" src={lemonCookiesThumb1Img} alt="レモンガレット" />
      </button>
      {/* Grid row 1: Lemon Cake photo → レモンケーキ詳細ページ */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 229, top: 684, width: 106, height: 84 }}
        onClick={() => navigate('lemon-cake')}
        aria-label="レモンケーキの詳細へ"
      >
        <img className="fit-cover" src={productsGridLemonCakeImg} alt="レモンケーキ" />
      </button>
      {/* Grid row 2: White Chocolate Lemon Cake photo → ホワイトチョコ詳細ページ
          (106x84, unified with the other grid photos 2026-12-10 — was 112x77) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 73, top: 855, width: 106, height: 84 }}
        onClick={() => navigate('white-choc')}
        aria-label="ホワイトチョコ レモンケーキの詳細へ"
      >
        <img className="fit-cover" src={giftDetailRec3Img} alt="ホワイトチョコ レモンケーキ" />
      </button>
      {/* Grid row 2: Beurre de neige photo → ブールドネージュ詳細ページ
          (106x84, unified with the other grid photos 2026-12-10 — was 112x77) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 229, top: 855, width: 106, height: 84 }}
        onClick={() => navigate('beurre')}
        aria-label="ブールドネージュの詳細へ"
      >
        <img className="fit-cover" src={giftItemBeurreImg} alt="ブールドネージュ" />
      </button>
      {/* Grid row 3: Choco Nut Cake photo → チョコナッツケーキ詳細ページ
          (106x84, unified with the other grid photos 2026-12-10 — was 106x78) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 78, top: 1022, width: 106, height: 84 }}
        onClick={() => navigate('choco-nut')}
        aria-label="チョコナッツケーキの詳細へ"
      >
        <img className="fit-cover" src={chocoNutThumb1Img} alt="チョコナッツケーキ" />
      </button>
      {/* Grid row 3: Florentin photo → フロランタン詳細ページ
          (106x84, unified with the other grid photos 2026-12-10 — was 104x83) */}
      <button
        className="abs gift-grid-photo-btn"
        style={{ left: 228, top: 1018, width: 106, height: 84 }}
        onClick={() => navigate('florentin')}
        aria-label="フロランタンの詳細へ"
      >
        <img className="fit-cover" src={giftItemFlorentinImg} alt="フロランタン" />
      </button>

      {/* Grid labels (plain text — not links) */}
      <div className="abs gift-grid-label" style={{ left: 131.5, top: 782, width: 65 }}>
        <p className="gift-grid-en">Lemon Cookies</p>
        <p className="gift-grid-jp">(レモンガレット)</p>
        <p className="gift-grid-jp">{'​'}</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 270, top: 785 }}>
        <p className="gift-grid-en" style={{ lineHeight: 'normal' }}>Lemon Cake</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>{'(無農薬瀬戸内 '}</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>レモンケーキ)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 133, top: 951 }}>
        <p className="gift-grid-en">White Chocolate</p>
        <p className="gift-grid-en">Lemon Cake</p>
        <p className="gift-grid-jp">{'(ホワイトチョコ '}</p>
        <p className="gift-grid-jp">レモンケーキ（冬季のみ）)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 295, top: 947 }}>
        <p className="gift-grid-en" style={{ lineHeight: '15px' }}>Beurre de neige</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>(ブールドネージュ)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 128.5, top: 1114 }}>
        <p className="gift-grid-en" style={{ lineHeight: 'normal' }}>Choco Nut Cake</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>(チョコナッツケーキ)</p>
      </div>
      <div className="abs gift-grid-label" style={{ left: 269.5, top: 1116 }}>
        <p className="gift-grid-en" style={{ lineHeight: 'normal' }}>Florentin</p>
        <p className="gift-grid-jp" style={{ lineHeight: 'normal' }}>(フロランタン)</p>
      </div>

      {/* Grid prices (plain text — not links; Beurre and Florentin are
          left-aligned in the generated code, the rest centred) */}
      <p className="abs shop-price" style={{ left: 102, top: 815 }}>
        1袋 ¥330-(税込）
      </p>
      <p className="abs shop-price centered-x" style={{ left: 270, top: 819 }}>
        1個 ¥330-(税込）
      </p>
      <p className="abs shop-price centered-x" style={{ left: 134, top: 994 }}>
        1個 ¥390-(税込）
      </p>
      <p className="abs shop-price" style={{ left: 256, top: 986 }}>
        1袋 ¥250-(税込）
      </p>
      <p className="abs shop-price centered-x" style={{ left: 132, top: 1140 }}>
        1個 ¥330-(税込）
      </p>
      <p className="abs shop-price" style={{ left: 240, top: 1142 }}>
        1袋 ¥320-(税込）
      </p>

      {/* ---------- Divider ---------- */}
      <img className="abs divider" style={{ left: 52, top: 1183, width: 280 }} src={dividerImg} alt="" />

      {/* ---------- 瀬戸内の風を感じるレモンケーキ ---------- */}
      <p className="abs section-title" style={{ left: 56, top: 1201 }}>
        瀬戸内の風を感じるレモンケーキ
      </p>
      <img
        className="abs fit-cover"
        style={{ left: 78, top: 1240, width: 239, height: 198, borderRadius: 8 }}
        src={lemonCakeMainImg}
        alt="レモンケーキ"
      />
      <div className="abs products-story" style={{ left: 56, top: 1457, width: 278 }}>
        <p>
          <span style={{ lineHeight: 'normal' }}>{'　　　'}</span>
          <span>瀬戸内の太陽と海風に育まれた、大三島のレモンを使用しています。大山祇神社が鎮座するパワースポットの島で育つレモンは、どこか力強く、清々しい香りが特徴。愛媛出身の私が心から誇れる、この瀬戸内の恵みをお菓子に込めてお届けします．</span>
        </p>
      </div>

      {/* ---------- 詳しくはこちら → About Us ページ (#/about, wired 2026-12-10 at Poe's request) ---------- */}
      <button
        className="abs brown-btn"
        style={{ left: 88, top: 1538 }}
        onClick={() => navigate('about')}
        aria-label="詳しくはこちら"
        title="詳しくはこちら"
      >
        詳しくはこちら
      </button>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 1598, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec, with the wave-overlap fix) ---------- */}
      <SiteFooter top={1650} imgLeft={-3} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Access page (Figma node 292:759 "iPhone 16 - 6", 393 x 1552) ================= */
/* Per-page header exactly as Figma shows (no header unification — that
   decision is still pending Poe's answer): logo image 29 (70x32 at
   17,17) → home top, Menu (303,19) → shared menu overlay, Shopping
   Cart (349,19) → placeholder (header cart icons are placeholders
   everywhere). Hero band Rectangle 2 (0,64, 393x100) aerial coastal
   photo with white bold 「愛知県の地方」. 店舗情報 block (48,220,
   299x74, Inter Medium 8px, leading 15px, justified) is Figma's
   wording verbatim, including the full-width ４ in 〒４22‐0856 and
   the wide spaces — EXCEPT the Instagram URL is a real link (same as
   the home access section) and the email is a mailto link; Figma
   shows both as plain text. 電車 line keeps Figma's wide spaces
   (whitespace-pre). Rectangle 11 storefront photo is the home page's
   map.jpg (pixel correlation 0.9996 vs this node's a0ff9.png).
   image 13 illustrated map is reproduced as Figma's overflow-hidden
   window (img at left -58.64%, width 158.64%) — the visible crop,
   NOT the full uncropped image. Google Map title is Alice 16px;
   image 79 is the Google Maps screenshot. Outside-frame node
   "OrganicSetouchi Lemon Cake" (y=-1047) is not rendered. Figma's
   old footer (image 76, Joox, 》 links, "Copyright © .3&1") is not
   used — shared SiteFooter at top 1247. Background cream #f5e9d3.
   No existing link was rewired to #/access (home access 「詳しく
   見る」, menu アクセス, footer アクセス still scroll to the home
   access section); the page is reachable by direct URL #/access. */
function AccessPage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- Hero band (aerial coastal photo + 愛知県の地方) ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 0, top: 64, width: 393, height: 100 }}
        src={accessHeroImg}
        alt=""
      />
      <p className="abs access-hero-text" style={{ left: 17, top: 78 }}>
        愛知県の地方
      </p>

      {/* ---------- 店舗情報 ---------- */}
      <p className="abs access-heading" style={{ left: 48, top: 182 }}>
        店舗情報
      </p>
      <div className="abs access-info" style={{ left: 48, top: 220, width: 299, height: 74 }}>
        <p>{'所在地\u3000\u3000\u3000\u3000\u3000〒４22‐0856\u3000愛知県豊川市宿町水入48番地'}</p>
        <p>
          {'メール                    '}
          <a href="mailto:yakigashi3and1@gmail.com">yakigashi3and1@gmail.com</a>
          {'   '}
        </p>
        <p>
          {'Instagram  \u3000\u3000\u3000'}
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            https://www.instagram.com/3and1_yakigashi/
          </a>
        </p>
        <p>​</p>
        <p>{'　'}</p>
      </div>

      {/* ---------- アクセス ---------- */}
      <p className="abs access-heading" style={{ left: 48, top: 313 }}>
        アクセス
      </p>
      <p className="abs access-train" style={{ left: 80, top: 353 }}>
        {'電車\u3000\u3000\u3000\u3000\u3000名鉄の伊奈駅から徒歩15分'}
      </p>

      {/* ---------- Storefront photo (home map.jpg reuse) ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 65, top: 392, width: 256, height: 253 }}
        src={mapImg}
        alt="店舗の外観"
      />

      {/* ---------- Illustrated map (Figma overflow-hidden window crop) ---------- */}
      <div
        className="abs access-map-window"
        style={{ left: 0, top: 685, width: 370, height: 186 }}
      >
        <img src={accessMapImg} alt="周辺地図" />
      </div>

      {/* ---------- Google Map ---------- */}
      <p className="abs access-map-title" style={{ left: 48, top: 912, width: 84, height: 32 }}>
        Google Map
      </p>
      {/* ---------- Google Map (Poe's photo, 2026-12-08: replaces the Figma
           map screenshot access-google-map.jpg, which stays on disk unused.
           The photo is Poe's Google Maps screenshot, cropped 690x463 from
           y100 (the in-image 「マップで開く」 button at the top is cropped
           out; the red pin stays centred at 50%/46%). Tapping the photo
           opens Google Maps in a new tab at the shop's address. ---------- */}
      <a
        className="abs"
        style={{ left: 55, top: 968, width: 283, height: 190 }}
        href="https://www.google.com/maps/search/?api=1&query=%E6%84%9B%E7%9F%A5%E7%9C%8C%E8%B1%8A%E5%B7%9D%E5%B8%82%E5%AE%BF%E7%94%BA%E6%B0%B4%E5%85%A548%E7%95%AA%E5%9C%B0"
        target="_blank"
        rel="noreferrer"
        aria-label="Google Mapで開く"
      >
        <img
          className="fit-cover"
          style={{ width: 283, height: 190 }}
          src={accessMapPhotoImg}
          alt="Google Map"
        />
      </a>

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 1189, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — Poe's photo spec) ---------- */}
      <SiteFooter top={1247} imgLeft={0} centerX={196.5} navigate={navigate} />
    </>
  )
}

/* ================= Shopping Guide page (Figma node 292:848, "iPhone 16 - 27", 393 x 1042) ================= */
/* Built 2026-12-08 — Poe sent the Figma link and asked for the footer
   買い物ガイド link to jump to it, with the footer matching the other
   pages (shared SiteFooter at top 737). Generated code wins over
   metadata; the screenshot decides text the codegen truncates.
   - Shared SiteHeader (fixed, all pages) is rendered by App — Figma's
     per-page header positions (logo 25,31 / menu 298,31 / cart 342,31)
     are NOT used.
   - Headings 「お支払いについて」「送料について」: generated code and
     metadata literally say 「お支払いについ」 (missing て) but the
     screenshot shows 「お支払いについて」 — rendered as the screenshot
     shows. Both headings are Alex Brush 16px/40px in codegen; Alex
     Brush is NOT loaded (it has no Japanese glyphs anyway — same policy
     as the other pages), so they render in Noto Serif JP 700 (loaded),
     the closest loaded font to the screenshot's script-like headings.
     The 送料 line (Alex Brush 10px/40px in codegen) also renders in
     Noto Serif JP (600). white-space: nowrap keeps each heading on one
     line (the 122px box is narrower than the 8-char heading at 16px).
   - Intro line keeps Figma's typo 「ご利用いただます」 (missing け)
     verbatim, and the Shopify line keeps its full-width space before
     を (d払い　を).
   - Bullet list (39,206, 317 wide): real <ul><li> list-disc markers
     (as in Figma's generated code and the buy pages' accordions).
     Headings bold 11px/30px; body regular 10px/20px. Structure mirrors
     the buy pages: each <ul> holds only its heading <li>, and the body
     is a separate <p> — Figma's item 1 body is also a separate <p>
     (with its 6 leading 8px spaces kept verbatim). Items 2/3 bodies
     are <p> with padding-left 18px: measured from the screenshot,
     heading ink starts at x≈46 (bullet • at x≈39-44, ul padding-left
     7px) while the bodies inside Figma's <li>s start at x≈57 — the
     18px pad (39+18=57) reproduces that. Item 1's body starts at the
     block edge (x≈39.6 in the screenshot) with its first line pushed
     to x≈53 by the 6 leading spaces. The bodies use white-space:
     pre-wrap (as in Figma's codegen) so those leading spaces are
     preserved — white-space: normal would collapse and strip them at
     the line start. The 6 spaces are part of the body text at the same
     10px size (NOT a smaller 8px span as in Figma's codegen: an 8px
     inline span on the line makes Chrome lay that line box out 21px
     tall instead of 20px, so the body measured 61px instead of 60px
     and the block bottom touched the divider at 497). 「代  引き手数料」
     keeps its two spaces verbatim, as does the second paragraph's two
     leading spaces.
     Natural flow ends the block at y≈496, 1px above the divider at
     497 — same as the screenshot (last body ink 477-484, divider 496).
   - Divider Line 8 (54,497, 280 wide) is a 1px black CSS border-top
     (Figma's 19aff.svg is a black 1px line — identical).
   - 「送料はお客様のご負担とさせていただきます．」 keeps the
     full-width ． verbatim.
   - image 27 (47,592, 306x66) is the shipping-fee table IMAGE
     (shipping-table.jpg, 929x200 download, fully opaque so saved as
     JPG) — the table is NOT retyped as text.
   - Back-to-top: unified 2026-12-10 to Poe's photo (Double Up + 「トップ」, Noto Serif JP 13px 600) — was Double Up (181,683) + 「トップページ」 (173,708) in Figma.
   - Figma's old footer (image 75, Joox, 》 links, "Copyright © .3&1")
     is not used — shared SiteFooter at top 737. Outside-frame node
     "OrganicSetouchi Lemon Cake" (y=-1557) is not rendered. Background
     cream #f5e9d3. */
function ShoppingGuidePage({ navigate, goHome, setMenuOpen }) {
  return (
    <>
      {/* ---------- お支払いについて ---------- */}
      <p className="abs guide-heading" style={{ left: 51, top: 87 }}>
        お支払いについて
      </p>
      <p className="abs guide-intro" style={{ left: 51, top: 130, width: 295 }}>
        {'「クレジットカード決済」 「代金引換」 がご利用いただます。'}
      </p>
      <p className="abs guide-intro-2" style={{ left: 47, top: 152, width: 296 }}>
        {'Shopifyペイメントによるクレジットカード払い、Pay Pay、代金引換、NP後払い、au PAY、d払い\u3000をご利用いただけます。'}
      </p>

      {/* ---------- Bullet list ---------- */}
      <div className="abs guide-bullets" style={{ left: 39, top: 206, width: 317 }}>
        <ul className="guide-list">
          <li>
            <span className="guide-bullet-head">クレジットカード払いについて </span>
          </li>
        </ul>
        <p className="guide-bullet-body">
          {'      VISA、Master、AMEX、JCBの各種クレジットカードに対応しております。お支払い回数は、一括払いのみ承っています。かならずご依頼主様名義のカードをご使用ください。'}
        </p>
        <ul className="guide-list">
          <li>
            <span className="guide-bullet-head">Pay Pay、au PAY、d払いについて</span>
          </li>
        </ul>
        <p className="guide-bullet-body guide-bullet-body-ind">
          お支払い時に各お支払いページへ遷移いたします。
        </p>
        <ul className="guide-list">
          <li>
            <span className="guide-bullet-head">代金引換について</span>
          </li>
        </ul>
        <p className="guide-bullet-body guide-bullet-body-ind">
          {'「代金引換」をご選択の場合、画面に表示されている「合計代金」とは別に、「代引き手数料」として330円（税込）がかかります。合計金額に代  引き手数料を加算した金額を配達員にお支払いください。'}
          <br />
          {'  代金引換は、配送1回につき、代引き手数料330円含む30万円以上（税込）のご注文はご利用いただけません。'}
        </p>
      </div>

      {/* ---------- Divider ---------- */}
      <div className="abs guide-divider" style={{ left: 54, top: 497, width: 280 }} />

      {/* ---------- 送料について ---------- */}
      <p className="abs guide-heading" style={{ left: 47, top: 515 }}>
        送料について
      </p>
      <p className="abs guide-ship-line" style={{ left: 66, top: 543 }}>
        送料はお客様のご負担とさせていただきます．
      </p>

      {/* ---------- Shipping-fee table (image, not text) ---------- */}
      <img
        className="abs fit-cover"
        style={{ left: 47, top: 592, width: 306, height: 66 }}
        src={shippingTableImg}
        alt="送料一覧：北海道内 770円（税込）、東日本 1,100円（税込）、西日本 1,650円（税込）"
      />

      {/* ---------- Back to top (Poe's photo: Double Up + 「トップ」, unified 2026-12-10) ---------- */}
      <button
        className="abs to-top"
        style={{ left: 168, top: 683, width: 57, height: 51 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="トップへ戻る"
      >
        <img src={doubleUpImg} alt="" />
        <span>トップ</span>
      </button>

      {/* ---------- Footer (shared SiteFooter — same as the other pages) ---------- */}
      <SiteFooter top={737} imgLeft={0} centerX={196.5} navigate={navigate} />
    </>
  )
}
