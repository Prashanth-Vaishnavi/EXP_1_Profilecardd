function Vaishnavi() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        
        <div style={styles.header}></div>

        <img
          src="https://i.pravatar.cc/200?img=5"
          alt="profile"
          style={styles.image}
        />

        <h2 style={styles.name}>Vaishnavi</h2>
        <p style={styles.role}>Data Science Student</p>

        <p style={styles.bio}>
          Passionate about Machine Learning, Data Analysis, and building
          professional real-world projects.
        </p>

        <div style={styles.info}>
          <p>📧 vaishnavi@gmail.com</p>
          <p>📍 India</p>
          <p>💻 Aspiring ML Engineer</p>
        </div>

        <div style={styles.buttons}>
          <button style={styles.follow}>Follow</button>
          <button style={styles.message}>Message</button>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#667eea,#764ba2)"
  },
  card: {
    background: "white",
    width: "320px",
    borderRadius: "20px",
    textAlign: "center",
    paddingBottom: "25px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.25)"
  },
  header: {
    height: "120px",
    background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
    borderTopLeftRadius: "20px",
    borderTopRightRadius: "20px"
  },
  image: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    marginTop: "-60px",
    border: "5px solid white"
  },
  name: {
    marginTop: "10px",
    marginBottom: "4px"
  },
  role: {
    color: "#4f46e5",
    fontWeight: "600"
  },
  bio: {
    fontSize: "14px",
    padding: "0 20px",
    color: "#555"
  },
  info: {
    fontSize: "13px",
    marginTop: "10px",
    color: "#444"
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginTop: "15px"
  },
  follow: {
    padding: "8px 18px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer"
  },
  message: {
    padding: "8px 18px",
    background: "white",
    border: "1px solid #4f46e5",
    color: "#4f46e5",
    borderRadius: "20px",
    cursor: "pointer"
  }
};

export default Vaishnavi;
