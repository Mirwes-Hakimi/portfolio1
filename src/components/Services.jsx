import "../styles/Services.css";

/* Array of services */
const services = [
     {
    id: 1,
    icon: '🎨', /* emoji icon for visual interest */
    title: 'UI Development',
    description: 'Clean, responsive interfaces built with React or Next.js and modern CSS. Pixel perfect implementation from any design.'
  },
  {
    id: 2,
    icon: '⚡',
    title: 'Performance Optimization',
    description: 'Fast-loading websites that score high on Core Web Vitals. Better speed means better conversions.'
  },
  {
    id: 3,
    icon: '🤖',
    title: 'AI Integration',
    description: 'Add AI features to your product  chatbots, content generation, smart search using OpenAI or Claude API.'
  },
  {
    id: 4,
    icon: '🌐',
    title: 'Business Websites',
    description: 'Professional websites for small businesses. Clean design, mobile friendly, and built to convert visitors.'
  }
]

function Services(){

    return (
        /* id="services" connects the navbar Services link to this section */

        <section className="service" id="services">
          <div className="services__container">
            <h2 className="services_heading">Services</h2>
             {/* map() loops through each services and renders a card */}
             <div services__grid>
               {services.map( service => (
                <div className="service__card" key={service.id}>
                 {/* Icon at the top of each card */}
                  <div className="service__icon">{service.icon}</div>
                  <h3 className="service__title">{service.title}</h3>
                  <p className="service__description">{service.description}</p>
                </div>
               ))}              
             </div>
          </div>
        </section>
    )
}
export default Services;