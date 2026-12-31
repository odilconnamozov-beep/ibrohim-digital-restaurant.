
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Plus,
  Sparkles,
  X,
} from "lucide-react";

const categories = [
  "Все блюда",
  "Закуски",
  "Салаты",
  "Основные блюда",
  "Десерты",
  "Напитки",
];

const dishes = [
  {
    id: 1,
    name: "Стейк Рибай",
    category: "Основные блюда",
    price: 280,
    description:
      "Сочный мраморный стейк с ароматными травами, нежным сливочным маслом и авторским соусом шеф-повара.",
    ingredients: "Говядина, розмарин, чеснок, сливочное масло, специи.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=1400&q=90",
    tag: "Выбор шефа",
  },
  {
    id: 2,
    name: "Паста Альфредо",
    category: "Основные блюда",
    price: 145,
    description:
      "Нежная итальянская паста в сливочном соусе с пармезаном и свежей зеленью.",
    ingredients: "Паста, сливки, пармезан, чеснок, зелень.",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1400&q=90",
    tag: "Популярное",
  },
  {
    id: 3,
    name: "Буррата",
    category: "Закуски",
    price: 125,
    description:
      "Изысканная итальянская буррата с сочными томатами, базиликом и оливковым маслом.",
    ingredients: "Буррата, томаты, базилик, оливковое масло.",
    image:
      "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=1400&q=90",
    tag: "Новинка",
  },
  {
    id: 4,
    name: "Средиземноморский салат",
    category: "Салаты",
    price: 95,
    description:
      "Свежие овощи, оливки, сыр фета и лёгкая заправка с лимоном.",
    ingredients: "Огурцы, томаты, фета, оливки, салат, лимон.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1400&q=90",
    tag: "",
  },
  {
    id: 5,
    name: "Шоколадный десерт",
    category: "Десерты",
    price: 85,
    description:
      "Насыщенный шоколадный десерт с нежной текстурой и ягодным акцентом.",
    ingredients: "Шоколад, сливки, ягоды, какао.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1400&q=90",
    tag: "Любимый десерт",
  },
  {
    id: 6,
    name: "Авторский лимонад",
    category: "Напитки",
    price: 45,
    description:
      "Освежающий лимонад с натуральным цитрусом, мятой и лёгкой кислинкой.",
    ingredients: "Лимон, лайм, мята, сироп, газированная вода.",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=1400&q=90",
    tag: "",
  },
  {
    id: 7,
    name: "Креветки с чесноком",
    category: "Закуски",
    price: 165,
    description:
      "Обжаренные креветки с чесночным маслом, лимоном и ароматными травами.",
    ingredients: "Креветки, чеснок, масло, лимон, петрушка.",
    image:
      "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=1400&q=90",
    tag: "Выбор шефа",
  },
  {
    id: 8,
    name: "Пицца Маргарита",
    category: "Основные блюда",
    price: 110,
    description:
      "Тонкое тесто, томатный соус, моцарелла и свежий базилик.",
    ingredients: "Тесто, томаты, моцарелла, базилик.",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1400&q=90",
    tag: "",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  const [activeCategory, setActiveCategory] = useState("Все блюда");
  const [selectedDish, setSelectedDish] =
    useState<(typeof dishes)[number] | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroDishes = dishes.slice(0, 5);
  const activeHeroDish = heroDishes[heroIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroDishes.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [heroDishes.length]);

  const filteredDishes =
    activeCategory === "Все блюда"
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory);

  const changeHero = (direction: number) => {
    setHeroIndex(
      (current) =>
        (current + direction + heroDishes.length) % heroDishes.length
    );
  };

  return (
    <main>
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-symbol">I.</span>
          <span>
            <strong>IBROHIM</strong>
            <small>DIGITAL RESTAURANT</small>
          </span>
        </a>

        <nav className="desktop-nav">
          <a href="#home">Главная</a>
          <a href="#menu">Меню</a>
          <a href="#about">О ресторане</a>
        </nav>

        <a href="#menu" className="nav-button">
          Открыть меню <ArrowRight size={15} />
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-overlay" />

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18 },
            },
          }}
        >
          <motion.div className="eyebrow" variants={fadeUp}>
            <Sparkles size={14} />
            ИСКУССТВО ВКУСА
          </motion.div>

          <motion.h1 variants={fadeUp}>
            Вкус, который
            <br />
            становится <i>искусством.</i>
          </motion.h1>

          <motion.p variants={fadeUp}>
            Откройте мир изысканной кухни, особенной атмосферы
            и незабываемых впечатлений.
          </motion.p>

          <motion.a
            href="#menu"
            className="hero-button"
            variants={fadeUp}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Исследовать меню <ArrowRight size={17} />
          </motion.a>
        </motion.div>

        <div className="hero-dish-stage">
          <AnimatePresence mode="wait">
            <motion.div
              className="hero-dish-visual"
              key={activeHeroDish.id}
              initial={{
                opacity: 0,
                x: 100,
                scale: 0.72,
                rotate: -12,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                rotate: 0,
              }}
              exit={{
                opacity: 0,
                x: -90,
                scale: 0.78,
                rotate: 10,
              }}
              transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.img
                src={activeHeroDish.image}
                alt={activeHeroDish.name}
                animate={{
                  y: [0, -13, 0],
                  scale: [1, 1.035, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <div className="hero-dish-caption">
                <span>ИЗЫСКАННЫЙ ВЫБОР</span>
                <h2>{activeHeroDish.name}</h2>
                <p>
                  {activeHeroDish.price} <small>с.</small>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="hero-dish-controls">
            <button
              onClick={() => changeHero(-1)}
              aria-label="Предыдущее блюдо"
            >
              <ArrowLeft size={18} />
            </button>
            <span>
              0{heroIndex + 1} / 0{heroDishes.length}
            </span>
            <button
              onClick={() => changeHero(1)}
              aria-label="Следующее блюдо"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="hero-bottom">
          <span>ПРЕМИАЛЬНЫЙ РЕСТОРАН</span>
          <a href="#menu">
            ПРОЛИСТАТЬ ВНИЗ <ArrowDown size={14} />
          </a>
          <span>01 — 08</span>
        </div>
      </section>

      <section className="intro" id="about">
        <div className="intro-label">01 / НАША ФИЛОСОФИЯ</div>
        <div>
          <h2>
            Не просто ужин.
            <br />
            <i>Особенное впечатление.</i>
          </h2>
          <p>
            Мы верим, что настоящее удовольствие начинается
            с деталей. Каждое блюдо — сочетание вкуса,
            эстетики и вдохновения.
          </p>
        </div>
        <div className="intro-mark">I.</div>
      </section>

      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div>
            <div className="intro-label">02 / НАШЕ МЕНЮ</div>
            <h2>
              Вкусные <i>открытия.</i>
            </h2>
          </div>
          <p>
            Выберите блюдо, чтобы узнать
            <br />
            о нём подробнее.
          </p>
        </div>

        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "category active"
                  : "category"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="dish-grid">
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish, index) => (
              <motion.button
                layout
                key={dish.id}
                className="dish-card"
                onClick={() => setSelectedDish(dish)}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                whileHover={{ y: -7 }}
              >
                <div className="dish-image-wrap">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                  />
                  {dish.tag && (
                    <span className="dish-tag">{dish.tag}</span>
                  )}
                  <span className="dish-plus">
                    <Plus size={20} />
                  </span>
                </div>

                <div className="dish-info">
                  <div>
                    <span className="dish-category">
                      {dish.category}
                    </span>
                    <h3>{dish.name}</h3>
                  </div>
                  <span className="dish-price">
                    {dish.price} <small>с.</small>
                  </span>
                </div>

                <div className="dish-hint">
                  Подробнее о блюде <ArrowRight size={13} />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="experience">
        <div className="experience-image" />
        <div className="experience-content">
          <div className="intro-label">03 / АТМОСФЕРА</div>
          <h2>
            Место, где
            <br />
            <i>рождаются моменты.</i>
          </h2>
          <p>
            Тёплый свет, уютная атмосфера и кухня,
            к которой хочется возвращаться.
          </p>
          <a href="#menu" className="experience-link">
            ПОСМОТРЕТЬ МЕНЮ <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="footer-brand">
          IBROHIM <span>DIGITAL</span>
        </a>
        <p>Искусство вкуса. Эстетика каждого момента.</p>
        <div className="footer-line" />
        <div className="footer-bottom">
          <span>© 2026 IBROHIM DIGITAL RESTAURANT</span>
          <span className="developer">
            DEVELOPED BY <strong>ODIL NAMOZOV</strong>
          </span>
          <a href="#home">НАВЕРХ ↑</a>
        </div>
      </footer>

      <AnimatePresence>
        {selectedDish && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDish(null)}
          >
            <motion.div
              className="dish-modal"
              initial={{ opacity: 0, y: 45, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedDish(null)}
                aria-label="Закрыть"
              >
                <X size={22} />
              </button>

              <div className="modal-image">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                />
              </div>

              <div className="modal-content">
                <span className="intro-label">
                  {selectedDish.category.toUpperCase()}
                </span>
                <h2>{selectedDish.name}</h2>
                <p>{selectedDish.description}</p>
                <div className="modal-divider" />
                <span className="ingredients-label">СОСТАВ</span>
                <p className="ingredients">
                  {selectedDish.ingredients}
                </p>

                <div className="modal-bottom">
                  <span>
                    {selectedDish.price} <small>с.</small>
                  </span>
                  <button onClick={() => setSelectedDish(null)}>
                    Вернуться в меню <ArrowLeft size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
