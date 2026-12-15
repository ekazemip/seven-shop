'use client';
import type { HomeBanner } from '@/types/home';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import SvgChevronRightIcon from '../icons/chevron-right-icon';
import SvgChevronLeftIcon from '../icons/chevron-left-icon';

export default function HomeBanners({ banners }: { banners: HomeBanner[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  function goToSlide(sliderNum: number) {
    if (sliderRef.current == null) {
      return;
    }
    const slide = sliderRef.current.children[sliderNum];
    if (slide) {
      slide.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
      setCurrentSlide(sliderNum);
    }
  }
  function syncCurrentSlide() {
    const slider = sliderRef.current;
    if (!slider) return;

    const sliderRect = slider.getBoundingClientRect();
    const sliderCenter = sliderRect.left + sliderRect.width / 2;

    let closestDistance = Infinity;
    let closestIndex = 0;

    Array.from(slider.children).forEach((slide, index) => {
      const rect = slide.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const distance = Math.abs(slideCenter - sliderCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCurrentSlide(closestIndex);
  }
  return (
    <div className="flex items-center justify-between ">
      {banners.length > 1 ? (
        <button
          type="button"
          aria-label="بنر قبلی"
          onClick={() => goToSlide((currentSlide - 1 + banners.length) % banners.length)}
        >
          <SvgChevronRightIcon></SvgChevronRightIcon>
        </button>
      ) : null}

      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto min-w-0 flex-1 [scrollbar-width:none]"
        ref={sliderRef}
        onScroll={syncCurrentSlide}
        onPointerDown={(event) => {
          if (event.pointerType !== 'mouse' || event.button !== 0) return;
          didDragRef.current = false;
          dragStartX.current = event.clientX;
        }}
        onClickCapture={(event) => {
          if (!didDragRef.current) return;
          didDragRef.current = false;
          event.preventDefault();
        }}
        onPointerUp={(event) => {
          const startX = dragStartX.current;
          dragStartX.current = null;

          if (event.pointerType !== 'mouse' || startX === null) return;

          const distance = event.clientX - startX;
          if (Math.abs(distance) < 40) return;

          console.log(distance > 0 ? 'بنر بعدی' : 'بنر قبلی', distance);
          if (banners.length < 2) return;
          const step = distance > 0 ? 1 : -1;
          didDragRef.current = true;
          goToSlide((currentSlide + step + banners.length) % banners.length);
        }}
      >
        {banners.length > 0
          ? banners.map((banner) => {
              return (
                <div
                  className="relative flex w-full items-center
                  overflow-hidden rounded-3xl bg-surface
                  shrink-0 snap-center aspect-[10/3]"
                  key={banner.id}
                >
                  {banner.link ? (
                    <Link className="absolute inset-0" href={banner.link} draggable={false}>
                      <Image
                        className="object-cover "
                        src={banner.image}
                        alt={banner.title}
                        fill
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        draggable={false}
                      ></Image>
                    </Link>
                  ) : (
                    <Image
                      className="object-cover "
                      src={banner.image}
                      alt={banner.title}
                      fill
                      sizes="(max-width: 1200px) 100vw, 1200px"
                      draggable={false}
                    ></Image>
                  )}
                </div>
              );
            })
          : null}
      </div>
      {banners.length > 1 ? (
        <button
          type="button"
          aria-label="بنر بعدی"
          onClick={() => goToSlide((currentSlide + 1) % banners.length)}
        >
          <SvgChevronLeftIcon></SvgChevronLeftIcon>
        </button>
      ) : null}
    </div>
  );
}
