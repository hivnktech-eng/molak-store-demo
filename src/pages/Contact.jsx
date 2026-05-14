import { MapPin, Phone, EnvelopeSimple } from 'phosphor-react';
import portraitImg from '../assets/vintage_portrait_courtyard_1778762691200.png';

const Contact = () => {
  return (
    <div className="contact-page container py-xl">
      <div className="page-header text-center mb-xl">
        <h1 className="page-title">Correspondence</h1>
        <p className="section-subtitle">Reach out to our Mumbai studio.</p>
      </div>

      <div className="contact-layout flex gap-xl" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
        
        {/* Studio Info / Editorial Image */}
        <div className="flex-1" style={{ minWidth: '300px', position: 'relative' }}>
          <div className="vintage-card p-0" style={{ padding: '0' }}>
            <img src={portraitImg} alt="Studio" className="img-editorial w-full" style={{ aspectRatio: '3/4', objectFit: 'cover' }} />
          </div>
          
          <div className="vintage-card" style={{ position: 'absolute', bottom: '-20px', right: '-20px', width: '80%', backgroundColor: 'var(--bg-primary)' }}>
            <h3 className="mb-md" style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>MOLAK Eco Studio</h3>
            <div className="flex-col gap-sm" style={{ fontStyle: 'italic', fontFamily: 'var(--font-heading)' }}>
              <div className="flex gap-sm items-start">
                <MapPin size={20} style={{ flexShrink: 0, marginTop: '4px' }} />
                <span>12, Pali Hill Road, Bandra West<br/>Mumbai, MH 400050</span>
              </div>
              <div className="flex gap-sm items-center">
                <Phone size={20} />
                <span>+91 (987) 654-3210</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex-1" style={{ minWidth: '400px', paddingLeft: 'var(--space-lg)' }}>
          <h2 className="mb-lg" style={{ fontSize: '2.5rem' }}>Send a Ledger.</h2>
          <form className="flex-col gap-lg">
            <div className="flex gap-xl" style={{ flexWrap: 'wrap' }}>
              <div className="flex-1" style={{ minWidth: '200px' }}>
                <label className="text-xs block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Name</label>
                <input type="text" className="vintage-input" placeholder="Jane Doe" />
              </div>
              <div className="flex-1" style={{ minWidth: '200px' }}>
                <label className="text-xs block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Email</label>
                <input type="email" className="vintage-input" placeholder="jane@example.com" />
              </div>
            </div>
            <div>
              <label className="text-xs block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Subject</label>
              <select className="vintage-input">
                <option>Custom Order Inquiry</option>
                <option>Wholesale</option>
                <option>General Question</option>
              </select>
            </div>
            <div>
              <label className="text-xs block mb-xs text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>Message</label>
              <textarea className="vintage-input" rows="4" placeholder="Your message here..." style={{ resize: 'none' }}></textarea>
            </div>
            <button type="submit" className="btn-primary mt-sm" style={{ width: 'fit-content' }}>Post Message</button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
