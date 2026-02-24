import { content } from '../content';

import cohereLogo from '../assets/logos/cohere.svg';
import perplexityLogo from '../assets/logos/perplexity-horizontal.svg';
import spacexLogo from '../assets/logos/spacex.svg';
import openaiLogo from '../assets/logos/openai.svg';
import databricksLogo from '../assets/logos/databricks.svg';

const logoMap = {
  cohere: { src: cohereLogo, alt: 'Cohere' },
  perplexity: { src: perplexityLogo, alt: 'Perplexity' },
  spacex: { src: spacexLogo, alt: 'SpaceX' },
  openai: { src: openaiLogo, alt: 'OpenAI' },
  databricks: { src: databricksLogo, alt: 'Databricks' },
};

const Investments = () => (
  <div className="investments">
    <div className="logo-row">
      {content.investments.logos.map((name) => {
        const logo = logoMap[name];
        return (
          <div key={name} className="logo-item">
            <img src={logo.src} alt={logo.alt} className={`logo-${name}`} />
          </div>
        );
      })}
    </div>
  </div>
);

export default Investments;
