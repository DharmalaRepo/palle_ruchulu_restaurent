import config from '../config';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p>{config.site.copyright}</p>
        </div>
        <div>
          <a href="#hero">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
