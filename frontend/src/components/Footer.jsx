// The white lotus, as in the dark top bar: the full-colour logo's dark lettering vanishes on navy.
import logo from '../assets/brand/logo2.png';
import { useContact } from './contact/context';
import { scrollToId } from '../lib/motion';

const YEAR = new Date().getFullYear();

const COLUMNS = [
  {
    title: 'Warble AI',
    links: [
      ['Overview', '#top'],
      ['Make it yours', '#yours'],
      ['Take a closer look', '#closer-look'],
      ['Made in India', '#inside'],
      ['Get Warble AI', '#meet'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['Our focus area', '#company'],
      ['Mission and vision', '#mission'],
      ['Our promise', '#promise'],
      ['Founders', '#team'],
    ],
  },
  {
    title: 'Connect',
    links: [
      ['Get in touch', 'contact'],
      ['LinkedIn', 'https://www.linkedin.com/company/itssafe-solutions-pvt-ltd/'],
      ['Email', 'mailto:itssafewithus@itssafe.in'],
    ],
  },
];

export default function Footer() {
  const { openContact } = useContact();

  const onLink = (href) => (e) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    scrollToId(href.slice(1));
  };

  return (
    <footer id="site-footer" className="footer">
      <div className="wrap-text">
        <div className="footer__brand">
          <span className="footer__logo">
            <img src={logo} alt="" width="539" height="463" loading="lazy" decoding="async" />
          </span>
          <p>
            <strong>Warble AI</strong> by ItsSafe Solutions. The Machine Conscious Health Band.
          </p>
        </div>

        <nav className="footer__directory" aria-label="Site directory">
          {COLUMNS.map((col) => (
            <div key={col.title} className="footer__col">
              <h3 className="footer__heading">{col.title}</h3>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    {href === 'contact' ? (
                      <button type="button" className="footer__link" onClick={openContact}>
                        {label}
                      </button>
                    ) : (
                      <a
                        className="footer__link"
                        href={href}
                        onClick={onLink(href)}
                        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer__legal">
          <p>
            Copyright © {YEAR} ItsSafe Solutions Private Limited. All rights reserved.
          </p>
          <p className="footer__locale">India</p>
        </div>
      </div>
    </footer>
  );
}
