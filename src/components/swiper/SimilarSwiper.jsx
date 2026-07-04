import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./SimilarSwiper.css";

import NewsCard from "../newscard/NewsCard";

/**
 * Слайдер похожих новостей.
 * @param {Object} props - Свойства компонента.
 * @param {Array} [props.items=[]] - Массив объектов статей для отображения в слайдере.
 * @returns {React.ReactNode} Слайдер или сообщение об отсутствии похожих новостей.
 */
export default function SimilarSwiper({ items = [] }) {
  if (!items || items.length === 0) {
    return (
      <div className="card empty">
        <p>No similar news</p>
      </div>
    );
  }

  return (
    <div className="slider">
      <Swiper
        modules={[Pagination, Navigation]}
        spaceBetween={18}
        slidesPerView={1}
        pagination={{ clickable: true }}
        navigation
        breakpoints={{
          550: { slidesPerView: 2 },
          850: { slidesPerView: 3 },
        }}
      >
        {items.map((a) => (
          <SwiperSlide key={a.id}>
            <div style={{ height: "100%" }}>
              <NewsCard article={a} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
