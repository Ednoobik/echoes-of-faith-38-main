import { motion } from "framer-motion";
import { useState } from "react";

interface TimelineEvent {
  period: string;
  title: string;
  summary: string;
  details: string;
  stats?: string;
}

const events: TimelineEvent[] = [
  {
    period: "1917–1929",
    title: "Декрет об отделении церкви",
    summary: "Первые конфискации земель и церковного имущества",
    details:
      "После прихода к власти большевиков в 1917 году был принят Декрет об отделении церкви от государства и школы от церкви (1918). Началась масштабная кампания по национализации церковных земель, конфискации ценностей и закрытию монастырей. Духовенство было лишено избирательных прав и подвергалось репрессиям.",
  },
  {
    period: "1930-е",
    title: "Пик репрессий и Большой террор",
    summary: "Массовое уничтожение храмов и преследование духовенства",
    details:
      "В 1930-е годы антирелигиозная кампания достигла наибольшей интенсивности. Созданный «Союз воинствующих безбожников» координировал борьбу с религией. В ходе Большого террора 1937–1938 гг. десятки тысяч священнослужителей были арестованы и расстреляны.",
    stats: "Сокращение храмов на 82% · 55 000 осуждённых священников",
  },
  {
    period: "1941–1943",
    title: "Военный поворот",
    summary: "Встреча Сталина с иерархами и восстановление Патриаршества",
    details:
      "Начало Великой Отечественной войны кардинально изменило отношение власти к церкви. Сталин осознал мобилизующую роль религии. В сентябре 1943 года состоялась историческая встреча Сталина с тремя митрополитами, после которой было восстановлено Патриаршество и избран Патриарх Сергий.",
  },
];

const TimelineSection = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="timeline" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.4em] uppercase text-accent font-sans mb-4 text-center"
        >
          Хронология
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-3xl md:text-4xl text-center mb-20"
        >
          Ключевые периоды
        </motion.h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {events.map((event, i) => {
            const isExpanded = expandedIndex === i;
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={event.period}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className={`relative mb-16 last:mb-0 md:flex ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 top-2 w-2.5 h-2.5 rounded-full bg-accent border-2 border-background -translate-x-1 md:-translate-x-[5px] z-10" />

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${
                    isEven ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                >
                  <span className="text-xs tracking-[0.2em] uppercase text-wine font-sans font-medium">
                    {event.period}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl mt-2 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {event.summary}
                  </p>

                  <button
                    onClick={() =>
                      setExpandedIndex(isExpanded ? null : i)
                    }
                    className="text-xs tracking-[0.1em] uppercase text-accent hover:text-foreground transition-colors duration-300 font-sans"
                  >
                    {isExpanded ? "Свернуть" : "Подробнее"}
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: isExpanded ? "auto" : 0,
                      opacity: isExpanded ? 1 : 0,
                    }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                      {event.details}
                    </p>
                    {event.stats && (
                      <p className="mt-4 text-xs tracking-[0.1em] uppercase text-wine font-sans font-medium">
                        {event.stats}
                      </p>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
