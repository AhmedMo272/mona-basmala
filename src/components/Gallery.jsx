import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";
import img4 from "../assets/images/img4.jpg";

const images = [img1, img2, img3, img4, img2, img3, img4];

export default function Gallery() {
  const visibleCount = 3;
  const maxIndex = Math.max(0, images.length - visibleCount);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (maxIndex === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((current) => (current < maxIndex ? current + 1 : 0));
    }, 3000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  const translateX = useMemo(
    () => `translateX(-${(activeIndex * 100) / visibleCount}%)`,
    [activeIndex, visibleCount],
  );

  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold mb-10">Transformation Gallery</h2>

      <div className="relative overflow-hidden px-10">
        <div
          className="flex gap-4 transition-transform duration-700"
          style={{ transform: translateX }}
        >
          {images.map((img, i) => (
            <motion.img
              key={i}
              src={img}
              className="min-w-[calc(100%/3)] rounded-2xl object-cover h-[320px]"
              whileHover={{ scale: 1.03 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
