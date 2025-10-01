"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import {
  ActivePaginationIcon,
  InactivePaginationIcon,
  LoginSlideOne,
} from "../ui/icons";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css/pagination";

export const AuthenticationTabs = () => {
  const [value, setValue] = useState<number>(0);

  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        onSlideChange={(swiper) => {
          setValue(swiper.activeIndex);
        }}
        slidesPerView={1}
      >
        <SwiperSlide className="flex justify-center">
          <LoginSlideOne className="mx-auto" />
        </SwiperSlide>
        <SwiperSlide>
          <LoginSlideOne className="mx-auto" />
        </SwiperSlide>
        <SwiperSlide>
          <LoginSlideOne className="mx-auto" />
        </SwiperSlide>
      </Swiper>
      <div className="mt-16 mx-auto max-w-xl justify-center text-center font-normal">
        <h1 className="text-xl ">Information analytics</h1>
        <p className="mt-2 text-md text-text-sub-text">
          Considering all possibilities and combining the best in order to make
          the best decision from the broadest social, financial, and
          international perspectives, in order to maintain stability.
        </p>
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {[0, 1, 2].map((i) =>
          i === value ? <ActivePaginationIcon /> : <InactivePaginationIcon />
        )}
      </div>
    </div>
  );
};
