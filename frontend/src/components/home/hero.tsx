import SvgChevronLeftIcon from '../icons/chevron-left-icon';
import SvgDeliveryIcon from '../icons/delivery-icon';
import SvgDiscountIcon from '../icons/discount-icon';
import SvgPaymentIcon from '../icons/payment-icon';
import SvgSearchIcon from '../icons/search-icon';
import SvgWarrantyIcon from '../icons/warranty-icon';
import Input from '../ui/input';
import LinkButton from '../ui/link-button';
import HeroIllustration from './hero-illustration';
export default function Hero() {
  return (
    <section className="grid grid-cols-1 gap-8 items-center lg:grid-cols-2">
      <div className="flex flex-col items-start gap-6 text-right ">
        <span className="rounded-full border border-soft-border bg-soft text-link px-3 py-1 text-label flex flex-nowrap gap-2 items-center">
          <SvgDiscountIcon className="w-[16px] h-[16px] stroke-emerald-700"></SvgDiscountIcon>
          جشنواره پاییزه لوازم خانگی
        </span>
        <form action="/products" method="get" className="w-full lg:hidden">
          <SvgSearchIcon className=""></SvgSearchIcon>
          <Input
            label="جست‌وجوی کالا"
            id="hero-search"
            name="q"
            hideLabel={true}
            placeholder="جستجوی یخچال، لباسشویی"
          ></Input>
        </form>
        <h1 className="text-[32px] lg:text-[58px] font-extrabold leading-[1.4] text-text">
          <span className="block">لوازم خانگی مطمئن</span>
          <span className="block">برای خانه ای </span>
          <span className="block">
            <span className="hero-emphasis">گرم‌تر</span>
          </span>
        </h1>
        <p className="text-text-2 text-body-sm lg:text-body-lg">
          یخچال، ماشین لباسشویی، جاروبرقی و صدها کالای اصل با گارانتی معتبر و ارسال سریع تا درِ
          خانه‌ات
        </p>
        <div className="flex flex-wrap gap-3 ">
          <LinkButton
            href="/products"
            variant="primary"
            className="w-[221.5px] h-[56px] text-nowrap p-28"
          >
            مشاهده محصولات
            <SvgChevronLeftIcon></SvgChevronLeftIcon>
          </LinkButton>
          <a
            href="#special-offers"
            className="w-[171.5px] h-[56px] inline-flex items-center justify-center gap-2 min-h-12 px-4 py-2 rounded-md
      text-button border transition-colors duration-150
      focus-visible:outline-2 focus-visible:outline-offset-2
      focus-visible:outline-link
      bg-transparent text-text border-border-strong hover:bg-raised active:bg-overlay
      "
          >
            پیشنهاد های ویژه
          </a>
        </div>
        <ul className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <li className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-soft text-text">
              <SvgWarrantyIcon></SvgWarrantyIcon>
            </div>
            <div>
              <span className="block text-sm font-medium text-text">ضمانت اصالت</span>
              <span className="block text-xs text-muted">گارانتی معتبر</span>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-soft text-text">
              <SvgDeliveryIcon></SvgDeliveryIcon>
            </div>
            <div>
              <span className="block text-sm font-medium text-text">ارسال سریع</span>
              <span className="block text-xs text-muted">تهران ۲۴ ساعته </span>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-soft text-text">
              <SvgPaymentIcon></SvgPaymentIcon>
            </div>
            <div>
              <span className="block text-sm font-medium text-text">پراخت اقساطی</span>
              <span className="block text-xs text-muted">بدون ضامن </span>
            </div>
          </li>
        </ul>
      </div>
      <div className="relative mx-auto w-full max-w-[560px]">
        <HeroIllustration></HeroIllustration>
        <div
          className="hero-glow pointer-events-none absolute inset-0 sm:-inset-6"
          aria-hidden="true"
        ></div>
        <div
          className="absolute right-2 top-4 z-20 grid h-24 w-24 place-items-center 
        rounded-full bg-accent/80 border border-accent text-on-accent text-center shadow-xl sm:right-0 sm:h-28 sm:w-28"
        >
          <span className="block text-xs">تا </span>
          <span className="block text-3xl font-extrabold">۲۰٪</span>
          <span className="block text-xs font-bold">تخفیف</span>
        </div>
        <div className="glass glass-strong absolute bottom-6 left-0 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-4">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-soft text-text">
            <SvgWarrantyIcon></SvgWarrantyIcon>
          </div>
          <div>
            <span className="block text-sm font-medium text-text">ضمانت اصالت کالا</span>
            <span className="block text-xs text-muted">گارانتی معتبر</span>
          </div>
        </div>
      </div>
    </section>
  );
}
