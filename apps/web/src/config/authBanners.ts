import type { AuthBannerProps, BannerCrop } from '../components/organisms/AuthBanner'

type AuthBannerConfig = Pick<AuthBannerProps, 'desktop' | 'tablet' | 'mobile'>

/** Each crop has three files in `public/`: `<name>.webp`, `<name>@1.5x.webp` and `<name>@2x.webp`. */
function crop(name: string, width: number, height: number): BannerCrop {
  const src = `/${name}.webp`
  return { src, srcSet: `${src} 1x, /${name}@1.5x.webp 1.5x, /${name}@2x.webp 2x`, width, height }
}

export const loginBanner: AuthBannerConfig = {
  desktop: crop('banner-login', 407, 628),
  tablet: crop('banner-login-tablet', 480, 415),
  mobile: crop('banner-login-mobile', 296, 360),
}

export const signupBanner: AuthBannerConfig = {
  desktop: crop('banner-signup', 407, 675),
  tablet: crop('banner-signup-tablet', 480, 415),
  mobile: crop('banner-signup-mobile', 296, 360),
}
