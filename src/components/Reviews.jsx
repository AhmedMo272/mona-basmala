import { useEffect, useMemo, useState } from "react";

const reviews = [
  {
    name: "سارة السيد",
    role: "عميلة منتظمة",
    text: "بجد المكان جميل جدًا والناس لطيفة من أول ما دخلت. شعري بقى ناعم ولامع ومفيش أي تعقيد في المعاملة، وأنا فعلاً هأرجع تاني.",
  },
  {
    name: "منى عبد العزيز",
    role: "عميلة منذ 2022",
    text: "أنا بحب الجو ده جدًا، كل حاجة مرتبة والنتيجة فوق المتوقع. حسيت إنّي اتفرجت على نفسي من التوتر بعد الجلسة، وده بجد مهم جدًا.",
  },
  {
    name: "هند محمد",
    role: "عروسة",
    text: "جيت ليهم قبل فرحي ومكنتش متوقعة النتيجة دي. شعري بقى جميل طول اليوم ومشيت مرتاحة جدًا، وده اللي بيميزهم فعلاً.",
  },
  {
    name: "رانيا إبراهيم",
    role: " عميلة جديدة",
    text: "المكان مش بس جميل، لكن المعاملة بجد بتفرق. كل جلسة عندهم بتخليني أحس إنّي في حاجة خاصة بيّ، والنتيجة دائمًا مبهرة.",
  },
  {
    name: "مريم فتحي",
    role: "عميلة جديدة",
    text: "كنت عايزة حاجة مريحة ومميزة، وفعلاً لقيت ده عندهم. الخدمة ممتازة والنتيجة تخليني أرتاح وتبقى فخورة بشكلي.",
  },
];

export default function Reviews() {
  const [visibleCount, setVisibleCount] = useState(3);
  const maxIndex = Math.max(0, reviews.length - visibleCount);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    if (activeIndex > maxIndex) {
      setActiveIndex(maxIndex);
    }
  }, [maxIndex, activeIndex]);

  useEffect(() => {
    if (maxIndex === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current < maxIndex ? current + 1 : 0));
    }, 3500);
    return () => clearInterval(interval);
  }, [maxIndex]);

  const translateX = useMemo(
    () => `translateX(-${(activeIndex * 100) / visibleCount}%)`,
    [activeIndex, visibleCount],
  );

  return (
    <section className="py-20 bg-[#fef7ff]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 text-center lg:text-left">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#b30069] mb-3">
              Loved by Thousands
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold">
              Hear from our lovely community
            </h2>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto lg:mx-0">
              Read real experiences from our clients in their own words.
            </p>
          </div>
          {reviews.length > visibleCount && (
            <div className="flex items-center justify-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((index) => Math.max(0, index - 1))
                }
                className="h-12 w-12 rounded-full bg-white shadow-md text-[#b30069] hover:bg-[#fde7f3] transition"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((index) => Math.min(maxIndex, index + 1))
                }
                className="h-12 w-12 rounded-full bg-[#b30069] text-white shadow-md hover:bg-[#e00085] transition"
              >
                ›
              </button>
            </div>
          )}
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-700"
            style={{ transform: translateX }}
          >
            {reviews.map((review, idx) => (
              <article
                key={idx}
                className="min-w-full md:min-w-[calc(100%/2)] lg:min-w-[calc(100%/3)] bg-white p-8 rounded-[40px] shadow-[0_20px_40px_rgba(90,63,73,0.08)] text-left"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-6">
                  <div>
                    <div className="flex gap-1 text-[#e040a0] mb-2">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <span key={starIndex}>★</span>
                      ))}
                    </div>
                    <p className="text-xl font-semibold leading-relaxed">
                      “{review.text}”
                    </p>
                  </div>
                  <div className="text-5xl text-slate-200">“</div>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-[#fde7f3] grid place-items-center text-[#b30069] font-bold">
                    {review.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm text-slate-500">{review.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
