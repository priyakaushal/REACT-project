import "../styles/footer.css";
import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <h2>Priya</h2>

      <p>
        Building modern and responsive web applications using React &
        JavaScript.
      </p>

      <div className="footer-social">

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram />
        </a>

      </div>

      <p className="copyright">
        © {year} Priya | Made with <FaHeart className="heart" /> using React &
        Vite
      </p>
    </footer>
  );
}

export default Footer;