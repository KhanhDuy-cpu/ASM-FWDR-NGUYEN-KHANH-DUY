import React from 'react';
import objectsData from '../data/objects.json';

function ObjectCard({ item }) {
  return (
    <article className="object-card">
      <div className="object-image-wrap">
        <img
          src={item.image}
          alt={item.title}
          className="object-image"
          loading="lazy"
        />
      </div>
      <div className="object-content">
        <h3 className="object-title">{item.title}</h3>
        <p className="object-description">{item.description}</p>
      </div>
    </article>
  );
}

function ObjectSection() {
  return (
    <section id="about" className="section objects-section">
      <h2 className="section-heading">
        SHOULD WHO LEARN PROGRAMMING IN FPT
        <br />
        APTECH?
      </h2>
      <div className="objects-grid">
        {objectsData.map((item) => (
          <ObjectCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

export default ObjectSection;
export { ObjectCard };
