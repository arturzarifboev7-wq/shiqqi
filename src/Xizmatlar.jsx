import React from "react";

const styles = {
  container: {
    width: "100%",
    maxWidth: "1100px",
    margin: "auto",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
  },
  section: {
    marginBottom: "50px",
    textAlign: "center",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
    color: "",
  },
  text: {
    fontSize: "18px",
    lineHeight: "1.6",
    color: "",
    maxWidth: "800px",
    margin: "auto",
  },
  cardWrapper: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "25px",
    marginTop: "30px",
  },
  card: {
    background: "",
    padding: "25px",
    borderRadius: "15px",
    border: "1px solid #eee",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
  cardHover: {
    transform: "translateY(-8px)",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
  },
};

const Xizmatlar = () => {
  return (
    <div style={styles.container}>

      {/* Biz haqimizda */}
      <section style={styles.section}>
        <h2 style={styles.title}>Biz haqimizda</h2>
        <p style={styles.text}>
          Biz mijozlarga yuqori sifatli xizmatlar ko‘rsatib kelayotgan jamoamiz.
          Maqsadimiz – zamonaviy texnologiyalar orqali foydalanuvchilarga
          qulay, tezkor va ishonchli xizmat taqdim etish.
        </p>
      </section>

      {/* Xizmatlar */}
      <section style={styles.section}>
        <h2 style={styles.title}>Xizmatlarimiz</h2>

        <div style={styles.cardWrapper}>

          <div
            style={styles.card}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <h3>Veb Sayt Yaratish</h3>
            <p>Sizning biznesingiz uchun zamonaviy, tezkor va chiroyli saytlar.</p>
          </div>

          <div
            style={styles.card}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <h3>Mobil Ilova</h3>
            <p>Android va iOS uchun qulay mobil ilovalar.</p>
          </div>

          <div
            style={styles.card}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            <h3>Grafik Dizayn</h3>
            <p>Logotip, banner, vizitka va boshqa professional dizayn xizmatlari.</p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Xizmatlar;