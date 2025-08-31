import "./Footer.css";

const Footer = () => {
  return (
    <footer className="Footer">
      <p>© {new Date().getFullYear()} GameStore. All rights reserved. </p>
      <p>Made by @ Mukthadir from Samanyastra</p>
    </footer>
  );
};

export default Footer;
